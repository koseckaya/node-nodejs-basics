import { createReadStream } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const read = async () => {
    const file = path.join(dirname, 'files', 'fileToRead.txt');
    const stream = createReadStream(file);
    stream.pipe(process.stdout);
};

await read();
