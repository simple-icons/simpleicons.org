import {useState} from 'react';
import {
	IconArrowUpRight,
	IconCaretDownFilled,
	IconLoader2,
} from '@tabler/icons-react';
import {Link, useLocation} from 'react-router';
import BrandIcon from '#components/common/brand-icon.js';
import {Dropdown} from '#components/ui/dropdown.js';
import {useColorScheme, useI18n} from '#hooks';
import {PageLayout} from '#types';
import AppIcon from './app-icon.js';

function ExternalLinkLabel({children}: {readonly children: string}) {
	return (
		<span className="inline-flex items-center gap-0.5">
			{children}
			<IconArrowUpRight aria-hidden className="translate-y-px" size={14} />
		</span>
	);
}

export default function Apps() {
	const location = useLocation();
	const [pendingFrom, setPendingFrom] = useState<typeof location>();
	const isPending = pendingFrom === location;
	const pageLink = (to: string) => (
		<Link
			state={{gallerySearch: location.search}}
			to={to}
			onClick={(event) => {
				if (
					event.defaultPrevented ||
					event.button !== 0 ||
					event.metaKey ||
					event.ctrlKey ||
					event.shiftKey ||
					event.altKey
				) {
					return;
				}

				setPendingFrom(location);
			}}
		/>
	);

	const {iconFg} = useColorScheme();
	const {i18n} = useI18n();

	return (
		<Dropdown
			isAlwaysMounted
			items={[
				{
					key: PageLayout.Cdn,
					icon: <BrandIcon color="currentColor" slug="simpleiconscdn" />,
					label: <span>Simple Icons CDN</span>,
					link: pageLink('/cdn'),
				},
				{
					key: PageLayout.Previewer,
					icon: <AppIcon name="previewer" />,
					label: <span>Simple Icons Previewer</span>,
					link: pageLink('/preview'),
				},
				{
					key: PageLayout.Font,
					icon: <AppIcon name="font" />,
					label: <span>Simple Icons Font</span>,
					link: pageLink('/font'),
				},
				{
					key: PageLayout.Magnets,
					icon: <AppIcon name="magnets" />,
					label: <span>Simple Icons 3D</span>,
					link: pageLink('/3d'),
				},
				{
					key: PageLayout.OpenGraph,
					icon: <AppIcon name="openGraph" />,
					label: <span>Simple Icons OG</span>,
					link: pageLink('/og'),
				},
				{
					key: 'standard',
					icon: <AppIcon name="standard" />,
					label: <ExternalLinkLabel>Simple Icons Standard</ExternalLinkLabel>,
					href: 'https://standard.simpleicons.org',
				},
				{
					key: 'skills',
					icon: <AppIcon name="skills" />,
					label: <ExternalLinkLabel>Simple Icons Skills</ExternalLinkLabel>,
					href: 'https://github.com/simple-icons/skills',
				},
				{
					key: 'singlepath',
					icon: <AppIcon name="singlepath" />,
					label: <ExternalLinkLabel>Singlepath Converter</ExternalLinkLabel>,
					href: 'https://litomore.github.io/singlepath/',
				},
			]}
		>
			<button
				aria-busy={isPending}
				aria-label={isPending ? i18n.catalog.loading : 'Simple Icons'}
				className="flex cursor-pointer items-center justify-center"
				type="button"
			>
				<BrandIcon className="h-6 w-6" color={iconFg} slug="simpleicons" />
				{isPending ? (
					<IconLoader2
						aria-hidden
						className="size-4 motion-safe:animate-spin"
					/>
				) : (
					<IconCaretDownFilled aria-hidden className="size-4" />
				)}
			</button>
		</Dropdown>
	);
}
