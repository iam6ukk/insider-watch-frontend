import client from './client'

// 탐지 규칙 목록 조회
export async function fetchRules() {
  const { data } = await client.get('/rules')
  return data
}
