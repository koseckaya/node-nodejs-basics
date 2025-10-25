import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rm } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const fileToRemove = join(__dirname, 'files', 'fileToRemove.txt');
const errorMessage = 'FS operation failed';

const remove = async () => {
    try {
        await rm(fileToRemove);
    } catch {
        throw new Error(errorMessage);
    }
};

await remove();
