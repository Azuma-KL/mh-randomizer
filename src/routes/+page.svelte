<script lang="ts">
	import Randomizer from '#lib/components/Randomizer.svelte';
	import { mon, monsterIcon, type entity } from '#lib/logic/assets.ts';
	import { createRandomizer } from '#lib/logic/randomizer.svelte.ts';
	import { browser } from '$app/env';
	import { ChevronUp, CircleQuestionMark } from '@lucide/svelte';

	const reel = createRandomizer(mon.allMonsters);

	type presetKey = 'all' | 'afflicted' | 'risen' | 'apex' | 'custom';

	let selectedList: presetKey = $state('all');

	function updateDataset() {
		reel.currentDataset = currentList;
	}

	let monArray: string[] = $state(
		browser ? (JSON.parse(localStorage.getItem('customMonList') ?? '[]') as string[]) : []
	);

	$effect(() => {
		if (browser) {
			localStorage.setItem('customMonList', JSON.stringify(monArray));
		}
	});

	function addMonster(event: Event) {
		const inputEl = event.currentTarget as HTMLInputElement;
		const index = inputEl.dataset.monster;

		if (!index) return;

		const i = monArray.indexOf(index);

		if (i === -1) {
			monArray.push(index);
		} else {
			monArray.splice(i, 1);
		}
	}

	function resetCustomArr() {
		monArray = [];
	}

	let newArr: entity[] = $derived(mon.allMonsters.filter((item) => monArray.includes(item.name)));

	let currentList: entity[] = $derived.by(() => {
		switch (selectedList) {
			case 'afflicted':
				return mon.afflMonsters;
			case 'risen':
				return mon.risenMonsters;
			case 'apex':
				return mon.apexMonsters;
			case 'custom':
				return newArr;
			case 'all':
			default:
				return mon.allMonsters;
		}
	});

	let modal = $state<HTMLDialogElement>();
</script>

<div class="flex h-full flex-col items-center">
	<div class="flex w-full flex-1 flex-col items-center justify-center gap-4">
		<div class="flex min-h-12 w-full flex-col items-center justify-center gap-4 sm:flex-row">
			{#if selectedList === 'custom'}
				<div class={monArray.length < 5 ? 'animate-bounce' : ''}>
					<button
						class="btn rounded-none"
						onclick={() => modal?.showModal()}
						disabled={reel.isSpinning}
					>
						Select
					</button>
				</div>
				<dialog bind:this={modal} class="modal" onclose={updateDataset}>
					<div class="modal-box w-11/12 max-w-5xl">
						<form method="dialog">
							<div class="mb-6 flex items-center justify-between gap-2">
								<div class="mx-6">
									<span>
										{monArray.length}
										{#if monArray.length === 1}
											monster selected
										{:else}
											monsters selected
										{/if}
									</span>
								</div>
								<div class="flex items-center justify-center gap-2">
									{#if monArray !== null && monArray.length < 5}
										<span class="text-secondary">Select 5 or more monsters</span>
									{/if}
									<button class="btn" type="reset" onclick={resetCustomArr}>Reset</button>
									<button class="btn" onclick={updateDataset}>Close</button>
								</div>
							</div>
							<div class="grid grid-cols-3 grid-rows-26 gap-2 md:grid-cols-13 md:grid-rows-6">
								{#each mon.allMonsters.toSorted( (a, b) => a.name.localeCompare(b.name) ) as monster, i (i)}
									{const src = $derived(monsterIcon(monster.icon))}
									<label class="rounded border bg-neutral has-checked:bg-primary">
										<input
											type="checkbox"
											class="peer sr-only"
											data-monster={monster.name}
											onchange={addMonster}
											checked={monArray.includes(monster.name)}
										/>
										<img {src} alt="monster" class="cursor-pointer" />
									</label>
								{/each}
							</div>
						</form>
					</div>
				</dialog>
			{/if}
			<select
				class="select"
				bind:value={selectedList}
				onchange={updateDataset}
				disabled={reel.isSpinning}
			>
				<option value="all" selected>All monsters {mon.allMonsters.length}</option>
				<option value="afflicted">Afflicted only {mon.afflMonsters.length}</option>
				<option value="risen">Risen only {mon.risenMonsters.length}</option>
				<option value="apex">Apex only {mon.apexMonsters.length}</option>
				<option value="custom">Custom {monArray.length}</option>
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
				<div class="tooltip tooltip-info" data-tip="Briefly hides every monster">
					<CircleQuestionMark size="12" />
				</div>
			</div>
		</div>
		<div class={reel.isSpinning ? 'animate-pulse' : ''}>
			{#if monArray !== null && monArray.length < 5 && selectedList === 'custom'}
				<button class="btn w-48 rounded-none bg-primary" onclick={reel.randomizeEntity} disabled>
					Randomize
				</button>
			{:else}
				<button
					class="btn w-48 rounded-none bg-primary"
					onclick={reel.randomizeEntity}
					disabled={reel.isSpinning}
				>
					Randomize
				</button>
			{/if}
		</div>
	</div>
	<div class="flex min-h-0 flex-2 flex-col items-center justify-center gap-2 overflow-hidden">
		<Randomizer
			currentData={currentList}
			entityIcon={monsterIcon}
			duration={reel.duration}
			snapBack={reel.snapBackReel}
			transformPos={reel.transformPos}
			isHidden={reel.hiddenReel}
		/>
		<ChevronUp class="text-primary" />
		<div class="min-h-8">
			<span hidden={reel.isSpinning}>{reel.currentLabel}</span>
		</div>
	</div>
</div>
