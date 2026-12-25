import {DirectionalLight, HemisphereLight} from 'three';

export function createPreviewLighting() {
	// White lights shade the walls without adding a warm tint. Caps stay unlit.
	const hemisphere = new HemisphereLight(0xff_ff_ff, 0x14_16_18, 2.15);
	const key = new DirectionalLight(0xff_ff_ff, 3.8);
	key.position.set(-25, -20, 52);
	const rim = new DirectionalLight(0xff_ff_ff, 2.4);
	rim.position.set(35, 15, 25);
	return {hemisphere, key, rim};
}
