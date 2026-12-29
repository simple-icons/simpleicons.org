import type {Reference} from './engine.js';
import type {FontJob} from './font-worker.js';

export function runFontTask(
	data: ArrayBuffer,
	signal: AbortSignal,
): Promise<Reference>;
export function runFontTask(
	data: FontJob,
	signal: AbortSignal,
): Promise<ArrayBuffer>;
export async function runFontTask(
	data: FontJob | ArrayBuffer,
	signal: AbortSignal,
) {
	signal.throwIfAborted();
	const worker = new Worker(new URL('font-worker.ts', import.meta.url), {
		type: 'module',
	});
	try {
		return await new Promise<ArrayBuffer | Reference>((resolve, reject) => {
			const abort = () => {
				reject(new Error('Font task failed'));
			};

			const finish = () => {
				signal.removeEventListener('abort', abort);
			};

			signal.addEventListener('abort', abort, {once: true});
			worker.addEventListener('error', () => {
				finish();
				abort();
			});

			worker.addEventListener(
				'message',
				({data: result}: MessageEvent<ArrayBuffer | Reference | undefined>) => {
					finish();
					if (result) resolve(result);
					else abort();
				},
			);

			worker.postMessage(data);
		});
	} finally {
		worker.terminate();
	}
}
