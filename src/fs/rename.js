import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promises as fs } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const filename = join(__dirname, 'files', 'wrongFilename.txt');
const newFilename = join(__dirname, 'files', 'properFilename.md');
const errorMessage = 'FS operation failed';

const rename = async () => {
    try {
        await fs.access(filename);
        await fs.rename(filename, newFilename);
    } catch {
        throw new Error(errorMessage);
    }
};

await rename();
