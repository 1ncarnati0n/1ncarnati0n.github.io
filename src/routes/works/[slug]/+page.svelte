<script lang="ts">
	import { resolve } from '$app/paths';
	import WorksFigure from '$lib/components/works/WorksFigure.svelte';
	import {
		formatWorkNumber,
		WORKS_CATEGORY_LABELS,
		WORKS_STATUS_LABELS,
	} from '$lib/content/works-meta';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let work = $derived(data.work);
	let hero = $derived(
		work.cover ? { src: work.cover, ratio: '16/9' } : { ratio: '16/9', caption: 'Key Visual' },
	);

	// 값이 있는 항목만 Facts에 보인다. PDF에 없는 값은 비워 둔다.
	let facts = $derived(
		[
			['Client', work.client],
			['Location', work.location],
			['Program', work.program],
			['Period', work.period],
			['Status', work.status && WORKS_STATUS_LABELS[work.status]],
			['Site Area', work.siteArea],
			['Gross Floor Area', work.area],
			['Tools', work.tools.join(', ')],
		].filter((fact): fact is [string, string] => Boolean(fact[1])),
	);

	let sections = $derived(
		[
			['visuals', 'Visuals', work.visuals.length > 0],
			['drawings', 'Drawings', work.drawings.length > 0],
			['role', 'Role', work.contributions.length > 0 || Boolean(work.role)],
			['facts', 'Facts', facts.length > 0],
		].filter(([, , show]) => show) as [string, string, boolean][],
	);
</script>

<svelte:head>
	<title>{formatWorkNumber(work.number)} {work.title} | 1ncarnati0n</title>
	<meta name="description" content={work.description} />
</svelte:head>

<article class="mx-auto max-w-7xl pt-10">
	<!-- 제목과 기본 정보 -->
	<header class="grid gap-6 border-b border-line pb-8 md:grid-cols-[2fr_1fr]">
		<div>
			<p class="font-mono text-[11px] uppercase tracking-wide text-muted">
				{WORKS_CATEGORY_LABELS[work.category]}
			</p>
			<h1 class="mt-2 text-3xl leading-tight font-bold md:text-4xl">
				<span class="text-muted">{formatWorkNumber(work.number)}</span>
				{work.title}
			</h1>
			{#if work.titleKo}
				<p class="mt-2 text-lg text-secondary">
					{work.titleKo}{#if work.subtitle}<span class="text-muted"> — {work.subtitle}</span>{/if}
				</p>
			{/if}
		</div>
		<dl class="grid content-end gap-1 text-[13px]">
			{#if work.location}
				<div class="flex gap-3"><dt class="w-20 shrink-0 text-muted">Location</dt><dd>{work.location}</dd></div>
			{/if}
			{#if work.role}
				<div class="flex gap-3"><dt class="w-20 shrink-0 text-muted">Role</dt><dd>{work.role}</dd></div>
			{/if}
			{#if work.status}
				<div class="flex gap-3">
					<dt class="w-20 shrink-0 text-muted">Status</dt><dd>{WORKS_STATUS_LABELS[work.status]}</dd>
				</div>
			{/if}
		</dl>
	</header>

	<div class="mt-8">
		<WorksFigure figure={hero} alt={work.title} eager />
	</div>

	<!-- 소개글: 국문 본문 / 영문 -->
	<section class="mt-12 grid gap-10 {data.htmlEn ? 'md:grid-cols-2' : 'max-w-3xl'}" aria-label="소개">
		<div class="prose-custom">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.html}
		</div>
		{#if data.htmlEn}
			<div class="prose-custom text-secondary" lang="en">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html data.htmlEn}
			</div>
		{/if}
	</section>

	{#if sections.length > 1}
		<nav
			class="sticky top-20 z-10 mt-16 flex gap-1 border-y border-line bg-background/90 py-2 backdrop-blur"
			aria-label="섹션"
		>
			{#each sections as [id, label] (id)}
				<a href="#{id}" class="btn btn-sm border-transparent bg-transparent">{label}</a>
			{/each}
		</nav>
	{/if}

	{#if work.visuals.length > 0}
		<section id="visuals" class="works-section">
			<h2 class="works-heading">Visuals</h2>
			<div class="grid gap-6 md:grid-cols-2">
				{#each work.visuals as figure, i (i)}
					<div class={i === 0 ? 'md:col-span-2' : ''}>
						<WorksFigure {figure} alt="{work.title} {i + 1}" />
					</div>
				{/each}
			</div>
		</section>
	{/if}

	{#if work.drawings.length > 0}
		<section id="drawings" class="works-section">
			<h2 class="works-heading">Drawings</h2>
			<div class="grid gap-6 md:grid-cols-2">
				{#each work.drawings as figure, i (i)}
					<WorksFigure {figure} kind="drawing" alt="{work.title} {figure.caption ?? ''}" />
				{/each}
			</div>
		</section>
	{/if}

	{#if work.contributions.length > 0 || work.role}
		<section id="role" class="works-section">
			<h2 class="works-heading">Role</h2>
			{#if work.role}
				<p class="mb-4 font-bold">{work.role}</p>
			{/if}
			<div class="grid gap-6 md:grid-cols-2">
				{#if work.contributions.length > 0}
					<ul class="works-list">
						{#each work.contributions as item (item)}<li>{item}</li>{/each}
					</ul>
				{/if}
				{#if work.contributionsEn.length > 0}
					<ul class="works-list text-secondary" lang="en">
						{#each work.contributionsEn as item (item)}<li>{item}</li>{/each}
					</ul>
				{/if}
			</div>
		</section>
	{/if}

	{#if facts.length > 0}
		<section id="facts" class="works-section">
			<h2 class="works-heading">Facts</h2>
			<dl class="grid text-[14px] md:grid-cols-2 md:gap-x-10">
				{#each facts as [label, value] (label)}
					<div class="grid grid-cols-[9rem_1fr] gap-3 border-b border-line py-2">
						<dt class="text-muted">{label}</dt>
						<dd>{value}</dd>
					</div>
				{/each}
			</dl>
		</section>
	{/if}

	<!-- 이전 / 다음 / 목록 -->
	<nav class="mt-24 grid gap-2 border-t border-line pt-6 text-[14px] md:grid-cols-3" aria-label="프로젝트 이동">
		<div>
			{#if data.previous}
				<a href={resolve('/works/[slug]', { slug: data.previous.slug })} class="-mx-2 inline-block rounded-md px-2 py-1 transition-colors duration-[120ms] hover:bg-hover">
					← {formatWorkNumber(data.previous.number)} {data.previous.title}
				</a>
			{/if}
		</div>
		<div class="md:text-center">
			<a href={resolve('/works')} class="-mx-2 inline-block rounded-md px-2 py-1 transition-colors duration-[120ms] hover:bg-hover">Back to Overview</a>
		</div>
		<div class="md:text-right">
			{#if data.next}
				<a href={resolve('/works/[slug]', { slug: data.next.slug })} class="-mx-2 inline-block rounded-md px-2 py-1 transition-colors duration-[120ms] hover:bg-hover">
					{formatWorkNumber(data.next.number)} {data.next.title} →
				</a>
			{/if}
		</div>
	</nav>
</article>

<style>
	.works-section {
		margin-top: 4rem;
		scroll-margin-top: 8rem;
	}
	.works-heading {
		margin-bottom: 1.25rem;
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-muted);
	}
	.works-list {
		display: grid;
		gap: 0.375rem;
		font-size: 14px;
	}
	.works-list li::before {
		content: '— ';
		color: var(--color-muted);
	}
</style>
