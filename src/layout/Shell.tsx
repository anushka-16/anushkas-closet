import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useDevice } from '../device'
import { ClosetIcon, GearIcon, HangerIcon, LooksIcon, PlusIcon } from '../ui/icons'
import './shell.css'

const TABS = [
  { to: '/', label: 'Closet', Icon: ClosetIcon },
  { to: '/wardrobe', label: 'Wardrobe', Icon: HangerIcon },
  { to: '/looks', label: 'Looks', Icon: LooksIcon },
]

function isActive(pathname: string, to: string) {
  if (to === '/') return pathname === '/' || pathname.startsWith('/category') || pathname.startsWith('/auto-dress') || pathname.startsWith('/pick')
  return pathname.startsWith(to)
}

/* iPhone and iPad portrait: bottom tab bar in red gingham. */
function TabBar() {
  const { pathname } = useLocation()
  return (
    <nav className="tabbar gingham" aria-label="Main">
      {TABS.map(({ to, label, Icon }) => {
        const on = isActive(pathname, to)
        const color = on ? 'var(--cherry)' : 'var(--ink)'
        return (
          <NavLink key={to} to={to} className="tab" style={{ color }}>
            <Icon color={color} />
            <span className="px">{label}</span>
          </NavLink>
        )
      })}
      <Link to="/add" className="tab" aria-label="Add a piece">
        <span className="fab"><PlusIcon /></span>
      </Link>
    </nav>
  )
}

/* iPad landscape: the same tabs on a slim gingham side rail. */
function SideRail() {
  const { pathname } = useLocation()
  return (
    <nav className="siderail gingham" aria-label="Main">
      {TABS.map(({ to, label, Icon }) => {
        const on = isActive(pathname, to)
        const color = on ? 'var(--cherry)' : 'var(--ink)'
        return (
          <NavLink key={to} to={to} className="tab" style={{ color }}>
            <Icon color={color} />
            <span className="px">{label}</span>
          </NavLink>
        )
      })}
      <Link to="/add" className="tab" aria-label="Add a piece">
        <span className="fab"><PlusIcon /></span>
      </Link>
      <div style={{ flex: 1 }} />
      <Link to="/settings" className="tab" aria-label="Settings">
        <GearIcon color="var(--ink)" />
      </Link>
    </nav>
  )
}

/* MacBook Air: a retro computer window on the kiss-print wall, with its own menu in the title strip. */
function DesktopWindow() {
  const { pathname } = useLocation()
  const menu = [...TABS.map((t) => ({ to: t.to, label: t.label })), { to: '/add', label: 'Add' }]
  return (
    <div className="desk kiss-wall">
      <div className="window">
        <div className="window-chrome">
          <span className="dot" /><span className="dot" /><span className="dot" />
        </div>
        <div className="window-title">
          <span className="px brand">ANUSHKA'S WARDROBE</span>
          <nav className="menu" aria-label="Main">
            {menu.map((m) => (
              <NavLink key={m.to} to={m.to} className={`px ${isActive(pathname, m.to) ? 'on' : ''}`}>
                {m.label.toUpperCase()}
              </NavLink>
            ))}
          </nav>
          <Link to="/settings" aria-label="Settings" className="gear"><GearIcon /></Link>
        </div>
        <div className="window-body">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default function Shell() {
  const device = useDevice()
  if (device === 'desktop') return <DesktopWindow />
  return (
    <div className={`app app-${device}`}>
      {device === 'tablet-landscape' && <SideRail />}
      <main className="app-main">
        <Outlet />
      </main>
      {device !== 'tablet-landscape' && <TabBar />}
    </div>
  )
}
