import {IconScale} from '@tabler/icons-react';
import {ExternalLink} from '#components/ui/external-link.js';
import {Tooltip} from '#components/ui/popover.js';
import {useColorScheme, useI18n} from '#hooks';

export default function Legal() {
	const {iconFg} = useColorScheme();
	const {i18n} = useI18n();

	return (
		<Tooltip title={i18n.controls.legalDisclaimer}>
			<ExternalLink
				className="control"
				href="https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md"
			>
				<IconScale stroke={2} style={{color: iconFg}} />
			</ExternalLink>
		</Tooltip>
	);
}
