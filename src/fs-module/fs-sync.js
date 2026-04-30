import fs from 'node:fs';


// 1. WRITE

fs.writeFileSync('text.txt', 'Hello from fs!');

// 2. READ

const data = fs.readFileSync('text.txt', 'utf-8');
console.log(data);

// 3. APPEND

fs.appendFileSync('text.txt', '\nAppended text.');

// 4. DELETE

fs.unlinkSync('text.txt');

// 5. CHECK IF FILE EXISTS

const exists = fs.existsSync('text.txt');
console.log(`File exists: ${exists}`);


// 6. CREATE DIRECTORY

fs.mkdirSync('myDir');
fs.mkdirSync('myDir/subDir', { recursive: true });

// 7. DELETE DIRECTORY

fs.rmdirSync('myDir');
fs.rmSync('myDir', { recursive: true, force: true }); // Alternative method for deleting directories it also works for files with the force option.

// 8. CHECK IF DIRECTORY EXISTS

const dirExists = fs.existsSync('myDir');
console.log(`Directory exists: ${dirExists}`);

// 9. READ DIRECTORY

const files = fs.readdirSync('.');
console.log('Files in current directory:', files);

// 10. GET FILE STATISTICS

const stats = fs.statSync('text.txt');
console.log('File size:', stats.size);
console.log('Created at:', stats.birthtime);
console.log('Modified at:', stats.mtime);

// 11. RENAME FILE

fs.renameSync('text.txt', 'newText.txt');

// 12. COPY FILE

fs.copyFileSync('newText.txt', 'copiedText.txt');

fs.cpSync('newText.txt', 'copiedText.txt'); // Alternative method for copying files it also works for directories with the recursive option.

// 13. MOVE FILE

fs.renameSync('copiedText.txt', 'movedText.txt');