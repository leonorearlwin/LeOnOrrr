import { NavLink } from 'react-router-dom'

export default function Navigation() {
	const linkStyle = ({ isActive }) => ({
		marginRight: 12,
		textDecoration: 'none',
		color: isActive ? '#111' : '#555',
		fontWeight: isActive ? '600' : '400',
	})

	return (
		<nav style={{ marginBottom: 16 }}>
			<NavLink to="/" end style={linkStyle}>
				Home
			</NavLink>
			<NavLink to="/price-checker" style={linkStyle}>
				Price Checker
			</NavLink>
		</nav>
	)
}
