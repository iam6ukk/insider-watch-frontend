// 로그인 후 모든 화면을 감싸는 전체 틀
export default function Layout({ children }) {
  return (
    <div className="layout">
      <main className="layout-content">{children}</main>
    </div>
  )
}
