<script lang="ts">
	import Randomizer from '#lib/components/Randomizer.svelte';
	import { createRandomizer } from '#lib/logic/randomizer.svelte.ts';
	import { weaponIcon } from '#lib/logic/assets.ts';
	import weapons from '#lib/data/weapon_list.json';
	import { ChevronUp, CircleQuestionMark } from '@lucide/svelte';

	const reel = createRandomizer(weapons);
</script>

<div class="flex h-full flex-col items-center">
	<div class="flex w-full flex-1 flex-col items-center justify-center gap-4">
		<div class="flex min-h-12 w-full flex-col items-center justify-center gap-4 sm:flex-row">
			<select class="select" disabled>
				<option value="" selected>All weapons</option>
			</select>
			<div class="flex items-center justify-center gap-1">
				<label class="label">
					Hide
					<input
						type="checkbox"
						class="toggle"
						disabled={reel.isSpinning}
						bind:checked={reel.isReelHidden}
					/>
				</label>
				<div class="tooltip tooltip-info" data-tip="Briefly hides every weapon">
					<CircleQuestionMark size="12" />
				</div>
			</div>
		</div>
		<div class={reel.isSpinning ? 'animate-pulse' : ''}>
			<button
				class="btn w-48 rounded-none bg-primary"
				onclick={reel.randomizeEntity}
				disabled={reel.isSpinning}
			>
				Randomize
			</button>
		</div>
	</div>
	<div class="flex min-h-0 flex-2 flex-col items-center justify-center gap-2 overflow-hidden">
		<Randomizer
			currentData={weapons}
			entityIcon={weaponIcon}
			duration={reel.duration}
			snapBack={reel.snapBackReel}
			transformPos={reel.transformPos}
			isHidden={reel.hiddenReel}
			cardSize={224}
		/>
		<ChevronUp class="text-primary" />
		<div class="min-h-8">
			<span hidden={reel.isSpinning}>{reel.currentLabel}</span>
		</div>
	</div>
</div>
