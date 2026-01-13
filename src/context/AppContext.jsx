import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

// Start with empty data - only scanned receipts will be stored
const initialExpenses = []

const initialBudgets = [
    { category: 'food', limit: 15000, spent: 0 },
    { category: 'transport', limit: 5000, spent: 0 },
    { category: 'shopping', limit: 8000, spent: 0 },
    { category: 'entertainment', limit: 3000, spent: 0 },
]

const initialUser = {
    name: 'User',
    email: 'user@example.com',
    initials: 'U'
}

const initialSettings = {
    currency: 'INR',
    currencySymbol: '₹',
    notifications: true,
    monthlyBudget: 60000
}

// Clear old sample data on first load
if (typeof window !== 'undefined') {
    const existingExpenses = localStorage.getItem('expenses')
    if (existingExpenses) {
        const parsed = JSON.parse(existingExpenses)
        // If it contains sample data (Swiggy, Amazon, etc.), clear it
        const sampleMerchants = ['Swiggy', 'Uber', 'Amazon', 'BigBasket', 'Netflix', 'Electricity Board']
        const hasSampleData = parsed.some(e => sampleMerchants.includes(e.merchant))
        if (hasSampleData) {
            localStorage.removeItem('expenses')
            console.log('🧹 Cleared sample data from localStorage')
        }
    }
}

export function AppProvider({ children }) {
    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isAuthenticated') === 'true'
    })

    // Load from localStorage or use defaults (now empty)
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
    const [expenses, setExpenses] = useState(() => {
        const saved = localStorage.getItem('expenses')
        return saved ? JSON.parse(saved) : initialExpenses
    })
    const [budgets, setBudgets] = useState(() => {
        const saved = localStorage.getItem('budgets')
        return saved ? JSON.parse(saved) : initialBudgets
    })
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user')
        return saved ? JSON.parse(saved) : initialUser
    })
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('settings')
        return saved ? JSON.parse(saved) : initialSettings
    })

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem('isAuthenticated', isAuthenticated)
    }, [isAuthenticated])

    useEffect(() => {
        localStorage.setItem('expenses', JSON.stringify(expenses))
    }, [expenses])

    useEffect(() => {
        localStorage.setItem('budgets', JSON.stringify(budgets))
    }, [budgets])

    useEffect(() => {
        localStorage.setItem('user', JSON.stringify(user))
    }, [user])

    useEffect(() => {
        localStorage.setItem('settings', JSON.stringify(settings))
    }, [settings])

    useEffect(() => {
        localStorage.setItem('theme', theme)
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    // Auth actions
    const login = (userData) => {
        const newUser = {
            name: userData?.name || 'User',
            email: userData?.email || 'user@example.com',
            initials: (userData?.name || 'User').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
            provider: userData?.provider || 'email'
        }
        setUser(newUser)
        setIsAuthenticated(true)
    }

    const logout = () => {
        setIsAuthenticated(false)
        localStorage.removeItem('isAuthenticated')
    }

    // Actions
    const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

    const addExpense = (expense) => {
        const newExpense = {
            ...expense,
            id: Date.now().toString(),
            date: expense.date || new Date().toISOString()
        }
        setExpenses(prev => [newExpense, ...prev])
        return newExpense
    }

    const updateExpense = (id, updates) => {
        setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e))
    }

    const deleteExpense = (id) => {
        setExpenses(prev => prev.filter(e => e.id !== id))
    }

    const updateUser = (updates) => {
        setUser(prev => {
            const updated = { ...prev, ...updates }
            if (updates.name) {
                updated.initials = updates.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
            }
            return updated
        })
    }

    const updateSettings = (updates) => {
        setSettings(prev => ({ ...prev, ...updates }))
    }

    const updateBudget = (category, updates) => {
        setBudgets(prev => prev.map(b => b.category === category ? { ...b, ...updates } : b))
    }

    // Computed values
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0)
    const todayExpenses = expenses.filter(e => {
        const expDate = new Date(e.date).toDateString()
        return expDate === new Date().toDateString()
    })
    const todayTotal = todayExpenses.reduce((sum, e) => sum + e.amount, 0)

    const value = {
        isAuthenticated,
        login,
        logout,
        theme,
        toggleTheme,
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        budgets,
        updateBudget,
        user,
        updateUser,
        settings,
        updateSettings,
        totalSpent,
        todayTotal,
        todayExpenses
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
    const context = useContext(AppContext)
    if (!context) throw new Error('useApp must be used within AppProvider')
    return context
}
