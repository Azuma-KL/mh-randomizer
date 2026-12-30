<script lang="ts">
	import './layout.css';
	import unknowMonster from "#lib/assets/UnknowMonster.png"
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>MH Randomizer</title>
	<link rel="icon" href={unknowMonster} />
</svelte:head>

<div
	class="grid min-h-dvh grid-rows-[auto_1fr_auto] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_65%)]"
>
	<header>
		<div class="navbar tabs justify-center">
			<a href="/" rel="external" class={['tab', page.url.pathname === '/' ? 'tab-active' : '']}>
				Monsters
			</a>
			<a
				href="/weapons"
				rel="external"
				class={['tab', page.url.pathname === '/weapons' ? 'tab-active' : '']}
			>
				Weapons
			</a>
		</div>
	</header>

	<main class="h-full min-h-0 overflow-x-hidden">
		{@render children()}
	</main>

	<footer class="footer footer-center p-4">
		<span>
			Not affiliated with, endorsed, associated, or sponsored by CAPCOM CO., LTD.
		</span>
	</footer>
</div>
