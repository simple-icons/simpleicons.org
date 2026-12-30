import {useState} from 'react';
import {IconArrowUpRight} from '@tabler/icons-react';
import {CopyText} from '#components/ui/copy-text.js';
import {Dialog} from '#components/ui/dialog.js';
import {useI18n} from '#hooks';
import {
	type Glyph,
	type Settings,
	alignmentBox,
	codePoint,
	defaultSettings,
	formatCode,
	iconMetrics,
	layoutGlyph,
} from './engine.js';

const widthTest = String.raw`printf '1234567\nA\033]66;w=5;X\007B\n'`;

export function TerminalTest() {
	const t = useI18n().i18n.font;
	return (
		<>
			<p>{t.terminalTest}</p>
			<CopyText text={widthTest}>
				<code dir="ltr">{widthTest}</code>
			</CopyText>
			<p>{t.terminalResult}</p>
		</>
	);
}

function CellExample({
	icon,
	settings,
	isPrompt = false,
}: {
	readonly icon: Glyph;
	readonly settings: Settings;
	readonly isPrompt?: boolean;
}) {
	const t = useI18n().i18n.font;
	const {advance, d} = layoutGlyph(icon, settings);
	const {height, top} = alignmentBox(settings);
	const cells = advance / settings.metrics.cell;
	return (
		<div>
			<span>
				{isPrompt ? null : (
					<strong>
						{settings.maxCells === Infinity ? t.unlimited : 'OSC 66'} ·{' '}
					</strong>
				)}
				{cells} {t.cells}
			</span>
			<code>
				{isPrompt ? '~/src ' : null}
				<svg
					aria-hidden
					viewBox={`0 0 ${advance} ${height}`}
					width={`${cells}ch`}
				>
					<path
						d={d}
						fill="currentColor"
						transform={`translate(0 ${top}) scale(1 -1)`}
					/>
				</svg>
				{isPrompt ? ' 1.24' : null}
			</code>
		</div>
	);
}

export function PromptExample({icon}: {readonly icon: Glyph}) {
	const t = useI18n().i18n.font;
	return (
		<div
			aria-label={t.promptExample}
			className="fg-prompts"
			dir="ltr"
			role="img"
		>
			{(['regular', 'code'] as const).map((variant) => (
				<CellExample
					key={variant}
					isPrompt
					icon={icon}
					settings={defaultSettings(iconMetrics, variant)}
				/>
			))}
		</div>
	);
}

function SlugExample({icons}: {readonly icons: Glyph[]}) {
	const t = useI18n().i18n.font;
	const [slug, setSlug] = useState('amg');
	const samples = icons.filter((icon) =>
		['amg', 'go', 'github'].includes(icon.slug),
	);
	const icon = samples.find((item) => item.slug === slug) ?? samples[0];
	if (!icon) return null;
	const settings = defaultSettings(iconMetrics, 'code');
	return (
		<figure className="fg-prompts fg-lookup">
			<figcaption>{t.lookupExample}</figcaption>
			<div dir="ltr">
				<select
					aria-label={t.sample}
					value={icon.slug}
					onChange={(event) => {
						setSlug(event.target.value);
					}}
				>
					{samples.map((item) => (
						<option key={item.slug}>{item.slug}</option>
					))}
				</select>
				<code aria-live="polite">→ {formatCode(codePoint(icon))}</code>
			</div>
			<div aria-live="polite" className="fg-widths" dir="ltr">
				<CellExample icon={icon} settings={settings} />
				<CellExample icon={icon} settings={{...settings, maxCells: Infinity}} />
			</div>
		</figure>
	);
}

const providedRepo = 'terminal-font-provided-cell-widths';
const providedUrl = `https://github.com/LitoMore/${providedRepo}`;

type AboutProps = {
	readonly icons: Glyph[];
	readonly onPreview: (style: 'fit' | 'code') => void;
};

function Background({icons, onPreview}: AboutProps) {
	const t = useI18n().i18n.font;
	const go = icons.find(({slug}) => slug === 'go');
	const projects = [
		{
			name: 'Font-Aware Cell Widths',
			repo: 'terminal-font-aware-cell-widths',
			description: t.aware,
			demo: t.awareDemo,
			section: 'ratatui',
			preview: t.tryFit,
			style: 'fit',
		},
		{
			name: 'Font-Provided Cell Widths',
			repo: providedRepo,
			description: t.provided,
			demo: t.providedDemo,
			section: 'code',
			preview: t.tryCode,
			style: 'code',
		},
	] as const;
	return (
		<div className="fg-about fg-story">
			<h2 aria-hidden>{t.aboutTitle}</h2>
			<div className="fg-intro">
				<p>{t.origin}</p>
				{go ? <PromptExample icon={go} /> : null}
				<p>{t.purpose}</p>
			</div>
			{projects.map((project) => (
				<section key={project.repo}>
					<h3>
						<a
							href={`https://github.com/LitoMore/${project.repo}`}
							rel="noreferrer"
							target="_blank"
						>
							{project.name} <IconArrowUpRight aria-hidden size={15} />
						</a>
					</h3>
					<p>{project.description}</p>
					<div className="fg-actions">
						<button
							type="button"
							onClick={() => {
								onPreview(project.style);
							}}
						>
							{project.preview}
						</button>
						<a
							href={`https://litomore.github.io/${project.repo}/#${project.section}`}
							rel="noreferrer"
							target="_blank"
						>
							{project.demo} <IconArrowUpRight aria-hidden size={14} />
						</a>
						{project.style === 'fit' && (
							<a
								href="https://github.com/kovidgoyal/kitty/issues/11160#issuecomment-7977884349"
								rel="noreferrer"
								target="_blank"
							>
								kitty #11160 <IconArrowUpRight aria-hidden size={14} />
							</a>
						)}
					</div>
					{project.style === 'code' && <SlugExample icons={icons} />}
				</section>
			))}
			<section>
				<h3>{t.lookupTitle}</h3>
				<p>{t.lookupVision}</p>
				<p>{t.terminalSupport}</p>
				<details>
					<summary>{t.terminalCheck}</summary>
					<TerminalTest />
				</details>
				<div className="fg-actions">
					<a href={`${providedUrl}/issues`} rel="noreferrer" target="_blank">
						{t.shareFeedback} <IconArrowUpRight aria-hidden size={14} />
					</a>
					<a
						href={`${providedUrl}/blob/main/docs/SIFM.md`}
						rel="noreferrer"
						target="_blank"
					>
						SIFM <IconArrowUpRight aria-hidden size={14} />
					</a>
				</div>
			</section>
		</div>
	);
}

export default function About({icons, onPreview}: AboutProps) {
	const {i18n, gettext} = useI18n();
	const t = i18n.font;
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<button
				aria-haspopup="dialog"
				className="fg-about-link"
				type="button"
				onClick={() => {
					setIsOpen(true);
				}}
			>
				{t.about}
			</button>
			<Dialog
				isCloseVisible
				closeLabel={i18n.global.close}
				footer={
					<p className="fg-author">
						{gettext(t.storyCredit, [
							() => (
								<a
									href="https://github.com/LitoMore"
									rel="author noreferrer"
									target="_blank"
								>
									<bdi>LitoMore</bdi>
								</a>
							),
						])}
					</p>
				}
				isOpen={isOpen}
				title={t.aboutTitle}
				onOpenChange={setIsOpen}
			>
				<Background
					icons={icons}
					onPreview={(style) => {
						setIsOpen(false);
						onPreview(style);
					}}
				/>
			</Dialog>
		</>
	);
}
