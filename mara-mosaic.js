const columns = 44;
const rows = 28;
const between = (x, start, end) => Math.min(1, Math.max(0, (x - start) / (end - start)));
const ease = x => x * x * (3 - 2 * x);

export function sampleMosaic(source, aspect) {
  const sourceWidth = source.naturalWidth || source.width;
  const sourceHeight = source.naturalHeight || source.height;
  const frame = document.createElement('canvas');
  frame.width = sourceWidth;
  frame.height = Math.round(frame.width / aspect);
  const picture = frame.getContext('2d');
  const width = Math.min(frame.width, frame.height * sourceWidth / sourceHeight);
  const height = width * sourceHeight / sourceWidth;
  picture.fillStyle = '#22222a';
  picture.fillRect(0, 0, frame.width, frame.height);
  picture.drawImage(source, (frame.width - width) / 2, (frame.height - height) / 2, width, height);

  const sample = document.createElement('canvas');
  sample.width = columns;
  sample.height = rows;
  const sampler = sample.getContext('2d');
  sampler.imageSmoothingQuality = 'high';
  sampler.drawImage(frame, 0, 0, columns, rows);
  const pixels = sampler.getImageData(0, 0, columns, rows).data;
  const colors = [];
  for (let i = 0; i < pixels.length; i += 4) {
    colors.push([pixels[i], pixels[i + 1], pixels[i + 2]]);
  }

  const tiles = [];
  const addTile = (x, y, size, samples) => {
    const rgb = samples[0].map((_, channel) => Math.round(samples.reduce((sum, color) => sum + color[channel], 0) / samples.length));
    tiles.push({ x, y, size, color: `rgb(${rgb.join(' ')})` });
  };
  for (let y = 0; y < rows; y += 2) {
    for (let x = 0; x < columns; x += 2) {
      const i = y * columns + x;
      const samples = [colors[i], colors[i + 1], colors[i + columns], colors[i + columns + 1]];
      const contrast = Math.max(...samples.flatMap(color => color.map((value, channel) => Math.abs(value - samples[0][channel]))));
      if (contrast < 19) {
        addTile(x, y, 2, samples);
      } else {
        samples.forEach((color, index) => addTile(x + index % 2, y + Math.floor(index / 2), 1, [color]));
      }
    }
  }
  return { frame, tiles };
}

export function drawMosaic(ctx, { frame, tiles }, rect, progress, seam = .095) {
  ctx.save();
  ctx.translate(rect.x, rect.y);
  ctx.fillStyle = '#1e1d24';
  ctx.fillRect(0, 0, rect.w, rect.h);

  const cell = rect.w / columns;
  const tileHeight = rect.h / rows;
  const sourceWidth = frame.width / columns;
  const sourceHeight = frame.height / rows;
  const raised = [];
  function paintTile(tile, phase, lift) {
    const settle = ease(between(phase, .18, .82));
    const gap = cell * seam * settle;
    const baseY = tile.y * tileHeight + gap * .5;
    const x = tile.x * cell + gap * .5 + cell * .24 * lift * Math.sin(tile.y * .47);
    const y = baseY - tileHeight * .83 * lift;
    const w = cell * tile.size - gap;
    const h = tileHeight * tile.size - gap;

    if (lift) {
      ctx.fillStyle = `rgb(10 10 15 / ${.42 * lift})`;
      ctx.fillRect(x + cell * .11 * lift, baseY + tileHeight * .12, w, h);
    }
    if (settle < 1) {
      ctx.drawImage(frame, tile.x * sourceWidth, tile.y * sourceHeight, tile.size * sourceWidth, tile.size * sourceHeight, x, y, w, h);
    }
    if (settle > 0) {
      ctx.globalAlpha = settle;
      ctx.fillStyle = tile.color;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = `rgb(255 235 219 / ${.13 + .32 * lift})`;
      ctx.fillRect(x, y, w, Math.max(.4, gap * .8));
      ctx.fillStyle = 'rgb(0 0 0 / .26)';
      ctx.fillRect(x, y + h - gap, w, gap);
      ctx.globalAlpha = 1;
    }
  }
  for (const tile of tiles) {
    const row = tile.y / rows;
    const delay = .56 * (.73 * tile.x / columns + .27 * row) + .037 * Math.sin(row * Math.PI * 2);
    const phase = between(progress, delay, delay + .39);
    const lift = phase > 0 && phase < 1 ? Math.sin(Math.PI * phase) ** 2 : 0;
    if (lift > .005) raised.push({ tile, phase, lift });
    else paintTile(tile, phase, 0);
  }
  for (const { tile, phase, lift } of raised) paintTile(tile, phase, lift);
  ctx.restore();
}
