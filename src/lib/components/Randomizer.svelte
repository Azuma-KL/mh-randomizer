<script lang="ts">
	import { mon, type entity } from '#lib/logic/assets.ts';
	import { fade } from 'svelte/transition';
	import unknowEntity from '#lib/assets/UnknowMonster.png';
	import qurioOverlay from '#lib/assets/QurioOverlay.png';

	type dataIcon = (path: string) => string;

	interface Props {
		currentData: entity[];
		entityIcon: dataIcon;
		transformPos: number;
		duration: number;
		snapBack: () => void;
		isHidden: boolean;
		cardSize?: number;
	}

	let { currentData, entityIcon, transformPos, duration, snapBack, isHidden, cardSize }: Props =
		$props();
</script>

<div
	class="ease-[cubic-bezier(0.12, 0.8, 0.18, 1)] flex translate-x-(--transformPos) gap-5 transition-transform duration-(--duration)"
	style:--transformPos="{transformPos}px"
	style:--duration="{duration}ms"
	ontransitionend={snapBack}
>
	{#each Array.from({ length: currentData.length < 15 ? 36 : 6 }, () => currentData).flat() as entity, i (i)}
		{const src = $derived(entityIcon(entity.icon))}
		<div class="grid size-64 items-center justify-center border *:col-start-1 *:row-start-1">
			{#if isHidden}
				<img
					src={unknowEntity}
					alt="Unknow entity"
					in:fade={{ duration: 300, delay: 750 }}
					out:fade={{ duration: 100 }}
				/>
			{:else}
				<div class="flex items-center justify-center">
					<img
						{src}
						alt={entity.name}
						out:fade={{ duration: 300, delay: 750 }}
						in:fade={{ duration: 100 }}
						class="size-(--cardSize)"
						style:--cardSize="{cardSize}px"
					/>
				</div>
			{/if}
			{#if currentData === mon.afflMonsters}
				<img src={qurioOverlay} alt="Qurio overlay" class="size-64" />
			{/if}
		</div>
	{/each}
</div>
