<script lang="ts">
	import type { WorksFigure } from '$lib/types/content';

	// src가 있으면 이미지, 없으면 와이어프레임 칸. 사진은 X자, 도면은 모눈으로 구분한다.
	let {
		figure,
		kind = 'visual',
		alt = '',
		eager = false,
	}: {
		figure: WorksFigure;
		kind?: 'visual' | 'drawing';
		alt?: string;
		eager?: boolean;
	} = $props();
</script>

<figure class="works-figure">
	{#if figure.src}
		<img
			src={figure.src}
			alt={alt || figure.caption || ''}
			loading={eager ? 'eager' : 'lazy'}
			class="block w-full object-cover"
			style:aspect-ratio={figure.ratio}
		/>
	{:else}
		<div
			class="wireframe {kind === 'drawing' ? 'wireframe-drawing' : ''}"
			style:aspect-ratio={figure.ratio}
			role="img"
			aria-label="{figure.caption ?? (kind === 'drawing' ? '도면' : '이미지')} 자리"
		>
			{#if kind === 'visual'}
				<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
					<line x1="0" y1="0" x2="100" y2="100" />
					<line x1="100" y1="0" x2="0" y2="100" />
				</svg>
			{/if}
			<span class="wireframe-ratio">{figure.ratio.replace('/', ':')}</span>
		</div>
	{/if}
	{#if figure.caption}
		<figcaption>{figure.caption}</figcaption>
	{/if}
</figure>

<style>
	.wireframe {
		position: relative;
		width: 100%;
		border: 1px solid var(--color-line-strong);
		background: var(--color-surface);
	}
	.wireframe-drawing {
		background-color: var(--color-surface);
		background-image:
			linear-gradient(var(--color-line) 1px, transparent 1px),
			linear-gradient(90deg, var(--color-line) 1px, transparent 1px);
		background-size: 24px 24px;
	}
	.wireframe svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.wireframe line {
		stroke: var(--color-line-strong);
		stroke-width: 1;
		vector-effect: non-scaling-stroke;
	}
	.wireframe-ratio {
		position: absolute;
		right: 0.5rem;
		bottom: 0.375rem;
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--color-muted);
	}
	figcaption {
		margin-top: 0.5rem;
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--color-secondary);
	}
</style>
