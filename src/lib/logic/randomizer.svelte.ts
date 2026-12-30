import type { entity } from './assets';

const STRIDE_PX = 276;
const CYCLE_SPEED = 5000;
const REEL_KEY = 'randomizer:isReelHidden';

function minCycles(dataLength: number) {
	return Math.ceil(78 / dataLength)

	// switch (dataLength) {
	// 	case 5:
	// 		return 16;
	// 	case 6:
	// 		return 13;
	// 	case 14:
	// 		return 7;
	// 	default:
	// 		return 2;
	// }
}

function readHiddenState(): boolean {
	if (typeof localStorage === 'undefined') return false;
	try {
		return localStorage.getItem(REEL_KEY) === 'true';
	} catch {
		return false;
	}
}

function setHiddenState(v: boolean) {
	if (typeof localStorage === 'undefined') return false;
	try {
		return localStorage.setItem(REEL_KEY, String(v));
	} catch {
		return false;
	}
}

export function createRandomizer(dataset: entity[]) {
	let currentDataset = $state(dataset);
	const centerOffset = $derived((4 * currentDataset.length - 1) / 2);
	let transformPos = $state(0);
	let resetPos = $state(0);
	let duration = $state(0);
	let randomPos = $state(0);
	let currentLabel: string = $state('');
	let isSpinning = $state(false);
	let hiddenReel = $state(false);
	let isReelHidden = $state(readHiddenState());

	function setReelState(v: boolean) {
		isReelHidden = v;
		setHiddenState(v);
	}

	function randomizeEntity() {
		if (currentDataset.length === 0 || isSpinning) return;

		if (isReelHidden === true) {
			hiddenReel = true;
		}

		randomPos = Math.floor(Math.random() * currentDataset.length);
		currentLabel = currentDataset[randomPos].name;

		const cycleWidth = currentDataset.length * STRIDE_PX;

		const currentPos = transformPos;
		const targetPos = (centerOffset - (randomPos + currentDataset.length * 2)) * STRIDE_PX;

		const distanceToTarget = (((currentPos - targetPos) % cycleWidth) + cycleWidth) % cycleWidth;

		const finalDistance = distanceToTarget + minCycles(currentDataset.length) * cycleWidth;

		duration = (finalDistance / CYCLE_SPEED) * 1000;

		transformPos = currentPos - finalDistance;
		resetPos = (centerOffset - randomPos) * STRIDE_PX;
		isSpinning = true;
	}

	function snapBackReel() {
		duration = 0;
		transformPos = resetPos;
		isSpinning = false;
		hiddenReel = false;
	}

	function changeDataset(nextDataset: entity[]) {
		currentDataset = nextDataset;
		duration = 0;
		transformPos = 0;
		isSpinning = false;
		currentLabel = '';
	}

	return {
		get randomPos() {
			return randomPos;
		},
		get transformPos() {
			return transformPos;
		},
		get currentLabel() {
			return currentLabel;
		},
		get currentDataset() {
			return currentDataset;
		},
		set currentDataset(newDataset) {
			changeDataset(newDataset);
		},
		get duration() {
			return duration;
		},
		get isSpinning() {
			return isSpinning;
		},
		get hiddenReel() {
			return hiddenReel;
		},
		get isReelHidden() {
			return isReelHidden;
		},
		set isReelHidden(v) {
			setReelState(v);
		},
		randomizeEntity,
		snapBackReel,
		changeDataset
	};
}
