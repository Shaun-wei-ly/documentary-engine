/* ==================================================================
   graphics-sci.js — 科研可视化风格图元
   参考：带电黑洞波前动画 / 三体问题粒子动画

   共同画风：深蓝灰背景 + 极细线 + 发光体 + 虚线扩散波前 + 长拖尾
   ================================================================== */
'use strict';

/** 极坐标网格：同心圆 + 放射线（三体那片背景的底盘） */
registerKind('polar_grid', (ctx, local, p) => {
  const cx = (p.cx == null ? 0.5 : p.cx) * W;
  const cy = (p.cy == null ? 0.5 : p.cy) * H;
  const rings = p.rings || 22;
  const spokes = p.spokes || 36;
  const rMax = (p.rMax == null ? 0.75 : p.rMax) * Math.max(W, H);
  const alpha = p.alpha == null ? 0.055 : p.alpha;
  const grow = easeOut(clamp01(local / (p.rise || 2.0)));

  ctx.strokeStyle = 'rgba(150,180,225,' + alpha.toFixed(3) + ')';
  ctx.lineWidth = 1;
  for (let i = 1; i <= rings; i++) {
    const r = (i / rings) * rMax * grow;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(150,180,225,' + (alpha * 0.55).toFixed(3) + ')';
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * rMax * grow, cy + Math.sin(a) * rMax * grow);
    ctx.stroke();
  }
});

/** 虚线扩散波前：从若干中心不断涌出的同心圆（黑洞那片的电磁/引力波） */
registerKind('wavefronts', (ctx, local, p) => {
  const srcs = p.sources || [{ x: 0.5, y: 0.5 }];
  const color = p.color || '110,150,220';
  const count = p.count || 9;          // 同时存在的波前数
  const speed = p.speed == null ? 0.16 : p.speed;   // 每秒扩张（相对屏幕高）
  const maxR = (p.maxR == null ? 0.75 : p.maxR) * Math.max(W, H);
  const dash = p.dash == null ? [7, 9] : p.dash;
  const width = p.width == null ? 1.1 : p.width;
  const phase0 = p.phase || 0;

  for (const s of srcs) {
    const cx = s.x * W, cy = s.y * H;
    for (let i = 0; i < count; i++) {
      const t = (local * speed + i / count + phase0) % 1;
      const r = t * maxR;
      if (r < 2) continue;
      const a = (1 - t) * (p.alpha == null ? 0.55 : p.alpha);
      ctx.strokeStyle = 'rgba(' + color + ',' + a.toFixed(3) + ')';
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.setLineDash([]);
});

/** 发光天体 + 椭圆轨道 + 长拖尾（三体那片的主体） */
registerKind('orbit_bodies', (ctx, local, p) => {
  const bodies = p.bodies || [
    { a: 0.10, b: 0.06, w: 0.55, ph: 0, color: '255,236,205', r: 15, trail: '255,220,170' },
    { a: 0.06, b: 0.04, w: 0.9, ph: 2.1, color: '226,176,96', r: 11, trail: '226,176,96' },
    { a: 0.14, b: 0.09, w: 0.35, ph: 4.0, color: '236,120,80', r: 9, trail: '236,120,80' },
  ];
  const cx = (p.cx == null ? 0.5 : p.cx) * W;
  const cy = (p.cy == null ? 0.5 : p.cy) * H;
  const scale = (p.scale == null ? 1 : p.scale) * Math.min(W, H);
  const trailSec = p.trailSec == null ? 2.4 : p.trailSec;
  const rise = easeOut(clamp01(local / (p.rise || 1.0)));

  const pos = (b, t) => {
    const ang = b.w * t + (b.ph || 0);
    return [cx + Math.cos(ang) * b.a * scale * rise,
            cy + Math.sin(ang) * b.b * scale * rise];
  };

  // 轨迹线（多圈，很淡）
  if (p.showOrbits !== false) {
    ctx.lineWidth = 1;
    for (const b of bodies) {
      ctx.strokeStyle = 'rgba(' + (b.trail || b.color) + ',0.13)';
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const [x, y] = pos(b, (i / 90) * Math.PI * 2 / Math.max(0.05, b.w));
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  }

  // 拖尾（按等时间采样，越旧越淡）
  for (const b of bodies) {
    const steps = 40;
    for (let i = 0; i < steps; i++) {
      const tt = local - (i / steps) * trailSec;
      if (tt < 0) continue;
      const [x, y] = pos(b, tt);
      const a = (1 - i / steps) * 0.5;
      ctx.fillStyle = 'rgba(' + (b.trail || b.color) + ',' + a.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(x, y, 1.4 + b.r * 0.06, 0, 7);
      ctx.fill();
    }
  }

  // 天体本体：核心 + 两圈光晕
  for (const b of bodies) {
    const [x, y] = pos(b, local);
    const rad = b.r * (p.sizeMul || 1);
    let g = ctx.createRadialGradient(x, y, 0, x, y, rad * 4.2);
    g.addColorStop(0, 'rgba(' + b.color + ',0.85)');
    g.addColorStop(0.35, 'rgba(' + b.color + ',0.18)');
    g.addColorStop(1, 'rgba(' + b.color + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, rad * 4.2, 0, 7); ctx.fill();

    g = ctx.createRadialGradient(x - rad * 0.3, y - rad * 0.3, 0, x, y, rad);
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.55, 'rgba(' + b.color + ',1)');
    g.addColorStop(1, 'rgba(' + b.color + ',0.75)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
  }
});

/** 黑洞：纯黑圆盘 + 一圈白色细环 + 背后宽光晕 */
registerKind('black_hole', (ctx, local, p) => {
  const cx = (p.x == null ? 0.5 : p.x) * W;
  const cy = (p.y == null ? 0.5 : p.y) * H;
  const r = (p.r || 0.06) * Math.min(W, H);
  const pulse = 1 + 0.02 * Math.sin(local * 1.7);

  // 背后光晕
  const g = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 6);
  g.addColorStop(0, 'rgba(190,210,245,0.30)');
  g.addColorStop(0.4, 'rgba(120,160,220,0.10)');
  g.addColorStop(1, 'rgba(80,120,200,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r * 6, 0, 7); ctx.fill();

  // 黑盘
  ctx.fillStyle = '#04060a';
  ctx.beginPath(); ctx.arc(cx, cy, r * pulse, 0, 7); ctx.fill();
  // 细环
  ctx.strokeStyle = 'rgba(225,235,255,0.85)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(cx, cy, r * pulse, 0, 7); ctx.stroke();
});

/** 图例：左上角的符号 + 说明（科研图必备） */
registerKind('legend', (ctx, local, p) => {
  const items = p.items || [
    { sym: '◎', text: 'light (electromagnetic waves)', color: '150,190,240' },
    { sym: '⊕', text: 'gravitational waves', color: '226,176,120' },
  ];
  const x = (p.x == null ? 0.05 : p.x) * W;
  const y = (p.y == null ? 0.06 : p.y) * H;
  const gap = p.gap || 26;
  ctx.font = '15px "Noto Serif SC", serif';
  ctx.textAlign = 'left';
  items.forEach((it, i) => {
    const yy = y + i * gap;
    ctx.fillStyle = 'rgba(' + (it.color || '200,210,225') + ',0.9)';
    ctx.fillText(it.sym, x, yy);
    ctx.fillStyle = 'rgba(205,214,228,0.72)';
    ctx.fillText(it.text, x + 22, yy);
  });
});

/** 等式：居中的数学排版（用衬线体近似 LaTeX 观感） */
registerKind('formula', (ctx, local, p) => {
  const text = p.text || 'F = -G Σ m(r-r)/|r-r|³';
  const x = (p.x == null ? 0.5 : p.x) * W;
  const y = (p.y == null ? 0.16 : p.y) * H;
  const size = p.size || 34;
  const rise = easeOut(clamp01((local - (p.delay || 0)) / 0.8));
  if (rise <= 0) return;
  ctx.save();
  ctx.globalAlpha = rise;
  ctx.textAlign = 'center';
  ctx.fillStyle = p.color || 'rgba(238,230,210,0.95)';
  const style = (p.italic === false ? '' : 'italic ') + size + 'px "Times New Roman", "Noto Serif SC", serif';
  ctx.font = style;
  const spacing = p.spacing || 0;
  if (!spacing) {
    ctx.fillText(text, x, y);
  } else {
    // 逐字绘制以实现字距（标题用）
    const chars = [...text];
    const widths = chars.map(c => ctx.measureText(c).width + spacing);
    const total = widths.reduce((a, b) => a + b, 0) - spacing;
    let cx = x - total / 2;
    ctx.textAlign = 'left';
    chars.forEach((c, i) => { ctx.fillText(c, cx, y); cx += widths[i]; });
  }
  ctx.restore();
});
