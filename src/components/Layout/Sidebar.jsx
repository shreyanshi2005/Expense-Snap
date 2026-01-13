import { NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Sidebar() {
    const { theme, toggleTheme, user } = useApp()

    const navItems = [
        { path: '/', icon: 'fa-home', label: 'Dashboard' },
        { path: '/scan', icon: 'fa-camera', label: 'Scan Receipt' },
        { path: '/expenses', icon: 'fa-list', label: 'Expenses' },
        { path: '/analytics', icon: 'fa-chart-pie', label: 'Analytics' },
        { path: '/settings', icon: 'fa-cog', label: 'Settings' }
    ]

    return (
        <nav className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">
                        <i className="fas fa-receipt"></i>
                    </div>
                    <span className="logo-text">ExpenseSnap</span>
                </div>
            </div>

            <ul className="nav-menu">
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <i className={`fas ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </ul>

            <div className="sidebar-footer">
                <button className="theme-toggle" onClick={toggleTheme}>
                    <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
                </button>
                <div className="user-profile">
                    <div className="avatar">{user.initials}</div>
                    <div className="user-info">
                        <span className="user-name">{user.name}</span>
                    </div>
                </div>
            </div>
        </nav>
    )
}
