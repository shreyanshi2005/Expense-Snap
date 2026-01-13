// Helper utilities

export function formatNumber(num) {
    return num.toLocaleString('en-IN')
}

export function formatCurrency(amount, symbol = '₹') {
    return `${symbol}${formatNumber(amount)}`
}

export function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
}

export function formatShortDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric'
    })
}

export function formatRelativeDate(date) {
    const now = new Date()
    const d = new Date(date)
    const diff = now - d

    if (diff < 86400000 && now.toDateString() === d.toDateString()) return 'Today'
    if (diff < 172800000) return 'Yesterday'
    return formatShortDate(date)
}

export function getGreeting() {
    const hour = new Date().getHours()
    if (hour < 12) return 'morning'
    if (hour < 17) return 'afternoon'
    return 'evening'
}

export function getCategoryBreakdown(expenses) {
    const breakdown = {}
    expenses.forEach(e => {
        breakdown[e.category] = (breakdown[e.category] || 0) + e.amount
    })
    return Object.entries(breakdown)
        .map(([category, amount]) => ({ category, amount }))
        .sort((a, b) => b.amount - a.amount)
}

export function getPaymentBreakdown(expenses) {
    const breakdown = {}
    expenses.forEach(e => {
        breakdown[e.paymentMethod] = (breakdown[e.paymentMethod] || 0) + e.amount
    })
    const total = expenses.reduce((sum, e) => sum + e.amount, 0)
    return Object.entries(breakdown)
        .map(([method, amount]) => ({
            method,
            amount,
            percentage: total > 0 ? Math.round((amount / total) * 100) : 0
        }))
        .sort((a, b) => b.amount - a.amount)
}

export function getWeeklyData(expenses) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const data = Array(7).fill(0)
    const now = new Date()
    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - now.getDay())
    weekStart.setHours(0, 0, 0, 0)

    expenses.forEach(e => {
        const d = new Date(e.date)
        if (d >= weekStart) {
            data[d.getDay()] += e.amount
        }
    })

    return {
        labels: days,
        data
    }
}

export function exportToCSV(expenses) {
    const headers = ['Date', 'Merchant', 'Category', 'Amount', 'Payment Method']
    const rows = expenses.map(e => [
        new Date(e.date).toISOString().split('T')[0],
        e.merchant,
        e.category,
        e.amount,
        e.paymentMethod
    ])

    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    downloadFile(csv, 'expenses.csv', 'text/csv')
}

export function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}
