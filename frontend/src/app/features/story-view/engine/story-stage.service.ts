import { Injectable, NgZone } from '@angular/core';
import * as THREE from 'three';
import { STORY_CHAPTERS } from '../data/story-chapters.data';
import { buildStylizedProtagonist, ProtagonistRig } from './character-rig.builder';
import { buildChapterEnvironment, ChapterEnvironmentHandle } from './environment-builders';
import { CameraChoreography } from './camera-choreography';

export interface StageState {
  activeChapterIndex: number;
  motionEnabled: boolean;
  breakthroughFast: boolean;
  webglSupported: boolean;
}

const CHAPTER_BG_COLORS: number[] = [
  0x0e121c, // 00 Horizon
  0x131926, // 01 SRM Chennai
  0x0e1624, // 02 Cloud Bay
  0x0e1822, // 03 Breakthrough
  0x131621, // 04 Workshop
  0x1a1518, // 05 IIM Kozhikode
  0x141720, // 06 Convergence Bridge
  0x14161e  // 07 Next Horizon
];

@Injectable()
export class StoryStageService {
  private canvas?: HTMLCanvasElement;
  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private protagonist?: ProtagonistRig;
  private environments = new Map<number, ChapterEnvironmentHandle>();
  private envOpacities = new Map<number, number>();
  private cameraChoreography = new CameraChoreography();
  private intersectionObserver?: IntersectionObserver;
  private raycaster = new THREE.Raycaster();
  private pointerVec = new THREE.Vector2();

  private rafId?: number;
  private lastTimestamp = 0;
  private elapsedSec = 0;
  private isVisible = true;
  private pointerX = 0;
  private pointerY = 0;

  // Smooth transition targets for character position, rotation & sky color
  private targetCharPos = new THREE.Vector3(0, 0, 0);
  private targetCharYaw = 0;
  private transitionWalkTimer = 0;
  private currentBg = new THREE.Color(CHAPTER_BG_COLORS[0]);
  private targetBg = new THREE.Color(CHAPTER_BG_COLORS[0]);

  private state: StageState = {
    activeChapterIndex: 0,
    motionEnabled: true,
    breakthroughFast: false,
    webglSupported: true
  };

  private onInteractiveObjectClick?: (chapterIdx: number) => void;

  constructor(private ngZone: NgZone) {}

  init(
    canvas: HTMLCanvasElement,
    container: HTMLElement,
    initialChapter: number,
    motionEnabled: boolean,
    onInteractiveClick?: (chapterIdx: number) => void
  ): boolean {
    this.canvas = canvas;
    this.state.activeChapterIndex = initialChapter;
    this.state.motionEnabled = motionEnabled;
    this.onInteractiveObjectClick = onInteractiveClick;

    try {
      const testCtx =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      if (!testCtx) {
        this.state.webglSupported = false;
        return false;
      }
    } catch {
      this.state.webglSupported = false;
      return false;
    }

    this.ngZone.runOutsideAngular(() => {
      const width = container.clientWidth || 520;
      const height = container.clientHeight || 225;

      this.currentBg.setHex(CHAPTER_BG_COLORS[initialChapter] || CHAPTER_BG_COLORS[0]);
      this.targetBg.copy(this.currentBg);

      this.scene = new THREE.Scene();
      this.scene.background = this.currentBg.clone();
      this.scene.fog = new THREE.Fog(this.currentBg.getHex(), 18, 46);

      this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 65);

      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: window.innerWidth >= 768,
        powerPreference: 'high-performance'
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
      this.renderer.setSize(width, height, false);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.2;

      this.setupLighting();

      // Sculpted animated 3D background character at natural visible architectural scale (0.95)
      this.protagonist = buildStylizedProtagonist();
      this.protagonist.root.scale.setScalar(0.95);
      this.scene.add(this.protagonist.root);

      this.applyChapter(initialChapter, true);
      this.setupVisibilityObserver(container);
      this.lastTimestamp = performance.now();
      this.animate(this.lastTimestamp);
    });

    return true;
  }

  private setupLighting(): void {
    if (!this.scene) return;
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    const hemi = new THREE.HemisphereLight(0xfffbeb, 0x263147, 1.3);
    const keyLight = new THREE.DirectionalLight(0xfff5d6, 1.9);
    keyLight.position.set(5, 8, 7);
    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.1);
    rimLight.position.set(-4, 5, -5);
    const stageSpot = new THREE.PointLight(0xffeedd, 2.0, 18);
    stageSpot.position.set(0, 2.8, 3.8);
    this.scene.add(ambient, hemi, keyLight, rimLight, stageSpot);
  }

  setChapter(index: number, instant = false): void {
    if (!this.scene || index < 0 || index >= STORY_CHAPTERS.length) return;
    if (this.state.activeChapterIndex === index && !instant) return;
    this.state.activeChapterIndex = index;
    this.applyChapter(index, instant);
  }

  private applyChapter(index: number, instant: boolean): void {
    if (!this.scene) return;
    const ch = STORY_CHAPTERS[index];

    if (!this.environments.has(index)) {
      const handle = buildChapterEnvironment(index);
      this.prepareGroupOpacity(handle.group);
      this.environments.set(index, handle);
      this.envOpacities.set(index, instant ? 1 : 0);
      this.scene.add(handle.group);
    }

    if (instant || !this.state.motionEnabled) {
      this.environments.forEach((handle, idx) => {
        const show = idx === index;
        handle.group.visible = show;
        this.envOpacities.set(idx, show ? 1 : 0);
        this.setGroupOpacity(handle.group, show ? 1 : 0);
      });
    } else {
      // Ensure target chapter starts visible and smoothly fades in while previous fades out
      const incoming = this.environments.get(index);
      if (incoming) incoming.group.visible = true;
    }

    this.targetBg.setHex(CHAPTER_BG_COLORS[index] || CHAPTER_BG_COLORS[0]);
    if (instant || !this.state.motionEnabled) {
      this.currentBg.copy(this.targetBg);
    }

    if (this.protagonist) {
      this.protagonist.setWardrobe(ch.wardrobe);
      this.protagonist.setChapterProps(index);
      this.targetCharPos.set(ch.characterPos[0], ch.characterPos[1], ch.characterPos[2]);
      this.targetCharYaw = ch.characterYaw;

      if (instant || !this.state.motionEnabled) {
        this.protagonist.root.position.copy(this.targetCharPos);
        this.protagonist.root.rotation.y = this.targetCharYaw;
        this.transitionWalkTimer = 0;
      } else {
        // Trigger smooth transitional walk cycle while moving to next chapter
        this.transitionWalkTimer = 0.65;
      }
      this.protagonist.updatePose(this.elapsedSec, ch.characterPose, this.state.motionEnabled);
    }

    this.cameraChoreography.setTarget(ch.cameraPos, ch.cameraLookAt, instant || !this.state.motionEnabled);
  }

  private prepareGroupOpacity(group: THREE.Group): void {
    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.material) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((mat) => {
        mat.userData['baseOpacity'] = mat.opacity ?? 1;
        mat.userData['wasTransparent'] = mat.transparent;
      });
    });
  }

  private setGroupOpacity(group: THREE.Group, factor: number): void {
    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.material) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((mat) => {
        const base = (mat.userData['baseOpacity'] as number) ?? 1;
        mat.transparent = factor < 0.99 || Boolean(mat.userData['wasTransparent']);
        mat.opacity = base * factor;
      });
    });
  }

  setMotionEnabled(enabled: boolean): void {
    this.state.motionEnabled = enabled;
  }

  setBreakthroughFast(fast: boolean): void {
    this.state.breakthroughFast = fast;
  }

  updateWorkshopLaptopTitle(title: string, subtitle: string): void {
    const ch4 = this.environments.get(4);
    ch4?.updateLaptopTitle?.(title, subtitle);
  }

  setPointer(normX: number, normY: number): void {
    this.pointerX = normX;
    this.pointerY = normY;
  }

  handleCanvasClick(clientX: number, clientY: number): void {
    if (!this.canvas || !this.camera) return;
    const activeEnv = this.environments.get(this.state.activeChapterIndex);
    if (!activeEnv || activeEnv.interactiveMeshes.length === 0) return;

    const rect = this.canvas.getBoundingClientRect();
    this.pointerVec.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerVec.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointerVec, this.camera);
    const hits = this.raycaster.intersectObjects(activeEnv.interactiveMeshes, true);
    if (hits.length > 0) {
      this.ngZone.run(() => {
        this.onInteractiveObjectClick?.(this.state.activeChapterIndex);
      });
    }
  }

  resize(width: number, height: number): void {
    if (!this.renderer || !this.camera || width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  private setupVisibilityObserver(target: HTMLElement): void {
    this.intersectionObserver?.disconnect();
    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          this.isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    this.intersectionObserver.observe(target);
  }

  private animate = (timestamp: number): void => {
    this.rafId = requestAnimationFrame(this.animate);
    if (!this.isVisible || !this.renderer || !this.scene || !this.camera) return;

    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;
    if (this.state.motionEnabled) {
      this.elapsedSec += dt;
    }

    const alpha = this.state.motionEnabled ? 1 - Math.exp(-5.0 * dt) : 1;

    // 1. Smoothly transition background & fog colors
    this.currentBg.lerp(this.targetBg, alpha);
    this.scene.background = this.currentBg;
    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.color.copy(this.currentBg);
    }

    // 2. Smoothly cross-fade outgoing and incoming chapter environments
    this.environments.forEach((handle, idx) => {
      const targetOp = idx === this.state.activeChapterIndex ? 1 : 0;
      const curOp = this.envOpacities.get(idx) ?? 0;
      const nextOp = this.state.motionEnabled ? curOp + (targetOp - curOp) * Math.min(1, dt * 4.5) : targetOp;
      const clamped = Math.abs(targetOp - nextOp) < 0.01 ? targetOp : nextOp;
      this.envOpacities.set(idx, clamped);
      handle.group.visible = clamped > 0.01;
      if (handle.group.visible) {
        this.setGroupOpacity(handle.group, clamped);
        handle.group.position.y = (1 - clamped) * -0.18;
      }
    });

    // 3. Smoothly lerp protagonist position & shortest-angle rotation between scenes
    const ch = STORY_CHAPTERS[this.state.activeChapterIndex];
    if (this.protagonist) {
      this.protagonist.root.position.lerp(this.targetCharPos, alpha);
      let yawDelta = this.targetCharYaw - this.protagonist.root.rotation.y;
      while (yawDelta > Math.PI) yawDelta -= Math.PI * 2;
      while (yawDelta < -Math.PI) yawDelta += Math.PI * 2;
      this.protagonist.root.rotation.y += yawDelta * alpha;

      if (this.transitionWalkTimer > 0 && this.state.motionEnabled) {
        this.transitionWalkTimer = Math.max(0, this.transitionWalkTimer - dt);
        this.protagonist.updatePose(this.elapsedSec, 'walk', true);
      } else {
        this.protagonist.updatePose(this.elapsedSec, ch.characterPose, this.state.motionEnabled);
      }
    }

    const activeEnv = this.environments.get(this.state.activeChapterIndex);
    activeEnv?.update(this.elapsedSec, this.state.motionEnabled, {
      breakthroughFast: this.state.breakthroughFast
    });

    this.cameraChoreography.update(
      this.camera,
      dt,
      this.pointerX,
      this.pointerY,
      this.state.motionEnabled
    );

    this.renderer.render(this.scene, this.camera);
  };

  dispose(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = undefined;
    }
    this.intersectionObserver?.disconnect();

    this.scene?.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose?.();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose?.());
      } else {
        mesh.material?.dispose?.();
      }
    });

    this.environments.clear();
    this.envOpacities.clear();
    this.renderer?.dispose();
    this.renderer = undefined;
    this.scene = undefined;
    this.camera = undefined;
  }
}
