<script lang="ts">
	import ArrowUpRight from 'lucide-svelte/icons/arrow-up-right';
	import Button from '$lib/components/ui/Button.svelte';
	import { SITE_DESCRIPTION } from '$lib/content/site';
</script>

<svelte:head>
	<meta name="description" content={SITE_DESCRIPTION} />
</svelte:head>

<!-- 네비게이션 버튼 -->
<section>
	<nav class="flex flex-wrap justify-center gap-[0.6em] text-[1.15rem]">
		<Button href="/blog" variant="pill">Tech Blog</Button>
		<Button href="/works" variant="pill">Works</Button>
		<Button href="https://1ncarnati0n.github.io/math4ai/" external variant="pill">
			Math4ai
			<ArrowUpRight size="0.95em" strokeWidth={1.5} />
		</Button>
	</nav>
</section>

<article class="mt-12 text-center">
	<p>{SITE_DESCRIPTION}</p>
</article>
