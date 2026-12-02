import { getAllWorks } from '$lib/content/works';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {
		works: (await getAllWorks()).map((work) => ({
			slug: work.slug,
			number: work.number,
			title: work.title,
			titleKo: work.titleKo,
			description: work.description,
			category: work.category,
			location: work.location,
			role: work.role,
			// 목록 썸네일은 4:3으로 맞춘다. cover가 없으면 와이어프레임
			thumb: { src: work.cover, ratio: '4/3' },
		})),
	};
};
