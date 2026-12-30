import {useEffect, useState} from 'react';
import {IconChevronDown, IconInfoCircle, IconSearch} from '@tabler/icons-react';
import {useMediaQuery} from '@uidotdev/usehooks';
import {CopyText} from '#components/ui/copy-text.js';
import {Dialog} from '#components/ui/dialog.js';
import {useI18n} from '#hooks';
import {type Icon} from '#types';
import {PromptExample} from './about.js';
import {runFontTask} from './client.js';
import {
	type Build,
	alignmentBox,
	codePoint,
	formatCode,
	hasValidSettings,
	layoutGlyph,
} from './engine.js';

function Picker({
	start,
	icons,
	selected,
	onSelect,
}: {
	readonly icons: Icon[];
	readonly selected: Icon;
	readonly start: number;
	readonly onSelect: (icon: Icon) => void;
}) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const {i18n} = useI18n();
	const t = i18n.font;
	const matches = open
		? icons
				.filter((icon) =>
					(icon.title + ' ' + icon.slug)
						.toLowerCase()
						.includes(query.trim().toLowerCase()),
				)
				.slice(0, 60)
		: [];
	return (
		<>
			<button
				className="ui-button"
				type="button"
				onClick={() => {
					setQuery('');
					setOpen(true);
				}}
			>
				<IconSearch size={15} />
				{selected.title}
				<IconChevronDown size={14} />
			</button>
			<Dialog
				isCloseVisible
				closeLabel={i18n.global.close}
				footer={null}
				isOpen={open}
				title={t.sample}
				onOpenChange={setOpen}
			>
				<h2 className="mb-4 text-lg font-semibold">{t.sample}</h2>
				<input
					aria-label={t.sample}
					className="fg-search"
					placeholder={t.sample}
					type="search"
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
					}}
				/>
				{!query && (
					<div className="fg-samples">
						{['github', 'go', 'amg'].map((name) => {
							const icon = icons.find((item) => item.slug === name);
							return icon ? (
								<button
									key={name}
									className="ui-button"
									type="button"
									onClick={() => {
										onSelect(icon);
										setOpen(false);
									}}
								>
									{icon.title}
								</button>
							) : null;
						})}
					</div>
				)}
				<div className="fg-list">
					{matches.length === 0 && <p>{t.none}</p>}
					{matches.map((icon) => (
						<button
							key={icon.slug}
							type="button"
							onClick={() => {
								onSelect(icon);
								setOpen(false);
							}}
						>
							<svg
								aria-hidden
								fill="currentColor"
								height={18}
								viewBox="0 0 24 24"
								width={18}
							>
								<path d={icon.path} />
							</svg>
							{icon.title}
							<code className="ms-auto">
								{formatCode(codePoint(icon, start))}
							</code>
						</button>
					))}
				</div>
			</Dialog>
		</>
	);
}

function usePreview(build: Build, selected: Icon) {
	const [face, setFace] = useState<FontFace>();
	useEffect(
		() => () => {
			if (face) document.fonts.delete(face);
		},
		[face],
	);
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		if (!Number.isFinite(build.start) || !hasValidSettings(build.settings))
			return;
		const controller = new AbortController();

		async function update() {
			try {
				const icons = build.icons.filter((icon) =>
					[
						selected.slug,
						'git',
						'nodedotjs',
						'typescript',
						'github',
						'npm',
					].includes(icon.slug),
				);
				const bytes = await runFontTask({...build, icons}, controller.signal);
				const nextFace = await new FontFace(
					'Icons' + crypto.randomUUID(),
					bytes,
				).load();
				if (controller.signal.aborted) return;
				document.fonts.add(nextFace);
				setFace(nextFace);
				setFailed(false);
			} catch {
				if (!controller.signal.aborted) setFailed(true);
			}
		}

		const timer = setTimeout(() => {
			void update();
		}, 65);
		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [build, selected]);
	return {family: face?.family, failed};
}

const widthTest = String.raw`printf '1234567\nA\033]66;w=5;X\007B\n'`;

function TerminalSupport({icons}: {readonly icons: Icon[]}) {
	const {i18n} = useI18n();
	const t = i18n.font;
	const [isOpen, setIsOpen] = useState(false);
	const go = isOpen && icons.find(({slug}) => slug === 'go');
	return (
		<>
			<button
				aria-haspopup="dialog"
				className="fg-terminal-info"
				type="button"
				onClick={() => {
					setIsOpen(true);
				}}
			>
				<IconInfoCircle aria-hidden size={15} />
				{t.terminalCompatibility}
			</button>
			<Dialog
				isCloseVisible
				closeLabel={i18n.global.close}
				footer={null}
				isOpen={isOpen}
				title={t.terminalCompatibility}
				onOpenChange={setIsOpen}
			>
				<div className="fg-about fg-terminal" dir="ltr">
					<h2 aria-hidden>{t.terminalCompatibility}</h2>
					<p>{t.terminalWidths}</p>
					{go ? <PromptExample icon={go} /> : null}
					<p>{t.terminalProtocol}</p>
					<section>
						<h3>{t.terminalCheck}</h3>
						<p>{t.terminalTest}</p>
						<CopyText text={widthTest}>
							<code>{widthTest}</code>
						</CopyText>
						<p>{t.terminalResult}</p>
					</section>
					<a
						href="https://sw.kovidgoyal.net/kitty/text-sizing-protocol/#detecting-if-the-terminal-supports-this-protocol"
						rel="noreferrer"
						target="_blank"
					>
						{t.protocol}
					</a>
				</div>
			</Dialog>
		</>
	);
}

function WidthReadout({
	advance,
	settings,
}: {
	readonly advance: number;
	readonly settings: Build['settings'];
}) {
	const {i18n} = useI18n();
	if (settings.style === 'regular') return null;
	const t = i18n.font;
	const em = advance / settings.metrics.unitsPerEm;
	const cells = advance / settings.metrics.cell;
	return (
		<span aria-live="polite" className="fg-width">
			{settings.style === 'code' ? (
				<strong>{cells === 1 ? t.oneCell : cells + ' ' + t.cells} · </strong>
			) : null}
			{Number(em.toFixed(3))} em
		</span>
	);
}

export default function Preview({
	slug,
	onSelect,
	icons,
	build,
	reference,
}: {
	readonly icons: Icon[];
	readonly slug: string | undefined;
	readonly onSelect: (value: string) => void;
	readonly build: Build;
	readonly reference: string;
}) {
	const t = useI18n().i18n.font;
	const isCompact = useMediaQuery('(max-width: 740px), (max-height: 680px)');
	const [contextOverride, setContextOverride] = useState<boolean>();
	const isContextOpen = contextOverride ?? !isCompact;
	const [guides, setGuides] = useState(true);
	const [grid, setGrid] = useState(true);
	const [size, setSize] = useState(18);
	const isVariable = build.settings.style !== 'regular';
	const selectedSlug = slug ?? (isVariable ? 'go' : 'github');
	const selected =
		icons.find((icon) => icon.slug === selectedSlug) ?? icons[0]!;
	const {family, failed} = usePreview(build, selected);
	const {metrics} = build.settings;
	const {ascent, descent, cell, unitsPerEm, capHeight, xHeight} = metrics;
	const glyph = hasValidSettings(build.settings)
		? layoutGlyph(selected, build.settings)
		: undefined;
	const advance = glyph?.advance ?? cell;
	const box = alignmentBox(build.settings);
	const ratio = Math.min(
		135 / unitsPerEm,
		192 / (ascent - descent),
		490 / (advance + 3 * cell),
	);
	const step = cell * ratio;
	const start = 368 - ((advance + cell) * ratio) / 2;
	const baseline = 143 + ((ascent + descent) * ratio) / 2;
	const lines = [
		{name: t.ascent, y: ascent},
		{name: t.capHeight, y: capHeight},
		{name: t.xHeight, y: xHeight},
		{name: t.baseline, y: 0},
		...(descent === 0 ? [] : [{name: t.descent, y: descent}]),
	];
	const symbol = (name: string) => {
		const icon = icons.find((item) => item.slug === name);
		return (
			icon && (
				<span aria-label={icon.title} style={{fontFamily: family}}>
					{String.fromCodePoint(codePoint(icon, build.start))}
				</span>
			)
		);
	};

	return (
		<div className="fg-preview">
			<div className="fg-row fg-bar">
				<h2>{t.preview}</h2>
				<label>
					<input
						checked={guides}
						type="checkbox"
						onChange={() => {
							setGuides(!guides);
						}}
					/>
					{t.guides}
				</label>
				<label>
					<input
						checked={grid}
						type="checkbox"
						onChange={() => {
							setGrid(!grid);
						}}
					/>
					{cell * 2 === unitsPerEm ? t.halfGrid : t.grid}
				</label>
			</div>
			<div className="fg-stage">
				{glyph ? (
					<svg
						aria-label={t.preview}
						direction="ltr"
						role="img"
						viewBox="0 0 680 286"
						width="100%"
					>
						{grid ? (
							<g stroke="currentColor" strokeOpacity=".11">
								<rect
									fill="var(--fg-accent)"
									fillOpacity=".07"
									height={box.height * ratio}
									stroke="var(--fg-accent)"
									strokeOpacity=".4"
									width={advance * ratio}
									x={start}
									y={baseline - box.top * ratio}
								>
									<title>{t.boxGuide}</title>
								</rect>
								{Array.from(
									{
										length: isVariable
											? Math.min(200, Math.ceil(advance / cell) + 14)
											: 25,
									},
									(_, index) => (
										<line
											key={index}
											x1={start + (index - 5) * step}
											x2={start + (index - 5) * step}
											y1={0}
											y2={286}
										/>
									),
								)}
							</g>
						) : null}
						{guides
							? lines.map(({name, y}, index) => {
									const position = baseline - y * ratio;
									return (
										<g
											key={name}
											fill={y === 0 ? 'var(--fg-accent)' : 'var(--fg-muted)'}
										>
											<line
												stroke="currentColor"
												strokeDasharray={y === 0 ? '' : '4 4'}
												strokeOpacity={y === 0 ? 0.5 : 0.18}
												x1={100}
												x2={680}
												y1={position}
												y2={position}
											/>
											{lines
												.slice(0, index)
												.every(
													(line) => Math.abs(line.y - y) * ratio >= 14,
												) && (
												<text fontSize={12} x={16} y={position + 4}>
													{name}
												</text>
											)}
										</g>
									);
								})
							: null}
						<g
							fill="currentColor"
							fontFamily={reference}
							fontSize={ratio * unitsPerEm}
						>
							<text textAnchor="end" x={start} y={baseline}>
								H
							</text>
							<path
								d={glyph.d}
								fill="var(--fg-accent)"
								transform={`translate(${start} ${baseline}) scale(${ratio} ${-ratio})`}
							/>
							<text x={start + advance * ratio} y={baseline}>
								xg
							</text>
						</g>
					</svg>
				) : null}
			</div>
			<div className="fg-row fg-caption">
				{Number.isFinite(build.start) ? (
					<>
						{' '}
						<Picker
							icons={icons}
							selected={selected}
							start={build.start}
							onSelect={(icon) => {
								onSelect(icon.slug);
							}}
						/>
						{glyph ? (
							<WidthReadout advance={advance} settings={build.settings} />
						) : null}
						<span title={t.copy}>
							<CopyText
								key={codePoint(selected, build.start)}
								text={String.fromCodePoint(codePoint(selected, build.start))}
							>
								<code>{formatCode(codePoint(selected, build.start))}</code>
							</CopyText>
						</span>
					</>
				) : (
					<span>{t.invalidRange}</span>
				)}
			</div>
			{failed ? <p role="alert">{t.fontError}</p> : null}
			<section className="fg-context">
				<div className="fg-context-bar">
					<h2>
						<button
							aria-controls="fg-context-example"
							aria-expanded={isContextOpen}
							type="button"
							onClick={() => {
								setContextOverride(!isContextOpen);
							}}
						>
							{t.example}
						</button>
					</h2>
					<TerminalSupport icons={icons} />
					<div className="fg-sizes" hidden={!isContextOpen}>
						{[14, 18, 24, 32].map((value) => (
							<button
								key={value}
								aria-pressed={size === value}
								type="button"
								onClick={() => {
									setSize(value);
								}}
							>
								{value}px
							</button>
						))}
					</div>
				</div>
				<div
					className="fg-code"
					dir="ltr"
					hidden={!isContextOpen}
					id="fg-context-example"
					style={{fontFamily: reference, fontSize: size}}
				>
					{family && glyph && Number.isFinite(build.start) ? (
						<>
							<div>
								{symbol(selected.slug)} {selected.title}{' '}
								<span className="fg-comment">~/simple-icons</span>
							</div>
							<div>
								{symbol('git')} main {symbol('nodedotjs')} node{' '}
								{symbol('typescript')} TypeScript
							</div>
							<div>{symbol('npm')} npm run build</div>
						</>
					) : null}
				</div>
			</section>
		</div>
	);
}
