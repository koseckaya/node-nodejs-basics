import { Worker } from 'worker_threads';
import { cpus } from 'os';
import path, { dirname } from 'path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const performCalculations = async () => {
    const calcWorker = (workerData) =>
        new Promise((resolve, reject) => {
            const worker = new Worker(path.join(__dirname, 'worker.js'), {
                workerData,
            });
            worker.on('message', (data) =>
                resolve({ status: 'resolved', data: data })
            );
            worker.on('error', () => reject({ status: 'error', data: null }));
        });

    const workerPromises = cpus().map((_, index) => calcWorker(10 + index));
    const results = (await Promise.allSettled(workerPromises)).map((result) =>
        result.status === 'fulfilled' ? result.value : result.reason
    );

    console.log(results);
};

await performCalculations();
