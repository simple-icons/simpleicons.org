import {type ComponentProps} from 'react';

type ExternalLinkProps = Omit<ComponentProps<'a'>, 'rel' | 'target'> & {
	readonly isNoFollow?: boolean;
};

export function ExternalLink({
	isNoFollow = false,
	...props
}: ExternalLinkProps) {
	return (
		<a
			{...props}
			rel={isNoFollow ? 'noopener nofollow noreferrer' : 'noopener noreferrer'}
			target="_blank"
		/>
	);
}
