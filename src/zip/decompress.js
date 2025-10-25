import { dirname, join } from 'node:path';
import { createGzip } from 'node:zlib';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const decompress = async () => {
    const file = join(__dirname, 'files', 'archive.gz');
    const archive = join(__dirname, 'files', 'fileToCompress.txt');

    const read = createReadStream(file);
    const write = createWriteStream(archive);
    const gzip = createGzip();

    try {
        await pipeline(read, gzip, write);
        console.log('decompress successfuly');
    } catch (error) {
        console.error('An error occurred:', error);
    }
};

await decompress();
