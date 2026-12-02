<script lang="ts">
	import { resolve } from '$app/paths';
	import WorksFigure from '$lib/components/works/WorksFigure.svelte';
	import { formatWorkNumber, WORKS_CATEGORY_LABELS } from '$lib/content/works-meta';
	import type { WorksCategory } from '$lib/types/content';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	type Filter = WorksCategory | 'all';
	const FILTERS: { value: Filter; label: string }[] = [
		{ value: 'all', label: 'All' },
		{ value: 'professional', label: 'Professional' },
		{ value: 'academic', label: 'Academic' },
		{ value: 'computational', label: 'Computational' },
	];

	let filter = $state<Filter>('all');
	let view = $state<'grid' | 'list'>('grid');

	let visible = $derived(
		filter === 'all' ? data.works : data.works.filter((work) => work.category === filter),
	);

	function countOf(value: Filter) {
		return value === 'all'
			? data.works.length
			: data.works.filter((work) => work.category === value).length;
	}
</script>

<svelte:head>
	<title>Works | 1ncarnati0n</title>
	<meta name="description" content="건축 실무, 학업, 컴퓨테이셔널 디자인 프로젝트." />
</svelte:head>

<section class="mx-auto max-w-7xl pt-10">
	<h1 class="sr-only">Works</h1>

	{#if data.works.length === 0}
		<p class="mt-6 font-sans">아직 공개 project가 없습니다.</p>
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
			<div class="flex flex-wrap gap-1" role="group" aria-label="분류">
				{#each FILTERS as item (item.value)}
					<button
						type="button"
						class="btn btn-md {filter === item.value ? 'bg-active' : 'border-transparent bg-transparent'}"
						aria-pressed={filter === item.value}
						onclick={() => (filter = item.value)}
					>
						{item.label}
						<span class="text-muted">{countOf(item.value)}</span>
					</button>
				{/each}
			</div>
			<div class="flex gap-1" role="group" aria-label="보기">
				{#each ['grid', 'list'] as const as mode (mode)}
					<button
						type="button"
						class="btn btn-md capitalize {view === mode ? 'bg-active' : 'border-transparent bg-transparent'}"
						aria-pressed={view === mode}
						onclick={() => (view = mode)}
					>
						{mode}
					</button>
				{/each}
			</div>
		</div>

		{#if view === 'grid'}
			<ul class="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
				{#each visible as work (work.slug)}
					<li>
						<a
							href={resolve('/works/[slug]', { slug: work.slug })}
							class="-m-2 block rounded-lg p-2 transition-colors duration-[120ms] hover:bg-hover"
						>
							<WorksFigure figure={work.thumb} alt={work.title} />
							<p class="mt-3 font-mono text-[11px] uppercase tracking-wide text-muted">
								{WORKS_CATEGORY_LABELS[work.category]}
							</p>
							<h2 class="mt-1 text-[15px] font-bold leading-snug">
								{formatWorkNumber(work.number)}
								{work.title}
							</h2>
							{#if work.titleKo}
								<p class="text-[13px] text-secondary">{work.titleKo}</p>
							{/if}
							{#if work.location}
								<p class="mt-1 text-[13px] text-muted">{work.location}</p>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<ul class="mt-4">
				{#each visible as work (work.slug)}
					<li class="border-b border-line">
						<a
							href={resolve('/works/[slug]', { slug: work.slug })}
							class="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 rounded-md px-2 py-3 transition-colors duration-[120ms] hover:bg-hover md:grid-cols-[3rem_2fr_1.2fr_1.2fr]"
						>
							<span class="font-mono text-[13px] text-muted">{formatWorkNumber(work.number)}</span>
							<span>
								<span class="block text-[15px] font-bold leading-snug">{work.title}</span>
								{#if work.titleKo}
									<span class="block text-[13px] text-secondary">{work.titleKo}</span>
								{/if}
							</span>
							<span class="col-start-2 text-[13px] text-secondary md:col-start-auto">
								{work.location ?? ''}
							</span>
							<span class="col-start-2 font-mono text-[11px] uppercase tracking-wide text-muted md:col-start-auto">
								{WORKS_CATEGORY_LABELS[work.category]}
							</span>
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	{/if}
</section>
