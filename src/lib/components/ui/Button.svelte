<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		size?: 'sm' | 'md' | 'lg';
		/** pill: 메인 네비용 필 버튼(.btn-pill). size는 무시된다 */
		variant?: 'default' | 'pill';
		href?: string;
		external?: boolean;
		onclick?: () => void;
		disabled?: boolean;
		class?: string;
	}

	let {
		children,
		size = 'md',
		variant = 'default',
		href,
		external = false,
		onclick,
		disabled = false,
		class: className = '',
	}: Props = $props();

	let classes = $derived(
		`${variant === 'pill' ? 'btn-pill' : `btn btn-${size}`} ${className}`.trim(),
	);
</script>

{#if href}
	{#if external}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a {href} target="_blank" rel="noopener noreferrer" class={classes}>
			{@render children()}
		</a>
	{:else}
		<a href={resolve(href as '/')} class={classes}>
			{@render children()}
		</a>
	{/if}
{:else}
	<button {onclick} {disabled} class={classes}>
		{@render children()}
	</button>
{/if}
