<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import { SITE_DESCRIPTION } from '$lib/content/site';
</script>

<svelte:head>
	<meta name="description" content={SITE_DESCRIPTION} />
</svelte:head>

<!-- 네비게이션 버튼 -->
<section>
	<div class="flex gap-4 justify-center">
		<Button href="/blog" size="sm">Tech Blog</Button>
		<Button href="/works" size="sm">Works</Button>
		<Button href="https://1ncarnati0n.github.io/math4ai/" external size="sm">Math4ai</Button>
	</div>
</section>

<article class="mt-12 text-center">
	<p>{SITE_DESCRIPTION}</p>
</article>
