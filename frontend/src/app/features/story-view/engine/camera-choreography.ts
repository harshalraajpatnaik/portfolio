import * as THREE from 'three';

export class CameraChoreography {
  private currentPos = new THREE.Vector3(0, 2.2, 8.6);
  private targetPos = new THREE.Vector3(0, 2.2, 8.6);
  private currentLookAt = new THREE.Vector3(0, 1.1, 0);
  private targetLookAt = new THREE.Vector3(0, 1.1, 0);

  setTarget(pos: [number, number, number], lookAt: [number, number, number], instant = false): void {
    this.targetPos.set(pos[0], pos[1], pos[2]);
    this.targetLookAt.set(lookAt[0], lookAt[1], lookAt[2]);
    if (instant) {
      this.currentPos.copy(this.targetPos);
      this.currentLookAt.copy(this.targetLookAt);
    }
  }

  update(
    camera: THREE.PerspectiveCamera,
    dt: number,
    pointerX: number,
    pointerY: number,
    motionEnabled: boolean
  ): void {
    const smooth = motionEnabled ? 1 - Math.exp(-3.4 * Math.min(dt, 0.1)) : 1;
    this.currentPos.lerp(this.targetPos, smooth);
    this.currentLookAt.lerp(this.targetLookAt, smooth);

    const parallaxScale = motionEnabled ? 0.28 : 0;
    camera.position.set(
      this.currentPos.x + pointerX * parallaxScale,
      this.currentPos.y - pointerY * (parallaxScale * 0.5),
      this.currentPos.z
    );
    camera.lookAt(this.currentLookAt);
  }
}
