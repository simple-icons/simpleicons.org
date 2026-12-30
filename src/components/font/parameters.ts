import type {Variant} from './engine.js';

export function fontStyle(value: string | undefined): Variant {
	return value === 'fit' || value === 'code' ? value : 'regular';
}

export function defaultPreviewSlug(style: Variant) {
	return style === 'regular' ? 'github' : 'go';
}

export function fontParameters(
	parameters: URLSearchParams,
	defaultLimit: string,
	{
		style,
		slug,
		limit = defaultLimit,
	}: {
		style: Variant;
		slug?: string | undefined;
		limit?: string;
	},
) {
	const next = new URLSearchParams(parameters);
	if (style === 'regular') next.delete('style');
	else next.set('style', style);

	if (slug && slug !== defaultPreviewSlug(style)) next.set('slug', slug);
	else next.delete('slug');

	// An empty maxCells parameter explicitly selects Unlimited.
	if (style === 'code' && limit !== defaultLimit) next.set('maxCells', limit);
	else next.delete('maxCells');

	return next;
}
