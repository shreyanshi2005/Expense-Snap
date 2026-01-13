import { useState, useEffect, createContext, useContext } from 'react'

const ToastContext = createContext(null)

let toastId = 0

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([])

    const showToast = (message, type = 'success') => {
        const id = ++toastId
        setToasts(prev => [...prev, { id, message, type }])
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id))
        }, 3000)
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="toast-container">
                {toasts.map(toast => (
                    <div key={toast.id} className={`toast ${toast.type}`}>
                        <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                        <span>{toast.message}</span>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    )
}

export function useToast() {
    const context = useContext(ToastContext)
    if (!context) {
        // Fallback for when not within provider
        return { showToast: () => { } }
    }
    return context
}

// Simple toast component that uses a global event system
export default function Toast() {
    const [toasts, setToasts] = useState([])

    useEffect(() => {
        const handler = (e) => {
            const { message, type } = e.detail
            const id = ++toastId
            setToasts(prev => [...prev, { id, message, type }])
            setTimeout(() => {
                setToasts(prev => prev.filter(t => t.id !== id))
            }, 3000)
        }

        window.addEventListener('showToast', handler)
        return () => window.removeEventListener('showToast', handler)
    }, [])

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast ${toast.type}`}>
                    <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                    <span>{toast.message}</span>
                </div>
            ))}
        </div>
    )
}

// Helper function to show toast from anywhere
export function showToast(message, type = 'success') {
    window.dispatchEvent(new CustomEvent('showToast', { detail: { message, type } }))
}
