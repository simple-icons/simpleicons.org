import {IconRestore} from '@tabler/icons-react';
import {useMediaQuery} from '@uidotdev/usehooks';
import {useI18n} from '#hooks';
import {
	type Metrics,
	type Settings,
	hasValidMetrics,
	limits,
} from './engine.js';

function Slider({
	label,
	value,
	min,
	max,
	onChange,
}: {
	readonly label: string;
	readonly value: number;
	readonly min: number;
	readonly max: number;
	readonly onChange: (value: number) => void;
}) {
	return (
		<label className="fg-slider">
			{label}
			<output>{value}%</output>
			<input
				max={max}
				min={min}
				type="range"
				value={value}
				onChange={(event) => {
					onChange(event.target.valueAsNumber);
				}}
			/>
		</label>
	);
}

export default function Controls({
	isSystem,
	reference,
	settings,
	onChange,
	onReset,
}: {
	readonly isSystem: boolean;
	readonly reference: Metrics;
	readonly settings: Settings;
	readonly onChange: (settings: Settings) => void;
	readonly onReset: () => void;
}) {
	const t = useI18n().i18n.font;
	const isCompact = useMediaQuery('(max-width: 740px), (max-height: 680px)');
	const {metrics, style, width} = settings;
	const isCode = style === 'code';
	const change = (patch: Partial<Settings>) => {
		onChange({...settings, ...patch});
	};

	return (
		<>
			<details className="fg-layout fg-panel" open={!isCompact}>
				<summary>{t.layout}</summary>
				<button className="fg-reset" type="button" onClick={onReset}>
					<IconRestore size={15} />
					{t.reset}
				</button>
				<div className="fg-pair">
					<label>
						{t.width}
						<select
							value={settings.width}
							onChange={(event) => {
								change({width: event.target.value as Settings['width']});
							}}
						>
							{(['one', 'two', 'auto', 'fit', 'em'] as const).map((mode) => (
								<option key={mode} value={mode}>
									{isCode && mode === 'em'
										? t.nearestEm
										: isCode && mode === 'fit'
											? t.cover
											: t[mode]}
								</option>
							))}
						</select>
					</label>
					<label>
						{t.align}
						<select
							value={settings.align}
							onChange={(event) => {
								change({align: event.target.value as Settings['align']});
							}}
						>
							{(['cap', 'x', 'line', 'baseline', 'top'] as const).map(
								(mode) => (
									<option key={mode} value={mode}>
										{t[mode]}
									</option>
								),
							)}
						</select>
					</label>
				</div>
				{!isCode && width !== 'one' && (
					<p className="fg-muted mt-2">
						{width === 'fit'
							? t.fitNote
							: width === 'two'
								? t.doubleNote
								: t.widthNote}
					</p>
				)}
				<Slider
					label={t.size}
					max={125}
					min={40}
					value={settings.scale}
					onChange={(scale) => {
						change({scale});
					}}
				/>
				<Slider
					label={t.offsetY}
					max={40}
					min={-40}
					value={settings.y}
					onChange={(y) => {
						change({y});
					}}
				/>
				<Slider
					label={t.offsetX}
					max={40}
					min={-40}
					value={settings.x}
					onChange={(x) => {
						change({x});
					}}
				/>
			</details>
			<details className="fg-metrics">
				<summary>{t.metrics}</summary>
				<div className="fg-metric-source">
					{isSystem ? <p className="fg-muted">{t.measurement}</p> : null}
					<button
						type="button"
						onClick={() => {
							change({metrics: reference});
						}}
					>
						{t.useReference}
					</button>
				</div>
				<div className="fg-pair">
					{(Object.keys(limits) as Array<keyof Metrics>).map((key) => {
						const [min, max] = limits[key];
						return (
							<label key={key}>
								{t[key]}
								<input
									required
									max={max}
									min={min}
									type="number"
									value={Number.isNaN(metrics[key]) ? '' : metrics[key]}
									onChange={(event) => {
										change({
											metrics: {...metrics, [key]: event.target.valueAsNumber},
										});
									}}
								/>
							</label>
						);
					})}
				</div>
				{!hasValidMetrics(metrics) && <p role="alert">{t.invalid}</p>}
			</details>
		</>
	);
}
