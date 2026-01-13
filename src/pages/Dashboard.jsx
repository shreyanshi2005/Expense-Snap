import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { categories } from '../utils/categories'
import { formatNumber, formatDate, formatRelativeDate, getGreeting, getCategoryBreakdown, getWeeklyData } from '../utils/helpers'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

export default function Dashboard() {
    const navigate = useNavigate()
    const { expenses, user, settings, totalSpent, todayTotal } = useApp()

    const budget = settings.monthlyBudget
    const remaining = Math.max(0, budget - totalSpent)
    const progress = Math.min(100, Math.round((totalSpent / budget) * 100))
    const categoryData = getCategoryBreakdown(expenses)
    const weeklyData = getWeeklyData(expenses)
    const saved = budget - totalSpent

    const pieChartData = {
        labels: categoryData.map(c => categories[c.category]?.label || c.category),
        datasets: [{
            data: categoryData.map(c => c.amount),
            backgroundColor: categoryData.map(c => categories[c.category]?.color || '#90A4AE'),
            borderWidth: 0
        }]
    }

    const barChartData = {
        labels: weeklyData.labels,
        datasets: [{
            data: weeklyData.data,
            backgroundColor: 'rgba(255, 180, 162, 0.8)',
            borderRadius: 8
        }]
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 15 } } }
    }

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true }, x: { grid: { display: false } } }
    }

    // Get fun greeting based on time
    const getFunGreeting = () => {
        const hour = new Date().getHours()
        const greetings = {
            morning: ['Rise and shine! ☀️', 'Good morning, superstar! ✨', 'Hey early bird! 🐦'],
            afternoon: ['Hey there! 👋', 'Good vibes only! ✌️', 'Keep it going! 🚀'],
            evening: ['Hey night owl! 🦉', 'Winding down? 🌙', 'Great job today! 💫']
        }
        const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'
        return greetings[timeOfDay][Math.floor(Math.random() * 3)]
    }

    return (
        <div className="page-content dashboard-genz">
            {/* Decorative blobs */}
            <div className="deco-blob blob-1"></div>
            <div className="deco-blob blob-2"></div>
            <div className="deco-blob blob-3"></div>

            {/* Cartoon doodles */}
            <div className="doodle doodle-star">⭐</div>
            <div className="doodle doodle-heart">💕</div>
            <div className="doodle doodle-sparkle">✦</div>
            <div className="doodle doodle-circle">○</div>
            <div className="doodle doodle-coin">🪙</div>
            <div className="doodle doodle-chart">📈</div>
            <div className="doodle doodle-money">💵</div>
            <div className="doodle doodle-pig">🐷</div>

            {/* Fun Header */}
            <div className="genz-header">
                <div className="greeting-section">
                    <div className="greeting-emoji">
                        {new Date().getHours() < 12 ? '🌅' : new Date().getHours() < 17 ? '☀️' : '🌙'}
                    </div>
                    <div className="greeting-text">
                        <span className="greeting-small">{getFunGreeting()}</span>
                        <h1 className="greeting-name">Hey, {user.name.split(' ')[0]}!</h1>
                    </div>
                </div>
                <button className="scan-btn-simple" onClick={() => navigate('/scan')}>
                    <i className="fas fa-camera"></i>
                    <span>Scan Receipt</span>
                </button>
            </div>

            {/* Quick Stats - Bento Grid Style */}
            <div className="bento-grid">
                <div className="bento-card bento-main gradient-peach">
                    <div className="bento-illustration">
                        <span className="big-emoji">💰</span>
                    </div>
                    <div className="bento-content">
                        <span className="bento-label">Spent this month</span>
                        <span className="bento-value">{settings.currencySymbol}{formatNumber(totalSpent)}</span>
                        <div className="bento-progress">
                            <div className="progress-track">
                                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                            </div>
                            <span className="progress-text">{settings.currencySymbol}{formatNumber(remaining)} left 🎯</span>
                        </div>
                    </div>
                </div>

                <div className="bento-card bento-small gradient-mint">
                    <span className="bento-emoji">📅</span>
                    <span className="bento-mini-label">Today</span>
                    <span className="bento-mini-value">{settings.currencySymbol}{formatNumber(todayTotal)}</span>
                    <span className="bento-badge">{todayTotal < 1000 ? '✨ Nice!' : '📊 Active'}</span>
                </div>

                <div className="bento-card bento-small gradient-lavender">
                    <span className="bento-emoji">🧾</span>
                    <span className="bento-mini-label">Receipts</span>
                    <span className="bento-mini-value">{expenses.length}</span>
                    <span className="bento-badge">this month</span>
                </div>

                <div className="bento-card bento-small gradient-butter">
                    <span className="bento-emoji">🐷</span>
                    <span className="bento-mini-label">Saved</span>
                    <span className="bento-mini-value">{settings.currencySymbol}{formatNumber(Math.max(0, saved))}</span>
                    <span className="bento-badge">{saved > 0 ? '🎉 Great!' : '😅 Oops'}</span>
                </div>
            </div>

            {/* AI Insight Card - Fun Style */}
            {categoryData.length > 0 && (
                <div className="insight-bubble">
                    <div className="insight-avatar">
                        <span>🤖</span>
                    </div>
                    <div className="insight-message">
                        <div className="insight-header">
                            <span className="insight-name">SnapBot</span>
                            <span className="insight-badge">AI</span>
                        </div>
                        <p>
                            {categoryData[0] && `Yo! Most of your money's going to ${categories[categoryData[0].category]?.label}. `}
                            {progress < 70 ? "You're crushing it! Keep it up bestie! 💪" :
                                progress < 90 ? "Heads up - you're getting close to your limit! 👀" :
                                    "Maybe chill on spending a bit? No judgment tho! 😅"}
                        </p>
                    </div>
                    <button className="insight-cta" onClick={() => navigate('/analytics')}>
                        See more 👉
                    </button>
                </div>
            )}

            {/* Charts with fun headers */}
            <div className="charts-row">
                <div className="chart-card genz-card">
                    <div className="chart-header-fun">
                        <span className="chart-emoji">🥧</span>
                        <h3>Where's the money going?</h3>
                    </div>
                    <div className="chart-container">
                        {categoryData.length > 0 ? (
                            <Doughnut data={pieChartData} options={{ ...chartOptions, cutout: '70%' }} />
                        ) : (
                            <div className="empty-state-fun">
                                <span className="empty-emoji">🤷</span>
                                <p>No data yet... <br />Scan some receipts!</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="chart-card genz-card">
                    <div className="chart-header-fun">
                        <span className="chart-emoji">📊</span>
                        <h3>Weekly vibes</h3>
                    </div>
                    <div className="chart-container">
                        <Bar data={barChartData} options={barOptions} />
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="transactions-section genz-card">
                <div className="section-header-fun">
                    <div className="header-left">
                        <span className="section-emoji">💳</span>
                        <h3>Recent activity</h3>
                    </div>
                    <a href="#" className="view-all-pill" onClick={(e) => { e.preventDefault(); navigate('/expenses') }}>
                        View all <i className="fas fa-arrow-right"></i>
                    </a>
                </div>
                <div className="transactions-list">
                    {expenses.slice(0, 5).map(exp => {
                        const cat = categories[exp.category] || categories.other
                        return (
                            <div key={exp.id} className="transaction-item-genz">
                                <div className="transaction-icon-genz" style={{ background: `${cat.color}20`, color: cat.color }}>
                                    <i className={`fas ${cat.icon}`}></i>
                                </div>
                                <div className="transaction-info">
                                    <div className="transaction-merchant">{exp.merchant}</div>
                                    <div className="transaction-meta">
                                        <span>{formatRelativeDate(exp.date)}</span>
                                        <span className="transaction-pill">{exp.paymentMethod.toUpperCase()}</span>
                                    </div>
                                </div>
                                <div className="transaction-amount-genz">
                                    -{settings.currencySymbol}{formatNumber(exp.amount)}
                                </div>
                            </div>
                        )
                    })}
                    {expenses.length === 0 && (
                        <div className="empty-state-fun">
                            <span className="empty-emoji">📸</span>
                            <p>No expenses yet!</p>
                            <button className="cta-btn-small" onClick={() => navigate('/scan')}>
                                Scan your first receipt ✨
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
