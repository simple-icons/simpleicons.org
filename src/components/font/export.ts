import type {TTF} from 'fonteditor-core';
import type {Metrics} from './engine.js';

export type FontFormat = 'ttf' | 'otf' | 'woff' | 'woff2';
export type Merge = {
	bytes: ArrayBuffer;
	metrics: Metrics;
	preferIcons: boolean;
};
export type ExportOptions = {
	format: FontFormat;
	merge?: Merge;
};

// The source glyph IDs stay in place. Keep the original layout tables verbatim
// since the outline writers don't serialize e.g. contextual substitutions.
function tablesOf(bytes: ArrayBuffer) {
	const view = new DataView(bytes);
	const tables = new Map<string, Uint8Array<ArrayBuffer>>();
	const count = view.getUint16(4);
	for (let i = 0; i < count; i++) {
		const entry = 12 + i * 16;
		const tag = String.fromCodePoint(...new Uint8Array(bytes, entry, 4));
		tables.set(
			tag,
			new Uint8Array(
				bytes,
				view.getUint32(entry + 8),
				view.getUint32(entry + 12),
			),
		);
	}

	return tables;
}

function checksum(view: DataView, start = 0, end = view.byteLength) {
	let sum = 0;
	for (let i = start; i < end; i += 4) sum += view.getUint32(i);
	return sum;
}

// Rebuild the SFNT directory after adding tables, including the checksums for
// each padded table and the checksum adjustment of the complete font.
function pack(tables: ReturnType<typeof tablesOf>) {
	const count = tables.size;
	let offset = 12 + count * 16;
	const padded = (size: number) => Math.ceil(size / 4) * 4;
	let size = offset;
	const tags: string[] = [];
	for (const [tag, table] of tables) {
		size += padded(table.length);
		tags.push(tag);
	}

	const bytes = new ArrayBuffer(size);
	const view = new DataView(bytes);
	const data = new Uint8Array(bytes);
	const exponent = Math.floor(Math.log2(count));
	const range = 2 ** exponent * 16;
	view.setUint32(0, tables.has('CFF ') ? 0x4f_54_54_4f : 0x1_00_00);
	view.setUint16(4, count);
	view.setUint16(6, range);
	view.setUint16(8, exponent);
	view.setUint16(10, 16 * count - range);
	let adjustment = 0;
	let entry = 12;
	for (const tag of tags.toSorted()) {
		const table = tables.get(tag)!;
		data.set(table, offset);
		if (tag === 'head') {
			adjustment = offset + 8;
			view.setUint32(adjustment, 0);
			if (tables.has('CFF ')) view.setInt16(offset + 50, 0);
		}

		data.set(new TextEncoder().encode(tag), entry);
		view.setUint32(
			entry + 4,
			checksum(view, offset, offset + padded(table.length)),
		);
		view.setUint32(entry + 8, offset);
		view.setUint32(entry + 12, table.length);
		offset += padded(table.length);
		entry += 16;
	}

	view.setUint32(adjustment, 0xb1_b0_af_ba - checksum(view));
	return bytes;
}

export function supportsMerge(bytes: ArrayBuffer) {
	const tables = tablesOf(bytes);
	return (
		(tables.has('glyf') || tables.has('CFF ')) &&
		['fvar', 'CFF2', 'COLR', 'sbix', 'CBDT', 'SVG '].every(
			(tag) => !tables.has(tag),
		)
	);
}

function resize(glyph: TTF.Glyph, ratio: number) {
	if (ratio === 1) return;
	for (const contour of glyph.contours) {
		for (const point of contour) {
			point.x = Math.round(point.x * ratio);
			point.y = Math.round(point.y * ratio);
		}
	}

	for (const key of [
		'xMin',
		'xMax',
		'yMin',
		'yMax',
		'leftSideBearing',
		'advanceWidth',
	] as const) {
		glyph[key] = Math.round(glyph[key] * ratio);
		if (Math.abs(glyph[key]) > 32_767)
			throw new RangeError('Glyph exceeds font bounds');
	}
}

function appendIcons(base: TTF.TTFObject, icons: TTF.TTFObject, merge: Merge) {
	const ratio = base.head['unitsPerEm']! / icons.head['unitsPerEm']!;
	for (const glyph of icons.glyf.slice(1)) {
		const code = glyph.unicode[0]!;
		const id = base.cmap[code];
		if (id) {
			if (!merge.preferIcons) continue;
			const original = base.glyf[id]!;
			original.unicode = original.unicode.filter((value) => value !== code);
		}

		resize(glyph, ratio);
		base.glyf.push(glyph);
	}

	if (base.glyf.length > 65_535) throw new RangeError('Too many glyphs');
	updateMetrics(base, icons, ratio, merge.metrics);
	base.post.format = 3;
	base.post.isFixedPitch = Number(
		base.glyf.every(
			(g) => !g.advanceWidth || g.advanceWidth === merge.metrics.cell,
		),
	);
}

function updateMetrics(
	base: TTF.TTFObject,
	icons: TTF.TTFObject,
	ratio: number,
	source: Metrics,
) {
	// Preserve the text font's distinct hhea and OS/2 metrics unless edited.
	const os = base['OS/2'];
	const line = icons.hhea;
	if (line.ascent !== source.ascent) {
		base.hhea.ascent = Math.round(line.ascent * ratio);
		os.sTypoAscender = base.hhea.ascent;
	}

	if (line.descent !== source.descent) {
		base.hhea.descent = Math.round(line.descent * ratio);
		os.sTypoDescender = base.hhea.descent;
	}

	if (line.lineGap !== source.lineGap) {
		base.hhea.lineGap = Math.round(line.lineGap * ratio);
		os.sTypoLineGap = base.hhea.lineGap;
	}

	if (icons['OS/2'].sCapHeight !== source.capHeight)
		os.sCapHeight = Math.round(icons['OS/2'].sCapHeight * ratio);
	if (icons['OS/2'].sxHeight !== source.xHeight)
		os.sxHeight = Math.round(icons['OS/2'].sxHeight * ratio);
	os.usWinAscent = Math.max(
		os.usWinAscent,
		Math.round(icons['OS/2'].usWinAscent * ratio),
	);
	os.usWinDescent = Math.max(
		os.usWinDescent,
		Math.round(icons['OS/2'].usWinDescent * ratio),
	);
}

// Preserve localized credits, licenses and feature names (e.g. stylistic sets).
// Replace only the identifiers that could conflict with the installed source.
function renamed(source: Uint8Array<ArrayBuffer>, family: string) {
	const view = new DataView(source.buffer, source.byteOffset, source.length);
	const ps = family.replaceAll(/[^-0-9a-z]/gi, '').slice(-63);
	const names = new Map([
		[1, family],
		[3, ps],
		[4, family],
		[6, ps],
		[16, family],
		[18, family],
		[21, family],
		[25, ps],
	]);
	const pool = view.getUint16(4);
	const data = [...source];
	for (let i = 0; i < view.getUint16(2); i++) {
		const entry = 6 + i * 12;
		const name = names.get(view.getUint16(entry + 6));
		if (!name) continue;
		const offset = data.length - pool;
		if (offset > 65_535) throw new RangeError('Name table too large');
		if (view.getUint16(entry) === 1)
			data.push(...new TextEncoder().encode(name));
		else
			for (let j = 0; j < name.length; j++) {
				// eslint-disable-next-line unicorn/prefer-code-point -- Write UTF-16 code units.
				const code = name.charCodeAt(j);
				data.push(Math.floor(code / 256), code % 256);
			}

		const size = data.length - pool - offset;
		data.splice(
			entry + 8,
			4,
			Math.floor(size / 256),
			size % 256,
			Math.floor(offset / 256),
			offset % 256,
		);
	}

	return Uint8Array.from(data);
}

// The writer underestimates nesting depth for compound TrueType glyphs.
function preserveMaxima(original: Uint8Array, output: Uint8Array) {
	const prior = new DataView(
		original.buffer,
		original.byteOffset,
		original.length,
	);
	const next = new DataView(output.buffer, output.byteOffset, output.length);
	// Keep the generated glyph count and cover both sets of outlines.
	for (let offset = 6; offset < 32; offset += 2) {
		next.setUint16(
			offset,
			Math.max(prior.getUint16(offset), next.getUint16(offset)),
		);
	}
}

// Icon fonts cover a single private-use area. The writer uses a BMP-only
// OS/2 range even when it emits a full Unicode (Windows UCS-4) cmap.
function prepareIcons(bytes: ArrayBuffer) {
	const tables = tablesOf(bytes);
	const cmap = tables.get('cmap')!;
	const view = new DataView(cmap.buffer, cmap.byteOffset, cmap.length);
	for (let i = 0; i < view.getUint16(2); i++) {
		if (view.getUint32(4 + i * 8) !== 0x3_00_0a) continue;
		const os = Uint8Array.from(tables.get('OS/2')!);
		tables.set('OS/2', os);
		os[46] = 0x02; // Non-BMP, bit 57.
		os[50] = 0x04; // Supplementary private use, bit 90.
		os.fill(255, 64, 68);
		return pack(tables);
	}

	return bytes;
}

async function mergeFont(bytes: ArrayBuffer, merge: Merge, family: string) {
	if (!supportsMerge(merge.bytes)) throw new Error('Unsupported font');
	const core = await import('fonteditor-core');
	const editor = core.default.default ?? core.default;
	const original = tablesOf(merge.bytes);
	const isHinting = original.has('glyf');
	const base = isHinting
		? new editor.TTFReader({hinting: isHinting}).read(merge.bytes)
		: editor.otf2ttfobject(merge.bytes, {});
	const codes = Object.keys(base.cmap);
	if (codes.length === 0) throw new Error('Missing character map');
	const icons = new editor.TTFReader().read(bytes);
	appendIcons(base, icons, merge);
	const tables = tablesOf(
		new editor.TTFWriter({hinting: isHinting}).write(base),
	);
	if (isHinting) preserveMaxima(original.get('maxp')!, tables.get('maxp')!);
	tables.set('name', renamed(original.get('name')!, family));
	for (const tag of [
		'GSUB',
		'GPOS',
		'GDEF',
		'BASE',
		'kern',
		'gasp',
		'MATH',
		'morx',
		'kerx',
		'feat',
	]) {
		const value = original.get(tag);
		if (value) tables.set(tag, value);
	}

	// The TrueType writer resets the Unicode ranges to private use only.
	const os = tables.get('OS/2')!;
	const prior = original.get('OS/2')!;
	const isSupplementary = Object.keys(icons.cmap).some(
		(code) => Number(code) > 65_535,
	);
	if (isSupplementary || codes.some((code) => Number(code) > 65_535))
		os.fill(255, 66, 68);
	if (isSupplementary && codes.every((code) => Number(code) > 65_535))
		os.fill(255, 64, 66);
	os.set(prior.subarray(2, 4), 2);
	os.set(prior.subarray(42, 58), 42);
	// eslint-disable-next-line no-bitwise -- Non-BMP (bit 57) or BMP private use (bit 60).
	os[46] = os[46]! | (isSupplementary ? 0x02 : 0x10);
	// eslint-disable-next-line no-bitwise -- Supplementary private use (bit 90).
	if (isSupplementary) os[50] = os[50]! | 0x04;
	return pack(tables);
}

async function toCff(bytes: ArrayBuffer, family: string) {
	const module = await import('opentype.js');
	const ot = module.default ?? module;
	const tables = tablesOf(bytes);
	const font = ot.parse(bytes);
	const glyphs = Array.from({length: font.glyphs.length}, (_, index) => {
		const glyph = font.glyphs.get(index);
		glyph.name = index === 0 ? '.notdef' : 'gid' + index;
		return glyph;
	});
	const converted = new ot.Font({
		familyName: family,
		styleName: font.getEnglishName('fontSubfamily') || 'Regular',
		postScriptName: family.replaceAll(/[^-0-9a-z]/gi, '').slice(-63),
		unitsPerEm: font.unitsPerEm,
		ascender: font.ascender,
		descender: font.descender,
		glyphs,
	});
	const cff = tablesOf(converted.toArrayBuffer());
	for (const tag of ['glyf', 'loca', 'fpgm', 'cvt ', 'prep', 'gasp'])
		tables.delete(tag);
	tables.set('CFF ', cff.get('CFF ')!);
	tables.set('maxp', cff.get('maxp')!);
	return pack(tables);
}

export async function exportFont(
	icons: ArrayBuffer,
	family: string,
	{format, merge}: ExportOptions,
) {
	const bytes = merge
		? await mergeFont(icons, merge, family)
		: prepareIcons(icons);
	switch (format) {
		case 'ttf': {
			return bytes;
		}

		case 'otf': {
			return toCff(bytes, family);
		}

		case 'woff': {
			const core = await import('fonteditor-core');
			const editor = core.default.default ?? core.default;
			const {zlibSync} = await import('fflate');
			return editor.ttf2woff(bytes, {
				metadata: undefined,
				deflate: (data) => [...zlibSync(Uint8Array.from(data))],
			});
		}

		case 'woff2': {
			const {compress} = await import('woff2-encoder');
			return Uint8Array.from(await compress(bytes)).buffer;
		}
	}
}
