import createManifold, {
	type CrossSection,
	type Manifold,
	type Mesh,
	type MeshOptions,
	type Vec2,
} from 'manifold-3d';
import wasmUrl from 'manifold-3d/manifold.wasm?url';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {bevelBorder} from './bevel-border.js';

export type MagnetSettings = {
	style: 'outline' | 'square' | 'circle';
	size: number;
	border: number;
	join: 'miter' | 'bevel' | 'round';
	radius: number;
	iconScale: number;
	circleIconScale: number;
	offsetX: number;
	offsetY: number;
	baseHeight: number;
	reliefHeight: number;
	baseColor: string;
	iconColor: string;
};

export type MagnetGeometrySettings = Omit<
	MagnetSettings,
	'baseColor' | 'iconColor'
>;

export function geometrySettings(
	settings: MagnetSettings,
): MagnetGeometrySettings {
	return {
		style: settings.style,
		size: settings.size,
		border: settings.border,
		join: settings.join,
		radius: settings.radius,
		iconScale: settings.iconScale,
		circleIconScale: settings.circleIconScale,
		offsetX: settings.offsetX,
		offsetY: settings.offsetY,
		baseHeight: settings.baseHeight,
		reliefHeight: settings.reliefHeight,
	};
}

export const defaults: MagnetSettings = {
	style: 'outline',
	size: 50,
	border: 2.5,
	join: 'round',
	radius: 11,
	iconScale: 76,
	circleIconScale: 70,
	offsetX: 0,
	offsetY: 0,
	baseHeight: 3,
	reliefHeight: 1,
	baseColor: '#ffffff',
	iconColor: '#00ccff',
};

// Plain data survives worker messages; Mesh's count getters do not.
export type MagnetMesh = MeshOptions & {numVert: number; numTri: number};

export type MagnetModel = {
	base: MagnetMesh;
	logo: MagnetMesh;
	logoParts: MagnetMesh[];
	basePolygons: Vec2[][];
	logoPolygons: Vec2[][];
	bounds: {min: Vec2; max: Vec2};
	width: number;
	height: number;
	components: number;
	volume: number;
};

function meshData(mesh: Mesh): MagnetMesh {
	return {...mesh, numVert: mesh.numVert, numTri: mesh.numTri};
}

let kernel: ReturnType<typeof createManifold> | undefined;
export async function getKernel() {
	kernel ??= createManifold({locateFile: () => wasmUrl}).then((module) => {
		module.setup();
		return module;
	});
	return kernel;
}

export function signedArea(points: Vec2[]) {
	let area = 0;
	for (const [index, point] of points.entries()) {
		const next = points[(index + 1) % points.length]!;
		area += point[0] * next[1] - next[0] * point[1];
	}

	return area / 2;
}

function pathPolygons(path: string) {
	const svg = new SVGLoader().parse(
		`<svg xmlns="http://www.w3.org/2000/svg"><path d="${path}"/></svg>`,
	);
	// Keep SVG winding intact so the nonzero fill rule resolves nested holes.
	const polygons: Vec2[][] = [];
	for (const ring of svg.paths.flatMap((svgPath) => svgPath.subPaths)) {
		const points = ring.getPoints(48);
		if (points.length >= 3) {
			polygons.push(points.map((point) => [point.x, -point.y]));
		}
	}

	return polygons;
}

export type PreparedIcon = {
	polygons: Vec2[][];
	regions?: Vec2[][][];
};

export async function prepareIcon(path: string): Promise<PreparedIcon> {
	let areas: string[];
	try {
		const {splitAreasCanvas} = await import('singlepath');
		areas = splitAreasCanvas(path);
	} catch {
		// Singlepath rejects splits that change the silhouette. Let Manifold
		// separate the original fill into connected components instead.
		return {polygons: pathPolygons(path)};
	}

	// Preserve Singlepath's automatic order and keep holes with their area.
	const regions = areas
		.map((area) => pathPolygons(area))
		.filter((region) => region.length > 0);
	return {polygons: regions.flat(), regions};
}

export async function createModel(
	icon: PreparedIcon,
	settings: MagnetGeometrySettings,
): Promise<MagnetModel> {
	const kernelModule = await getKernel();
	const objects: Array<CrossSection | Manifold> = [];
	function keep<T extends CrossSection | Manifold>(object: T): T {
		objects.push(object);
		return object;
	}

	try {
		const original = keep(
			new kernelModule.CrossSection(icon.polygons, 'NonZero'),
		);
		if (original.isEmpty()) {
			throw new Error('The icon has no closed contours to build.');
		}

		const bounds = original.bounds();
		const longest = Math.max(
			bounds.max[0] - bounds.min[0],
			bounds.max[1] - bounds.min[1],
		);
		const center: Vec2 = [
			(bounds.min[0] + bounds.max[0]) / 2,
			(bounds.min[1] + bounds.max[1]) / 2,
		];
		const iconScale =
			settings.style === 'circle'
				? settings.circleIconScale
				: settings.iconScale;
		const logoSize =
			settings.style === 'outline'
				? settings.size - 2 * settings.border
				: (settings.size * iconScale) / 100;
		const scale = logoSize / (settings.style === 'outline' ? longest : 24);
		function transformLogo(section: CrossSection) {
			const centered = keep(section.translate([-center[0], -center[1]]));
			const scaled = keep(centered.scale(scale));
			return settings.style === 'outline'
				? scaled
				: keep(scaled.translate([settings.offsetX, settings.offsetY]));
		}

		const logo = transformLogo(original);
		let base: CrossSection;
		if (settings.style === 'circle') {
			base = keep(kernelModule.CrossSection.circle(settings.size / 2, 128));
		} else if (settings.style === 'square') {
			const radius = Math.min(settings.radius, settings.size / 2);
			if (radius >= settings.size / 2) {
				base = keep(kernelModule.CrossSection.circle(settings.size / 2, 128));
			} else {
				const square = keep(
					kernelModule.CrossSection.square(
						[settings.size - radius * 2, settings.size - radius * 2],
						true,
					),
				);
				base =
					radius > 0 ? keep(square.offset(radius, 'Round', 2, 128)) : square;
			}
		} else {
			// SVGs can close with a microscopic edge whose tangent creates a false
			// corner. Remove redundant samples within 5 microns before sharp joins.
			const contour =
				settings.join === 'round' ? logo : keep(logo.simplify(0.005));
			const polygons = contour.toPolygons();
			const expanded = keep(
				settings.join === 'bevel'
					? new kernelModule.CrossSection(
							bevelBorder(polygons, settings.border),
						)
					: contour.offset(
							settings.border,
							settings.join === 'miter' ? 'Miter' : 'Round',
							4,
							96,
						),
			);
			// Remove every interior contour AFTER offsetting: enclosed gaps get solid backing.
			base = keep(
				new kernelModule.CrossSection(
					expanded.toPolygons().filter((ring) => signedArea(ring) > 0),
				),
			);
		}

		const overflow = keep(logo.subtract(base));
		if (overflow.area() > 0.001) {
			throw new Error(
				'The icon extends beyond the base. Reduce its scale, adjust its offset, or change the base shape.',
			);
		}

		const baseSolid = keep(base.extrude(settings.baseHeight));
		const relief = keep(logo.extrude(settings.reliefHeight));
		const raised = keep(relief.translate([0, 0, settings.baseHeight]));
		const regions = icon.regions
			? icon.regions.map((polygons) =>
					keep(new kernelModule.CrossSection(polygons, 'NonZero')),
				)
			: original.decompose().map((section) => keep(section));
		const logoParts: MagnetMesh[] = [];
		for (const region of regions) {
			if (region.isEmpty()) continue;
			const section = transformLogo(region);
			const solid = keep(section.extrude(settings.reliefHeight));
			const part = keep(solid.translate([0, 0, settings.baseHeight]));
			logoParts.push(meshData(part.getMesh()));
		}

		const parts = base.decompose();
		const components = parts.length;
		for (const part of parts) {
			part.delete();
		}

		const box = base.bounds();
		return {
			base: meshData(baseSolid.getMesh()),
			logo: meshData(raised.getMesh()),
			logoParts,
			basePolygons: base.toPolygons(),
			logoPolygons: logo.toPolygons(),
			bounds: box,
			width: box.max[0] - box.min[0],
			height: box.max[1] - box.min[1],
			components,
			// The logo begins at the base's top face; their volumes do not overlap.
			volume: baseSolid.volume() + raised.volume(),
		};
	} finally {
		for (const object of objects.toReversed()) {
			object.delete();
		}
	}
}

export async function fuseModel(base: MagnetMesh, logo: MagnetMesh) {
	const kernelModule = await getKernel();
	const objects: Manifold[] = [];
	try {
		const baseSolid = new kernelModule.Manifold(new kernelModule.Mesh(base));
		objects.push(baseSolid);
		const logoSolid = new kernelModule.Manifold(new kernelModule.Mesh(logo));
		objects.push(logoSolid);
		const fused = baseSolid.add(logoSolid);
		objects.push(fused);
		return meshData(fused.getMesh());
	} finally {
		for (const object of objects.toReversed()) object.delete();
	}
}

export function polygonsToPath(polygons: Vec2[][]) {
	return polygons
		.map(
			(ring) =>
				`${ring.map((point, index) => `${index === 0 ? 'M' : 'L'}${point[0].toFixed(4)},${(-point[1]).toFixed(4)}`).join('')}Z`,
		)
		.join('');
}

export function modelSvg(model: MagnetModel, settings: MagnetSettings) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${model.width}mm" height="${model.height}mm" viewBox="${model.bounds.min[0]} ${-model.bounds.max[1]} ${model.width} ${model.height}"><path fill="${settings.baseColor}" fill-rule="nonzero" d="${polygonsToPath(model.basePolygons)}"/><path fill="${settings.iconColor}" fill-rule="nonzero" d="${polygonsToPath(model.logoPolygons)}"/></svg>`;
}
