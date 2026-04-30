import fs from 'node:fs/promises';

// 1. WRITE

async function writeFile() {
    try {
        await fs.writeFile('text.txt', 'Hello from fs!');
        console.log('File written successfully!');
    } catch (err) {
        console.error('Error writing file:', err);
    }
}

//