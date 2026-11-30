"use client";

import * as THREE from "three";

export interface ArchitecturalTextures {
  concreteMap: THREE.CanvasTexture;
  concreteBump: THREE.CanvasTexture;
  travertineMap: THREE.CanvasTexture;
  woodMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * Generates seamless procedural architectural textures (board-formed concrete,
 * honed Roman travertine, and quarter-sawn walnut timber) without external network assets.
 */
export function createArchitecturalTextures(): ArchitecturalTextures {
  // 1. Board-formed concrete albedo + bump
  const concreteCanvas = createCanvas(512, 512);
  const cCtx = concreteCanvas.getContext("2d")!;
  cCtx.fillStyle = "#b8b3aa";
  cCtx.fillRect(0, 0, 512, 512);

  const plankHeight = 32;
  for (let y = 0; y < 512; y += plankHeight) {
    const shade = 172 + ((y * 7) % 16) - 8;
    cCtx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 10})`;
    cCtx.fillRect(0, y, 512, plankHeight - 1);
    cCtx.fillStyle = "rgba(58, 55, 50, 0.25)";
    cCtx.fillRect(0, y + plankHeight - 1, 512, 1);

    // Subtle timber grain imprint
    for (let g = 0; g < 6; g++) {
      cCtx.strokeStyle = `rgba(90, 86, 78, ${0.06 + (g % 3) * 0.03})`;
      cCtx.beginPath();
      const gy = y + 4 + g * 4;
      cCtx.moveTo(0, gy);
      cCtx.bezierCurveTo(170, gy + ((g % 2) ? 2 : -2), 340, gy - ((g % 2) ? 2 : -2), 512, gy);
      cCtx.stroke();
    }
  }
  // Formwork tie holes
  cCtx.fillStyle = "rgba(62, 59, 54, 0.45)";
  for (let y = 48; y < 512; y += 128) {
    for (let x = 64; x < 512; x += 128) {
      cCtx.beginPath();
      cCtx.arc(x, y, 3, 0, Math.PI * 2);
      cCtx.fill();
    }
  }

  const concreteBumpCanvas = createCanvas(512, 512);
  const cbCtx = concreteBumpCanvas.getContext("2d")!;
  cbCtx.drawImage(concreteCanvas, 0, 0);

  // 2. Honed travertine texture
  const travCanvas = createCanvas(512, 512);
  const tCtx = travCanvas.getContext("2d")!;
  tCtx.fillStyle = "#dfd7ca";
  tCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    const y = (i * 5.7) % 512;
    tCtx.fillStyle = i % 2 === 0 ? "rgba(182, 169, 149, 0.24)" : "rgba(246, 242, 236, 0.3)";
    tCtx.fillRect(0, y, 512, 1.5 + (i % 3));
  }
  // Subtle slab joints
  tCtx.strokeStyle = "rgba(130, 121, 108, 0.28)";
  tCtx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 128) {
    tCtx.beginPath();
    tCtx.moveTo(x, 0);
    tCtx.lineTo(x, 512);
    tCtx.stroke();
  }
  for (let y = 0; y <= 512; y += 128) {
    tCtx.beginPath();
    tCtx.moveTo(0, y);
    tCtx.lineTo(512, y);
    tCtx.stroke();
  }

  // 3. Walnut architectural timber
  const woodCanvas = createCanvas(256, 256);
  const wCtx = woodCanvas.getContext("2d")!;
  wCtx.fillStyle = "#6c4e36";
  wCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) {
    wCtx.fillStyle = y % 12 === 0 ? "rgba(42, 28, 18, 0.3)" : "rgba(138, 104, 74, 0.18)";
    wCtx.fillRect(0, y, 256, 3);
  }

  const configure = (canvas: HTMLCanvasElement, repeatX: number, repeatY: number, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  const concreteMap = configure(concreteCanvas, 2, 1.5, true);
  const concreteBump = configure(concreteBumpCanvas, 2, 1.5, false);
  const travertineMap = configure(travCanvas, 3, 3, true);
  const woodMap = configure(woodCanvas, 2, 2, true);

  return {
    concreteMap,
    concreteBump,
    travertineMap,
    woodMap,
    dispose: () => {
      concreteMap.dispose();
      concreteBump.dispose();
      travertineMap.dispose();
      woodMap.dispose();
    },
  };
}
