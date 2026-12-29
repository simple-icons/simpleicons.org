import {type Build, generateFont, readReference} from './engine.js';
import {type ExportOptions, exportFont} from './export.js';

export type FontJob = Build & {output?: ExportOptions};

async function processJob(data: ArrayBuffer | FontJob) {
	if (data instanceof ArrayBuffer) return readReference(data);
	const bytes = await generateFont(data);
	return exportFont(bytes, data.family, data.output ?? {format: 'ttf'});
}

globalThis.addEventListener(
	'message',
	({data}: MessageEvent<ArrayBuffer | FontJob>) => {
		void processJob(data)
			.then((result) => {
				globalThis.postMessage(result);
			})
			.catch(() => {
				globalThis.postMessage(undefined);
			});
	},
);
