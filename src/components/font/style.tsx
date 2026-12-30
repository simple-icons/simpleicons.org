import {useEffect, useMemo, useState} from 'react';
import {IconInfoCircle} from '@tabler/icons-react';
import {useSearchParams} from 'react-router';
import {useI18n} from '#hooks';
import {
	type Glyph,
	type Settings,
	type Variant,
	alignmentBox,
	defaultSettings,
	iconMetrics,
	layoutGlyph,
	osc66MaxCells,
	parseMaxCells,
} from './engine.js';
import {defaultPreviewSlug, fontParameters, fontStyle} from './parameters.js';

const osc66Limit = String(osc66MaxCells);

const variants = [
	{value: 'regular', name: 'Regular', help: 'regularHelp'},
	{value: 'fit', name: 'Fit', help: 'fitHelp'},
	{value: 'code', name: 'Code', help: 'codeHelp'},
] as const;

export function useFontStyle(layouts: Record<Variant, Settings>) {
	const [parameters, setParameters] = useSearchParams();
	const style = fontStyle(parameters.get('style') ?? undefined);
	const layout = layouts[style];
	const slug = parameters.get('slug') ?? undefined;
	const savedLimit = parameters.get('maxCells') ?? osc66Limit;
	const hasInvalidLimit = Number.isNaN(parseMaxCells(savedLimit));
	// Keep keystrokes synchronous while the router transitions to the share URL.
	const [limit, setLimit] = useState(hasInvalidLimit ? osc66Limit : savedLimit);
	useEffect(() => {
		if (!hasInvalidLimit) return;
		const next = new URLSearchParams(parameters);
		next.delete('maxCells');
		setParameters(next, {replace: true});
	}, [hasInvalidLimit, parameters, setParameters]);

	const settings = useMemo(
		() =>
			layout.style === 'code'
				? {...layout, maxCells: parseMaxCells(limit)}
				: layout,
		[layout, limit],
	);

	function update(key: 'style' | 'maxCells' | 'slug', value: string) {
		if (key === 'maxCells') {
			if (/\D/.test(value)) return;
			setLimit(value);
		}

		const nextLimit = key === 'maxCells' ? value : limit;
		const next = fontParameters(parameters, osc66Limit, {
			style: key === 'style' ? fontStyle(value) : style,
			slug: key === 'slug' ? value : slug,
			limit: Number.isNaN(parseMaxCells(nextLimit)) ? osc66Limit : nextLimit,
		});
		setParameters(next, {replace: true});
	}

	function preview(variant: 'fit' | 'code') {
		if (variant === 'code') setLimit(osc66Limit);
		const next = fontParameters(parameters, osc66Limit, {style: variant});
		setParameters(next, {replace: true});
	}

	return {
		settings,
		limit,
		slug: slug ?? defaultPreviewSlug(style),
		update,
		preview,
	};
}

function WidthExample({
	icon,
	variant,
}: {
	readonly icon: Glyph;
	readonly variant: Variant;
}) {
	const t = useI18n().i18n.font;
	const {cell, unitsPerEm} = iconMetrics;
	const settings = defaultSettings(iconMetrics, variant);
	const {top: baseline} = alignmentBox(settings);
	const {advance, d} = layoutGlyph(icon, settings);
	const cells = advance / cell;
	return (
		<>
			<svg aria-hidden viewBox={`0 0 ${6 * cell} ${unitsPerEm}`}>
				<rect
					fill="currentColor"
					height={unitsPerEm}
					opacity=".12"
					width={advance}
				/>
				{Array.from({length: 7}, (_, index) => (
					<line
						key={index}
						opacity=".28"
						stroke="currentColor"
						strokeWidth={25}
						x1={index * cell}
						x2={index * cell}
						y1={0}
						y2={unitsPerEm}
					/>
				))}
				<path
					d={d}
					fill="currentColor"
					transform={`translate(0 ${baseline}) scale(1 -1)`}
				/>
			</svg>
			<span>
				{Number(cells.toFixed(2))} {t.cells}
			</span>
		</>
	);
}

export function StylePicker({
	style,
	example,
	onChange,
}: {
	readonly style: Settings['style'];
	readonly example: Glyph | undefined;
	readonly onChange: (value: string) => void;
}) {
	const t = useI18n().i18n.font;
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className="fg-style">
			<div className="fg-row">
				<label htmlFor="fg-variant">{t.style}</label>
				<select
					id="fg-variant"
					value={style}
					onChange={(event) => {
						onChange(event.target.value);
					}}
				>
					{variants.map(({value, name}) => (
						<option key={value} value={value}>
							{name}
						</option>
					))}
				</select>
				<button
					aria-controls="fg-variant-guide"
					aria-expanded={isOpen}
					className="fg-help"
					type="button"
					onClick={() => {
						setIsOpen(!isOpen);
					}}
				>
					<IconInfoCircle aria-hidden size={15} />
					{t.compare}
				</button>
			</div>
			<div className="fg-guide" hidden={!isOpen} id="fg-variant-guide">
				<p>{t.variantHelp}</p>
				{example ? <p>{t.variantExample}</p> : null}
				<dl>
					{variants.map(({value, name, help}) => (
						<div key={value}>
							<dt>
								{name}
								{isOpen && example ? (
									<WidthExample icon={example} variant={value} />
								) : null}
							</dt>
							<dd>{t[help]}</dd>
						</div>
					))}
				</dl>
			</div>
		</div>
	);
}

export function CodeControls({
	limit,
	onChange,
}: {
	readonly limit: string;
	readonly onChange: (value: string) => void;
}) {
	const t = useI18n().i18n.font;
	const isValid = !Number.isNaN(parseMaxCells(limit));
	return (
		<section className="fg-limit">
			<label htmlFor="fg-max-cells">{t.maxCells}</label>
			<div className="fg-limits">
				<input
					aria-describedby="fg-cell-note"
					aria-invalid={!isValid}
					id="fg-max-cells"
					inputMode="numeric"
					pattern="[1-9][0-9]*"
					placeholder={t.unlimited}
					value={limit}
					onChange={(event) => {
						onChange(event.target.value);
					}}
				/>
				<button
					aria-pressed={limit === ''}
					type="button"
					onClick={() => {
						onChange('');
					}}
				>
					{t.unlimited}
				</button>
				<button
					aria-pressed={limit === osc66Limit}
					type="button"
					onClick={() => {
						onChange(osc66Limit);
					}}
				>
					OSC 66 · {t.seven}
				</button>
			</div>
			{!isValid && <p role="alert">{t.invalidCells}</p>}
			<details>
				<summary id="fg-cell-note">{t.terminalHelp}</summary>
				<p>{t.codeNote}</p>
				<p>{t.terminalNote}</p>
				<code>cells = advanceWidth / SIFM.cellWidth</code>
				<a
					href="https://sw.kovidgoyal.net/kitty/text-sizing-protocol/"
					rel="noreferrer"
					target="_blank"
				>
					{t.protocol}
				</a>
			</details>
		</section>
	);
}
