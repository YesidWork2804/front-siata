import { NavLink } from 'react-router-dom'

const navigationItems = [
  { to: '/', label: 'Inicio' },
  { to: '/about', label: 'Acerca' },
]

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__content">
        <NavLink className="brand" to="/">
          SIATA Frontend
        </NavLink>
        <nav aria-label="Principal">
          <ul className="nav-list">
            {navigationItems.map((item) => (
              <li key={item.to}>
                <NavLink className="nav-link" to={item.to}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
