const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const source = path.resolve("resources/suraksha-logo.jpeg");
const res = path.resolve("android/app/src/main/res");

const sizes = {
  "mipmap-mdpi": 48,
  "mipmap-hdpi": 72,
  "mipmap-xhdpi": 96,
  "mipmap-xxhdpi": 144,
  "mipmap-xxxhdpi": 192
};

async function generate() {
  if (!fs.existsSync(source)) {
    throw new Error("Logo not found: " + source);
  }

  for (const [folder, size] of Object.entries(sizes)) {
    const dir = path.join(res, folder);
    fs.mkdirSync(dir, { recursive: true });

    const foregroundSize = Math.round(size * 0.65);
    const logo = await sharp(source)
      .resize(foregroundSize, foregroundSize, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toBuffer();

    const foreground = await sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      }
    })
      .composite([{ input: logo, gravity: "centre" }])
      .png()
      .toBuffer();

    for (const name of [
      "ic_launcher_foreground.png",
      "ic_launcher.png",
      "ic_launcher_round.png"
    ]) {
      await sharp(foreground).toFile(path.join(dir, name));
    }

    console.log("Updated " + folder);
  }
}

generate().catch(err => {
  console.error(err);
  process.exit(1);
});
