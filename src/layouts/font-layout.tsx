import {useEffect, useMemo, useRef, useState} from 'react';
import {useMediaQuery} from '@uidotdev/usehooks';
import {useIcons, useIconsLoadRequest} from '#atom';
import {runFontTask} from '#components/font/client.js';
import Controls from '#components/font/controls.js';
import {
	type Build,
	type Variant,
	codePoint,
	defaultSettings,
	defaultStart,
	formatCode,
	iconMetrics,
	isValidRange,
	parseStart,
} from '#components/font/engine.js';
import ExportControls, {
	type LoadedFont,
	type Preferences,
} from '#components/font/export-controls.js';
import {supportsMerge} from '#components/font/export.js';
import {useLabels} from '#components/font/labels.js';
import Preview from '#components/font/preview.js';
import FontSource from '#components/font/source.js';
import {
	CodeControls,
	StylePicker,
	useFontStyle,
} from '#components/font/style.js';
import {
	measureMonospace,
	systemMonospace,
} from '#components/font/system-monospace.js';
import UnicodeRange, {type RangeChoice} from '#components/font/unicode.js';
import {CatalogLoading} from '#components/gallery/loading.js';
import SubpageHeader from '#components/header/subpage-header.js';
import {CopyText} from '#components/ui/copy-text.js';
import {useI18n} from '#hooks';
import {type Icon} from '#types';
import '#components/font/font.css';

function systemReference(): LoadedFont {
	return {
		name: 'System Monospace',
		metrics: measureMonospace(
			document.createElement('canvas').getContext('2d') ?? undefined,
		),
		codes: [],
	};
}

function initialLayouts(font: LoadedFont) {
	const metrics = font.face ? font.metrics : iconMetrics;
	return {
		regular: defaultSettings(font.metrics),
		fit: defaultSettings(metrics, 'fit'),
		code: defaultSettings(metrics, 'code'),
	};
}

function useReference() {
	const [font, setFont] = useState(systemReference);
	const [layouts, setLayouts] = useState(() => initialLayouts(font));
	const [failed, setFailed] = useState(false);
	const [busy, setBusy] = useState(false);
	const current = useRef<AbortController | undefined>(undefined);
	function applyReference(next: LoadedFont) {
		setFont(next);
		const metrics = next.face ? next.metrics : iconMetrics;
		setLayouts((previous) => ({
			regular: {...previous.regular, metrics: next.metrics},
			fit: {...previous.fit, metrics},
			code: {...previous.code, metrics},
		}));
	}

	async function load(file?: Promise<Blob>) {
		current.current?.abort();
		setFailed(false);
		if (!file) {
			setBusy(false);
			applyReference(systemReference());
			return;
		}

		const task = new AbortController();
		current.current = task;
		setBusy(true);
		try {
			const blob = await file;
			const bytes = await blob.arrayBuffer();
			const reference = await runFontTask(bytes, task.signal);
			const face = await new FontFace(
				'Reference' + crypto.randomUUID(),
				bytes,
			).load();
			if (task.signal.aborted) return;
			document.fonts.add(face);
			applyReference({
				...reference,
				face,
				...(supportsMerge(bytes) && {source: bytes}),
			});
		} catch {
			if (!task.signal.aborted) setFailed(true);
		} finally {
			if (!task.signal.aborted) setBusy(false);
		}
	}

	useEffect(() => () => current.current?.abort(), []);
	useEffect(
		() => () => {
			if (font.face) document.fonts.delete(font.face);
		},
		[font],
	);
	return {font, layouts, setLayouts, failed, busy, load};
}

function fontFamily(style: Variant, name: string, isMerged: boolean) {
	const variant = {
		regular: 'Simple Icons',
		code: 'Simple Icons Code',
		fit: 'Simple Icons Fit',
	}[style];
	if (isMerged) return name.slice(0, 36) + ' + ' + variant;
	return style === 'regular'
		? variant + ' ' + name.replace(/ regular$/i, '').slice(0, 42)
		: variant;
}

function ExportSummary({
	build: {family, start, version},
	included,
	isNarrow,
}: {
	readonly build: Build;
	readonly included: Icon[];
	readonly isNarrow: boolean;
}) {
	const t = useLabels();
	const first = included[0];
	const last = included.at(-1);
	// Keeping a conflicting text character leaves the other icon codes in place.
	const details = (
		<>
			{first && last && Number.isFinite(start) ? (
				<span>
					<span className="min-[741px]:max-[981px]:sr-only">{t.range}</span>{' '}
					<code dir="ltr">
						{formatCode(codePoint(first, start))}–
						{formatCode(codePoint(last, start))}
					</code>
				</span>
			) : null}
			<span className="fg-family">
				<span className="whitespace-nowrap">{t.fontFamily}</span>
				<CopyText key={family} text={family}>
					<code dir="auto">{family}</code>
				</CopyText>
			</span>
		</>
	);
	return (
		<footer className="fg-footer">
			<span>
				v{version} · {included.length.toLocaleString()} {t.icons}
			</span>
			{isNarrow ? (
				<details>
					<summary>{t.exportDetails}</summary>
					{details}
				</details>
			) : (
				details
			)}
		</footer>
	);
}

function Workshop({
	icons,
	version,
}: {
	readonly icons: Icon[];
	readonly version: string;
}) {
	const t = useLabels();
	const isNarrow = useMediaQuery('(max-width: 740px)');
	const {font, layouts, setLayouts, failed, busy, load} = useReference();
	const {
		settings,
		limit,
		slug: selectedSlug,
		update,
		preview,
	} = useFontStyle(layouts);
	const [preferences, setPreferences] = useState<Preferences>({
		format: 'ttf',
		merged: false,
		preferIcons: false,
	});
	const {format, merged, preferIcons} = preferences;
	const [choice, setChoice] = useState<RangeChoice>(defaultStart);
	const first = typeof choice === 'string' ? parseStart(choice) : choice;
	const start = isValidRange(first, icons.length) ? first : NaN;
	const glyphs = useMemo(
		() => icons.map(({path, slug, index}) => ({path, slug, index})),
		[icons],
	);
	const family = fontFamily(settings.style, font.name, merged);
	const build = useMemo(
		() => ({
			family,
			start,
			settings,
			version,
			icons: glyphs,
		}),
		[family, start, settings, version, glyphs],
	);
	const conflicts = useMemo(() => {
		const used = new Set(font.codes);
		return icons.filter((icon) => used.has(codePoint(icon, start)));
	}, [font, icons, start]);
	const included = useMemo(() => {
		if (!merged || preferIcons || conflicts.length === 0) return icons;
		const excluded = new Set(conflicts);
		return icons.filter((icon) => !excluded.has(icon));
	}, [conflicts, icons, merged, preferIcons]);
	const github = icons.find(({slug}) => slug === 'github');
	const range = (
		<UnicodeRange
			choice={choice}
			codes={font.codes}
			conflicts={conflicts.length}
			count={icons.length}
			github={
				!github || !Number.isFinite(start)
					? undefined
					: included.includes(github)
						? formatCode(codePoint(github, start))
						: t.omitted
			}
			hasReference={Boolean(font.face)}
			start={start}
			onChange={setChoice}
		/>
	);
	return (
		<>
			<ExportControls
				build={build}
				conflictCount={conflicts.length}
				font={font}
				isBusy={busy}
				preferences={preferences}
				onChange={setPreferences}
				onPreview={preview}
			/>
			<div className="fg-workspace">
				<div className="fg-side">
					<StylePicker
						example={icons.find((icon) => icon.slug === 'go')}
						style={settings.style}
						onChange={(value) => {
							update('style', value);
						}}
					/>
					<FontSource
						isSystem={!font.face}
						name={busy ? t.loading : font.face ? font.name : t.monospace}
						onSelect={(file) => {
							setPreferences({format, merged: false, preferIcons: false});

							void load(file);
						}}
					/>
					{failed ? <p role="alert">{t.fileError}</p> : null}
					{isNarrow ? (
						<details className="fg-mobile-range">
							<summary>
								{t.range} ·{' '}
								{Number.isFinite(start) ? formatCode(start) : t.invalidRange}
							</summary>
							{range}
						</details>
					) : (
						range
					)}
					{settings.style === 'code' && (
						<CodeControls
							limit={limit}
							onChange={(value) => {
								update('maxCells', value);
							}}
						/>
					)}
					<Controls
						isSystem={!font.face}
						reference={font.metrics}
						settings={settings}
						onChange={(next) => {
							setLayouts({...layouts, [next.style]: next});
						}}
						onReset={() => {
							const {style} = settings;
							const defaults = initialLayouts(font)[style];
							setLayouts({...layouts, [style]: defaults});
							if (style === 'code')
								update('maxCells', String(defaults.maxCells));
						}}
					/>
				</div>
				<Preview
					build={build}
					icons={icons}
					reference={font.face?.family ?? systemMonospace}
					slug={selectedSlug}
					onSelect={(value) => {
						update('slug', value);
					}}
				/>
			</div>
			<ExportSummary build={build} included={included} isNarrow={isNarrow} />
			{conflicts.length > 0 && (
				<details className="fg-conflicts">
					<summary>
						{conflicts.length} {t.conflicts}
					</summary>
					<p>{merged ? t.mergeWarning : t.warning}</p>
					<p>
						{conflicts
							.map(
								(icon) => icon.title + ' ' + formatCode(codePoint(icon, start)),
							)
							.join(' · ')}
					</p>
				</details>
			)}
		</>
	);
}

export default function FontLayout() {
	const [catalog] = useIcons();
	const [, retry] = useIconsLoadRequest();
	const {i18n} = useI18n();
	return (
		<div className="fg-page">
			<SubpageHeader />
			<main>
				{catalog.data.length > 0 ? (
					<Workshop icons={catalog.data} version={catalog.version} />
				) : catalog.error ? (
					<div role="alert">
						{i18n.openGraph.loadError}{' '}
						<button
							className="ui-button"
							type="button"
							onClick={() => {
								retry((value) => value + 1);
							}}
						>
							{i18n.openGraph.retry}
						</button>
					</div>
				) : (
					<CatalogLoading />
				)}
			</main>
		</div>
	);
}
