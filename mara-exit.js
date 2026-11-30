import { maraEntry } from './mara-entry.js';

const unit = value => Math.max(0, Math.min(value, 1));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (value, from, to) => {
  const t = unit((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

function vine(ctx, anchor, hand, end, progress, height) {
  const alpha = ease(progress, .06, .23) * (1 - ease(progress, .80, 1));
  if (!alpha) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const shade = ctx.createLinearGradient(0, 0, 0, height);
  shade.addColorStop(0, '#181d1b');
  shade.addColorStop(.30, '#73764b');
  shade.addColorStop(.68, '#6a6948');
  shade.addColorStop(1, '#3b4636');
  const curve = offset => {
    ctx.beginPath();
    ctx.moveTo(anchor + offset, -20);
    ctx.bezierCurveTo(anchor - 20 + offset, hand.y * .31, hand.x + 19 + offset, hand.y * .72, hand.x + offset, hand.y);
    ctx.quadraticCurveTo(hand.x - 11 + offset, (hand.y + end.y) * .51, end.x + offset, end.y);
  };
  const width = Math.max(4, height * .010);
  for (const [offset, stroke, size] of [[0, '#19241dc7', width * 1.55], [0, shade, width], [-1.8, '#b2a47996', width * .24]]) {
    curve(offset);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = size;
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    const t = (i + 1) / 7;
    const u = 1 - t;
    const x = u ** 3 * anchor + 3 * u ** 2 * t * (anchor - 20) + 3 * u * t ** 2 * (hand.x + 19) + t ** 3 * hand.x;
    const y = -20 * u ** 3 + hand.y * (3 * u ** 2 * t * .31 + 3 * u * t ** 2 * .72 + t ** 3);
    const side = i % 2 ? 1 : -1;
    const leaf = 19 + 10 * Math.sin(i * 2.1 + 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + leaf * .75 * side, y - 18, x + leaf * side, y - 14);
    ctx.quadraticCurveTo(x + leaf * .9 * side, y + 1, x, y);
    ctx.fillStyle = i % 2 ? '#6e7251' : '#485a43';
    ctx.fill();
  }
  ctx.restore();
}

export function createDescent(stage, chapter, visual, fit) {
  const project = stage.closest('.mara-section');
  const overlay = document.createElement('canvas');
  const ctx = overlay.getContext('2d');
  overlay.className = 'mara-entry';
  overlay.setAttribute('aria-hidden', 'true');
  let descent;

  function clear(rewind = false) {
    descent?.capture.restore(rewind);
    descent = undefined;
    delete stage.dataset.exit;
    project.style.removeProperty('--mara-descent');
    chapter.style.removeProperty('--mara-descent');
    overlay.remove();
  }

  function draw(live, now, schedule) {
    if (!ctx || !live || !maraEntry.game || maraEntry.active) return false;
    const ceiling = document.querySelector('.site-header').offsetHeight;
    const { width, height, top, bottom } = stage.getBoundingClientRect();
    const chapterTop = chapter.getBoundingClientRect().top;
    const start = ceiling + height * .89;
    // Scroll offsets can land a fraction of a pixel before the sticky header.
    const remaining = chapterTop - ceiling;
    const progress = remaining <= 1 ? 1 : unit((start - bottom) / Math.max(1, start + remaining - bottom));
    if (chapterTop < ceiling - height * .54) {
      if (descent) clear();
      return false;
    }
    if (!descent) {
      if (progress === 0 || progress > .32) return false;
      const capture = maraEntry.game.take();
      if (!capture) return false;
      descent = {
        capture,
        originX: capture.pose.x * width,
        originY: capture.pose.y * height + top - ceiling,
        actor: live.lianaTraveler(capture.pose.facing),
        beginning: progress,
        shown: 0,
      };
      document.body.append(overlay);
    }
    const target = unit((progress - descent.beginning) / (1 - descent.beginning));
    const dt = Math.min(64, now - (descent.time ?? now - 16));
    descent.time = now;
    const p = Math.abs(target - descent.shown) < .004 ? target : mix(descent.shown, target, 1 - Math.exp(-dt / 58));
    descent.shown = p;
    if (p === 1 || (p === 0 && progress === 0)) {
      clear(p === 0);
      return false;
    }
    if (p !== target) schedule();
    stage.dataset.exit = p.toFixed(3);
    project.style.setProperty('--mara-descent', ease(p, .26, .55));
    chapter.style.setProperty('--mara-descent', '1');
    const density = Math.min(devicePixelRatio, 1.3);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (overlay.width !== pixelWidth || overlay.height !== pixelHeight) {
      overlay.width = pixelWidth;
      overlay.height = pixelHeight;
    }
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(maraEntry.game.canvas, 0, top - ceiling, width, height);
    ctx.fillStyle = '#101216';
    ctx.globalAlpha = ease(p, .05, .74);
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;

    const bounds = visual.getBoundingClientRect();
    const arrival = ease(p, .36, 1);
    const rect = fit(bounds, mix(1.17, 1, arrival));
    rect.x += bounds.left;
    rect.y += bounds.top - Math.max(0, chapterTop - ceiling) - ceiling + height * .19 * (1 - arrival);
    const platformWidth = Math.max(1, Math.round(Math.min(bounds.width * density, width < 760 ? 540 : 980)));
    const showMara = p >= .969;
    if (descent.platform?.width !== platformWidth || descent.showMara !== showMara) {
      const model = live.draw({ width: platformWidth, orbit: .12, enamel: .20, photo: 0, hideActor: !showMara });
      if (!model) {
        clear();
        return false;
      }
      const platform = descent.platform ?? document.createElement('canvas');
      platform.width = model.width;
      platform.height = model.height;
      platform.getContext('2d').drawImage(model, 0, 0);
      descent.platform = platform;
      descent.landing = live.framing();
      descent.showMara = showMara;
    }
    const { platform, landing } = descent;
    const end = { x: rect.x + landing.x * rect.w, y: rect.y + landing.y * rect.h };
    ctx.globalAlpha = ease(p, .22, .79);
    ctx.drawImage(platform, rect.x, rect.y, rect.w, rect.h);
    ctx.globalAlpha = 1;
    if (showMara) return true;

    const { originX, capture } = descent;
    const originY = mix(Math.max(descent.originY, capture.pose.y * height + top - ceiling), descent.originY, ease(p, 0, .24));
    const leap = ease(p, 0, .32);
    const slide = ease(p, .31, .77);
    const step = ease(p, .77, .97);
    const reach = Math.max(width * .23, Math.min(width * .76, originX + width * .17 * capture.pose.facing));
    const catchY = Math.max(height * .27, Math.min(originY - height * .055, end.y - height * .24));
    const sway = Math.sin(slide * Math.PI * 1.8) * width * .044;
    const x = mix(mix(originX, reach, leap) + sway + (end.x - reach) * .55 * slide, end.x, step);
    const y = mix(mix(originY, catchY, leap) - height * .10 * Math.sin(Math.PI * leap) + Math.max(height * .20, end.y - catchY - height * .105) * slide, end.y, step);
    const actor = descent.actor(p);
    const size = mix(capture.pose.height * height, landing.height * rect.h, ease(p, .22, .89)) / actor.height;
    const actorX = x - actor.x * size;
    const actorY = y - actor.y * size;
    const hand = { x: actorX + actor.handX * size, y: actorY + actor.handY * size };
    const grip = ease(p, .23, .33) * (1 - ease(p, .77, .94));
    const restY = mix(catchY - height * .13, end.y - height * .16, slide);
    const attachment = { x: mix(reach + (end.x - reach) * slide * .40, hand.x, grip), y: Math.max(24, mix(restY, hand.y, grip)) };
    const tail = { x: attachment.x + width * .045, y: Math.min(height * 1.1, attachment.y + height * .44) };
    vine(ctx, reach + width * .10, attachment, tail, p, height);
    ctx.drawImage(actor.surface, actorX, actorY, size, size);
    return true;
  }

  return { draw, clear };
}
