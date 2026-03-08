// scripts/optimize-images.js
// Compress all JPG images in public/content to reduce file sizes

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const contentDir = path.join(__dirname, '..', 'public', 'content');

async function optimizeImages() {
    console.log(`📁 Scanning: ${contentDir}\n`);

    const folders = fs.readdirSync(contentDir);
    let totalSaved = 0;
    let processedCount = 0;
    let errorCount = 0;

    for (const folder of folders) {
        const folderPath = path.join(contentDir, folder);
        if (!fs.statSync(folderPath).isDirectory()) continue;

        const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.jpg'));

        for (const file of files) {
            const filePath = path.join(folderPath, file);
            const originalSize = fs.statSync(filePath).size;

            // Skip if already small (< 150KB)
            if (originalSize < 150 * 1024) {
                console.log(`⏭️  ${folder}/${file} - already small (${Math.round(originalSize / 1024)}KB)`);
                continue;
            }

            try {
                // Read file into memory first to avoid file locking issues on Windows
                const inputBuffer = fs.readFileSync(filePath);

                const outputBuffer = await sharp(inputBuffer)
                    .resize(1920, 1080, {
                        fit: 'inside',
                        withoutEnlargement: true
                    })
                    .jpeg({
                        quality: 75,
                        mozjpeg: true
                    })
                    .toBuffer();

                // Only save if smaller
                if (outputBuffer.length < originalSize) {
                    // Write to temp file first, then rename (atomic operation)
                    const tempPath = filePath + '.tmp';
                    fs.writeFileSync(tempPath, outputBuffer);
                    fs.unlinkSync(filePath);
                    fs.renameSync(tempPath, filePath);

                    const saved = originalSize - outputBuffer.length;
                    totalSaved += saved;
                    processedCount++;
                    console.log(`✅ ${folder}/${file}: ${Math.round(originalSize / 1024)}KB → ${Math.round(outputBuffer.length / 1024)}KB (saved ${Math.round(saved / 1024)}KB)`);
                } else {
                    console.log(`⏭️  ${folder}/${file} - compression wouldn't help`);
                }
            } catch (err) {
                errorCount++;
                console.error(`❌ ${folder}/${file}: ${err.message}`);
            }
        }
    }

    console.log(`\n🎉 Done! Processed ${processedCount} files, saved ${Math.round(totalSaved / 1024 / 1024 * 10) / 10}MB total`);
    if (errorCount > 0) {
        console.log(`⚠️  ${errorCount} errors encountered`);
    }
}

optimizeImages();
