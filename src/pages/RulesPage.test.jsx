import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../mocks/server'
import RulesPage from './RulesPage'

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  render(
    <QueryClientProvider client={queryClient}>
      <RulesPage />
    </QueryClientProvider>,
  )
}

describe('RulesPage', () => {
  it('로딩 표시 후 규칙 목록을 보여 준다', async () => {
    renderPage()
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(await screen.findByText(/ACC-01/)).toBeInTheDocument()
  })

  it('규칙이 없으면 빈 화면 문구를 보여 준다', async () => {
    server.use(http.get('*/rules', () => HttpResponse.json([])))
    renderPage()
    expect(await screen.findByText('결과가 없어요')).toBeInTheDocument()
  })

  it.each([
    [403, '이 화면을 볼 권한이 없어요'],
    [500, '규칙을 불러오지 못했어요'],
  ])('%i 응답이면 오류 문구를 보여 준다', async (status, message) => {
    server.use(http.get('*/rules', () => new HttpResponse(null, { status })))
    renderPage()
    expect(await screen.findByRole('alert')).toHaveTextContent(message)
  })
})
