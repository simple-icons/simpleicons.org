import {useMemo, useState} from 'react';
import {IconInfoCircle} from '@tabler/icons-react';
import {useI18n} from '#hooks';
import {
	defaultStart,
	formatCode,
	privateAreas,
	suggestStart,
} from './engine.js';

const presets = [defaultStart, ...privateAreas.map(([start]) => start)];
const areaNames = ['SPUA-B', 'SPUA-A', 'BMP'];

function RangeGuide({github}: {readonly github: string | undefined}) {
	const t = useI18n().i18n.font;
	const [isOpen, setIsOpen] = useState(false);
	const descriptions = [t.planeB, t.planeA, t.bmp];
	return (
		<>
			<div className="fg-row">
				<h2>{t.range}</h2>
				<button
					aria-controls="fg-guide"
					aria-expanded={isOpen}
					className="fg-help"
					type="button"
					onClick={() => {
						setIsOpen(!isOpen);
					}}
				>
					<IconInfoCircle aria-hidden size={15} />
					{t.guide}
				</button>
			</div>
			<div className="fg-guide" hidden={!isOpen} id="fg-guide">
				<p>{t.areaHelp}</p>
				<dl>
					<div>
						<dt>
							{t.original} · {formatCode(defaultStart)}
						</dt>
						<dd>{t.originalHelp}</dd>
					</div>
					{privateAreas.map(([first, last], index) => (
						<div key={first}>
							<dt>
								{areaNames[index]} · {formatCode(first)}–{formatCode(last)}
							</dt>
							<dd>{descriptions[index]}</dd>
						</div>
					))}
				</dl>
				<p>{t.customHelp}</p>
				<h3>{t.metadataTitle}</h3>
				<p>{t.metadataHelp}</p>
				{github !== undefined && (
					<code className="my-1 block break-words" dir="ltr">
						SIFM.icons.github → {github}
					</code>
				)}
				<p>{t.metadataMerge}</p>
				<h3>{t.releases}</h3>
				<p>{t.releaseHelp}</p>
				<a
					href="https://www.unicode.org/faq/private_use.html"
					rel="noreferrer"
					target="_blank"
				>
					{t.learn}
				</a>
			</div>
		</>
	);
}

// A number selects a preset. Keep custom text intact while it is being edited.
export type RangeChoice = number | string;

export default function UnicodeRange({
	choice,
	start,
	count,
	codes,
	conflicts,
	github,
	hasReference,
	onChange,
}: {
	readonly choice: RangeChoice;
	readonly start: number;
	readonly count: number;
	readonly codes: number[];
	readonly conflicts: number;
	readonly github: string | undefined;
	readonly hasReference: boolean;
	readonly onChange: (choice: RangeChoice) => void;
}) {
	const t = useI18n().i18n.font;
	const suggestion = useMemo(() => suggestStart(codes, count), [codes, count]);
	const names = [t.original, ...areaNames];
	const isCustom = typeof choice === 'string';
	const isValid = Number.isFinite(start);
	return (
		<section className="fg-unicode">
			<RangeGuide github={github} />
			<select
				aria-describedby="fg-version-notice"
				aria-label={t.range}
				value={isCustom ? 'custom' : choice}
				onChange={(event) => {
					const {value} = event.target;
					onChange(
						value === 'custom'
							? start.toString(16).toUpperCase()
							: Number(value),
					);
				}}
			>
				{presets.map((first, index) => (
					<option key={first} value={first}>
						{names[index]} · {formatCode(first)} –{' '}
						{formatCode(first + count - 1)}
					</option>
				))}
				<option value="custom">{t.custom}</option>
			</select>
			{isCustom ? (
				<div className="fg-pair">
					<label>
						{t.start}
						<input
							aria-invalid={!isValid}
							autoComplete="off"
							dir="ltr"
							placeholder="U+100000"
							spellCheck={false}
							value={choice}
							onChange={(event) => {
								onChange(event.target.value);
							}}
						/>
					</label>
					<label>
						{t.end}
						<input
							readOnly
							dir="ltr"
							value={isValid ? formatCode(start + count - 1) : '—'}
						/>
					</label>
				</div>
			) : null}
			{!isValid && (
				<p role="alert">
					{t.invalidRange}{' '}
					{privateAreas
						.map(([a, b]) => formatCode(a) + '–' + formatCode(b))
						.join(' · ')}
				</p>
			)}
			{isValid && hasReference ? (
				<p aria-live="polite" className="fg-muted">
					{conflicts === 0 ? t.free : `${conflicts} ${t.conflicts}`}
				</p>
			) : null}
			{suggestion !== undefined &&
				(conflicts > 0 ||
					!isValid ||
					(!hasReference && start !== suggestion)) && (
					<button
						type="button"
						onClick={() => {
							onChange(
								presets.includes(suggestion)
									? suggestion
									: formatCode(suggestion),
							);
						}}
					>
						{t.suggest} {formatCode(suggestion)}
					</button>
				)}
			<p className="fg-muted" id="fg-version-notice">
				{t.versionNotice}
			</p>
			{isValid && start !== defaultStart ? (
				<p className="fg-muted">{t.remapped}</p>
			) : null}
		</section>
	);
}
