import { setupServer } from 'msw/node'
import { handlers } from './handlers'

// 테스트용 가짜 서버
export const server = setupServer(...handlers)
