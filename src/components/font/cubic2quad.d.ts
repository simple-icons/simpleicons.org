declare module 'cubic2quad' {
	export default function cubic2quad(
		...curve: [
			x: number,
			y: number,
			x1: number,
			y1: number,
			x2: number,
			y2: number,
			endX: number,
			endY: number,
			tolerance: number,
		]
	): number[];
}
