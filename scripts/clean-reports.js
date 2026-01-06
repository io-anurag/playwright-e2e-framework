const fs = require('node:fs');
const path = require('node:path');

const reportsDir = path.join(__dirname, '..', 'reports');

if (fs.existsSync(reportsDir)) {
    console.log(`Cleaning reports directory: ${reportsDir}`);
    fs.rmSync(reportsDir, { recursive: true, force: true });
} else {
    console.log('Reports directory does not exist, skipping cleanup.');
}
