// 브라우저에서도 쓰는 works 표기 규칙. fs를 불러오는 works.ts와 분리한다.
import type { WorksCategory, WorksStatus } from '$lib/types/content'

export const WORKS_CATEGORY_LABELS: Record<WorksCategory, string> = {
  professional: 'Professional & Practical Works',
  academic: 'Academic Work',
  computational: 'Computational Design Work',
}

export const WORKS_STATUS_LABELS: Record<WorksStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  concept: 'Proposal',
}

/** 1 → "01". 목록과 상세에서 같은 표기를 쓴다 */
export function formatWorkNumber(number: number) {
  return String(number).padStart(2, '0')
}
