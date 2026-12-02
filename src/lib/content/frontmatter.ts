import fs from 'fs/promises'
import matter from 'gray-matter'
import GithubSlugger from 'github-slugger'
import type {
  BlogFrontmatter,
  BlogPost,
  Heading,
  WorksCategory,
  WorksFigure,
  WorksFrontmatter,
  WorksProject,
  WorksStatus,
} from '$lib/types/content'
import { assertValidBlogSlug, normalizeBlogSlug } from './blog-slug'

const CODE_BLOCK_PATTERN = /```[\s\S]*?```/g
const INLINE_CODE_PATTERN = /`([^`]+)`/g
const IMAGE_PATTERN = /!\[([^\]]*)\]\([^)]+\)/g
const LINK_PATTERN = /\[([^\]]+)\]\([^)]+\)/g
const HTML_TAG_PATTERN = /<[^>]+>/g
const OBSIDIAN_EMBED_PATTERN = /!\[\[[^\]]*\]\]/g
// [[target|label]] 및 이 사이트의 외부 링크 문법 [[label]](url)
const OBSIDIAN_WIKILINK_PATTERN = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\](?:\([^)\s]*\))?/g
const HIGHLIGHT_PATTERN = /==([^=\n]+)==/g
const CALLOUT_MARKER_PATTERN = /^\[![^\]]+\][+-]?[ \t]*/gm
// 표 구분선(|---|---|)과 수평선(---)
const TABLE_RULE_PATTERN = /^[ \t|:-]{3,}\r?$/gm
const HEADING_PATTERN = /^#\s+(.+)$/m
const ALL_HEADINGS_PATTERN = /^(#{2,4})\s+(.+)$/gm

export function cleanMarkdownText(source: string) {
  return source
    .replace(CODE_BLOCK_PATTERN, ' ')
    .replace(OBSIDIAN_EMBED_PATTERN, ' ')
    .replace(OBSIDIAN_WIKILINK_PATTERN, (_match, target: string, label?: string) => label ?? target)
    .replace(HIGHLIGHT_PATTERN, '$1')
    .replace(IMAGE_PATTERN, '$1')
    .replace(LINK_PATTERN, '$1')
    .replace(INLINE_CODE_PATTERN, '$1')
    .replace(HTML_TAG_PATTERN, ' ')
    .replace(/^>\s?/gm, '')
    .replace(CALLOUT_MARKER_PATTERN, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(TABLE_RULE_PATTERN, ' ')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/\|/g, ' ')
    .replace(/\*\*|__|\*|_/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function cleanHeadingText(source: string) {
  return source
    .replace(INLINE_CODE_PATTERN, '$1')
    .replace(HTML_TAG_PATTERN, ' ')
    .replace(/\*\*|__|\*|_/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function extractHeadings(content: string): Heading[] {
  const cleaned = content.replace(CODE_BLOCK_PATTERN, '')
  const slugger = new GithubSlugger()
  const headings: Heading[] = []
  let match

  while ((match = ALL_HEADINGS_PATTERN.exec(cleaned)) !== null) {
    const text = cleanHeadingText(match[2])

    if (!text) continue

    headings.push({
      level: match[1].length as Heading['level'],
      text,
      slug: slugger.slug(text),
    })
  }

  return headings
}

export function extractTitle(content: string, fallbackName: string) {
  const headingMatch = content.match(HEADING_PATTERN)
  return headingMatch?.[1]?.trim() || fallbackName
}

export function extractDescription(content: string, fallbackTitle: string) {
  const cleaned = cleanMarkdownText(content)

  if (!cleaned) return fallbackTitle

  const withoutTitle = cleaned.startsWith(fallbackTitle)
    ? cleaned.slice(fallbackTitle.length).trim()
    : cleaned

  return (withoutTitle || cleaned).slice(0, 180).trim()
}

export function normalizeStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.trim())
      .filter(Boolean)
  }

  if (typeof value === 'string') {
    const normalized = value.trim()
    return normalized ? [normalized] : []
  }

  return []
}

export function normalizeCssClassArray(value: unknown): string[] {
  return normalizeStringArray(value).flatMap((item) =>
    item
      .split(/[\s,]+/)
      .map((part) => part.trim())
      .filter(Boolean),
  )
}

function normalizeString(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

export async function normalizeBlogPost(
  filePath: string,
  sourcePathParts: string[],
): Promise<BlogPost | null> {
  const raw = await fs.readFile(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const fm = data as Partial<BlogFrontmatter>

  if (fm.draft) return null

  const fileName = sourcePathParts[sourcePathParts.length - 1] || 'Untitled'
  const slug = typeof fm.slug === 'string'
    ? assertValidBlogSlug(fm.slug, filePath)
    : (() => {
      throw new Error(`Blog post is missing required frontmatter slug: ${filePath}`)
    })()
  const title = fm.title || extractTitle(content, fileName)

  return {
    type: 'blog',
    slug,
    sourcePathParts: sourcePathParts.slice(0, -1),
    sourceFileName: fileName,
    title,
    description: fm.description || extractDescription(content, title),
    date: fm.date ? new Date(fm.date) : undefined,
    tags: normalizeStringArray(fm.tags),
    draft: fm.draft || false,
    category: normalizeString(fm.category),
    series: normalizeString(fm.series),
    cover: normalizeString(fm.cover),
    updated: fm.updated ? new Date(fm.updated) : undefined,
    aliases: normalizeStringArray(fm.aliases),
    cssClasses: normalizeCssClassArray(fm.cssclasses),
    readingTime: Math.ceil(content.split(/\s+/).length / 200),
    content,
    headings: extractHeadings(content),
  }
}

const WORKS_CATEGORIES: WorksCategory[] = ['professional', 'academic', 'computational']
const WORKS_STATUSES: WorksStatus[] = ['completed', 'in-progress', 'concept']

function normalizeWorksFigures(value: unknown, filePath: string): WorksFigure[] {
  if (value === undefined || value === null) return []
  if (!Array.isArray(value)) throw new Error(`${filePath}: visuals/drawings는 배열이어야 한다`)

  return value.map((item) => {
    const figure = (item ?? {}) as Record<string, unknown>
    return {
      caption: normalizeString(figure.caption),
      ratio: normalizeString(figure.ratio) ?? '4/3',
      src: normalizeString(figure.src),
    }
  })
}

export async function normalizeWorkProject(
  filePath: string,
  sourcePathParts: string[],
): Promise<WorksProject | null> {
  const raw = await fs.readFile(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const fm = data as Partial<WorksFrontmatter> & { draft?: boolean }

  if (fm.draft) return null

  if (!Number.isInteger(fm.number) || (fm.number as number) < 1) {
    throw new Error(`${filePath}: number는 1 이상의 정수여야 한다`)
  }
  if (!fm.category || !WORKS_CATEGORIES.includes(fm.category)) {
    throw new Error(`${filePath}: category는 ${WORKS_CATEGORIES.join(' | ')} 중 하나여야 한다`)
  }
  if (fm.status !== undefined && !WORKS_STATUSES.includes(fm.status)) {
    throw new Error(`${filePath}: status는 ${WORKS_STATUSES.join(' | ')} 중 하나여야 한다`)
  }

  const fileName = sourcePathParts[sourcePathParts.length - 1] || 'Untitled'
  const slug = typeof fm.slug === 'string'
    ? assertValidBlogSlug(fm.slug, filePath)
    : assertValidBlogSlug(normalizeBlogSlug(fileName), filePath)
  const title = fm.title || extractTitle(content, fileName)

  return {
    type: 'works',
    slug,
    number: fm.number as number,
    sourcePathParts: sourcePathParts.slice(0, -1),
    sourceFileName: fileName,
    title,
    titleKo: normalizeString(fm.titleKo),
    subtitle: normalizeString(fm.subtitle),
    description: fm.description || extractDescription(content, title),
    category: fm.category,
    date: fm.date ? new Date(fm.date) : undefined,
    period: normalizeString(fm.period),
    cover: normalizeString(fm.cover),
    readingTime: Math.ceil(content.split(/\s+/).length / 200),
    content,
    location: normalizeString(fm.location),
    client: normalizeString(fm.client),
    program: normalizeString(fm.program),
    role: normalizeString(fm.role),
    contributions: normalizeStringArray(fm.contributions),
    contributionsEn: normalizeStringArray(fm.contributionsEn),
    status: fm.status,
    siteArea: normalizeString(fm.siteArea),
    area: normalizeString(fm.area),
    tools: normalizeStringArray(fm.tools),
    visuals: normalizeWorksFigures(fm.visuals, filePath),
    drawings: normalizeWorksFigures(fm.drawings, filePath),
    textEn: normalizeString(fm.textEn),
  }
}
