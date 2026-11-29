import * as THREE from 'three';

export interface ChapterEnvironmentHandle {
  group: THREE.Group;
  interactiveMeshes: THREE.Object3D[];
  update: (timeSec: number, motionEnabled: boolean, state?: { breakthroughFast?: boolean }) => void;
  updateLaptopTitle?: (title: string, subtitle: string) => void;
}

export function buildChapterEnvironment(index: number): ChapterEnvironmentHandle {
  switch (index) {
    case 0:
      return buildCh00Horizon();
    case 1:
      return buildCh01SrmCampus();
    case 2:
      return buildCh02CloudDatacenter();
    case 3:
      return buildCh03BreakthroughSystem();
    case 4:
      return buildCh04WorkshopLaptop();
    case 5:
      return buildCh05IimKozhikode();
    case 6:
      return buildCh06ConvergenceBridge();
    default:
      return buildCh07NextHorizon();
  }
}

function buildCh00Horizon(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x10131c, roughness: 0.9 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x242834, roughness: 0.78 });
  const amberMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.55,
    roughness: 0.35
  });

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), groundMat);
  ground.rotation.x = -Math.PI / 2;
  group.add(ground);

  for (let i = 0; i < 9; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.8 - i * 0.06, 0.06, 0.7), stoneMat);
    step.position.set(0, 0.03, 3.5 - i * 1.35);
    group.add(step);
  }

  const pillarGeo = new THREE.BoxGeometry(0.35, 3.8, 0.35);
  const leftPillar = new THREE.Mesh(pillarGeo, stoneMat);
  leftPillar.position.set(-1.9, 1.9, -8.5);
  const rightPillar = new THREE.Mesh(pillarGeo, stoneMat);
  rightPillar.position.set(1.9, 1.9, -8.5);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.32, 0.42), amberMat);
  lintel.position.set(0, 3.9, -8.5);
  group.add(leftPillar, rightPillar, lintel);

  return { group, interactiveMeshes: [], update: () => {} };
}

function buildCh01SrmCampus(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const plazaMat = new THREE.MeshStandardMaterial({ color: 0x222630, roughness: 0.85 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ color: 0x9c7b5c, roughness: 0.75 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x3b667a,
    roughness: 0.25,
    metalness: 0.35,
    transparent: true,
    opacity: 0.78
  });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.7 });
  const palmMat = new THREE.MeshStandardMaterial({ color: 0x2d5e43, roughness: 0.8 });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), plazaMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(9, 4.2, 3.2), sandstoneMat);
  mainBlock.position.set(0, 2.1, -5.2);
  const curtainWall = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 2.8), glassMat);
  curtainWall.position.set(0, 2.2, -3.58);
  group.add(mainBlock, curtainWall);

  for (let i = -3; i <= 3; i += 2) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.2, 0.32), sandstoneMat);
    col.position.set(i * 1.1, 1.6, -2.5);
    group.add(col);
  }

  const desk = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.85), woodMat);
  desk.position.set(-0.8, 0.78, 0.35);
  const laptopBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.03, 0.32),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.5, roughness: 0.4 })
  );
  laptopBase.position.set(-0.8, 0.84, 0.35);
  group.add(desk, laptopBase);

  const palmGroup = new THREE.Group();
  [-4.4, 4.2].forEach((xPos) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 3.0, 8), woodMat);
    trunk.position.set(xPos, 1.5, -1.6);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.9, 6), palmMat);
    crown.position.set(xPos, 3.2, -1.6);
    palmGroup.add(trunk, crown);
  });
  group.add(palmGroup);

  return {
    group,
    interactiveMeshes: [laptopBase, desk],
    update: (timeSec, motionEnabled) => {
      if (motionEnabled) {
        palmGroup.rotation.z = Math.sin(timeSec * 0.9) * 0.012;
      }
    }
  };
}

function buildCh02CloudDatacenter(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x111520, roughness: 0.45, metalness: 0.2 });
  const rackMat = new THREE.MeshStandardMaterial({ color: 0x1c2231, roughness: 0.55, metalness: 0.35 });
  const steelLaneMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0369a1,
    emissiveIntensity: 0.5,
    roughness: 0.4
  });
  const amberBeaconMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.7
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), floorMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  for (let side = -1; side <= 1; side += 2) {
    if (side === 0) continue;
    for (let z = -5; z <= 1; z += 2) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.7, 1.15), rackMat);
      rack.position.set(side * 3.1, 1.35, z);
      group.add(rack);

      const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.04), side < 0 ? steelLaneMat : amberBeaconMat);
      ledBar.position.set(side * 2.53, 2.1, z);
      ledBar.rotation.y = Math.PI / 2;
      group.add(ledBar);
    }
  }

  const gatewayGate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.4, 0.28), rackMat);
  gatewayGate.position.set(0.3, 1.2, -3.5);
  group.add(gatewayGate);

  const pulseNodes: THREE.Mesh[] = [];
  [-0.7, 0.3, 1.3].forEach((xOffset, idx) => {
    const lane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 9), steelLaneMat);
    lane.position.set(xOffset, 0.02, -0.5);
    group.add(lane);

    const pulse = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.34), amberBeaconMat);
    pulse.position.set(xOffset, 0.12, 3.2 - idx * 1.4);
    pulseNodes.push(pulse);
    group.add(pulse);
  });

  return {
    group,
    interactiveMeshes: [gatewayGate],
    update: (timeSec, motionEnabled) => {
      if (!motionEnabled) return;
      pulseNodes.forEach((node, idx) => {
        const z = ((timeSec * 1.6 + idx * 2.4) % 8.4) - 4.4;
        node.position.z = -z;
      });
    }
  };
}

function buildCh03BreakthroughSystem(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x0f131c, roughness: 0.6 });
  const rackMat = new THREE.MeshStandardMaterial({ color: 0x1d2433, roughness: 0.5, metalness: 0.3 });
  const slowPacketMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xb91c1c,
    emissiveIntensity: 0.75
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), floorMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  const coreHousing = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.3, 1.4), rackMat);
  coreHousing.position.set(-0.5, 1.15, -1.8);
  group.add(coreHousing);

  const track = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.12, 0.55), rackMat);
  track.position.set(-0.2, 0.55, 0.4);
  group.add(track);

  const packets: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.32), slowPacketMat.clone());
    p.position.set(-3.0 + i * 1.1, 0.78, 0.4);
    packets.push(p);
    group.add(p);
  }

  return {
    group,
    interactiveMeshes: [coreHousing],
    update: (timeSec, motionEnabled, state) => {
      const fast = !!state?.breakthroughFast;
      const speed = fast ? 3.4 : 0.42;
      packets.forEach((p, idx) => {
        const mat = p.material as THREE.MeshStandardMaterial;
        mat.color.setHex(fast ? 0x10b981 : 0xef4444);
        mat.emissive.setHex(fast ? 0x059669 : 0xb91c1c);
        if (motionEnabled) {
          const offset = (timeSec * speed + idx * 1.1) % 6.6;
          p.position.x = -3.4 + offset;
        }
      });
    }
  };
}

function buildCh04WorkshopLaptop(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x14161e, roughness: 0.75 });
  const timberDeskMat = new THREE.MeshStandardMaterial({ color: 0x5c4330, roughness: 0.65 });
  const aluminumMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.28 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, metalness: 0.4, roughness: 0.5 });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), floorMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  const deskGroup = new THREE.Group();
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.7), timberDeskMat);
  deskTop.position.set(0, 0.74, 0.55);
  deskGroup.add(deskTop);

  [-1.5, 1.5].forEach((xLeg) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.74, 1.4), darkMetalMat);
    leg.position.set(xLeg, 0.37, 0.55);
    deskGroup.add(leg);
  });
  group.add(deskGroup);

  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(0, 0.81, 0.65);

  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.05, 1.05), aluminumMat);
  laptopBase.position.set(0, 0.025, 0);
  laptopGroup.add(laptopBase);

  const keyboardWell = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.015, 0.52), darkMetalMat);
  keyboardWell.position.set(0, 0.055, -0.14);
  laptopGroup.add(keyboardWell);

  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.05, -0.5);
  lidGroup.rotation.x = -0.24;

  const lidBack = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.0, 0.045), aluminumMat);
  lidBack.position.set(0, 0.5, 0);
  lidGroup.add(lidBack);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const screenTexture = new THREE.CanvasTexture(canvas);
  const drawScreen = (title: string, subtitle: string) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0D1018';
    ctx.fillRect(0, 0, 512, 320);

    ctx.fillStyle = '#161B28';
    ctx.fillRect(0, 0, 512, 38);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(20, 14, 10, 10);
    ctx.fillStyle = '#F4F2ED';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('WORKSHOP · SYSTEM ARCHITECTURE', 42, 24);

    ctx.fillStyle = '#F59E0B';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText(title.slice(0, 32), 26, 94);

    ctx.fillStyle = '#B6BCCB';
    ctx.font = '15px sans-serif';
    ctx.fillText(subtitle.slice(0, 44), 26, 132);

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 168, 130, 58);
    ctx.strokeRect(190, 168, 130, 58);
    ctx.strokeRect(354, 168, 130, 58);
    ctx.fillStyle = '#F4F2ED';
    ctx.font = '12px monospace';
    ctx.fillText('INPUT / UI', 48, 202);
    ctx.fillText('CORE SERVICE', 208, 202);
    ctx.fillText('OUTCOME', 388, 202);

    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('CLICK LAPTOP TO EXPAND FULL CASE STUDIES', 26, 282);
    screenTexture.needsUpdate = true;
  };

  drawScreen('Workshop Architecture', 'Click to open verified Production & Independent Case Studies');

  const displayMat = new THREE.MeshBasicMaterial({ map: screenTexture });
  const displayMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.9), displayMat);
  displayMesh.position.set(0, 0.5, 0.025);
  lidGroup.add(displayMesh);

  laptopGroup.add(lidGroup);
  group.add(laptopGroup);

  return {
    group,
    interactiveMeshes: [laptopBase, lidBack, displayMesh],
    updateLaptopTitle: drawScreen,
    update: (timeSec, motionEnabled) => {
      if (motionEnabled) {
        laptopGroup.position.y = 0.81 + Math.sin(timeSec * 1.4) * 0.01;
      }
    }
  };
}

function buildCh05IimKozhikode(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const stoneGround = new THREE.MeshStandardMaterial({ color: 0x2d241f, roughness: 0.85 });
  const lateriteMat = new THREE.MeshStandardMaterial({ color: 0x9b482e, roughness: 0.8 });
  const warmTimberMat = new THREE.MeshStandardMaterial({ color: 0x735036, roughness: 0.65 });
  const greeneryMat = new THREE.MeshStandardMaterial({ color: 0x2f6341, roughness: 0.85 });
  const strategyBoardMat = new THREE.MeshStandardMaterial({ color: 0x131823, roughness: 0.5 });
  const growthBarMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.45
  });
  const emeraldBarMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x047857,
    emissiveIntensity: 0.45
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), stoneGround);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  // Curved stepped red-laterite amphitheater inspired by IIM Kozhikode
  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2 + i * 0.75, 3.2 + i * 0.75, 0.28, 24, 1, false, Math.PI * 0.7, Math.PI * 0.6),
      lateriteMat
    );
    step.position.set(0.4, 0.14 + i * 0.24, -3.2);
    group.add(step);
  }

  for (let x = -3.2; x <= 3.2; x += 2.1) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.0, 0.42), lateriteMat);
    col.position.set(x, 1.5, -5.5);
    group.add(col);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.45, 0.6), lateriteMat);
  beam.position.set(0, 3.1, -5.5);
  group.add(beam);

  // Executive Business Strategy Display Board right beside protagonist
  const easelStand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 8), warmTimberMat);
  easelStand.position.set(1.35, 1.0, 0.2);
  const strategyBoard = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.05, 0.08), strategyBoardMat);
  strategyBoard.position.set(1.35, 1.48, 0.2);
  strategyBoard.rotation.y = -0.35;
  group.add(easelStand, strategyBoard);

  // Rising unit-economics & market growth bars mounted cleanly onto the strategy board
  const bars: THREE.Mesh[] = [];
  [0.24, 0.38, 0.54, 0.72].forEach((h, idx) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, h, 0.03),
      idx >= 2 ? emeraldBarMat : growthBarMat
    );
    bar.position.set(1.0 + idx * 0.22, 1.15 + h / 2, 0.26 - idx * 0.06);
    bar.rotation.y = -0.35;
    bars.push(bar);
    group.add(bar);
  });

  // Kerala hillside backdrop
  const hillL = new THREE.Mesh(new THREE.ConeGeometry(4.5, 2.8, 7), greeneryMat);
  hillL.position.set(-5.8, 1.4, -9.5);
  const hillR = new THREE.Mesh(new THREE.ConeGeometry(5.2, 3.1, 7), greeneryMat);
  hillR.position.set(5.4, 1.55, -10.5);
  group.add(hillL, hillR);

  return {
    group,
    interactiveMeshes: [strategyBoard],
    update: (timeSec, motionEnabled) => {
      if (!motionEnabled) return;
      bars.forEach((b, idx) => {
        b.scale.y = 0.92 + Math.sin(timeSec * 1.8 + idx * 0.7) * 0.08;
      });
    }
  };
}

function buildCh06ConvergenceBridge(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x10141f, roughness: 0.85 });
  const timberBridgeMat = new THREE.MeshStandardMaterial({ color: 0x735238, roughness: 0.65 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x273042, roughness: 0.6 });
  const amberRailMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.45
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), baseMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  const span = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.18, 2.1), timberBridgeMat);
  span.position.set(0, 0.09, 0);
  group.add(span);

  const pillars: [number, number][] = [
    [-3.6, 2.8],
    [0, 3.2],
    [3.6, 2.8]
  ];
  pillars.forEach(([x, h]) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.1, h, 1.1), stoneMat);
    p.position.set(x, h / 2, -2.2);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 1.2), amberRailMat);
    cap.position.set(x, h + 0.06, -2.2);
    group.add(p, cap);
  });

  const rail = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.06, 0.08), amberRailMat);
  rail.position.set(0, 0.92, -0.98);
  group.add(rail);

  return { group, interactiveMeshes: [], update: () => {} };
}

function buildCh07NextHorizon(): ChapterEnvironmentHandle {
  const group = new THREE.Group();
  const terraceMat = new THREE.MeshStandardMaterial({ color: 0x262a36, roughness: 0.65 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x7a5439, roughness: 0.62 });
  const glassRailMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.28,
    roughness: 0.15,
    metalness: 0.35
  });
  const hillRidgeMat = new THREE.MeshStandardMaterial({ color: 0x243044, roughness: 0.9 });
  const horizonGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.7
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), terraceMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.18, 4.6), timberMat);
  deck.position.set(0, 0.09, 0.6);
  group.add(deck);

  // Glass balustrade + top brushed rail facing open mountain sunrise
  const glassPanel = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.85, 0.05), glassRailMat);
  glassPanel.position.set(0, 0.56, -1.65);
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.06, 0.12), timberMat);
  topRail.position.set(0, 1.0, -1.65);
  group.add(glassPanel, topRail);

  // Layered distant horizon mountain ridges
  [-5.5, 0, 5.8].forEach((x, idx) => {
    const ridge = new THREE.Mesh(new THREE.ConeGeometry(6.2 - idx * 0.4, 3.2 + idx * 0.3, 6), hillRidgeMat);
    ridge.position.set(x, 1.4, -12 - idx * 1.5);
    group.add(ridge);
  });

  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(3.4, 36), horizonGlowMat);
  sunDisc.position.set(1.6, 2.6, -16);
  group.add(sunDisc);

  return {
    group,
    interactiveMeshes: [],
    update: (timeSec, motionEnabled) => {
      if (motionEnabled) {
        sunDisc.position.y = 2.6 + Math.sin(timeSec * 0.4) * 0.08;
      }
    }
  };
}
