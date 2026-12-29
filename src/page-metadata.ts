export const siteUrl = 'https://simpleicons.org';

export const pages = [
	{
		path: '/',
		title: 'Simple Icons',
		description:
			'Browse, customize, and download free SVG icons for popular brands.',
		image: '/og.png',
		imageAlt:
			'The Simple Icons logo surrounded by a grid of colorful brand icons.',
	},
	{
		path: '/preview',
		title: 'Simple Icons Previewer | Preview SVG Icons at Multiple Sizes',
		description:
			'Use Simple Icons Previewer to compare a brand icon or your own SVG at different sizes. Adjust its color and download the SVG or a PNG preview.',
		image: '/social/preview.jpg',
		imageAlt:
			'Simple Icons Previewer shows the GitHub icon at three sizes on an alignment grid.',
	},
	{
		path: '/3d',
		title: 'Simple Icons 3D | Fridge Magnet Generator',
		description:
			'Turn a brand icon into a 3D-printable fridge magnet with Simple Icons 3D. Adjust the size and colors, preview the model, and export an STL or 3MF file.',
		image: '/social/3d.jpg',
		imageAlt:
			'Simple Icons 3D cover showing a blue Octocat print beside a round silver magnet.',
	},
	{
		path: '/font',
		title: 'Simple Icons Font | Icon Font Generator and Merger',
		description:
			'Generate a custom Simple Icons font or merge icons into your existing font. Adjust alignment, size, and Unicode ranges. Export TTF, OTF, WOFF, or WOFF2.',
		image: '/social/font.jpg',
		imageAlt:
			'Icon Font Generator shows a blue GitHub icon aligned with the letters H, x, and g on a shared baseline.',
	},
	{
		path: '/cdn',
		title: 'Simple Icons CDN | SVG Embed Code Generator',
		description:
			'Choose a brand icon, set its light and dark mode colors, and copy a CDN URL or a ready-to-use HTML or Markdown snippet.',
		image: '/social/cdn.jpg',
		imageAlt:
			'Simple Icons CDN: one GitHub icon appears in three browser windows in different colors.',
	},
	{
		path: '/og',
		title: 'Simple Icons OG | Open Graph Image Generator',
		description:
			'Create an Open Graph image with a grid of brand icons in Simple Icons OG. Adjust the canvas size, icon size, and spacing, then download your image.',
		image: '/social/og.jpg',
		imageAlt:
			'Simple Icons OG cover showing a stack of sharing cards with a colorful grid of brand icons.',
	},
];

export function findPage(pathname: string) {
	return pages.find(
		(page) => page.path === (pathname.replace(/\/$/, '') || '/'),
	);
}

export function pageMetaTags(page: (typeof pages)[number]) {
	const url = siteUrl + page.path;
	return [
		{name: 'description', content: page.description},
		{property: 'og:title', content: page.title},
		{property: 'og:description', content: page.description},
		{property: 'og:url', content: url},
		{property: 'og:image', content: siteUrl + page.image},
		{property: 'og:image:alt', content: page.imageAlt},
		{name: 'twitter:title', content: page.title},
		{name: 'twitter:description', content: page.description},
		{name: 'twitter:url', content: url},
		{name: 'twitter:image', content: siteUrl + page.image},
		{name: 'twitter:image:alt', content: page.imageAlt},
	];
}
