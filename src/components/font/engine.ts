import cubic2quad from 'cubic2quad';
import {svgPathBbox} from 'svg-path-bbox';
import svgpath from 'svgpath';

async function loadEditor() {
	const core = await import('fonteditor-core');
	return core.default.default ?? core.default;
}

export type Glyph = {path: string; index: number; slug: string};
export type Metrics = {
	unitsPerEm: number;
	cell: number;
	ascent: number;
	descent: number;
	lineGap: number;
	capHeight: number;
	xHeight: number;
};
export type Variant = 'regular' | 'fit' | 'code';
export type Settings = {
	style: Variant;
	metrics: Metrics;
	align: 'cap' | 'x' | 'line' | 'baseline' | 'top';
	width: 'one' | 'two' | 'auto' | 'fit' | 'em';
	scale: number;
	x: number;
	y: number;
	maxCells: number;
};

// The upstream 1200-unit design uses half-em cells. Provide cap and x
// heights for aligning icons even when no text font has been chosen.
export const iconMetrics: Metrics = {
	unitsPerEm: 1200,
	cell: 600,
	ascent: 1200,
	descent: 0,
	lineGap: 0,
	capHeight: 840,
	xHeight: 600,
};

export const osc66MaxCells = 7;

export function defaultSettings(
	metrics: Metrics,
	style: Variant = 'regular',
): Settings {
	const layout = {
		regular: {width: 'two', scale: 90},
		fit: {width: 'fit', scale: 100},
		code: {width: 'auto', scale: 100},
	} as const;
	return {
		style,
		metrics,
		align: 'cap',
		...layout[style],
		x: 0,
		y: 0,
		maxCells: style === 'code' ? osc66MaxCells : Infinity,
	};
}

export function parseMaxCells(input: string) {
	if (!input) return Infinity;
	return /^[1-9]\d*$/.test(input) && Number.isSafeInteger(Number(input))
		? Number(input)
		: NaN;
}

export function hasValidSettings(settings: Settings) {
	return (
		hasValidMetrics(settings.metrics) &&
		(settings.style !== 'code' ||
			settings.maxCells === Infinity ||
			(Number.isSafeInteger(settings.maxCells) && settings.maxCells > 0))
	);
}

export const limits: Record<keyof Metrics, [number, number]> = {
	unitsPerEm: [129, 16_384],
	cell: [1, 16_383],
	ascent: [1, 32_767],
	descent: [-32_767, 0],
	lineGap: [0, 32_767],
	capHeight: [1, 16_384],
	xHeight: [1, 16_384],
};

export function hasValidMetrics(metrics: Metrics) {
	return (Object.keys(limits) as Array<keyof Metrics>).every((key) => {
		const [min, max] = limits[key];
		return (
			Number.isSafeInteger(metrics[key]) &&
			metrics[key] >= min &&
			metrics[key] <= max
		);
	});
}

export const defaultStart = 0xea_01;
export const privateAreas = [
	[0x10_00_00, 0x10_ff_fd],
	[0xf_00_00, 0xf_ff_fd],
	[0xe0_00, 0xf8_ff],
] as const;

// Keep the catalog index even when generating only a preview subset.
export const codePoint = (icon: Glyph, start = defaultStart) =>
	start + icon.index;
export const formatCode = (value: number) =>
	'U+' + value.toString(16).toUpperCase();

export function parseStart(input: string) {
	const digits = input.trim().replace(/^(?:u\+|0x)/i, '');
	return /^[\da-f]{4,6}$/i.test(digits) ? Number.parseInt(digits, 16) : NaN;
}

export function isValidRange(start: number, count: number) {
	return (
		Number.isSafeInteger(start) &&
		Number.isSafeInteger(count) &&
		count > 0 &&
		privateAreas.some(
			([first, last]) => start >= first && start + count - 1 <= last,
		)
	);
}

// Find a contiguous gap so that every icon retains its catalog offset.
export function suggestStart(codes: number[], count: number) {
	const sorted = codes.toSorted((a, b) => a - b);
	for (const [first, last] of privateAreas) {
		let start: number = first;
		for (const code of sorted) {
			if (code >= start && code < start + count && code <= last)
				start = code + 1;
		}

		if (start + count - 1 <= last) return start;
	}

	return undefined;
}

export async function readReference(bytes: ArrayBuffer) {
	const editor = await loadEditor();
	const options = {subset: [48, 72, 120]};
	const reader =
		new DataView(bytes).getUint32(0) === 0x4f_54_54_4f
			? new editor.OTFReader(options)
			: new editor.TTFReader(options);
	const font = reader.read(bytes);
	const os = font['OS/2'];
	const unitsPerEm = font.head['unitsPerEm']!;
	const glyph = (code: number) =>
		font.glyf.find((item) => item.unicode?.includes(code));
	// The OS/2 USE_TYPO_METRICS flag selects the preferred line metrics.
	const shouldUseTypoMetrics =
		// eslint-disable-next-line no-bitwise
		Boolean(os.fsSelection & 128) && os.sTypoAscender > 0;
	const metrics = {
		unitsPerEm,
		cell:
			glyph(48)?.advanceWidth ?? glyph(72)?.advanceWidth ?? os.xAvgCharWidth,
		ascent: shouldUseTypoMetrics ? os.sTypoAscender : font.hhea.ascent,
		descent: shouldUseTypoMetrics ? os.sTypoDescender : font.hhea.descent,
		lineGap: shouldUseTypoMetrics ? os.sTypoLineGap : font.hhea.lineGap,
		capHeight:
			os.sCapHeight || (glyph(72)?.yMax ?? Math.round(unitsPerEm * 0.7)),
		xHeight: os.sxHeight || (glyph(120)?.yMax ?? Math.round(unitsPerEm * 0.5)),
	};
	if (!hasValidMetrics(metrics)) throw new Error('Unsupported font metrics');
	return {
		metrics,
		name: font.name['fullName'] ?? font.name.fontFamily,
		family: font.name['preferredFamily'] ?? font.name.fontFamily,
		subfamily: font.name['preferredSubFamily'] ?? font.name.fontSubFamily,
		codes: Object.keys(font.cmap)
			.map(Number)
			.filter((code) => isValidRange(code, 1) && font.cmap[code]),
	};
}

export type Reference = Awaited<ReturnType<typeof readReference>>;

export function fontFamily(style: Variant, font: Reference, isMerged: boolean) {
	const suffix = {regular: '', code: ' Code', fit: ' Fit'}[style];
	if (isMerged) return font.family + ' SIF' + suffix;
	return style === 'regular'
		? 'Simple Icons ' + font.name.replace(/ regular$/i, '').slice(0, 42)
		: 'Simple Icons' + suffix;
}

function alignmentCenter({metrics, align}: Settings, height: number) {
	const {capHeight, xHeight, ascent, descent} = metrics;
	const centers = {
		cap: capHeight / 2,
		x: xHeight / 2,
		line: (ascent + descent) / 2,
		baseline: height / 2,
		top: ascent - height / 2,
	};
	return centers[align];
}

function centerHeight(settings: Settings, height: number) {
	return (
		alignmentCenter(settings, height) +
		(settings.y * settings.metrics.unitsPerEm) / 100
	);
}

function layoutHeight({style, width, metrics}: Settings) {
	return style === 'regular' && width !== 'two'
		? metrics.capHeight
		: metrics.unitsPerEm;
}

// Keep the alignment guide stationary when the user nudges the outline.
export function alignmentBox(settings: Settings) {
	const height = layoutHeight(settings);
	return {height, top: alignmentCenter(settings, height) + height / 2};
}

function variantAdvance(settings: Settings, natural: number) {
	const {
		metrics: {cell, unitsPerEm},
		style,
		width,
		maxCells,
	} = settings;
	// Normalize small path-bound errors around half-step rounding ties.
	const steps = Number((natural / cell).toFixed(4));
	const widths = {
		one: cell,
		two: cell * 2,
		em: unitsPerEm,
		fit: Math.max(1, Math.trunc(natural)),
		auto: Math.max(1, Math.round(steps)) * cell,
	};
	if (style === 'fit') return widths[width];
	// Even explicit width overrides in Code must respect the grid and cap.
	const cells =
		width === 'fit' ? Math.ceil(steps) : Math.round(widths[width] / cell);
	return Math.min(maxCells, Math.max(1, cells)) * cell;
}

// Fit and Code normalize the outline to the 24-unit viewBox before
// applying the chosen layout. Keep the same transform order as PR #250.
function layoutVariable(icon: Glyph, settings: Settings) {
	const {
		metrics: {unitsPerEm},
		scale,
		x,
		style,
		width,
	} = settings;
	const path = svgpath(icon.path);
	const [x0, y0, x1, y1] = svgPathBbox(path);
	const height = y1 - y0;
	if (x1 - x0 > height) path.scale(24 / height);
	const [left, top] = svgPathBbox(path);
	path.translate(-left, -top);
	const [minX, minY, maxX, maxY] = svgPathBbox(path);
	const unit = unitsPerEm / 24;
	const natural = ((maxX - minX) / 24) * unitsPerEm;
	// Only tight Fit changes its advance with size. Apply size after fitting
	// so even icons shrunk by a cell limit respond to the size control.
	const isTight = style === 'fit' && width === 'fit';
	const advance = variantAdvance(
		settings,
		isTight ? (natural * scale) / 100 : natural,
	);
	const factor = (isTight ? 1 : Math.min(1, advance / natural)) * (scale / 100);
	const w = natural * factor;
	const h = (maxY - minY) * factor * unit;
	const offsetX = (isTight ? 0 : (advance - w) / 2) + (x * unitsPerEm) / 100;
	const centerY = centerHeight(settings, h);
	const offsetY = unitsPerEm - centerY - h / 2;
	const d = path
		.scale(factor)
		.translate(offsetX / unit, offsetY / unit)
		.translate(0, -24)
		.scale(unit, -unit)
		.round(6)
		.toString();
	const hasOverflow =
		advance > 32_767 ||
		offsetX + w > 32_767 ||
		Math.abs(centerY) + h / 2 > 32_767;
	return {advance, d, hasOverflow};
}

export function layoutGlyph(icon: Glyph, settings: Settings) {
	if (settings.style !== 'regular') return layoutVariable(icon, settings);
	const {
		metrics: {unitsPerEm, cell},
		width,
		x,
		scale,
	} = settings;
	const [left, top, right, bottom] = svgPathBbox(icon.path);
	const w = right - left;
	const h = bottom - top;
	const targetHeight = layoutHeight(settings);
	const natural = (targetHeight * w) / h;
	const widths = {
		one: cell,
		two: 2 * cell,
		em: unitsPerEm,
		fit: Math.max(1, Math.round((natural * scale) / 100)),
		auto:
			cell *
			Math.max(
				1,
				Math.min(Math.floor(32_767 / cell), Math.round(natural / cell)),
			),
	};
	const advance = widths[width];
	const factor =
		width === 'fit'
			? (targetHeight * scale) / (100 * h)
			: (Math.min(targetHeight / h, advance / w) * scale) / 100;
	const centerY = centerHeight(settings, h * factor);
	const centerX = advance / 2 + (x * unitsPerEm) / 100;
	const d = svgpath(icon.path)
		.abs()
		.unshort()
		.unarc()
		.translate(-(left + right) / 2, -(top + bottom) / 2)
		.scale(factor, -factor)
		.translate(centerX, centerY)
		.round(3)
		.toString();
	const hasOverflow =
		advance > 32_767 ||
		centerX + (w * factor) / 2 > 32_767 ||
		Math.abs(centerY) + (h * factor) / 2 > 32_767;
	return {advance, d, hasOverflow};
}

// Use svg2ttf's adaptive quadratic approximation. Normalizing the SVG
// commands here also avoids errors on relative arcs in the font writer.
function toQuadratic(path: string) {
	return svgpath(path)
		.abs()
		.unshort()
		.unarc()
		.iterate((segment, _index, x, y) => {
			if (segment[0] !== 'C') return;
			const [, x1, y1, x2, y2, endX, endY] = segment;
			const points = cubic2quad(x, y, x1, y1, x2, y2, endX, endY, 0.3);
			const curves = [];
			for (let i = 2; i < points.length; i += 4) {
				curves.push([
					'Q',
					points[i],
					points[i + 1],
					points[i + 2],
					points[i + 3],
				]);
			}

			// eslint-disable-next-line @typescript-eslint/strict-void-return -- svgpath replaces the segment with the returned commands despite its void typing.
			return curves;
		})
		.round(6)
		.toString();
}

function buildGlyph(icon: Glyph, settings: Settings, start: number) {
	if (!isValidRange(start, icon.index + 1))
		throw new RangeError('Outside Unicode private-use area');
	const {advance, d, hasOverflow} = layoutGlyph(icon, settings);
	if (hasOverflow) throw new RangeError('Glyph exceeds TrueType limits');
	const outline = settings.style === 'regular' ? d : toQuadratic(d);
	return `<glyph unicode="&#${codePoint(icon, start)};" horiz-adv-x="${advance}" d="${outline}"/>`;
}

export type Build = {
	start: number;
	icons: Glyph[];
	settings: Settings;
	family: string;
	version: string;
};
export async function generateFont({
	icons,
	settings,
	family,
	version,
	start,
}: Build) {
	const editor = await loadEditor();
	const {unitsPerEm, cell, ascent, descent, lineGap, capHeight, xHeight} =
		settings.metrics;
	if (!hasValidSettings(settings))
		throw new RangeError('Invalid font settings');
	const glyphs = icons
		.map((icon) => buildGlyph(icon, settings, start))
		.join('');
	const font = editor.svg2ttfobject(
		`<svg><defs><font><font-face units-per-em="${unitsPerEm}" font-weight="400"/><missing-glyph horiz-adv-x="${cell}"/>${glyphs}</font></defs></svg>`,
	);
	const isFixed = !['auto', 'fit'].includes(settings.width);
	font.glyf[0]!.advanceWidth = isFixed ? font.glyf[1]!.advanceWidth : 0;
	// Skip legacy PostScript names (the writer otherwise renames U+F001 and U+F002 to fi and fl).
	font.post.format = 3;
	font.post.isFixedPitch = Number(isFixed);
	font.maxp.maxZones = 1;
	Object.assign(font.hhea, {ascent, descent, lineGap});
	Object.assign(font['OS/2'], {
		sTypoAscender: ascent,
		sTypoDescender: descent,
		sTypoLineGap: lineGap,
		usWinAscent: Math.max(ascent, ...font.glyf.map((g) => g.yMax ?? 0)),
		usWinDescent: -Math.min(descent, ...font.glyf.map((g) => g.yMin ?? 0)),
		sCapHeight: capHeight,
		sxHeight: xHeight,
		ulUnicodeRange1: 0,
		ulCodePageRange1: 0,
		// eslint-disable-next-line @typescript-eslint/naming-convention
		achVendID: 'NONE',
	});
	font.name = {
		fontFamily: family,
		fontSubFamily: 'Regular',
		fullName: family,
		postScriptName: family.replaceAll(/[^-0-9a-z]/gi, '').slice(0, 63),
		uniqueSubFamily: `${family} ${version}`,
		version: `Version ${version}`,
		copyright: 'Simple Icons contributors, CC0 1.0',
	};
	return new editor.TTFWriter().write(font);
}
