import {atom, useAtomValue} from 'jotai';
import {unwrap} from 'jotai/utils';
import {languageCodeAtom} from '#atom';
import {gettext} from './_utils.i18n.js';
import en from './en.i18n.js';

export type Internationalization = typeof en;

export enum LanguageCode {
	Arabic = 'ar',
	Chinese = 'zh',
	ChineseTraditional = 'zh-Hant',
	Dutch = 'nl-NL',
	English = 'en',
	Finnish = 'fi-FI',
	French = 'fr-FR',
	German = 'de-DE',
	GermanSwiss = 'de-CH',
	Greek = 'el-GR',
	Hindi = 'hi-IN',
	Italian = 'it-IT',
	Japanese = 'ja-JP',
	Korean = 'ko-KR',
	NorwegianBokmal = 'nb-NO',
	Polish = 'pl-PL',
	Portuguese = 'pt-PT',
	Romanian = 'ro-RO',
	Russian = 'ru-RU',
	SerbianCyrillic = 'sr-Cyrl-RS',
	SerbianLatin = 'sr-Latn-RS',
	Spanish = 'es-ES',
	Swedish = 'sv-SE',
	Turkish = 'tr-TR',
	Ukrainian = 'uk-UA',
}

type Locale = {
	languageName: string;
	load: () => Promise<{default: Internationalization}>;
};

export const translations: Record<LanguageCode, Locale> = {
	/* eslint-disable perfectionist/sort-objects -- Preserve the language switcher order. */
	[LanguageCode.English]: {
		languageName: 'English',
		load: async () => ({default: en}),
	},
	[LanguageCode.Chinese]: {
		languageName: '简体中文',
		load: async () => import('./zh.i18n.js'),
	},
	[LanguageCode.ChineseTraditional]: {
		languageName: '繁體中文',
		load: async () => import('./zh-hant.i18n.js'),
	},
	[LanguageCode.Arabic]: {
		languageName: 'العربية',
		load: async () => import('./ar.i18n.js'),
	},
	[LanguageCode.Dutch]: {
		languageName: 'Nederlands',
		load: async () => import('./nl-nl.i18n.js'),
	},
	[LanguageCode.Finnish]: {
		languageName: 'Suomi',
		load: async () => import('./fi-fi.i18n.js'),
	},
	[LanguageCode.French]: {
		languageName: 'Français',
		load: async () => import('./fr-fr.i18n.js'),
	},
	[LanguageCode.German]: {
		languageName: 'Deutsch (Deutschland)',
		load: async () => import('./de-de.i18n.js'),
	},
	[LanguageCode.GermanSwiss]: {
		languageName: 'Deutsch (Schweiz)',
		load: async () => import('./de-ch.i18n.js'),
	},
	[LanguageCode.Greek]: {
		languageName: 'Ελληνικά',
		load: async () => import('./el-gr.i18n.js'),
	},
	[LanguageCode.Hindi]: {
		languageName: 'हिन्दी',
		load: async () => import('./hi-in.i18n.js'),
	},
	[LanguageCode.Italian]: {
		languageName: 'Italiano',
		load: async () => import('./it-it.i18n.js'),
	},
	[LanguageCode.Japanese]: {
		languageName: '日本語',
		load: async () => import('./ja-jp.i18n.js'),
	},
	[LanguageCode.Korean]: {
		languageName: '한국어',
		load: async () => import('./ko-kr.i18n.js'),
	},
	[LanguageCode.NorwegianBokmal]: {
		languageName: 'Norsk bokmål',
		load: async () => import('./nb-no.i18n.js'),
	},
	[LanguageCode.Polish]: {
		languageName: 'Polski',
		load: async () => import('./pl-pl.i18n.js'),
	},
	[LanguageCode.Portuguese]: {
		languageName: 'Português',
		load: async () => import('./pt-pt.i18n.js'),
	},
	[LanguageCode.Romanian]: {
		languageName: 'Română',
		load: async () => import('./ro-ro.i18n.js'),
	},
	[LanguageCode.Russian]: {
		languageName: 'Русский',
		load: async () => import('./ru-ru.i18n.js'),
	},
	[LanguageCode.SerbianCyrillic]: {
		languageName: 'Српски (ћирилица)',
		load: async () => import('./sr-cyrl-rs.i18n.js'),
	},
	[LanguageCode.SerbianLatin]: {
		languageName: 'Srpski (latinica)',
		load: async () => import('./sr-latn-rs.i18n.js'),
	},
	[LanguageCode.Spanish]: {
		languageName: 'Español',
		load: async () => import('./es-es.i18n.js'),
	},
	[LanguageCode.Swedish]: {
		languageName: 'Svenska',
		load: async () => import('./sv-se.i18n.js'),
	},
	[LanguageCode.Turkish]: {
		languageName: 'Türkçe',
		load: async () => import('./tr-tr.i18n.js'),
	},
	[LanguageCode.Ukrainian]: {
		languageName: 'Українська',
		load: async () => import('./uk-ua.i18n.js'),
	},
	/* eslint-enable perfectionist/sort-objects */
};

export function resolveLanguageCode(value: unknown): LanguageCode {
	return typeof value === 'string' && Object.hasOwn(translations, value)
		? (value as LanguageCode)
		: LanguageCode.English;
}

const english = {gettext, i18n: en, languageCode: LanguageCode.English};
const translationAtom = atom(async (get) => {
	const languageCode = resolveLanguageCode(get(languageCodeAtom));
	try {
		const {default: i18n} = await translations[languageCode].load();
		return {gettext, i18n, languageCode};
	} catch {
		return english;
	}
});

// Keep the current language and page state while the next dictionary loads.
const activeTranslation = unwrap(
	translationAtom,
	(previous) => previous ?? english,
);
export const useI18n = () => useAtomValue(activeTranslation);
