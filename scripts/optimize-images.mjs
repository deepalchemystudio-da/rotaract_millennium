import fs from "fs";
import path from "path";
import sharp from "sharp";

const PUBLIC_DIR = path.resolve("public");
const GALLERY_DIR = path.resolve("public/gallery");

async function optimizeImages() {
  console.log("Starting image optimization with buffer handling for Windows...");

  // 1. Iterate over gallery files
  const galleryFiles = fs.readdirSync(GALLERY_DIR);
  for (const file of galleryFiles) {
    if (file.endsWith(".pdf") || file.endsWith(".docx")) continue;

    const filePath = path.join(GALLERY_DIR, file);
    const stat = fs.statSync(filePath);

    if (stat.size > 120 * 1024) {
      console.log(`Processing ${file} (${(stat.size / 1024).toFixed(1)}KB)...`);
      try {
        const inputBuffer = fs.readFileSync(filePath);
        let image = sharp(inputBuffer);
        const metadata = await image.metadata();

        if (metadata.width && metadata.width > 1200) {
          image = image.resize(1200, null, { withoutEnlargement: true });
        }

        let outputBuffer;
        if (file.toLowerCase().endsWith(".png")) {
          outputBuffer = await image.png({ quality: 80, compressionLevel: 9 }).toBuffer();
        } else if (file.toLowerCase().endsWith(".heic")) {
          const jpegPath = filePath.replace(/\.HEIC$/i, ".jpeg");
          try {
            outputBuffer = await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
            fs.writeFileSync(jpegPath, outputBuffer);
            console.log(`Converted ${file} to JPEG: ${(outputBuffer.length / 1024).toFixed(1)}KB`);
          } catch (e) {
            console.warn(`Could not decode HEIC directly: ${e.message}`);
          }
          continue;
        } else {
          outputBuffer = await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
        }

        fs.writeFileSync(filePath, outputBuffer);
        const newStat = fs.statSync(filePath);
        console.log(` -> Compressed ${file}: ${(newStat.size / 1024).toFixed(1)}KB (saved ${(100 - (newStat.size / stat.size) * 100).toFixed(0)}%)`);
      } catch (err) {
        console.warn(`Could not process ${file}:`, err.message);
      }
    }
  }

  console.log("All image optimizations complete!");
}

optimizeImages();
