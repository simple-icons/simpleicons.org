// The app marks share the lower part of the Simple Icons logo.
const base =
	'M7.5 2.031A6 6 0 0 0 12 12a6 6 0 0 1 5.196 9h1.678A7.5 7.5 0 0 0 12 10.5a4.5 4.5 0 0 1-3.375-7.477ZM7.5 15v1.5H9v6H4.5V24h15v-1.5H15v-6h1.5V15Zm3 1.5h3v6h-3ZM4.5 18a7.5 7.5 0 0 0 .7 3h1.5a6 6 0 0 1-.7-3Z';

const paths = {
	font: base + 'M10.5 0H21v3h-1.5V1.5h-3v6H18V9h-4.5V7.5H15v-6h-3V3h-1.5Z',
	previewer:
		base +
		'M9.5 4.5Q15.5-4 21.5 4.5Q15.5 13 9.5 4.5ZM11.3 4.5Q15.5 10.1 19.7 4.5Q15.5-1.1 11.3 4.5ZM14 4.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
	magnets:
		base +
		'M15 0 19.5 2.25v5L15 9.5l-4.5-2.25v-5ZM15 1.5 12.6 2.7 15 3.9 17.4 2.7ZM11.85 3.85V6.4l2.475 1.238v-2.55ZM18.15 3.85l-2.475 1.238v2.55L18.15 6.4Z',
	openGraph: base + 'M10.5 .75H21v7.5H10.5ZM12 2.25v4.5l4.5-3.5 3 2.5v-3.5Z',
	skills:
		base +
		'M15 0Q15.75 3.75 20.25 4.5Q15.75 5.25 15 9Q14.25 5.25 9.75 4.5Q14.25 3.75 15 0Z',
	// https://github.com/simple-icons/standard/blob/main/web/mark.svg
	standard:
		'M15.48 1.112A6 6 0 1 0 12 12a6 6 0 0 1 5.196 9h1.678A7.5 7.5 0 0 0 12 10.5a4.5 4.5 0 1 1 2.61-8.166ZM9 6l1.2-1.2L12 6.6 18.3.3l1.2 1.2L12 9Zm-1.5 9v1.5H9v6H4.5V24h15v-1.5H15v-6h1.5V15Zm3 1.5h3v6h-3Zm-6 1.5a7.5 7.5 0 0 0 .7 3h1.5a6 6 0 0 1-.7-3Z',
	// Adapted to match the 1.5-unit lines in the other menu icons.
	// https://github.com/LitoMore/singlepath/blob/main/web/public/mark.svg
	singlepath:
		'M17.75 1h4q1.25 0 1.25 1.25v4q0 1.25-1.25 1.25h-4q-1.25 0-1.25-1.25V5h-9a3.125 3.125 0 0 0 0 6.25h9a4.625 4.625 0 0 1 0 9.25h-9v1.25q0 1.25-1.25 1.25h-4Q1 23 1 21.75v-4q0-1.25 1.25-1.25h4q1.25 0 1.25 1.25V19h9a3.125 3.125 0 0 0 0-6.25h-9a4.625 4.625 0 0 1 0-9.25h9V2.25Q16.5 1 17.75 1ZM18 2.5V6h3.5V2.5ZM2.5 18v3.5H6V18Z',
};

export default function AppIcon({name}: {readonly name: keyof typeof paths}) {
	return (
		<svg aria-hidden fill="currentColor" viewBox="0 0 24 24">
			<path d={paths[name]} />
		</svg>
	);
}
