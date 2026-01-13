import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { categories } from '../utils/categories'
import { formatNumber, getCategoryBreakdown, getPaymentBreakdown } from '../utils/helpers'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler } from 'chart.js'
import { Doughnut, Line } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler)

export default function Analytics() {
    const { expenses, budgets, settings, totalSpent } = useApp()
    const [dateRange, setDateRange] = useState('month')

    const categoryData = getCategoryBreakdown(expenses)
    const paymentData = getPaymentBreakdown(expenses)
    const dailyAvg = expenses.length > 0 ? Math.round(totalSpent / 30) : 0
    const topCategory = categoryData[0] || { category: 'none', amount: 0 }

    // Generate weekly trend data
    const getWeeklyTrend = () => {
        const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4']
        const data = [0, 0, 0, 0]
        const now = new Date()

        expenses.forEach(e => {
            const expDate = new Date(e.date)
            const dayOfMonth = expDate.getDate()
            const weekIndex = Math.min(3, Math.floor((dayOfMonth - 1) / 7))
            if (expDate.getMonth() === now.getMonth()) {
                data[weekIndex] += e.amount
            }
        })

        return { labels: weeks, data }
    }

    const weeklyTrend = getWeeklyTrend()

    const pieChartData = {
        labels: categoryData.slice(0, 6).map(c => categories[c.category]?.label || c.category),
        datasets: [{
            data: categoryData.slice(0, 6).map(c => c.amount),
            backgroundColor: categoryData.slice(0, 6).map(c => categories[c.category]?.color || '#90A4AE'),
            borderWidth: 0
        }]
    }

    const lineChartData = {
        labels: weeklyTrend.labels,
        datasets: [{
            label: 'Spending',
            data: weeklyTrend.data,
            borderColor: '#FFB4A2',
            backgroundColor: 'rgba(255, 180, 162, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#FFB4A2'
        }]
    }

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
            x: { grid: { display: false } }
        }
    }

    const donutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: { legend: { position: 'bottom' } }
    }

    return (
        <div className="page-content">
            <div className="page-header">
                <h1><i className="fas fa-chart-pie"></i> Analytics</h1>
                <div className="date-range-picker">
                    <button
                        className={`range-btn ${dateRange === 'month' ? 'active' : ''}`}
                        onClick={() => setDateRange('month')}
                    >
                        This Month
                    </button>
                    <button
                        className={`range-btn ${dateRange === 'quarter' ? 'active' : ''}`}
                        onClick={() => setDateRange('quarter')}
                    >
                        3 Months
                    </button>
                    <button
                        className={`range-btn ${dateRange === 'year' ? 'active' : ''}`}
                        onClick={() => setDateRange('year')}
                    >
                        This Year
                    </button>
                </div>
            </div>

            <div className="analytics-summary">
                <div className="stat-card">
                    <span className="stat-label">Total Spent</span>
                    <span className="stat-value">{settings.currencySymbol}{formatNumber(totalSpent)}</span>
                    <span className="stat-change up">This month</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Daily Average</span>
                    <span className="stat-value">{settings.currencySymbol}{formatNumber(dailyAvg)}</span>
                    <span className="stat-change neutral">Per day</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Transactions</span>
                    <span className="stat-value">{expenses.length}</span>
                    <span className="stat-change neutral">This month</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Top Category</span>
                    <span className="stat-value">{categories[topCategory.category]?.label || 'N/A'}</span>
                    <span className="stat-subtext">
                        {settings.currencySymbol}{formatNumber(topCategory.amount)}
                        {totalSpent > 0 && ` (${Math.round((topCategory.amount / totalSpent) * 100)}%)`}
                    </span>
                </div>
            </div>

            <div className="analytics-charts">
                <div className="chart-card large">
                    <div className="chart-header"><h3>Spending Trend</h3></div>
                    <div className="chart-container large">
                        <Line data={lineChartData} options={lineOptions} />
                    </div>
                </div>

                <div className="chart-card">
                    <div className="chart-header"><h3>Category Breakdown</h3></div>
                    <div className="chart-container">
                        {categoryData.length > 0 ? (
                            <Doughnut data={pieChartData} options={donutOptions} />
                        ) : (
                            <div className="empty-chart">No data available</div>
                        )}
                    </div>
                </div>

                <div className="chart-card">
                    <div className="chart-header"><h3>Payment Methods</h3></div>
                    <div className="payment-breakdown">
                        {paymentData.map(p => (
                            <div key={p.method} className="payment-item">
                                <div className="payment-info">
                                    <span className={`payment-icon ${p.method}`}>
                                        <i className={`fas fa-${p.method === 'upi' ? 'mobile-alt' : p.method === 'cash' ? 'money-bill' : p.method === 'card' ? 'credit-card' : 'wallet'}`}></i>
                                    </span>
                                    <span>{p.method.toUpperCase()}</span>
                                </div>
                                <div className="payment-bar">
                                    <div className="payment-fill" style={{ '--width': `${p.percentage}%` }}></div>
                                </div>
                                <span className="payment-amount">{settings.currencySymbol}{formatNumber(p.amount)} ({p.percentage}%)</span>
                            </div>
                        ))}
                        {paymentData.length === 0 && (
                            <div className="empty-state small">No payment data</div>
                        )}
                    </div>
                </div>
            </div>

            <div className="budget-section">
                <div className="section-header"><h3>Budget Progress</h3></div>
                <div className="summary-cards">
                    {budgets.map(b => {
                        const cat = categories[b.category] || categories.other
                        const catExpenses = expenses.filter(e => e.category === b.category)
                        const spent = catExpenses.reduce((sum, e) => sum + e.amount, 0)
                        const pct = b.limit > 0 ? Math.min(100, Math.round((spent / b.limit) * 100)) : 0

                        return (
                            <div key={b.category} className="summary-card">
                                <div className="card-icon" style={{ background: `${cat.color}20`, color: cat.color }}>
                                    <i className={`fas ${cat.icon}`}></i>
                                </div>
                                <div className="card-content">
                                    <span className="card-label">{cat.label}</span>
                                    <span className="card-value">
                                        {settings.currencySymbol}{formatNumber(spent)} / {settings.currencySymbol}{formatNumber(b.limit)}
                                    </span>
                                    <span className="card-subtext">{pct}% used</span>
                                </div>
                                <div className="card-progress" style={{ background: 'var(--bg-secondary)' }}>
                                    <div
                                        className="progress-bar"
                                        style={{
                                            '--progress': `${pct}%`,
                                            background: pct > 90 ? '#E76F51' : cat.color
                                        }}
                                    ></div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
