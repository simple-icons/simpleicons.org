import assert from 'node:assert/strict';
import test from 'node:test';
import {inflateSync} from 'node:zlib';
import editor from 'fonteditor-core';
import opentype from 'opentype.js';
import {siAmg, siGithub, siGo, siUdotsdotnews} from 'simple-icons';
import {svgPathBbox} from 'svg-path-bbox';
import {decompress} from 'woff2-encoder';
import {
	alignmentBox,
	codePoint,
	defaultSettings,
	defaultStart,
	fontFamily,
	generateFont,
	iconMetrics,
	isValidRange,
	layoutGlyph,
	parseMaxCells,
	parseStart,
	readReference,
	suggestStart,
} from '../src/components/font/engine.ts';
import {exportFont} from '../src/components/font/export.ts';
import {fontParameters} from '../src/components/font/parameters.ts';
import {
	measureMonospace,
	systemMonospace,
} from '../src/components/font/system-monospace.ts';

const metrics = {
	unitsPerEm: 1950,
	cell: 1200,
	ascent: 1800,
	descent: -600,
	lineGap: 0,
	capHeight: 1377,
	xHeight: 1053,
};
const settings = {
	style: 'regular',
	metrics,
	align: 'cap',
	width: 'one',
	x: 0,
	y: 0,
	scale: 90,
};
const square = {slug: 'square', index: 0, path: 'M0 0H24V24H0Z'};
const wide = {slug: 'wide', index: 1023, path: 'M0 6H24V18H0Z'};
const build = {
	start: defaultStart,
	family: 'Simple Icons Test',
	version: '1.0',
	settings,
	icons: [square, wide],
};

test('system preview and export share measured monospace proportions', async () => {
	const context = {
		font: '',
		measureText(text) {
			return {
				0: {width: 620.5},
				H: {actualBoundingBoxAscent: 750},
				x: {actualBoundingBoxAscent: 540},
				Hxg: {fontBoundingBoxAscent: 950, fontBoundingBoxDescent: 240},
			}[text];
		},
	};
	const measured = measureMonospace(context);
	assert.equal(context.font, `1024px ${systemMonospace}`);
	assert.deepEqual(measured, {
		unitsPerEm: 2048,
		cell: 1241,
		ascent: 1900,
		descent: -480,
		lineGap: 0,
		capHeight: 1500,
		xHeight: 1080,
	});
	const bytes = await generateFont({
		...build,
		settings: defaultSettings(measured),
	});
	const font = new editor.TTFReader().read(bytes);
	assert.equal(font.glyf[1].advanceWidth, 2482);
	assert.equal(font.hhea.descent, -480);
});

test('system metrics have a fallback without canvas font bounds', () => {
	const measured = measureMonospace({
		font: '',
		measureText: () => ({width: 512}),
	});
	assert.equal(measured.cell, 1024);
	assert.ok(measured.ascent > measured.capHeight);
	assert.ok(measured.descent < 0);
	assert.ok(measureMonospace(null).cell > 0);
});

test('reads metrics from a reference font and detects private-use characters', async () => {
	const source = new editor.TTFReader().read(await generateFont(build));
	source.glyf[1].unicode.push(48);
	const font = await readReference(new editor.TTFWriter().write(source));
	assert.deepEqual(font.metrics, metrics);
	assert.equal(font.name, build.family);
	assert.ok(font.codes.includes(codePoint(wide)));
	await assert.rejects(readReference(new ArrayBuffer(12)), Error);
});

test('sparse previews preserve catalog codes and match the exported font metrics', async () => {
	const bytes = await generateFont(build);
	const font = new editor.TTFReader().read(bytes);
	assert.deepEqual(Object.keys(font.cmap).map(Number), [0xea_01, 0xee_00]);
	assert.equal(font.head.unitsPerEm, 1950);
	assert.equal(font.hhea.ascent, 1800);
	assert.equal(font.hhea.descent, -600);
	assert.equal(font['OS/2'].sTypoLineGap, 0);
	assert.equal(font['OS/2'].sCapHeight, 1377);
	assert.equal(font['OS/2'].sxHeight, 1053);
	assert.equal(font.post.isFixedPitch, 1);
	assert.deepEqual(
		font.glyf
			.slice(1)
			.map(({advanceWidth, xMin, xMax, yMin, yMax}) => [
				advanceWidth,
				xMin,
				xMax,
				Math.round((yMin + yMax) / 2),
			]),
		[
			[1200, 60, 1140, 689],
			[1200, 60, 1140, 689],
		],
	);
});

test('default double-cell icons scale to the em and keep their original codes', async () => {
	const font = new editor.TTFReader().read(
		await generateFont({...build, settings: defaultSettings(metrics)}),
	);
	assert.deepEqual(Object.keys(font.cmap).map(Number), [0xea_01, 0xee_00]);
	assert.equal(font.post.isFixedPitch, 1);
	assert.deepEqual(
		font.glyf
			.slice(1)
			.map(({advanceWidth, xMin, xMax, yMin, yMax}) => [
				advanceWidth,
				xMax - xMin,
				yMax - yMin,
			]),
		[
			[2400, 1755, 1755],
			[2400, 2160, 1080],
		],
	);
});

test('custom metrics, offsets and width modes affect the output', async () => {
	const adjusted = {
		...settings,
		align: 'baseline',
		y: 10,
		x: -2,
		width: 'two',
		metrics: {...metrics, lineGap: 100},
	};
	const font = new editor.TTFReader().read(
		await generateFont({...build, settings: adjusted}),
	);
	assert.equal(font['OS/2'].sTypoLineGap, 100);
	assert.equal(font.hhea.lineGap, 100);
	const glyph = font.glyf[1];
	assert.equal(glyph.yMin, 195);
	assert.equal(glyph.advanceWidth, 2400);
	assert.ok(Math.abs((glyph.xMin + glyph.xMax) / 2 - 1161) <= 1);
	assert.equal(layoutGlyph(wide, {...settings, width: 'auto'}).advance, 2400);
	assert.equal(layoutGlyph(wide, {...settings, width: 'em'}).advance, 1950);
	assert.equal(layoutGlyph(wide, {...settings, width: 'fit'}).advance, 2479);
	await assert.rejects(
		generateFont({
			...build,
			settings: {...settings, metrics: {...metrics, cell: 0}},
		}),
		RangeError,
	);
});

async function referenceBytes(names = {}) {
	const source = new editor.TTFReader().read(
		await generateFont({...build, icons: [square]}),
	);
	source.glyf[1].unicode.push(48);
	Object.assign(source.name, names);
	return new editor.TTFWriter().write(source);
}

async function unpack(bytes, format) {
	if (format === 'woff2')
		bytes = Uint8Array.from(await decompress(bytes)).buffer;
	else if (format === 'woff') {
		bytes = editor.woff2ttf(bytes, {
			inflate: (data) => [...inflateSync(Uint8Array.from(data))],
		});
	}

	return bytes;
}

async function readOutput(bytes, format) {
	return format === 'otf'
		? new editor.OTFReader().read(bytes)
		: new editor.TTFReader().read(await unpack(bytes, format));
}

async function readSifm(bytes, format) {
	const font = opentype.parse(await unpack(bytes, format));
	return JSON.parse(font.tables.meta.SIFM);
}

async function download(spec, options) {
	return exportFont(await generateFont(spec), spec, options);
}

for (const [style, merged, standalone] of [
	['regular', 'Test Mono NF SIF', 'Simple Icons Test Mono NF'],
	['code', 'Test Mono NF SIF Code', 'Simple Icons Code'],
	['fit', 'Test Mono NF SIF Fit', 'Simple Icons Fit'],
]) {
	test(`${style} uses the SIF suffix only for merged fonts`, async () => {
		const bytes = await referenceBytes({
			fontFamily: 'Test Mono NF',
			fullName: 'Test Mono NF Regular',
		});
		const reference = await readReference(bytes);
		assert.equal(fontFamily(style, reference, true), merged);
		assert.equal(fontFamily(style, reference, false), standalone);
		const result = await download(
			{...build, family: merged, settings: defaultSettings(metrics, style)},
			{format: 'ttf', merge: {bytes, metrics, preferIcons: false}},
		);
		const {name} = await readOutput(result, 'ttf');
		assert.equal(name.fullName, merged);
	});
}

test('merged names preserve legacy weight groups within a shared typographic family', async () => {
	const bytes = await referenceBytes({
		fontFamily: 'Test Mono Medium',
		fontSubFamily: 'Italic',
		preferredFamily: 'Test Mono',
		preferredSubFamily: 'Medium Italic',
		fullName: 'Test Mono Medium Italic',
	});
	const reference = await readReference(bytes);
	const family = fontFamily('regular', reference, true);
	assert.equal(family, 'Test Mono SIF');
	const result = await download(
		{...build, family},
		{
			format: 'ttf',
			merge: {bytes, metrics, preferIcons: false},
		},
	);
	const {name} = await readOutput(result, 'ttf');
	assert.equal(name.preferredFamily, family);
	assert.equal(name.preferredSubFamily, 'Medium Italic');
	assert.equal(name.fontFamily, 'Test Mono SIF Medium');
	assert.equal(name.fontSubFamily, 'Italic');
	assert.equal(name.fullName, 'Test Mono SIF Medium Italic');
});

const signatures = {
	ttf: 0x1_00_00,
	otf: 0x4f_54_54_4f,
	woff: 0x77_4f_46_46,
	woff2: 0x77_4f_46_32,
};
for (const [format, signature] of Object.entries(signatures)) {
	test(`${format} exports only the requested icons`, async () => {
		const result = await download(build, {format});
		assert.deepEqual(await readSifm(result, format), {
			schemaVersion: 1,
			version: build.version,
			variant: 'regular',
			unitsPerEm: 1950,
			cellWidth: 1200,
			maxCells: null,
			iconCount: 2,
			unicodeStart: 'U+EA01',
			unicodeEnd: 'U+EE00',
			icons: {square: 'U+EA01', wide: 'U+EE00'},
		});
		assert.equal(new DataView(result).getUint32(0), signature);
		const font = await readOutput(result, format);
		assert.deepEqual(Object.keys(font.cmap).map(Number), [
			codePoint(square),
			codePoint(wide),
		]);
		assert.equal(
			font.glyf[font.cmap[codePoint(wide)]].advanceWidth,
			metrics.cell,
		);
	});

	test(`${format} merges text with icons, keeping source characters at shared codes`, async () => {
		const bytes = await referenceBytes({
			fontFamily: 'Test Mono',
			fontSubFamily: 'Bold',
			fullName: 'Test Mono Bold',
		});
		const merge = {bytes, metrics, preferIcons: false};
		const family = fontFamily('regular', await readReference(bytes), true);
		const result = await download({...build, family}, {format, merge});
		const record = await readSifm(result, format);
		assert.deepEqual(record.icons, {wide: 'U+EE00'});
		assert.equal(record.iconCount, 1);
		assert.equal(record.unicodeStart, 'U+EE00');
		assert.equal(new DataView(result).getUint32(0), signature);
		const font = await readOutput(result, format);
		assert.equal(font.name.fontFamily, 'Test Mono SIF');
		assert.equal(font.name.fontSubFamily, 'Bold');
		assert.equal(font.name.fullName, 'Test Mono SIF Bold');
		assert.equal(font.name.postScriptName, 'TestMonoSIFBold');
		assert.equal(font.cmap[48], 1);
		assert.equal(font.cmap[codePoint(square)], 1);
		assert.equal(font.cmap[codePoint(wide)], 2);
		assert.equal(font.hhea.ascent, metrics.ascent);
	});
}

test('icon priority changes only the overlapping mapping, including for CFF sources', async () => {
	const bytes = await exportFont(
		await referenceBytes(),
		{...build, icons: [square]},
		{
			format: 'otf',
		},
	);
	const result = await download(
		{...build, family: 'Test Combined'},
		{
			format: 'ttf',
			merge: {bytes, metrics, preferIcons: true},
		},
	);
	const record = await readSifm(result, 'ttf');
	assert.deepEqual(record.icons, {
		square: 'U+EA01',
		wide: 'U+EE00',
	});
	const font = await readOutput(result, 'ttf');
	assert.equal(font.cmap[48], 1);
	assert.equal(font.cmap[codePoint(square)], 2);
	assert.equal(font.cmap[codePoint(wide)], 3);
});

test('custom ranges accept hexadecimal starts and reject ordinary text codes', async () => {
	assert.equal(parseStart(' U+100000 '), 0x10_00_00);
	assert.equal(parseStart('0xf2000'), 0xf_20_00);
	assert.equal(parseStart('e000'), 0xe0_00);
	assert.ok(Number.isNaN(parseStart('F0000xyz')));
	await assert.rejects(generateFont({...build, start: 65}), RangeError);
});

for (const [first, last] of [
	[0xe0_00, 0xf8_ff],
	[0xf_00_00, 0xf_ff_fd],
	[0x10_00_00, 0x10_ff_fd],
]) {
	test(`icons must fit within private-use area starting at ${first.toString(16)}`, async () => {
		assert.ok(isValidRange(first, last - first + 1));
		assert.ok(!isValidRange(first - 1, 1));
		assert.ok(!isValidRange(last, 2));
		assert.ok(!isValidRange(last + 1, 1));
		await assert.rejects(generateFont({...build, start: last}), RangeError);
	});
}

test('suggestions find a gap for all icons without skipping indices', () => {
	assert.equal(suggestStart([], 3480), 0x10_00_00);
	assert.equal(
		suggestStart([0x10_00_04, 0x10_00_00, 0x10_00_09], 4),
		0x10_00_05,
	);
	assert.equal(suggestStart([0x10_00_00], 65_534), 0xf_00_00);
	assert.equal(suggestStart([], 65_535), undefined);
});

for (const format of Object.keys(signatures)) {
	test(`${format} supports supplementary private-use characters in both export modes`, async () => {
		const start = 0x10_00_00;
		const glyphs = await generateFont({...build, start});
		const solo = await exportFont(glyphs, {...build, start}, {format});
		const record = await readSifm(solo, format);
		assert.deepEqual(record.icons, {
			square: 'U+100000',
			wide: 'U+1003FF',
		});
		const font = await readOutput(solo, format);
		assert.deepEqual(Object.keys(font.cmap).map(Number), [
			start,
			start + wide.index,
		]);
		assert.equal(font['OS/2'].usFirstCharIndex, 65_535);
		assert.equal(font['OS/2'].usLastCharIndex, 65_535);
		assert.equal(font['OS/2'].ulUnicodeRange2, 2 ** 25);
		assert.equal(font['OS/2'].ulUnicodeRange3, 2 ** 26);
		const merge = {bytes: await referenceBytes(), metrics, preferIcons: false};
		const merged = await exportFont(
			glyphs,
			{...build, start, family: 'Test Combined'},
			{format, merge},
		);
		assert.deepEqual(await readSifm(merged, format), record);
		const combined = await readOutput(merged, format);
		assert.equal(combined.cmap[48], 1);
		assert.equal(combined.cmap[codePoint(square)], 1);
		assert.equal(combined.cmap[start], 2);
		assert.equal(combined.cmap[start + wide.index], 3);
		assert.equal(combined['OS/2'].usFirstCharIndex, 48);
		assert.equal(combined['OS/2'].usLastCharIndex, 65_535);
	});
}

test('reference fonts report occupied codes across private-use areas', async () => {
	const start = 0xf_12_34;
	const icons = await generateFont({...build, start});
	const merge = {bytes: await referenceBytes(), metrics, preferIcons: false};
	const combined = await exportFont(
		icons,
		{...build, start, family: 'Test Combined'},
		{
			format: 'ttf',
			merge,
		},
	);
	const reference = await readReference(combined);
	assert.deepEqual(reference.codes, [defaultStart, start, start + wide.index]);
});

const examples = [siGithub, siGo, siAmg].map(({path, slug}, index) => ({
	path,
	slug,
	index,
}));

function variantSettings(style, limit = '') {
	return {
		...defaultSettings(iconMetrics, style),
		maxCells: parseMaxCells(limit),
	};
}

for (const style of ['regular', 'fit', 'code']) {
	test(`${style} defaults to cap center in the preview and exported font`, async () => {
		const defaults = defaultSettings(metrics, style);
		assert.equal(defaults.align, 'cap');
		const [, bottom, , top] = svgPathBbox(layoutGlyph(square, defaults).d);
		assert.equal(bottom + top, metrics.capHeight);
		const box = alignmentBox(defaults);
		assert.equal(2 * box.top - box.height, top + bottom);
		const bytes = await generateFont({...build, settings: defaults});
		const font = await readOutput(bytes, 'ttf');
		const glyph = font.glyf[font.cmap[defaultStart]];
		assert.ok(Math.abs(glyph.yMin + glyph.yMax - metrics.capHeight) <= 1);
	});
}

for (const [align, top] of [
	['cap', 1020],
	['x', 900],
	['line', 1200],
	['baseline', 1200],
	['top', 1200],
]) {
	test(`the preview box follows ${align} alignment before offsets`, () => {
		const defaults = {...variantSettings('fit'), align};
		const box = alignmentBox(defaults);
		assert.deepEqual(box, {height: 1200, top});
		const [, bottom, , highest] = svgPathBbox(layoutGlyph(wide, defaults).d);
		assert.equal(highest, box.top);
		assert.equal(bottom, box.top - box.height);
		assert.deepEqual(alignmentBox({...defaults, y: 10}), box);
	});
}

test('Code defaults to 7 cells for single-row OSC 66', () => {
	const defaults = defaultSettings(iconMetrics, 'code');
	assert.equal(defaults.maxCells, 7);
	assert.equal(layoutGlyph(siAmg, defaults).advance, 7 * iconMetrics.cell);
});

for (const [style, slug] of [
	['regular', 'github'],
	['fit', 'go'],
	['code', 'go'],
]) {
	test(`${style} URLs omit the default preview icon and cell limit`, () => {
		const limit = String(defaultSettings(iconMetrics, 'code').maxCells);
		const previous = new URLSearchParams(
			'style=code&slug=amg&maxCells=12&q=test',
		);
		const expected = style === 'regular' ? {q: 'test'} : {style, q: 'test'};
		const update = fontParameters(previous, limit, {style, slug, limit});
		const preview = fontParameters(previous, limit, {style});
		assert.deepEqual(Object.fromEntries(update), expected);
		assert.deepEqual(Object.fromEntries(preview), expected);
	});
}

for (const limit of ['12', '']) {
	test(`Code URLs preserve a custom icon and maxCells=${limit}`, () => {
		const defaults = new URLSearchParams('style=code&slug=go&maxCells=7');
		const next = fontParameters(defaults, '7', {
			style: 'code',
			slug: 'github',
			limit,
		});
		assert.equal(next.toString(), `style=code&slug=github&maxCells=${limit}`);
	});
}

test('Code accepts unlimited or a positive integer limit and rejects invalid input', async () => {
	assert.equal(parseMaxCells(''), Infinity);
	assert.equal(parseMaxCells('123'), 123);
	assert.ok(
		['0', '-1', '2.5', '1e2', '7px', '01', ' ', '9007199254740992'].every(
			(value) => Number.isNaN(parseMaxCells(value)),
		),
	);
	await assert.rejects(
		generateFont({...build, settings: variantSettings('code', '0')}),
		RangeError,
	);
});

for (const [width, height, limit, cells] of [
	[2, 24, '', 1],
	[18, 24, '', 2],
	[24, 6.400007, '', 8],
	[24, 9, '', 5],
	[24, 2, '', 24],
	[24, 2, '7', 7],
	[24, 2, '11', 11],
]) {
	test(`Code centers ${width} × ${height} in ${cells} half-em steps with limit ${limit || 'off'}`, () => {
		const icon = {...square, path: `M1 2h${width}v${height}h-${width}Z`};
		const {advance, d} = layoutGlyph(icon, {
			...variantSettings('code', limit),
			align: 'line',
		});
		const [left, top, right, bottom] = svgPathBbox(d);
		assert.equal(advance, cells * 600);
		assert.ok(left >= 0);
		assert.ok(right <= advance);
		assert.ok(top >= 0);
		assert.ok(bottom <= 1200);
		assert.equal(left + right, advance);
		assert.equal(top + bottom, 1200);
		assert.ok(
			Math.abs((right - left) / (bottom - top) - width / height) < 1e-6,
		);
	});
}

test('Fit uses the full height without quantizing the advance or applying a Code limit', () => {
	const fit = layoutGlyph(siGo, variantSettings('fit', '1'));
	assert.equal(fit.advance, Math.trunc(svgPathBbox(fit.d)[2]));
	assert.ok(fit.advance > 5 * 600);
	assert.deepEqual(fit, layoutGlyph(siGo, variantSettings('fit')));
	assert.equal(layoutGlyph(wide, variantSettings('fit')).advance, 2400);
});

for (const format of Object.keys(signatures)) {
	test(`${format} stores Code widths in hmtx with an optional limit`, async () => {
		async function readCode(limit) {
			const family = 'Simple Icons Code';
			const spec = {
				...build,
				icons: examples,
				family,
				settings: variantSettings('code', limit),
			};
			const result = await download(spec, {format});
			const record = await readSifm(result, format);
			assert.equal(record.variant, 'code');
			assert.equal(record.cellWidth, 600);
			assert.equal(record.maxCells, limit ? Number(limit) : null);
			assert.deepEqual(record.icons, {
				github: 'U+EA01',
				go: 'U+EA02',
				amg: 'U+EA03',
			});
			const font = await readOutput(result, format);
			assert.equal(font.head.unitsPerEm, 1200);
			assert.equal(font.name.fontFamily, family);
			assert.equal(font.hhea.ascent, 1200);
			assert.equal(font.hhea.descent, 0);
			return examples.map(
				(icon) => font.glyf[font.cmap[codePoint(icon)]].advanceWidth,
			);
		}

		const full = await readCode('');
		assert.deepEqual(full.slice(0, 2), [1200, 3000]);
		assert.ok(full[2] > 4200);
		assert.deepEqual(await readCode('7'), [1200, 3000, 4200]);
		assert.deepEqual(await readCode('3'), [1200, 1800, 1800]);
	});
}

test('merging Code preserves text metrics and scales half-em widths to the original em', async () => {
	const merge = {
		bytes: await referenceBytes(),
		metrics,
		preferIcons: true,
	};
	const spec = {
		...build,
		family: 'Merged Code',
		icons: examples,
		settings: {
			...defaultSettings({...metrics, cell: metrics.unitsPerEm / 2}, 'code'),
			maxCells: 7,
		},
	};
	const font = await readOutput(
		await download(spec, {format: 'ttf', merge}),
		'ttf',
	);
	assert.equal(font.hhea.ascent, metrics.ascent);
	assert.equal(font.hhea.descent, metrics.descent);
	assert.equal(font['OS/2'].sCapHeight, metrics.capHeight);
	assert.deepEqual(
		examples.map(
			(icon) =>
				(font.glyf[font.cmap[codePoint(icon)]].advanceWidth * 2) /
				font.head.unitsPerEm,
		),
		[2, 5, 7],
	);
});

test('Code scales the cell once before computing the merged advance', async () => {
	const spec = {
		...build,
		icons: examples,
		settings: defaultSettings({...iconMetrics, cell: 601}, 'code'),
	};
	const bytes = await download(spec, {
		format: 'ttf',
		merge: {bytes: await referenceBytes(), metrics, preferIcons: true},
	});
	const record = await readSifm(bytes, 'ttf');
	assert.equal(record.unitsPerEm, 1950);
	assert.equal(record.cellWidth, 977);
	const font = await readOutput(bytes, 'ttf');
	assert.equal(
		font.glyf[font.cmap[defaultStart + 1]].advanceWidth,
		5 * record.cellWidth,
	);
});

test('a merge that keeps all text records an empty icon map and preserves other metadata', async () => {
	const source = opentype.parse(await referenceBytes());
	source.glyphs.get(0).name = '.notdef';
	source.glyphs.get(1).name = 'square';
	source.metas = {TEST: 'preserve me', SIFM: 'stale'};
	const bytes = await download(
		{...build, icons: [square]},
		{
			format: 'ttf',
			merge: {bytes: source.toArrayBuffer(), metrics, preferIcons: false},
		},
	);
	const record = await readSifm(bytes, 'ttf');
	assert.deepEqual(record.icons, {});
	assert.equal(record.iconCount, 0);
	assert.equal(record.unicodeStart, null);
	assert.equal(record.unicodeEnd, null);
	assert.equal(opentype.parse(bytes).tables.meta.TEST, 'preserve me');
});

test('Code keeps relative curves inside a capped wordmark when writing TrueType outlines', async () => {
	const bytes = await generateFont({
		...build,
		icons: [{...square, path: siUdotsdotnews.path}],
		settings: {...variantSettings('code', '7'), align: 'line'},
	});
	const font = await readOutput(bytes, 'ttf');
	const glyph = font.glyf[font.cmap[defaultStart]];
	assert.equal(glyph.advanceWidth, 4200);
	assert.ok(glyph.xMin >= 0);
	assert.ok(glyph.xMax <= glyph.advanceWidth);
	assert.ok(glyph.yMin >= 0);
	assert.ok(glyph.yMax <= 1200);
});

for (const style of ['fit', 'code']) {
	test(`${style} applies the reference cell, alignment, size, offsets and font metrics to preview and export`, async () => {
		const adjusted = {
			...defaultSettings({...metrics, lineGap: 100}, style),
			width: 'two',
			align: 'baseline',
			scale: 80,
			x: -2,
			y: 10,
		};
		const {advance, d} = layoutGlyph(wide, adjusted);
		assert.equal(advance, 2400);
		assert.deepEqual(svgPathBbox(d), [201, 195, 2121, 1155]);
		const input = await generateFont({...build, settings: adjusted});
		const font = await readOutput(input, 'ttf');
		const glyph = font.glyf[font.cmap[codePoint(wide)]];
		assert.equal(glyph.advanceWidth, advance);
		assert.deepEqual(
			[glyph.xMin, glyph.yMin, glyph.xMax, glyph.yMax],
			svgPathBbox(d),
		);
		const reference = await readReference(input);
		assert.deepEqual(reference.metrics, {
			...adjusted.metrics,
			cell: advance,
		});
		assert.equal(font.post.isFixedPitch, 1);
		const merged = await exportFont(
			input,
			{...build, settings: adjusted, family: 'Merged'},
			{
				format: 'ttf',
				merge: {bytes: await referenceBytes(), metrics, preferIcons: true},
			},
		);
		const record = await readSifm(merged, 'ttf');
		assert.equal(record.variant, style);
		const result = await readOutput(merged, 'ttf');
		assert.equal(result.hhea.lineGap, 100);
		assert.equal(result['OS/2'].sTypoLineGap, 100);
		assert.equal(
			result.glyf[result.cmap[codePoint(wide)]].advanceWidth,
			advance,
		);
		await assert.rejects(
			generateFont({
				...build,
				settings: {...adjusted, metrics: {...metrics, cell: 0}},
			}),
			RangeError,
		);
	});
}

test('Code respects the edited grid and cap across width modes and scales inside the assigned cells', () => {
	const code = {...defaultSettings(metrics, 'code'), maxCells: 2};
	const widths = ['one', 'two', 'em', 'auto', 'fit'].map((width) => {
		const glyph = layoutGlyph(wide, {...code, width, scale: 50});
		const [left, , right] = svgPathBbox(glyph.d);
		return [glyph.advance, right - left];
	});
	assert.deepEqual(widths, [
		[1200, 600],
		...Array.from({length: 4}, () => [2400, 1200]),
	]);
	assert.equal(
		layoutGlyph(wide, defaultSettings(metrics, 'code')).advance,
		3600,
	);
});

test('Fit sizes the advance with the outline and aligns to the chosen guide', () => {
	const fit = {...defaultSettings(metrics, 'fit'), scale: 80, align: 'top'};
	const glyph = layoutGlyph(wide, fit);
	assert.equal(glyph.advance, 3120);
	assert.deepEqual(svgPathBbox(glyph.d), [0, 240, 3120, 1800]);
	assert.deepEqual(
		svgPathBbox(layoutGlyph(wide, {...fit, align: 'x'}).d),
		[0, -253.5, 3120, 1306.5],
	);
});
