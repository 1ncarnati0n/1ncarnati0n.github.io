import { error } from '@sveltejs/kit';
import { getAdjacentWorks, getWork, getWorkSlugs } from '$lib/content/works';
import { renderMarkdown } from '$lib/content/mdx';
import type { WorksProject } from '$lib/types/content';
import type { PageServerLoad } from './$types';

export const prerender = 'auto';

function linkOf(work: WorksProject | undefined) {
	return work && { slug: work.slug, number: work.number, title: work.title };
}

export const load: PageServerLoad = async ({ params }) => {
	const work = await getWork(params.slug);
	if (!work) error(404, 'Work not found');

	const { previous, next } = await getAdjacentWorks(work.slug);

	return {
		slug: work.slug,
		work: {
			number: work.number,
			title: work.title,
			titleKo: work.titleKo,
			subtitle: work.subtitle,
			description: work.description,
			category: work.category,
			period: work.period,
			location: work.location,
			client: work.client,
			program: work.program,
			role: work.role,
			contributions: work.contributions,
			contributionsEn: work.contributionsEn,
			status: work.status,
			siteArea: work.siteArea,
			area: work.area,
			tools: work.tools,
			cover: work.cover,
			visuals: work.visuals,
			drawings: work.drawings,
		},
		html: await renderMarkdown(work.content),
		htmlEn: work.textEn ? await renderMarkdown(work.textEn) : undefined,
		previous: linkOf(previous),
		next: linkOf(next),
	};
};

export async function entries() {
	const slugs = await getWorkSlugs();
	return slugs.map((slug) => ({ slug }));
}
