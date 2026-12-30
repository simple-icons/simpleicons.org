import {useState} from 'react';
import {IconArrowUpRight} from '@tabler/icons-react';
import {Dialog} from '#components/ui/dialog.js';
import {useI18n} from '#hooks';
import {
	type Glyph,
	alignmentBox,
	defaultSettings,
	iconMetrics,
	layoutGlyph,
} from './engine.js';

export function PromptExample({icon}: {readonly icon: Glyph}) {
	const t = useI18n().i18n.font;
	return (
		<div
			aria-label={t.promptExample}
			className="fg-prompts"
			dir="ltr"
			role="img"
		>
			{(['regular', 'code'] as const).map((variant) => {
				const settings = defaultSettings(iconMetrics, variant);
				const {advance, d} = layoutGlyph(icon, settings);
				const {height, top} = alignmentBox(settings);
				const cells = advance / iconMetrics.cell;
				return (
					<div key={variant}>
						<span>
							{cells} {t.cells}
						</span>
						<code>
							~/src{' '}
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
							</svg>{' '}
							1.24
						</code>
					</div>
				);
			})}
		</div>
	);
}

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
			repo: 'terminal-font-provided-cell-widths',
			description: t.provided,
			demo: t.providedDemo,
			section: 'code',
			preview: t.tryCode,
			style: 'code',
		},
	] as const;
	return (
		<div className="fg-about">
			<h2 aria-hidden>{t.aboutTitle}</h2>
			<p>{t.origin}</p>
			{go ? <PromptExample icon={go} /> : null}
			<p>{t.purpose}</p>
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
					<div>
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
					</div>
				</section>
			))}
			<p className="fg-muted">{t.terminalSupport}</p>
		</div>
	);
}

export default function About({icons, onPreview}: AboutProps) {
	const {i18n} = useI18n();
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
				footer={null}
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
