import { useState } from 'react'
import { useApp } from '../../context/AppContext'

export default function MobileHeader() {
    const { theme, toggleTheme } = useApp()
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const handleMenuClick = () => {
        setSidebarOpen(!sidebarOpen)
        document.querySelector('.sidebar')?.classList.toggle('open')
    }

    return (
        <header className="mobile-header">
            <button className="menu-toggle" onClick={handleMenuClick}>
                <i className="fas fa-bars"></i>
            </button>
            <div className="mobile-logo">
                <i className="fas fa-receipt"></i>
                <span>ExpenseSnap</span>
            </div>
            <button className="theme-toggle-mobile" onClick={toggleTheme}>
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
        </header>
    )
}
