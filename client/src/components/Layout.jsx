import { NavLink } from 'react-router-dom'

function Layout({ children}) {
  const navigation = [
    { label: 'Your Day', icon: '◷', path: '/' },
    { label: 'Build a Habit', icon: '+', path: '/habits' },
    { label: 'Your Growth', icon: '↗', path: '/growth' },
  ]

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className="sidebar">

        <NavLink to="/" className="brand">
          <span className="brand-symbol">d</span>

          <span className="brand-copy">
            <strong>dailume<span>.</span></strong>
            <small>YOUR DAILY GROWTH</small>
          </span>
        </NavLink>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-reminder">
          <span className="reminder-icon">✦</span>

          <p>
            Small steps today create meaningful
            changes tomorrow.
          </p>

          <small>A LITTLE REMINDER</small>
        </div>

        <div className="profile">
          <div className="profile-avatar">G</div>

          <div>
            <strong>Your space</strong>
            <small>One day at a time</small>
          </div>
        </div>

      </aside>

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <span>YOUR PERSONAL GROWTH SPACE</span>
          <div className="topbar-avatar">G</div>
        </header>

        {/* The selected page appears here */}
        {children}

      </main>
    </div>
  )
}
export default Layout