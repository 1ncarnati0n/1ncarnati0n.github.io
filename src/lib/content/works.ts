import type { WorksProject } from '$lib/types/content'
import { walkMarkdownFiles, WORKS_DIR } from './filesystem'
import { normalizeWorkProject } from './frontmatter'

let cachedWorks: WorksProject[] | null = null

/** 프로젝트 번호 순. 연도는 PDF에 없어 순서는 번호로만 정한다 */
export function sortWorks(works: WorksProject[]) {
  const seen = new Map<number, string>()
  for (const work of works) {
    const other = seen.get(work.number)
    if (other) throw new Error(`works number ${work.number}가 겹친다: ${other}, ${work.slug}`)
    seen.set(work.number, work.slug)
  }
  return [...works].sort((a, b) => a.number - b.number)
}

async function getWorksIndex() {
  if (cachedWorks) return cachedWorks

  const works: WorksProject[] = []

  for (const source of await walkMarkdownFiles(WORKS_DIR)) {
    const work = await normalizeWorkProject(source.filePath, source.sourcePathParts)
    if (work) works.push(work)
  }

  cachedWorks = sortWorks(works)
  return cachedWorks
}

export async function getWorkSlugs(): Promise<string[]> {
  return (await getWorksIndex()).map((work) => work.slug)
}

export async function getWork(slug: string): Promise<WorksProject | null> {
  return (await getWorksIndex()).find((work) => work.slug === slug) ?? null
}

export async function getAllWorks(): Promise<WorksProject[]> {
  return getWorksIndex()
}

/** 상세 페이지 하단의 이전/다음 프로젝트 */
export async function getAdjacentWorks(slug: string) {
  const works = await getWorksIndex()
  const index = works.findIndex((work) => work.slug === slug)
  return {
    previous: index > 0 ? works[index - 1] : undefined,
    next: index >= 0 && index < works.length - 1 ? works[index + 1] : undefined,
  }
}
