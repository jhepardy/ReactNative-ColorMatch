import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const root = process.cwd();
const outDir = path.join(root, 'assets', 'branding');

const palette = {
  cream: '#F7F5F1',
  ink: '#121722',
  slate: '#2B3444',
  coral: '#D97066',
  amber: '#D5A63B',
  teal: '#2D9E93',
  sky: '#7FA8F6',
};

function hexToRgb(hex) {
  const normalized = hex.replace('#', '');
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
}

function setPixel(png, x, y, color, alpha = 255) {
  if (x < 0 || y < 0 || x >= png.width || y >= png.height) {
    return;
  }

  const index = (png.width * y + x) * 4;
  const rgb = hexToRgb(color);
  png.data[index] = rgb.r;
  png.data[index + 1] = rgb.g;
  png.data[index + 2] = rgb.b;
  png.data[index + 3] = alpha;
}

function fillRect(png, x, y, width, height, color, alpha = 255) {
  for (let py = y; py < y + height; py += 1) {
    for (let px = x; px < x + width; px += 1) {
      setPixel(png, px, py, color, alpha);
    }
  }
}

function fillRoundedRect(png, x, y, width, height, radius, color, alpha = 255) {
  for (let py = y; py < y + height; py += 1) {
    for (let px = x; px < x + width; px += 1) {
      const dx =
        px < x + radius
          ? x + radius - px
          : px > x + width - radius - 1
            ? px - (x + width - radius - 1)
            : 0;
      const dy =
        py < y + radius
          ? y + radius - py
          : py > y + height - radius - 1
            ? py - (y + height - radius - 1)
            : 0;

      if (dx === 0 || dy === 0 || dx * dx + dy * dy <= radius * radius) {
        setPixel(png, px, py, color, alpha);
      }
    }
  }
}

function fillCircle(png, centerX, centerY, radius, color, alpha = 255) {
  const radiusSquared = radius * radius;

  for (let py = centerY - radius; py <= centerY + radius; py += 1) {
    for (let px = centerX - radius; px <= centerX + radius; px += 1) {
      const dx = px - centerX;
      const dy = py - centerY;
      if (dx * dx + dy * dy <= radiusSquared) {
        setPixel(png, px, py, color, alpha);
      }
    }
  }
}

function fillVerticalGradient(png, topColor, bottomColor) {
  const top = hexToRgb(topColor);
  const bottom = hexToRgb(bottomColor);

  for (let y = 0; y < png.height; y += 1) {
    const ratio = y / Math.max(png.height - 1, 1);
    const r = Math.round(top.r + (bottom.r - top.r) * ratio);
    const g = Math.round(top.g + (bottom.g - top.g) * ratio);
    const b = Math.round(top.b + (bottom.b - top.b) * ratio);

    for (let x = 0; x < png.width; x += 1) {
      const index = (png.width * y + x) * 4;
      png.data[index] = r;
      png.data[index + 1] = g;
      png.data[index + 2] = b;
      png.data[index + 3] = 255;
    }
  }
}

function drawBrandMark(png, centerX, centerY, scale = 1) {
  fillCircle(png, centerX, centerY, Math.round(178 * scale), palette.ink, 28);
  fillRoundedRect(
    png,
    Math.round(centerX - 166 * scale),
    Math.round(centerY - 166 * scale),
    Math.round(332 * scale),
    Math.round(332 * scale),
    Math.round(82 * scale),
    palette.ink,
  );

  const swatchWidth = Math.round(48 * scale);
  const swatchHeight = Math.round(212 * scale);
  const swatchRadius = Math.round(24 * scale);
  const gap = Math.round(16 * scale);
  const startX = Math.round(centerX - (swatchWidth * 4 + gap * 3) / 2);
  const topY = Math.round(centerY - swatchHeight / 2);

  [palette.coral, palette.amber, palette.teal, palette.sky].forEach(
    (color, index) => {
      fillRoundedRect(
        png,
        startX + index * (swatchWidth + gap),
        topY,
        swatchWidth,
        swatchHeight,
        swatchRadius,
        color,
      );
    },
  );

  fillRoundedRect(
    png,
    Math.round(centerX - 112 * scale),
    Math.round(centerY + 122 * scale),
    Math.round(224 * scale),
    Math.round(22 * scale),
    Math.round(11 * scale),
    palette.cream,
    178,
  );
}

function writePng(filename, width, height, painter) {
  const png = new PNG({ width, height });
  painter(png);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, filename), PNG.sync.write(png));
}

writePng('icon.png', 1024, 1024, (png) => {
  fillVerticalGradient(png, palette.cream, '#EDE7DC');
  drawBrandMark(png, 512, 470, 1.45);
  fillRoundedRect(png, 238, 808, 548, 60, 30, palette.ink);
  fillRoundedRect(png, 254, 824, 172, 28, 14, palette.coral);
  fillRoundedRect(png, 434, 824, 172, 28, 14, palette.amber);
  fillRoundedRect(png, 614, 824, 156, 28, 14, palette.teal);
});

writePng('adaptive-icon-foreground.png', 1024, 1024, (png) => {
  fillRect(png, 0, 0, png.width, png.height, '#000000', 0);
  drawBrandMark(png, 512, 500, 1.32);
});

writePng('splash.png', 1242, 2436, (png) => {
  fillVerticalGradient(png, palette.cream, '#EFEAE1');
  fillCircle(png, 260, 360, 230, palette.coral, 28);
  fillCircle(png, 980, 2020, 250, palette.sky, 24);
  drawBrandMark(png, 621, 1080, 1.72);
  fillRoundedRect(png, 361, 1600, 520, 22, 11, palette.ink, 48);
});
