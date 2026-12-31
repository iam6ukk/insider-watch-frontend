import { useQuery } from '@tanstack/react-query'
import { fetchRules } from '../api/rules'

// 탐지 규칙 목록과 로딩·오류 상태 제공
export function useRules() {
  return useQuery({ queryKey: ['rules'], queryFn: fetchRules })
}
