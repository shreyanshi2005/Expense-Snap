import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Login from './pages/Login'
import Sidebar from './components/Layout/Sidebar'
import MobileNav from './components/Layout/MobileNav'
import MobileHeader from './components/Layout/MobileHeader'
import Dashboard from './pages/Dashboard'
import Scan from './pages/Scan'
import Expenses from './pages/Expenses'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import Toast from './components/UI/Toast'

// Protected route wrapper
function ProtectedRoute({ children }) {
    const { isAuthenticated } = useApp()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return children
}

// Main app layout
function AppLayout() {
    const { theme } = useApp()

    return (
        <div className="app-container" data-theme={theme}>
            <Sidebar />
            <MobileHeader />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/scan" element={<Scan />} />
                    <Route path="/expenses" element={<Expenses />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <MobileNav />
            <Toast />
        </div>
    )
}

export default function App() {
    const { isAuthenticated, theme } = useApp()

    return (
        <div data-theme={theme}>
            <Routes>
                <Route
                    path="/login"
                    element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
                />
                <Route
                    path="/*"
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                />
            </Routes>
            <Toast />
        </div>
    )
}
