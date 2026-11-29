import * as THREE from 'three';
import { WardrobeStage } from '../data/story-chapters.data';

export interface ProtagonistRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  headPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  backpack: THREE.Group;
  lanyard: THREE.Group;
  blazerLapels: THREE.Group;
  portfolioFolio: THREE.Group;
  tabletProp: THREE.Group;
  setWardrobe: (stage: WardrobeStage) => void;
  setChapterProps: (chapterIndex: number) => void;
  updatePose: (
    timeSec: number,
    pose: 'walk' | 'study' | 'inspect' | 'present' | 'horizon',
    motionEnabled: boolean
  ) => void;
}

/**
 * Smoothly sculpted stylized 3D protagonist using capsules, spheres, and tapered limbs
 * with chapter-contextual handheld props (MBA leather folio, engineering diagnostic pad).
 */
export function buildStylizedProtagonist(): ProtagonistRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xb17655, roughness: 0.56 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x171a21, roughness: 0.62 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x101218, roughness: 0.35 });
  const beardMat = new THREE.MeshStandardMaterial({ color: 0x3b2c25, roughness: 0.85 });
  const trouserMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.72 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x2c3342, roughness: 0.65 });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0xe5e3dc, roughness: 0.5 });
  const torsoMat = new THREE.MeshStandardMaterial({ color: 0x456670, roughness: 0.62 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x456670, roughness: 0.62 });
  const innerTeeMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ed, roughness: 0.72 });
  const amberAccentMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.3,
    roughness: 0.4
  });

  // ── Head & Sculpted Swept Hair ────────────────────────────────────────────
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.54, 0);
  bodyPivot.add(headPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.14, 16), skinMat);
  neck.position.y = -0.04;
  headPivot.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 20), skinMat);
  head.scale.set(0.92, 1.08, 0.96);
  head.position.y = 0.12;
  headPivot.add(head);

  const stubble = new THREE.Mesh(
    new THREE.SphereGeometry(0.146, 20, 12, 0, Math.PI * 2, Math.PI * 0.54, Math.PI * 0.44),
    beardMat
  );
  stubble.scale.set(0.92, 1.08, 0.96);
  stubble.position.y = 0.118;
  headPivot.add(stubble);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.152, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCap.scale.set(0.94, 1.04, 1.0);
  hairCap.position.set(0, 0.14, -0.012);
  hairCap.rotation.x = -0.18;
  headPivot.add(hairCap);

  const hairCrest = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.11, 8, 12), hairMat);
  hairCrest.rotation.set(0.25, 0.2, Math.PI / 2);
  hairCrest.position.set(0.01, 0.255, 0.055);
  headPivot.add(hairCrest);

  const eyeGeo = new THREE.SphereGeometry(0.016, 10, 10);
  const browGeo = new THREE.CapsuleGeometry(0.008, 0.032, 4, 6);
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(side * 0.046, 0.128, 0.13);
    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.rotation.z = Math.PI / 2 - side * 0.08;
    brow.position.set(side * 0.048, 0.158, 0.132);
    headPivot.add(eye, brow);
  });

  // ── Rounded Torso & Collar ────────────────────────────────────────────────
  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.26, 10, 18), torsoMat);
  chest.scale.set(1.16, 1.0, 0.72);
  chest.position.set(0, 1.18, 0);
  bodyPivot.add(chest);

  const innerShirt = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.36, 14), innerTeeMat);
  innerShirt.scale.set(1.0, 1.0, 0.65);
  innerShirt.position.set(0, 1.24, 0.045);
  bodyPivot.add(innerShirt);

  const backpack = new THREE.Group();
  const packMain = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.115, 0.18, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0x2d3340, roughness: 0.8 })
  );
  packMain.scale.set(1.1, 1.0, 0.62);
  packMain.position.set(0, 1.2, -0.17);
  backpack.add(packMain);
  bodyPivot.add(backpack);

  const lanyard = new THREE.Group();
  const cord = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.008, 6, 18, Math.PI), torsoMat);
  cord.rotation.x = Math.PI * 0.65;
  cord.position.set(0, 1.38, 0.09);
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.09, 0.012), amberAccentMat);
  badge.position.set(0, 1.16, 0.14);
  lanyard.add(cord, badge);
  bodyPivot.add(lanyard);

  const blazerLapels = new THREE.Group();
  const lapelMat = new THREE.MeshStandardMaterial({ color: 0x25354e, roughness: 0.6 });
  [-1, 1].forEach((side) => {
    const lapel = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.24, 6, 8), lapelMat);
    lapel.position.set(side * 0.072, 1.24, 0.125);
    lapel.rotation.z = side * 0.2;
    blazerLapels.add(lapel);
  });
  bodyPivot.add(blazerLapels);

  // ── Arms & Contextual Handheld Props ──────────────────────────────────────
  const buildArm = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.24, 1.38, 0);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.2, 8, 10), sleeveMat);
    upper.position.y = -0.14;
    pivot.add(upper);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.039, 0.16, 8, 10), skinMat);
    forearm.position.y = -0.34;
    pivot.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), skinMat);
    hand.position.y = -0.46;
    pivot.add(hand);

    if (side === -1) {
      const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.026, 12), amberAccentMat);
      watch.position.y = -0.41;
      pivot.add(watch);
    }

    bodyPivot.add(pivot);
    return pivot;
  };

  const leftArmPivot = buildArm(-1);
  const rightArmPivot = buildArm(1);

  // Contextual Prop A: Leather MBA Case Study Folio (Held under left arm in Ch 05)
  const portfolioFolio = new THREE.Group();
  const folioMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.26, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x7c4829, roughness: 0.58 })
  );
  folioMesh.position.set(-0.04, -0.34, 0.05);
  portfolioFolio.add(folioMesh);
  portfolioFolio.visible = false;
  leftArmPivot.add(portfolioFolio);

  // Contextual Prop B: Diagnostic Tablet (Held in Ch 02-03 cloud bay)
  const tabletProp = new THREE.Group();
  const tabBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.018, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.4 })
  );
  const tabGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.17, 0.11),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  tabGlow.rotation.x = -Math.PI / 2;
  tabGlow.position.y = 0.011;
  tabBody.position.set(0, -0.47, 0.08);
  tabGlow.position.set(0, -0.46, 0.08);
  tabletProp.add(tabBody, tabGlow);
  tabletProp.visible = false;
  leftArmPivot.add(tabletProp);

  // ── Legs & Minimalist Sneakers ────────────────────────────────────────────
  const buildLeg = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.105, 0.9, 0);

    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.64, 8, 12), trouserMat);
    leg.position.y = -0.38;
    pivot.add(leg);

    const sneaker = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.11, 8, 10), shoeMat);
    sneaker.rotation.x = Math.PI / 2;
    sneaker.position.set(0, -0.79, 0.045);
    pivot.add(sneaker);

    const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.115, 6, 10), soleMat);
    sole.rotation.x = Math.PI / 2;
    sole.scale.set(1.02, 1.02, 0.45);
    sole.position.set(0, -0.835, 0.045);
    pivot.add(sole);

    bodyPivot.add(pivot);
    return pivot;
  };

  const leftLegPivot = buildLeg(-1);
  const rightLegPivot = buildLeg(1);

  const setWardrobe = (stage: WardrobeStage) => {
    backpack.visible = stage === 'student';
    lanyard.visible = stage === 'engineer';
    blazerLapels.visible = stage === 'strategist';

    if (stage === 'student') {
      torsoMat.color.setHex(0x456670);
      sleeveMat.color.setHex(0x456670);
      innerTeeMat.color.setHex(0x232836);
    } else if (stage === 'engineer') {
      torsoMat.color.setHex(0x2a3140);
      sleeveMat.color.setHex(0x2a3140);
      innerTeeMat.color.setHex(0x2a3140);
    } else {
      torsoMat.color.setHex(0x2c3d59);
      sleeveMat.color.setHex(0x2c3d59);
      innerTeeMat.color.setHex(0xf4f2ed);
    }
  };

  const setChapterProps = (chapterIndex: number) => {
    tabletProp.visible = chapterIndex === 2 || chapterIndex === 3;
    portfolioFolio.visible = chapterIndex === 5;
  };

  const updatePose = (
    timeSec: number,
    pose: 'walk' | 'study' | 'inspect' | 'present' | 'horizon',
    motionEnabled: boolean
  ) => {
    const t = motionEnabled ? timeSec : 0;

    bodyPivot.position.y = 0;
    bodyPivot.rotation.set(0, 0, 0);
    headPivot.rotation.set(0, 0, 0);
    leftArmPivot.rotation.set(0, 0, 0);
    rightArmPivot.rotation.set(0, 0, 0);
    leftLegPivot.rotation.set(0, 0, 0);
    rightLegPivot.rotation.set(0, 0, 0);

    if (pose === 'walk') {
      const stride = motionEnabled ? Math.sin(t * 4.2) * 0.42 : 0.25;
      leftLegPivot.rotation.x = stride;
      rightLegPivot.rotation.x = -stride;
      leftArmPivot.rotation.x = -stride * 0.72;
      rightArmPivot.rotation.x = stride * 0.72;
      bodyPivot.position.y = motionEnabled ? Math.abs(Math.sin(t * 4.2)) * 0.035 : 0;
      headPivot.rotation.y = motionEnabled ? Math.sin(t * 1.1) * 0.08 : 0;
    } else if (pose === 'study') {
      bodyPivot.rotation.x = 0.07;
      headPivot.rotation.x = 0.14;
      leftArmPivot.rotation.x = -0.68 + (motionEnabled ? Math.sin(t * 5.0) * 0.06 : 0);
      rightArmPivot.rotation.x = -0.68 + (motionEnabled ? Math.cos(t * 5.0) * 0.06 : 0);
      leftArmPivot.rotation.z = 0.16;
      rightArmPivot.rotation.z = -0.16;
    } else if (pose === 'inspect') {
      bodyPivot.rotation.y = 0.08;
      leftArmPivot.rotation.x = -0.58; // Holding diagnostic tablet cleanly
      leftArmPivot.rotation.z = 0.12;
      rightArmPivot.rotation.x = -0.52 + (motionEnabled ? Math.sin(t * 2.0) * 0.12 : 0);
      rightArmPivot.rotation.z = -0.22;
      headPivot.rotation.x = 0.08;
      headPivot.rotation.y = motionEnabled ? Math.sin(t * 1.0) * 0.15 : 0.1;
    } else if (pose === 'present') {
      // IIM Kozhikode Case Study presentation pose: left arm holds leather folio, right arm gestures naturally toward strategy board
      bodyPivot.rotation.y = -0.18;
      leftArmPivot.rotation.x = -0.18;
      leftArmPivot.rotation.z = 0.06;
      rightArmPivot.rotation.x = -0.58 + (motionEnabled ? Math.sin(t * 1.6) * 0.14 : 0);
      rightArmPivot.rotation.z = -0.32;
      rightArmPivot.rotation.y = -0.2;
      bodyPivot.position.y = motionEnabled ? Math.sin(t * 1.6) * 0.015 : 0;
      headPivot.rotation.y = motionEnabled ? 0.18 + Math.sin(t * 0.8) * 0.14 : 0.18;
    } else {
      // Ch 07 Next Chapter: relaxed panoramic terrace stance — slight natural weight shift, head gazing outward across mountains & sunrise
      bodyPivot.rotation.y = 0.22;
      leftLegPivot.rotation.x = -0.06;
      rightLegPivot.rotation.x = 0.08;
      leftArmPivot.rotation.x = -0.22;
      leftArmPivot.rotation.z = 0.1;
      rightArmPivot.rotation.x = -0.32 + (motionEnabled ? Math.sin(t * 0.9) * 0.04 : 0); // poised lightly near balustrade
      rightArmPivot.rotation.z = -0.12;
      bodyPivot.position.y = motionEnabled ? Math.sin(t * 1.2) * 0.015 : 0;
      headPivot.rotation.y = motionEnabled ? -0.18 + Math.sin(t * 0.45) * 0.16 : -0.15;
      headPivot.rotation.x = -0.04;
    }
  };

  setWardrobe('student');
  setChapterProps(0);

  return {
    root,
    bodyPivot,
    headPivot,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    backpack,
    lanyard,
    blazerLapels,
    portfolioFolio,
    tabletProp,
    setWardrobe,
    setChapterProps,
    updatePose
  };
}
