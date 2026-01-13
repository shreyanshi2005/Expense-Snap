import { NavLink } from 'react-router-dom'

export default function MobileNav() {
    const navItems = [
        { path: '/', icon: 'fa-home', label: 'Home' },
        { path: '/expenses', icon: 'fa-list', label: 'Expenses' },
        { path: '/scan', icon: 'fa-camera', label: 'Scan', isMain: true },
        { path: '/analytics', icon: 'fa-chart-pie', label: 'Analytics' },
        { path: '/settings', icon: 'fa-cog', label: 'Settings' }
    ]

    return (
        <nav className="mobile-nav">
            {navItems.map(item => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `mobile-nav-item ${isActive ? 'active' : ''} ${item.isMain ? 'scan-btn' : ''}`
                    }
                >
                    {item.isMain ? (
                        <div className="scan-icon">
                            <i className={`fas ${item.icon}`}></i>
                        </div>
                    ) : (
                        <>
                            <i className={`fas ${item.icon}`}></i>
                            <span>{item.label}</span>
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    )
}
