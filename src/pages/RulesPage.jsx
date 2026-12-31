import EmptyState from '../components/common/EmptyState'
import { useRules } from '../hooks/useRules'

// 탐지 규칙 관리 화면
export default function RulesPage() {
  const { data: rules, isPending, error } = useRules()

  if (isPending) return <p role="status">불러오는 중이에요</p>

  if (error) {
    const message =
      error.response?.status === 403
        ? '이 화면을 볼 권한이 없어요'
        : '규칙을 불러오지 못했어요'
    return <p role="alert">{message}</p>
  }

  if (rules.length === 0) return <EmptyState />

  return (
    <section>
      <h1>탐지 규칙 관리</h1>
      <ul>
        {rules.map((rule) => (
          <li key={rule.rule_code}>
            {rule.rule_code} {rule.name}
          </li>
        ))}
      </ul>
    </section>
  )
}
