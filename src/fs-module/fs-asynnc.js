import fs from 'node:fs';

// 1. WRITE
fs.writeFile('text.txt', 'Hello from fs!', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }
    console.log('File written successfully!');
});

// 2. READ
fs.readFile('text.txt', 'utf-8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log(data);
});

// 3. APPEND
fs.appendFile('text.txt', '\nAppended text.', (err) => {
    if (err) {
        console.error('Error appending to file:', err);
        return;
    }
    console.log('Text appended successfully!');
});

// 4. DELETE
fs.unlink('text.txt', (err) => {
    if (err) {
        console.error('Error deleting file:', err);
        return;
    }
    console.log('File deleted successfully!');
});

// 5. CHECK IF FILE EXISTS
fs.access('text.txt', fs.constants.F_OK, (err) => {
    console.log(`File exists: ${!err}`);
});

// 6. CREATE DIRECTORY
fs.mkdir('myDir', (err) => {
    if (err) {
        console.error('Error creating directory:', err);
        return;
    }
    console.log('Directory created successfully!');
});

// 7. DELETE DIRECTORY
fs.rmdir('myDir', (err) => {
    if (err) {
        console.error('Error deleting directory:', err);
        return;
    }
    console.log('Directory deleted successfully!');
});

// 8. CHECK IF DIRECTORY EXISTS
fs.access('myDir', fs.constants.F_OK, (err) => {
    console.log(`Directory exists: ${!err}`);
});

// 9. READ DIRECTORY
fs.readdir('.', (err, files) => {
    if (err) {
        console.error('Error reading directory:', err);
        return;
    }
    console.log('Files in current directory:', files);
});

// 10. GET FILE STATISTICS
fs.stat('text.txt', (err, stats) => {
    if (err) {
        console.error('Error getting file statistics:', err);
        return;
    }
    console.log('File size:', stats.size);
    console.log('Created at:', stats.birthtime);
    console.log('Modified at:', stats.mtime);
});

// PROBLEM WITH THIS SYNTAX IT CREATES A CALLBACK HELL, TO AVOID THIS WE CAN USE PROMISES OR ASYNC/AWAIT SYNTAX. HERE IS AN EXAMPLE OF HOW TO USE CALLBACKS FOR MULTIPLE FILE OPERATIONS:

fs.readFile('text.txt', 'utf-8', (err, data) => {
    fs.writeFile('copy.txt', data, (err) => {
        fs.appendFile('copy.txt', '\nAppended text.', (err) => {
            fs.rename('copy.txt', 'renamedCopy.txt', (err) => {
                fs.copyFile('renamedCopy.txt', 'finalCopy.txt', (err) => {
                    console.log('File operations completed successfully!');
                    fs.unlink('renamedCopy.txt', (err) => {
                        if (err) {
                            console.error('Error deleting file:', err);
                        }
                    });
                });
            });
        });
    });
})