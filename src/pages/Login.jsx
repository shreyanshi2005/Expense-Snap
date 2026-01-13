import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { showToast } from '../components/UI/Toast'

export default function Login() {
    const { login } = useApp()
    const [mode, setMode] = useState('choose') // 'choose', 'email', 'signup'
    const [isLoading, setIsLoading] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        confirmPassword: ''
    })

    const handleEmailLogin = async (e) => {
        e.preventDefault()

        if (!formData.email || !formData.password) {
            showToast('Please fill in all fields', 'error')
            return
        }

        setIsLoading(true)

        // Simulate authentication delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        // For MVP, store user data locally
        // In production, this would validate against a backend
        const storedUsers = JSON.parse(localStorage.getItem('expensesnap_users') || '[]')
        const existingUser = storedUsers.find(u => u.email === formData.email)

        if (existingUser) {
            if (existingUser.password === formData.password) {
                login({
                    name: existingUser.name,
                    email: existingUser.email,
                    provider: 'email',
                    avatar: existingUser.avatar
                })
                showToast(`Welcome back, ${existingUser.name}!`)
            } else {
                showToast('Invalid password', 'error')
                setIsLoading(false)
            }
        } else {
            showToast('Account not found. Please sign up first.', 'error')
            setIsLoading(false)
        }
    }

    const handleSignup = async (e) => {
        e.preventDefault()

        if (!formData.email || !formData.password || !formData.name) {
            showToast('Please fill in all fields', 'error')
            return
        }

        if (formData.password !== formData.confirmPassword) {
            showToast('Passwords do not match', 'error')
            return
        }

        if (formData.password.length < 6) {
            showToast('Password must be at least 6 characters', 'error')
            return
        }

        setIsLoading(true)

        await new Promise(resolve => setTimeout(resolve, 1000))

        // Store user locally
        const storedUsers = JSON.parse(localStorage.getItem('expensesnap_users') || '[]')

        if (storedUsers.find(u => u.email === formData.email)) {
            showToast('Email already registered', 'error')
            setIsLoading(false)
            return
        }

        const newUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            password: formData.password, // In production, hash this!
            avatar: null,
            createdAt: new Date().toISOString()
        }

        storedUsers.push(newUser)
        localStorage.setItem('expensesnap_users', JSON.stringify(storedUsers))

        login({
            name: newUser.name,
            email: newUser.email,
            provider: 'email',
            avatar: null
        })

        showToast(`Welcome to ExpenseSnap, ${newUser.name}!`)
    }

    const handleGitHubLogin = async () => {
        setIsLoading(true)

        // In a real app, you'd redirect to GitHub OAuth
        // For MVP, we'll simulate it with a prompt
        const username = prompt('Enter your GitHub username:')

        if (!username) {
            setIsLoading(false)
            return
        }

        await new Promise(resolve => setTimeout(resolve, 800))

        // Fetch GitHub user info (public API, no auth needed for basic info)
        try {
            const response = await fetch(`https://api.github.com/users/${username}`)

            if (!response.ok) {
                throw new Error('GitHub user not found')
            }

            const githubUser = await response.json()

            login({
                name: githubUser.name || githubUser.login,
                email: githubUser.email || `${githubUser.login}@github.com`,
                provider: 'github',
                avatar: githubUser.avatar_url,
                githubUsername: githubUser.login,
                githubUrl: githubUser.html_url
            })

            showToast(`Welcome, ${githubUser.name || githubUser.login}!`)
        } catch (error) {
            showToast('Could not find GitHub user. Please check the username.', 'error')
            setIsLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setIsLoading(true)

        // For MVP, prompt for email
        const email = prompt('Enter your Google email:')

        if (!email || !email.includes('@')) {
            setIsLoading(false)
            if (email) showToast('Please enter a valid email', 'error')
            return
        }

        await new Promise(resolve => setTimeout(resolve, 800))

        const name = email.split('@')[0]

        login({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            email: email,
            provider: 'google',
            avatar: null
        })

        showToast(`Welcome, ${name}!`)
    }

    const handleGuestLogin = async () => {
        setIsLoading(true)
        await new Promise(resolve => setTimeout(resolve, 500))

        login({
            name: 'Guest User',
            email: 'guest@expensesnap.app',
            provider: 'guest',
            avatar: null
        })

        showToast('Logged in as Guest')
    }

    return (
        <div className="login-page">
            <div className="login-container">
                {/* Logo */}
                <div className="login-logo">
                    <div className="login-logo-icon">
                        <i className="fas fa-receipt"></i>
                    </div>
                    <span className="login-logo-text">ExpenseSnap</span>
                </div>

                {/* Login Card */}
                <div className="login-card">
                    {mode === 'choose' && (
                        <>
                            <div className="login-header">
                                <h1>Welcome! 👋</h1>
                                <p>Sign in to track your expenses</p>
                            </div>

                            <div className="login-options">
                                {/* Email/Password */}
                                <button
                                    className="login-btn"
                                    onClick={() => setMode('email')}
                                    disabled={isLoading}
                                >
                                    <span className="login-btn-icon">
                                        <i className="fas fa-envelope"></i>
                                    </span>
                                    <span className="login-btn-label">Continue with Email</span>
                                </button>

                                {/* GitHub */}
                                <button
                                    className="login-btn login-btn-github"
                                    onClick={handleGitHubLogin}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="login-spinner"></div>
                                    ) : (
                                        <span className="login-btn-icon">
                                            <i className="fab fa-github"></i>
                                        </span>
                                    )}
                                    <span className="login-btn-label">Continue with GitHub</span>
                                </button>

                                {/* Google */}
                                <button
                                    className="login-btn login-btn-google"
                                    onClick={handleGoogleLogin}
                                    disabled={isLoading}
                                >
                                    <span className="login-btn-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                        </svg>
                                    </span>
                                    <span className="login-btn-label">Continue with Google</span>
                                </button>
                            </div>

                            <div className="login-divider">
                                <span>or</span>
                            </div>

                            <button
                                className="login-btn login-btn-secondary"
                                onClick={handleGuestLogin}
                                disabled={isLoading}
                            >
                                <i className="fas fa-user-astronaut"></i>
                                <span>Continue as Guest</span>
                            </button>

                            <p className="login-signup-link">
                                Don't have an account?{' '}
                                <button onClick={() => setMode('signup')}>Sign up</button>
                            </p>
                        </>
                    )}

                    {mode === 'email' && (
                        <>
                            <div className="login-header">
                                <button className="login-back-btn" onClick={() => setMode('choose')}>
                                    <i className="fas fa-arrow-left"></i>
                                </button>
                                <h1>Sign In</h1>
                                <p>Enter your email and password</p>
                            </div>

                            <form onSubmit={handleEmailLogin} className="login-form">
                                <div className="login-field">
                                    <label htmlFor="email">
                                        <i className="fas fa-envelope"></i>
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        autoComplete="email"
                                    />
                                </div>

                                <div className="login-field">
                                    <label htmlFor="password">
                                        <i className="fas fa-lock"></i>
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        autoComplete="current-password"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="login-btn login-btn-primary"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="login-spinner"></div>
                                    ) : (
                                        <>
                                            <i className="fas fa-sign-in-alt"></i>
                                            Sign In
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="login-signup-link">
                                Don't have an account?{' '}
                                <button onClick={() => setMode('signup')}>Sign up</button>
                            </p>
                        </>
                    )}

                    {mode === 'signup' && (
                        <>
                            <div className="login-header">
                                <button className="login-back-btn" onClick={() => setMode('choose')}>
                                    <i className="fas fa-arrow-left"></i>
                                </button>
                                <h1>Create Account ✨</h1>
                                <p>Join ExpenseSnap for free</p>
                            </div>

                            <form onSubmit={handleSignup} className="login-form">
                                <div className="login-field">
                                    <label htmlFor="name">
                                        <i className="fas fa-user"></i>
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        autoComplete="name"
                                    />
                                </div>

                                <div className="login-field">
                                    <label htmlFor="signup-email">
                                        <i className="fas fa-envelope"></i>
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="signup-email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        autoComplete="email"
                                    />
                                </div>

                                <div className="login-field">
                                    <label htmlFor="signup-password">
                                        <i className="fas fa-lock"></i>
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="signup-password"
                                        placeholder="Min 6 characters"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        autoComplete="new-password"
                                    />
                                </div>

                                <div className="login-field">
                                    <label htmlFor="confirm-password">
                                        <i className="fas fa-lock"></i>
                                        Confirm Password
                                    </label>
                                    <input
                                        type="password"
                                        id="confirm-password"
                                        placeholder="Repeat password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        autoComplete="new-password"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="login-btn login-btn-primary"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="login-spinner"></div>
                                    ) : (
                                        <>
                                            <i className="fas fa-user-plus"></i>
                                            Create Account
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="login-signup-link">
                                Already have an account?{' '}
                                <button onClick={() => setMode('email')}>Sign in</button>
                            </p>
                        </>
                    )}

                    <p className="login-terms">
                        By continuing, you agree to our{' '}
                        <a href="#">Terms of Service</a> and{' '}
                        <a href="#">Privacy Policy</a>
                    </p>
                </div>

                {/* Footer */}
                <p className="login-footer">
                    🔒 Secure • 🔐 Private • ✨ Free
                </p>
            </div>
        </div>
    )
}
