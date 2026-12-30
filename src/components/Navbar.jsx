
import { Link, NavLink } from 'react-router-dom'
import '../styles/navbar.css'

function Navbar() {
  const navItems = [
    { name: '首頁', path: '/' },
    { name: '關於我', path: '/about' },
    { name: '經歷', path: '/experience' },
    { name: '作品集', path: '/portfolio' },
    { name: '專業技能', path: '/skills' },
    { name: '聯絡我', path: '/contact' },
  ]

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          任皓偉的個人檔案<span>.</span>
        </Link>

        <nav className="navbar-menu">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              end={item.path === '/'}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
