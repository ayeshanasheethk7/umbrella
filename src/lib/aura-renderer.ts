export interface AuroraNode {
  x: number;
  y: number;
  rate: number;
  radius: number;
  offsetX: number;
  offsetY: number;
  rgb: [number, number, number];
  alpha: number;
}

export interface AuraRenderInput {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dt: number;
  t: number;
  isMobile: boolean;
  surfaceScale: number;
  ctaBlend: number;
  calmBlend: number;
  smoothAimX: number;
  smoothAimY: number;
  pointerSpeed: number;
  auroraNodes: AuroraNode[];
  tileSize: number;
  cols: number;
  rows: number;
  tileGlow: Float32Array;
}

export function dampValue(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

export function createInitialAuroraNodes(): AuroraNode[] {
  return [
    { x: 0.76, y: 0.48, rate: 2.3, radius: 0.5, offsetX: 0.06, offsetY: 0.04, rgb: [37, 99, 235], alpha: 0.27 },
    { x: 0.62, y: 0.64, rate: 3.6, radius: 0.44, offsetX: -0.05, offsetY: -0.04, rgb: [119, 173, 232], alpha: 0.36 },
    { x: 0.84, y: 0.28, rate: 1.45, radius: 0.4, offsetX: 0.02, offsetY: 0.08, rgb: [188, 217, 245], alpha: 0.46 },
  ];
}

/**
 * Renders the 4 Aurora Nexus layers: Magnetic Aurora, Prismatic Glass Refraction,
 * Quantum Frost with exponential pixel afterglow, and Localised Gravitational Field + Digital Silk.
 */
export function drawAuroraNexusFrame(input: AuraRenderInput): { px: number; py: number } {
  const {
    ctx,
    width,
    height,
    dt,
    t,
    isMobile,
    surfaceScale,
    ctaBlend,
    calmBlend,
    smoothAimX,
    smoothAimY,
    pointerSpeed,
    auroraNodes,
    tileSize,
    cols,
    rows,
    tileGlow,
  } = input;

  ctx.clearRect(0, 0, width, height);

  // 1. Magnetic Aurora layers
  const auroraBoost = 1 + ctaBlend * 0.16 + calmBlend * 0.08;
  const spread = 1 - (ctaBlend * 0.55 + calmBlend * 0.45);
  for (let i = 0; i < auroraNodes.length; i++) {
    const node = auroraNodes[i]!;
    node.x = dampValue(node.x, smoothAimX + node.offsetX * spread, node.rate, dt);
    node.y = dampValue(node.y, smoothAimY + node.offsetY * spread, node.rate, dt);

    const cx = node.x * width;
    const cy = node.y * height;
    const rad = Math.max(width, height) * node.radius * (1 - calmBlend * 0.14);
    const a = node.alpha * surfaceScale * auroraBoost;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    grad.addColorStop(0, `rgba(${node.rgb[0]}, ${node.rgb[1]}, ${node.rgb[2]}, ${a.toFixed(3)})`);
    grad.addColorStop(0.55, `rgba(${node.rgb[0]}, ${node.rgb[1]}, ${node.rgb[2]}, ${(a * 0.34).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(248, 251, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  const px = auroraNodes[1]!.x * width;
  const py = auroraNodes[1]!.y * height;

  // 2. Prismatic Glass Refraction diagonal sheen
  const prismX = width * (0.28 + auroraNodes[0]!.x * 0.44);
  const prismY = height * (0.18 + auroraNodes[0]!.y * 0.44);
  const prismGrad = ctx.createLinearGradient(
    prismX - width * 0.32,
    prismY - height * 0.24,
    prismX + width * 0.32,
    prismY + height * 0.24
  );
  const glassAlpha = 0.22 * surfaceScale * (1 - calmBlend * 0.35);
  prismGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
  prismGrad.addColorStop(0.46, `rgba(255, 255, 255, ${glassAlpha.toFixed(3)})`);
  prismGrad.addColorStop(0.52, `rgba(188, 217, 245, ${(glassAlpha * 0.72).toFixed(3)})`);
  prismGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = prismGrad;
  ctx.fillRect(0, 0, width, height);

  // 3. Quantum Frost QR micro-tiles with pixel afterglow
  if (!isMobile) {
    const decay = Math.exp(-2.6 * dt);
    const radius = 270;
    const innerSize = tileSize - 6;

    for (let r = 0; r < rows; r++) {
      const gy = r * tileSize;
      const inYEdge = gy < height * 0.38 || gy > height * 0.62;
      for (let c = 0; c < cols; c++) {
        const gx = c * tileSize;
        const idx = r * cols + c;
        const prev = tileGlow[idx]! * decay;
        const inCorner = (gx > width * 0.6 || gx < width * 0.24) && inYEdge;
        const dist = Math.hypot(gx + tileSize * 0.5 - px, gy + tileSize * 0.5 - py);

        let excite = 0;
        if (dist < radius) {
          const falloff = 1 - dist / radius;
          excite = falloff * falloff * (inCorner ? 1.0 : 0.42);
        }

        const nextVal = Math.max(prev, excite);
        tileGlow[idx] = nextVal < 0.004 ? 0 : nextVal;

        if (nextVal > 0.015) {
          const alpha = nextVal * 0.115 * surfaceScale * (1 - calmBlend * 0.25);
          ctx.fillStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.roundRect(gx + 3, gy + 3, innerSize, innerSize, 4);
          ctx.fill();
        }
      }
    }
  }

  // 4. Localised Gravitational Field + Digital Silk Contours
  const calmFactor = 1 - calmBlend * 0.62;
  const lineCount = isMobile ? 9 : 15;
  const stepX = isMobile ? 36 : 24;
  const pullRadius = isMobile ? 210 : 300;

  for (let i = 0; i < lineCount; i++) {
    ctx.beginPath();
    const baseY = (height / (lineCount + 1)) * (i + 1);
    for (let x = 0; x <= width; x += stepX) {
      const wave = Math.sin(x * 0.0038 + t * 1.35 + i * 0.36) * 13 * calmFactor;
      const dx = x - px;
      const dy = baseY - py;
      const dist = Math.hypot(dx, dy);
      let pull = 0;
      if (dist < pullRadius) {
        const norm = 1 - dist / pullRadius;
        const smoothPull = norm * norm * (3 - 2 * norm);
        pull = smoothPull * (dy >= 0 ? 38 : -38) * calmFactor;
      }
      const y = baseY + wave + pull;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    const lineAlpha = (i % 2 === 0 ? 0.22 : 0.1) * surfaceScale * (1 + pointerSpeed * 0.15);
    ctx.strokeStyle =
      i % 2 === 0
        ? `rgba(119, 173, 232, ${lineAlpha.toFixed(3)})`
        : `rgba(29, 78, 216, ${lineAlpha.toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Subtle localised vertical gravitational gridlines near cursor
  if (!isMobile) {
    const gridPitch = 48;
    const startCol = Math.max(0, Math.floor((px - 220) / gridPitch));
    const endCol = Math.min(Math.ceil(width / gridPitch), Math.ceil((px + 220) / gridPitch));
    for (let col = startCol; col <= endCol; col++) {
      const baseX = col * gridPitch;
      const dx = baseX - px;
      const distX = Math.abs(dx);
      if (distX > 220) continue;
      const colAlpha = (1 - distX / 220) * 0.075 * surfaceScale * calmFactor;
      ctx.beginPath();
      const minY = Math.max(0, py - 220);
      const maxY = Math.min(height, py + 220);
      for (let y = minY; y <= maxY; y += 20) {
        const d = Math.hypot(baseX - px, y - py);
        const bend = d < 220 ? Math.pow(1 - d / 220, 2) * (dx >= 0 ? 12 : -12) * calmFactor : 0;
        if (y === minY) ctx.moveTo(baseX + bend, y);
        else ctx.lineTo(baseX + bend, y);
      }
      ctx.strokeStyle = `rgba(29, 78, 216, ${colAlpha.toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }

  return { px, py };
}
