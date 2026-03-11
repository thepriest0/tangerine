const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const componentsDir = path.join(__dirname, 'src', 'app', 'components');
const publicDir = path.join(__dirname, 'public', 'figma');

// Ensure figma directory exists
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
}

const figmaUrlPattern = /"https:\/\/www\.figma\.com\/api\/mcp\/asset\/([a-zA-Z0-9-]+)"/g;

async function downloadAsset(url, destBase) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode !== 200) {
                return reject(new Error(`Status Code: ${res.statusCode}`));
            }

            const contentType = res.headers['content-type'];
            let ext = '.png';
            if (contentType === 'image/jpeg') ext = '.jpg';
            else if (contentType === 'image/svg+xml') ext = '.svg';
            else if (contentType === 'image/gif') ext = '.gif';
            else if (contentType === 'image/webp') ext = '.webp';

            const destPath = `${destBase}${ext}`;

            const fileStream = fs.createWriteStream(destPath);
            res.pipe(fileStream);

            fileStream.on('finish', () => {
                fileStream.close();
                resolve(ext);
            });

            fileStream.on('error', (err) => {
                fs.unlink(destPath, () => { }); // Delete the file async. (But we don't check the result)
                reject(err);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
}

async function processFiles() {
    const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx') || f.endsWith('.js') || f.endsWith('.ts'));
    const assetsToDownload = new Map();

    for (const file of files) {
        const filePath = path.join(componentsDir, file);
        const content = fs.readFileSync(filePath, 'utf8');

        let match;
        while ((match = figmaUrlPattern.exec(content)) !== null) {
            const fullUrl = match[0].replace(/"/g, '');
            const id = match[1];
            if (!assetsToDownload.has(fullUrl)) {
                assetsToDownload.set(fullUrl, { id, filesUsing: [filePath] });
            } else {
                if (!assetsToDownload.get(fullUrl).filesUsing.includes(filePath)) {
                    assetsToDownload.get(fullUrl).filesUsing.push(filePath);
                }
            }
        }
    }

    console.log(`Found ${assetsToDownload.size} unique Figma assets to download.`);

    for (const [url, data] of assetsToDownload.entries()) {
        const { id, filesUsing } = data;
        const destBase = path.join(publicDir, id);
        let ext;

        try {
            console.log(`Downloading ${url}...`);
            ext = await downloadAsset(url, destBase);
            const publicPath = `"/figma/${id}${ext}"`;

            for (const filePath of filesUsing) {
                let content = fs.readFileSync(filePath, 'utf8');
                content = content.replace(new RegExp(`"${url}"`, 'g'), publicPath);
                fs.writeFileSync(filePath, content, 'utf8');
            }
            console.log(`Successfully replaced ${url} with ${publicPath} in ${filesUsing.length} file(s)`);
        } catch (e) {
            console.error(`Error downloading ${url}:`, e);
        }
    }
}

processFiles().then(() => console.log('Done!')).catch(console.error);
