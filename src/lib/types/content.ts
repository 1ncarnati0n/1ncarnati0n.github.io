// ════════════════════════════════════════
// Frontmatter 스키마 (마크다운 파일의 --- 사이 메타데이터)
// ════════════════════════════════════════

/** 블로그 포스트 frontmatter */
export interface BlogFrontmatter {
  slug: string
  title?: string
  description?: string
  date?: string        // "2026-03-01" 같은 ISO 날짜 문자열
  updated?: string    // 수정일 (선택)
  tags?: string[] | string
  category?: string
  draft?: boolean     // true면 목록에서 숨김
  cover?: string      // 커버 이미지 경로
  series?: string     // 시리즈 이름 (선택)
  aliases?: string[] | string
  cssclasses?: string[] | string
}

/** Works(건축 및 기술 포트폴리오) frontmatter */
export interface WorksFrontmatter {
  slug?: string
  number: number          // 프로젝트 번호. 목록 순서이자 "01" 같은 표기
  title: string           // 영문 제목
  titleKo?: string        // 국문 제목
  subtitle?: string       // 국문 부제 ("흘러내리는 벽")
  description: string     // 목록·meta용 한 줄 설명
  category: WorksCategory
  date?: string           // 모르면 비워 둔다. 지어내지 않는다
  period?: string         // "2019–2021" 같은 표기용 기간
  location?: string
  client?: string
  program?: string        // 용도
  role?: string           // "팀장" / "팀원"
  contributions?: string[]    // 역할 및 기여사항 (국문)
  contributionsEn?: string[]  // 역할 및 기여사항 (영문)
  status?: WorksStatus    // 모르면 비워 둔다
  siteArea?: string       // 대지면적
  area?: string           // 연면적
  tools?: string[]
  cover?: string          // 대표 이미지. 없으면 와이어프레임
  visuals?: WorksFigure[]  // 사진·렌더링 자리
  drawings?: WorksFigure[] // 도면 자리
  textEn?: string         // 영문 소개글 (본문은 국문)
}

export type WorksCategory = 'professional' | 'academic' | 'computational'
export type WorksStatus = 'completed' | 'in-progress' | 'concept'

/** 이미지 한 칸. src가 없으면 와이어프레임으로 그린다 */
export interface WorksFigure {
  caption?: string
  ratio: string           // CSS aspect-ratio 값 ("4/3")
  src?: string
}

// ════════════════════════════════════════
// 파싱된 콘텐츠 객체 (frontmatter + 본문 합친 최종 형태)
// ════════════════════════════════════════

/** 공통 필드 — 블로그와 Works 모두 가지는 것 */
interface BaseContent {
  slug: string                // URL용 안정 식별자 (frontmatter에서 관리)
  sourcePathParts: string[]   // 디스크 상의 폴더 구조 (탐색용)
  sourceFileName: string      // 확장자를 제외한 원본 파일명
  title: string
  description: string
  date?: Date                 // frontmatter date만 사용. 없으면 undefined (파일 mtime은 checkout/배포마다 바뀌어 쓰지 않음)
  cover?: string
  readingTime: number         // 분 단위
  content: string             // raw 마크다운 소스
}

/** 블로그 포스트 */
export interface BlogPost extends BaseContent {
  type: 'blog'                // 어떤 콘텐츠인지 구분하는 태그
  tags: string[]
  draft: boolean
  category?: string
  series?: string
  updated?: Date
  aliases: string[]
  cssClasses: string[]
  headings: Heading[]         // TOC용 제목 목록 (빌드 타임 추출)
}

/** Works 프로젝트 */
export interface WorksProject extends BaseContent {
  type: 'works'
  number: number
  titleKo?: string
  subtitle?: string
  category: WorksCategory
  period?: string
  location?: string
  client?: string
  program?: string
  role?: string
  contributions: string[]
  contributionsEn: string[]
  status?: WorksStatus
  siteArea?: string
  area?: string
  tools: string[]
  visuals: WorksFigure[]
  drawings: WorksFigure[]
  textEn?: string
}

// ════════════════════════════════════════
// UI / 유틸리티 타입
// ════════════════════════════════════════

/** 마크다운 제목 (목차 TOC용) */
export interface Heading {
  level: 1 | 2 | 3 | 4 | 5 | 6
  text: string
  slug: string                // #anchor-link용
}

export interface SearchDocument {
  slug: string
  title: string
  description: string
  tags: string[]
  category?: string
  series?: string
  date?: string
  headings: string[]
  body: string
}

export interface PostGroup {
  name: string
  count: number
  posts: BlogPost[]
}

export interface BlogTreePostNode {
  type: 'post'
  name: string
  slug: string
  title: string
}

export interface BlogTreeFolderNode {
  type: 'folder'
  name: string
  pathParts: string[]
  children: BlogTreeNode[]
}

export type BlogTreeNode = BlogTreeFolderNode | BlogTreePostNode
