import { Transform } from 'node:stream';
import { stdin, stdout } from 'node:process';
import { pipeline } from 'node:stream/promises';
import { EOL } from 'os';

const reverseTransform = new Transform({
    transform(chunk, _, cb) {
        try {
            const chunkString = chunk.toString().trim();
            const reverseChunk = chunkString.split('').reverse().join('');
            cb(null, reverseChunk + EOL);
        } catch (err) {
            cb(err);
        }
    },
});

const transform = async () => {
    try {
        await pipeline(stdin, reverseTransform, stdout);
    } catch (error) {
        console.log(error, 'error');
    }
};

await transform();
