import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div style={{ padding: 16 }}>
      <nav style={{ marginBottom: 16 }}>
        <Link to="/" style={{ marginRight: 12 }}>
          Home
        </Link>
        <Link to="/price-checker">Price Checker</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
