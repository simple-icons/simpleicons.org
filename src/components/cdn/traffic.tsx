import {useEffect, useState} from 'react';
import {IconCalendar} from '@tabler/icons-react';
import {useCdnI18n} from './i18n.js';

const metrics = ['requests', 'uniqueVisitors', 'dataServed'] as const;
type TrafficData = Partial<Record<(typeof metrics)[number], number>>;
const byteUnits = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];

function formatBytes(bytes: number) {
	const index = byteUnits.findLastIndex((_, power) => bytes >= 1000 ** power);
	const unit = byteUnits[index];
	const size = bytes / 1000 ** index;
	return `${Number(size.toFixed(unit === 'TB' ? 2 : 0))} ${unit}`;
}

function formatCount(count: number, languageCode: string) {
	// Match the CDN's whole thousands and truncated three-digit counts.
	const value =
		count >= 1000 && count < 1_000_000
			? Math.round(count / 1000) * 1000
			: count;
	return new Intl.NumberFormat(languageCode, {
		notation: 'compact',
		compactDisplay: 'long',
		maximumSignificantDigits: 3,
		roundingMode: 'trunc',
	}).format(value);
}

async function fetchTraffic(): Promise<TrafficData> {
	try {
		const response = await fetch('https://cdn.simpleicons.org/_traffic', {
			signal: AbortSignal.timeout(5000),
		});
		if (!response.ok) return {};

		const data = (await response.json()) as TrafficData;
		const values: TrafficData = {};
		for (const metric of metrics) {
			const value = data[metric];
			if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
				values[metric] = value;
			}
		}

		return values;
	} catch {
		return {};
	}
}

let pendingTraffic: Promise<TrafficData> | undefined;

export default function Traffic() {
	const {
		labels: {traffic},
		languageCode,
	} = useCdnI18n();
	const [values, setValues] = useState<TrafficData>();

	useEffect(() => {
		pendingTraffic ??= fetchTraffic().finally(() => {
			pendingTraffic = undefined;
		});
		void pendingTraffic.then(setValues);
	}, []);

	if (values && Object.keys(values).length === 0) return null;

	return (
		<div aria-busy={!values} className="cdn-traffic">
			<span id="cdn-traffic-period">
				<IconCalendar aria-hidden size={16} />
				{traffic.period}
			</span>
			<dl aria-labelledby="cdn-traffic-period">
				{metrics.map((metric) => {
					const value = values?.[metric];
					if (values && value === undefined) return null;
					return (
						<div key={metric}>
							<dt>{traffic[metric]}</dt>
							<dd dir="ltr">
								{value === undefined
									? '—'
									: metric === 'dataServed'
										? formatBytes(value)
										: formatCount(value, languageCode)}
							</dd>
						</div>
					);
				})}
			</dl>
		</div>
	);
}
