<script lang="ts">
	import { theme } from '$lib/stores/theme';
	import { Moon, Sun } from 'lucide-svelte';
</script>

<button
	onclick={theme.toggle}
	class="icon-btn"
	aria-label={$theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
>
	{#if $theme === 'light'}
		<Moon size={16} strokeWidth={1.5} />
	{:else}
		<Sun size={16} strokeWidth={1.5} />
	{/if}
</button>
