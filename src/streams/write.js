import { createWriteStream } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const write = async () => {
    console.log('To exit from writing stream press Ctrl+C');
    const file = path.join(dirname, 'files', 'fileToWrite.txt');
    const stream = createWriteStream(file);
    process.stdin.pipe(stream);
};

await write();
