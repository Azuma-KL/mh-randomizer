import monsters from '#lib/data/monster_list.json';

export interface entity {
	name: string;
	icon: string;
	is_risen?: boolean;
	is_apex?: boolean;
	anomaly_main_target?: boolean;
}

export function monsterData() {
	const allMonsters: entity[] = monsters;

	return {
		allMonsters,
		afflMonsters: allMonsters.filter((item) => item.anomaly_main_target),
		risenMonsters: allMonsters.filter((item) => item.is_risen),
		apexMonsters: allMonsters.filter((item) => item.is_apex)
	};
}

export const mon = monsterData();

const monsterIconPath = import.meta.glob<string>('/src/lib/assets/monster_icons/*.webp', {
	eager: true,
	import: 'default'
});

export const monsterIcon = (mPath: string) => monsterIconPath[`/src/lib/assets/${mPath}`];

const weaponIconPath = import.meta.glob<string>('/src/lib/assets/weapon_icons/*.png', {
	eager: true,
	import: 'default'
});

export const weaponIcon = (wPath: string) => weaponIconPath[`/src/lib/assets/${wPath}`];
