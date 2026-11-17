const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

function createSvg(size) {
  return Buffer.from(`
<svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="112" fill="#0F2557" />
  <circle cx="256" cy="256" r="200" fill="#FFFFFF" />
  <!-- Outer Navy Ring -->
  <circle cx="256" cy="256" r="170" stroke="#0F2557" stroke-width="44" fill="none" />
  <!-- Inner Target Red Ring -->
  <circle cx="256" cy="256" r="96" stroke="#DC2626" stroke-width="36" fill="none" />
  <!-- Center Bullseye Dot -->
  <circle cx="256" cy="256" r="36" fill="#DC2626" />
</svg>
  `);
}

async function generate() {
  await sharp(createSvg(192)).resize(192, 192).png().toFile(path.join(iconsDir, 'icon-192.png'));
  await sharp(createSvg(512)).resize(512, 512).png().toFile(path.join(iconsDir, 'icon-512.png'));
  await sharp(createSvg(180)).resize(180, 180).png().toFile(path.join(__dirname, '..', 'public', 'apple-touch-icon.png'));

  // Maskable icon with safe margins
  const maskableSvg = Buffer.from(`
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#0F2557" />
  <circle cx="256" cy="256" r="160" fill="#FFFFFF" />
  <circle cx="256" cy="256" r="136" stroke="#0F2557" stroke-width="35" fill="none" />
  <circle cx="256" cy="256" r="76" stroke="#DC2626" stroke-width="28" fill="none" />
  <circle cx="256" cy="256" r="28" fill="#DC2626" />
</svg>
  `);
  await sharp(maskableSvg).resize(512, 512).png().toFile(path.join(iconsDir, 'icon-512-maskable.png'));
  console.log('Successfully generated PWA icons!');
}

generate().catch(console.error);
