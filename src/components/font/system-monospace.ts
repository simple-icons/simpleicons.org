import type {Metrics} from './engine.js';

export const systemMonospace = 'ui-monospace, monospace';

// Canvas reports CSS pixels, not the original font's design units. Measure
// at a large size to minimize rounding, then normalize to a 2048-unit em.
export function measureMonospace(
	context: Pick<CanvasRenderingContext2D, 'font' | 'measureText'> | undefined,
): Metrics {
	const unitsPerEm = 2048;
	const size = 1024;
	if (context) context.font = `${size}px ${systemMonospace}`;
	const sample = context?.measureText('Hxg');
	const units = (value: number | undefined, fallback: number) =>
		Math.round(
			unitsPerEm *
				(value && Number.isFinite(value) && value > 0
					? value / size
					: fallback),
		);
	return {
		unitsPerEm,
		cell: units(context?.measureText('0').width, 0.6),
		capHeight: units(context?.measureText('H').actualBoundingBoxAscent, 0.7),
		xHeight: units(context?.measureText('x').actualBoundingBoxAscent, 0.5),
		ascent: units(sample?.fontBoundingBoxAscent, 0.9),
		descent: -units(sample?.fontBoundingBoxDescent, 0.25),
		// Canvas doesn't expose the font's line gap.
		lineGap: 0,
	};
}
