<script lang="ts">
	import { resolve } from '$app/paths';

	// "10"은 1ncarnati0n의 1과 0. 마우스를 올리면 단계별로 늘어나 전체 이름이 된다.
	// 단계 = "10", "1n0n", "1nc0n", … "1ncarnati0n" (앞 단어가 한 글자씩 자라고 "0n"은 그대로)
	const HEAD = '1ncarnati';
	const TAIL = '0n';
	const FULL = HEAD + TAIL;
	const PARTS = ['10', ...Array.from({ length: HEAD.length - 1 }, (_, i) => HEAD.slice(0, i + 2) + TAIL)];
	const STEP_MS = 24; // 8단계 × 24ms ≈ 0.2s

	let { onclick }: { onclick?: () => void } = $props();

	let index = $state(0);
	let target = 0;
	let timer: ReturnType<typeof setInterval> | undefined;

	function canAnimate() {
		return (
			window.matchMedia('(hover: hover)').matches &&
			window.matchMedia('(min-width: 1024px)').matches
		);
	}

	function stepTo(next: number) {
		target = next;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			index = target;
			return;
		}
		if (timer) return;
		timer = setInterval(() => {
			index += Math.sign(target - index);
			if (index === target) {
				clearInterval(timer);
				timer = undefined;
			}
		}, STEP_MS);
	}

	function expand() {
		if (canAnimate()) stepTo(PARTS.length - 1);
	}

	function collapse() {
		stepTo(0);
	}

	$effect(() => () => clearInterval(timer));
</script>

<a
	href={resolve('/')}
	class="logo logo-mark"
	aria-label={FULL}
	{onclick}
	onmouseenter={expand}
	onmouseleave={collapse}
	onfocus={expand}
	onblur={collapse}
>
	<span aria-hidden="true">{PARTS[index]}</span>
</a>

<style>
	.logo-mark {
		display: inline-block;
		white-space: nowrap;
	}
</style>
