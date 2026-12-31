import { http, HttpResponse } from 'msw'

// 탐지 규칙 모의 데이터
const rules = [{ rule_code: 'ACC-01', name: '심야·새벽 접속' }]

export const handlers = [http.get('*/rules', () => HttpResponse.json(rules))]
