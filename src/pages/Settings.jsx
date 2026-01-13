import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { exportToCSV } from '../utils/helpers'
import { showToast } from '../components/UI/Toast'

export default function Settings() {
    const navigate = useNavigate()
    const { theme, toggleTheme, user, updateUser, settings, updateSettings, expenses, logout } = useApp()

    const [name, setName] = useState(user.name)
    const [email, setEmail] = useState(user.email)
    const [hasChanges, setHasChanges] = useState(false)

    const handleNameChange = (e) => {
        setName(e.target.value)
        setHasChanges(true)
    }

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
        setHasChanges(true)
    }

    const saveProfile = () => {
        updateUser({ name, email })
        setHasChanges(false)
        showToast('Profile updated!')
    }

    const handleCurrencyChange = (e) => {
        const currency = e.target.value
        const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£' }
        updateSettings({ currency, currencySymbol: symbols[currency] })
        showToast('Currency updated!')
    }

    const handleBudgetChange = (e) => {
        const budget = parseInt(e.target.value) || 0
        updateSettings({ monthlyBudget: budget })
    }

    const handleExportCSV = () => {
        exportToCSV(expenses)
        showToast('CSV exported successfully!')
    }

    const handleExportPDF = () => {
        const content = `
      ExpenseSnap Report
      ==================
      Generated: ${new Date().toLocaleDateString()}
      
      Total Transactions: ${expenses.length}
      Total Spent: ${settings.currencySymbol}${expenses.reduce((s, e) => s + e.amount, 0).toLocaleString()}
      
      Transactions:
      ${expenses.map(e => `${new Date(e.date).toLocaleDateString()} - ${e.merchant} - ${settings.currencySymbol}${e.amount}`).join('\n')}
    `

        const blob = new Blob([content], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'expense-report.txt'
        a.click()
        URL.revokeObjectURL(url)
        showToast('Report exported!')
    }

    const handleClearData = () => {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            localStorage.clear()
            window.location.reload()
        }
    }

    // Get provider icon and color
    const getProviderInfo = () => {
        switch (user.provider) {
            case 'github':
                return { icon: 'fab fa-github', label: 'GitHub', color: '#24292e' }
            case 'google':
                return { icon: 'fab fa-google', label: 'Google', color: '#4285F4' }
            case 'email':
                return { icon: 'fas fa-envelope', label: 'Email', color: 'var(--primary-coral)' }
            default:
                return { icon: 'fas fa-user', label: 'Guest', color: 'var(--text-tertiary)' }
        }
    }

    const providerInfo = getProviderInfo()

    return (
        <div className="page-content">
            <div className="page-header">
                <h1><i className="fas fa-cog"></i> Settings</h1>
            </div>

            <div className="settings-container">
                {/* Enhanced Profile Section */}
                <div className="settings-section">
                    <h3>Profile</h3>
                    <div className="profile-card-enhanced">
                        <div className="profile-header">
                            {user.avatar ? (
                                <img src={user.avatar} alt={user.name} className="profile-avatar-img" />
                            ) : (
                                <div className="profile-avatar-large">{user.initials}</div>
                            )}
                            <div className="profile-badge" style={{ background: providerInfo.color }}>
                                <i className={providerInfo.icon}></i>
                                <span>{providerInfo.label}</span>
                            </div>
                        </div>

                        <div className="profile-details">
                            <div className="profile-field">
                                <label>
                                    <i className="fas fa-user"></i>
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={handleNameChange}
                                    className="profile-input"
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="profile-field">
                                <label>
                                    <i className="fas fa-envelope"></i>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={handleEmailChange}
                                    className="profile-input"
                                    placeholder="your@email.com"
                                    disabled={user.provider === 'github' || user.provider === 'google'}
                                />
                                {(user.provider === 'github' || user.provider === 'google') && (
                                    <span className="profile-hint">Email is managed by {providerInfo.label}</span>
                                )}
                            </div>

                            {user.githubUsername && (
                                <div className="profile-field">
                                    <label>
                                        <i className="fab fa-github"></i>
                                        GitHub
                                    </label>
                                    <a
                                        href={user.githubUrl || `https://github.com/${user.githubUsername}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="profile-link"
                                    >
                                        @{user.githubUsername}
                                        <i className="fas fa-external-link-alt"></i>
                                    </a>
                                </div>
                            )}

                            {hasChanges && (
                                <button className="btn btn-primary" onClick={saveProfile}>
                                    <i className="fas fa-check"></i>
                                    Save Changes
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>Preferences</h3>
                    <div className="settings-list">
                        <div className="setting-item">
                            <div className="setting-info">
                                <i className="fas fa-moon"></i>
                                <span>Dark Mode</span>
                            </div>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={theme === 'dark'}
                                    onChange={toggleTheme}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <i className="fas fa-bell"></i>
                                <span>Notifications</span>
                            </div>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={settings.notifications}
                                    onChange={(e) => updateSettings({ notifications: e.target.checked })}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <i className="fas fa-rupee-sign"></i>
                                <span>Currency</span>
                            </div>
                            <select
                                className="setting-select"
                                value={settings.currency}
                                onChange={handleCurrencyChange}
                            >
                                <option value="INR">₹ INR</option>
                                <option value="USD">$ USD</option>
                                <option value="EUR">€ EUR</option>
                                <option value="GBP">£ GBP</option>
                            </select>
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <i className="fas fa-wallet"></i>
                                <span>Monthly Budget</span>
                            </div>
                            <div className="budget-input-wrapper">
                                <span>{settings.currencySymbol}</span>
                                <input
                                    type="number"
                                    value={settings.monthlyBudget}
                                    onChange={handleBudgetChange}
                                    className="budget-input"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>Data</h3>
                    <div className="settings-list">
                        <div className="setting-item clickable" onClick={handleExportPDF}>
                            <div className="setting-info">
                                <i className="fas fa-file-pdf"></i>
                                <span>Export Report</span>
                            </div>
                            <i className="fas fa-chevron-right"></i>
                        </div>

                        <div className="setting-item clickable" onClick={handleExportCSV}>
                            <div className="setting-info">
                                <i className="fas fa-file-csv"></i>
                                <span>Export CSV Data</span>
                            </div>
                            <i className="fas fa-chevron-right"></i>
                        </div>

                        <div className="setting-item clickable danger" onClick={handleClearData}>
                            <div className="setting-info">
                                <i className="fas fa-trash"></i>
                                <span>Clear All Data</span>
                            </div>
                            <i className="fas fa-chevron-right"></i>
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>Account</h3>
                    <div className="settings-list">
                        <div
                            className="setting-item clickable"
                            onClick={() => {
                                logout()
                                navigate('/login')
                                showToast('Signed out successfully')
                            }}
                        >
                            <div className="setting-info">
                                <i className="fas fa-sign-out-alt"></i>
                                <span>Sign Out</span>
                            </div>
                            <i className="fas fa-chevron-right"></i>
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>About</h3>
                    <div className="settings-list">
                        <div className="setting-item">
                            <div className="setting-info">
                                <i className="fas fa-info-circle"></i>
                                <span>Version</span>
                            </div>
                            <span className="setting-value">1.0.0</span>
                        </div>
                        <div className="setting-item">
                            <div className="setting-info">
                                <i className="fas fa-code"></i>
                                <span>Built with</span>
                            </div>
                            <span className="setting-value">React + Vite</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
