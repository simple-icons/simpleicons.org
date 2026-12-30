import assert from 'node:assert/strict';
import {readdir} from 'node:fs/promises';
import test from 'node:test';
import en from '../src/i18n/en.i18n.ts';

// Preserve guide step counts and the number of arguments in each gettext slot.
function messageShape(value, path) {
	if (typeof value === 'string') {
		assert.ok(value.trim(), path);
		const slots = value.match(/\{[^{}]*\}/g) ?? [];
		return {slots: slots.map((slot) => slot.split('|').length)};
	}

	if (Array.isArray(value)) {
		return value.map((item, index) => messageShape(item, path + '.' + index));
	}

	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => [
			key,
			messageShape(item, path + '.' + key),
		]),
	);
}

const directory = new URL('../src/i18n/', import.meta.url);
const expected = messageShape(en, 'en');
for (const file of await readdir(directory)) {
	if (
		file === 'en.i18n.ts' ||
		file.startsWith('_') ||
		!file.endsWith('.i18n.ts')
	)
		continue;
	test(file + ' has all messages, steps and placeholders', async () => {
		const {default: translation} = await import(new URL(file, directory));
		assert.deepEqual(messageShape(translation, file), expected);
		assert.notEqual(translation.font.intro, en.font.intro);
		assert.notEqual(translation.cdn.intro, en.cdn.intro);
	});
}
