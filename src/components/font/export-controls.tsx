import {useEffect, useRef, useState} from 'react';
import {IconDownload, IconFlask, IconLoader2} from '@tabler/icons-react';
import AppIcon from '#components/header/app-icon.js';
import {useI18n} from '#hooks';
import About from './about.js';
import {runFontTask} from './client.js';
import {type Build, type Reference, hasValidSettings} from './engine.js';
import {type FontFormat, mergedFullName} from './export.js';

export type LoadedFont = Reference & {face?: FontFace; source?: ArrayBuffer};
export type Preferences = {
	format: FontFormat;
	merged: boolean;
	preferIcons: boolean;
};

export default function ExportControls({
	font,
	build,
	isBusy,
	conflictCount,
	preferences,
	onChange,
	onPreview,
}: {
	readonly font: LoadedFont;
	readonly build: Build;
	readonly isBusy: boolean;
	readonly conflictCount: number;
	readonly preferences: Preferences;
	readonly onChange: (value: Preferences) => void;
	readonly onPreview: (style: 'fit' | 'code') => void;
}) {
	const t = useI18n().i18n.font;
	const {family} = build;
	const {format, merged, preferIcons} = preferences;
	const [exporting, setExporting] = useState(false);
	const [failure, setFailure] = useState<{
		build: Build;
		preferences: Preferences;
	}>();
	const download = useRef<AbortController | undefined>(undefined);
	useEffect(() => () => download.current?.abort(), []);
	async function save() {
		setFailure(undefined);
		setExporting(true);

		const task = new AbortController();
		download.current = task;
		try {
			const output =
				merged && font.source
					? {
							format,
							merge: {
								bytes: font.source,
								metrics: font.metrics,
								preferIcons,
							},
						}
					: {format};
			const bytes = await runFontTask({...build, output}, task.signal);
			const link = document.createElement('a');
			link.href = URL.createObjectURL(
				new Blob([bytes], {type: 'font/' + format}),
			);
			const fullName = merged ? mergedFullName(family, font.subfamily) : family;
			const name = fullName
				.replace(/^Simple Icons (?=(?:Code|Fit)$)/, 'SimpleIcons-')
				.replaceAll(/[^-0-9a-z]/gi, '');
			const suffix =
				build.settings.style === 'code' &&
				Number.isFinite(build.settings.maxCells)
					? '-' + build.settings.maxCells + 'cells'
					: '';
			link.download = name + suffix + '.' + format;
			link.click();
			setTimeout(() => {
				URL.revokeObjectURL(link.href);
			}, 30_000);
		} catch {
			setFailure({build, preferences});
		} finally {
			setExporting(false);
		}
	}

	return (
		<>
			<div className="fg-title">
				<div>
					<div className="fg-heading">
						<h1>
							<AppIcon name="font" />
							Simple Icons Font
						</h1>
						<span className="fg-experimental" title={t.status}>
							<IconFlask aria-hidden size={14} />
							{t.experimental}
						</span>
					</div>
					<p>
						{t.intro} <About icons={build.icons} onPreview={onPreview} />
					</p>
				</div>
				<div className="fg-export">
					<label>
						{t.format}
						<select
							disabled={exporting}
							value={format}
							onChange={(event) => {
								onChange({
									...preferences,
									format: event.target.value as FontFormat,
								});
							}}
						>
							{['ttf', 'otf', 'woff', 'woff2'].map((value) => (
								<option key={value} value={value}>
									{value.toUpperCase()}
								</option>
							))}
						</select>
					</label>
					<label>
						{t.content}
						<select
							disabled={isBusy || exporting}
							title={font.source ? undefined : t.needFont}
							value={merged ? 'merged' : 'icons'}
							onChange={(event) => {
								onChange({
									...preferences,
									merged: event.target.value === 'merged',
								});
							}}
						>
							<option value="icons">{t.iconsOnly}</option>
							<option disabled={!font.source} value="merged">
								{t.merged}
							</option>
						</select>
					</label>
					<button
						className="ui-button fg-download"
						data-size="large"
						disabled={
							isBusy ||
							exporting ||
							!Number.isFinite(build.start) ||
							!hasValidSettings(build.settings)
						}
						type="button"
						onClick={() => {
							void save();
						}}
					>
						{exporting ? (
							<IconLoader2 className="motion-safe:animate-spin" size={19} />
						) : (
							<IconDownload size={19} />
						)}
						<span>
							{exporting ? (
								t.building
							) : (
								<>
									{t.download}
									<span className="fg-filetype"> {format.toUpperCase()}</span>
								</>
							)}
						</span>
					</button>
				</div>
			</div>
			{font.face && !font.source ? (
				<div className="fg-export-note fg-muted">{t.unsupported}</div>
			) : null}
			{merged ? (
				<div className="fg-export-note fg-muted">
					{conflictCount > 0 && (
						<label>
							{conflictCount} {t.conflicts}
							<select
								disabled={exporting}
								value={preferIcons ? 'icons' : 'text'}
								onChange={(event) => {
									onChange({
										...preferences,
										preferIcons: event.target.value === 'icons',
									});
								}}
							>
								<option value="text">{t.keepText}</option>
								<option value="icons">{t.keepIcons}</option>
							</select>
						</label>
					)}
					<span>{t.license}</span>
				</div>
			) : null}
			{failure?.build === build && failure.preferences === preferences ? (
				<p role="alert">{merged ? t.mergeError : t.fontError}</p>
			) : null}
		</>
	);
}
