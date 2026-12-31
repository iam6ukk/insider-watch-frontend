// 조회 결과가 없을 때 보여 주는 문구
export default function EmptyState({ message = '결과가 없어요' }) {
  return <p>{message}</p>
}
