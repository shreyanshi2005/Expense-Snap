import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { categories } from '../utils/categories'
import { formatNumber, formatRelativeDate, exportToCSV } from '../utils/helpers'
import { showToast } from '../components/UI/Toast'
import Modal from '../components/UI/Modal'

export default function Expenses() {
    const navigate = useNavigate()
    const { expenses, updateExpense, deleteExpense, settings } = useApp()

    const [search, setSearch] = useState('')
    const [categoryFilter, setCategoryFilter] = useState('')
    const [paymentFilter, setPaymentFilter] = useState('')
    const [editingExpense, setEditingExpense] = useState(null)
    const [deleteConfirm, setDeleteConfirm] = useState(null)

    // Filter expenses
    const filteredExpenses = expenses.filter(e => {
        const matchSearch = e.merchant.toLowerCase().includes(search.toLowerCase()) ||
            (e.note && e.note.toLowerCase().includes(search.toLowerCase()))
        const matchCategory = !categoryFilter || e.category === categoryFilter
        const matchPayment = !paymentFilter || e.paymentMethod === paymentFilter
        return matchSearch && matchCategory && matchPayment
    })

    const handleExportCSV = () => {
        exportToCSV(filteredExpenses)
        showToast('CSV exported successfully!')
    }

    const handleDeleteConfirm = () => {
        if (deleteConfirm) {
            deleteExpense(deleteConfirm)
            showToast('Expense deleted')
            setDeleteConfirm(null)
        }
    }

    const handleEditSave = () => {
        if (editingExpense) {
            updateExpense(editingExpense.id, {
                amount: parseFloat(editingExpense.amount),
                merchant: editingExpense.merchant,
                category: editingExpense.category,
                paymentMethod: editingExpense.paymentMethod,
                date: editingExpense.date,
                note: editingExpense.note || ''
            })
            showToast('Expense updated!')
            setEditingExpense(null)
        }
    }

    return (
        <div className="page-content">
            <div className="page-header">
                <h1><i className="fas fa-list"></i> All Expenses</h1>
                <div className="header-actions">
                    <div className="search-box">
                        <i className="fas fa-search"></i>
                        <input
                            type="text"
                            placeholder="Search expenses..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={() => navigate('/scan')}>
                        <i className="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>

            <div className="filters-bar">
                <div className="filter-group">
                    <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                        <option value="">All Categories</option>
                        {Object.entries(categories).map(([key, cat]) => (
                            <option key={key} value={key}>{cat.label}</option>
                        ))}
                    </select>
                </div>
                <div className="filter-group">
                    <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)}>
                        <option value="">All Payments</option>
                        <option value="upi">UPI</option>
                        <option value="cash">Cash</option>
                        <option value="card">Card</option>
                        <option value="wallet">Wallet</option>
                    </select>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={handleExportCSV}>
                    <i className="fas fa-download"></i> Export CSV
                </button>
            </div>

            <div className="transactions-list">
                {filteredExpenses.map(exp => {
                    const cat = categories[exp.category] || categories.other
                    return (
                        <div key={exp.id} className="transaction-item">
                            <div className="transaction-icon" style={{ background: `${cat.color}20`, color: cat.color }}>
                                <i className={`fas ${cat.icon}`}></i>
                            </div>
                            <div className="transaction-info">
                                <div className="transaction-merchant">{exp.merchant}</div>
                                <div className="transaction-meta">
                                    <span>{formatRelativeDate(exp.date)}</span>
                                    <span className="transaction-method">{exp.paymentMethod.toUpperCase()}</span>
                                </div>
                                {exp.note && (
                                    <div className="transaction-note">
                                        <i className="fas fa-sticky-note"></i>
                                        <span>{exp.note}</span>
                                    </div>
                                )}
                            </div>
                            <div className="transaction-amount">{settings.currencySymbol}{formatNumber(exp.amount)}</div>
                            <div className="transaction-actions">
                                <button
                                    className={`icon-btn ${exp.note ? 'note' : ''}`}
                                    onClick={() => setEditingExpense({ ...exp })}
                                    title={exp.note ? "Edit Note" : "Add Note"}
                                >
                                    <i className="fas fa-sticky-note"></i>
                                </button>
                                <button className="icon-btn" onClick={() => setEditingExpense({ ...exp })} title="Edit">
                                    <i className="fas fa-edit"></i>
                                </button>
                                <button className="icon-btn danger" onClick={() => setDeleteConfirm(exp.id)} title="Delete">
                                    <i className="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    )
                })}
                {filteredExpenses.length === 0 && (
                    <div className="empty-state">
                        <i className="fas fa-search"></i>
                        <p>No expenses found matching your filters</p>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            <Modal
                isOpen={!!editingExpense}
                onClose={() => setEditingExpense(null)}
                title="Edit Expense"
            >
                {editingExpense && (
                    <div className="edit-form">
                        <div className="field-group">
                            <label>Merchant</label>
                            <input
                                type="text"
                                value={editingExpense.merchant}
                                onChange={(e) => setEditingExpense(ex => ({ ...ex, merchant: e.target.value }))}
                                className="editable-field"
                            />
                        </div>
                        <div className="field-group">
                            <label>Amount</label>
                            <input
                                type="number"
                                value={editingExpense.amount}
                                onChange={(e) => setEditingExpense(ex => ({ ...ex, amount: e.target.value }))}
                                className="editable-field"
                            />
                        </div>
                        <div className="field-group">
                            <label>Category</label>
                            <select
                                value={editingExpense.category}
                                onChange={(e) => setEditingExpense(ex => ({ ...ex, category: e.target.value }))}
                                className="editable-field"
                            >
                                {Object.entries(categories).map(([key, cat]) => (
                                    <option key={key} value={key}>{cat.emoji} {cat.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="field-group">
                            <label>Payment Method</label>
                            <select
                                value={editingExpense.paymentMethod}
                                onChange={(e) => setEditingExpense(ex => ({ ...ex, paymentMethod: e.target.value }))}
                                className="editable-field"
                            >
                                <option value="upi">UPI</option>
                                <option value="cash">Cash</option>
                                <option value="card">Card</option>
                                <option value="wallet">Wallet</option>
                            </select>
                        </div>
                        <div className="field-group">
                            <label>Date</label>
                            <input
                                type="date"
                                value={new Date(editingExpense.date).toISOString().split('T')[0]}
                                onChange={(e) => setEditingExpense(ex => ({ ...ex, date: new Date(e.target.value).toISOString() }))}
                                className="editable-field"
                            />
                        </div>
                        <div className="field-group">
                            <label><i className="fas fa-sticky-note"></i> Note (optional)</label>
                            <textarea
                                value={editingExpense.note || ''}
                                onChange={(e) => setEditingExpense(ex => ({ ...ex, note: e.target.value }))}
                                className="editable-field note-field"
                                placeholder="Add a personal note about this expense..."
                                rows={3}
                            />
                        </div>
                        <div className="modal-actions">
                            <button className="btn btn-secondary" onClick={() => setEditingExpense(null)}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleEditSave}>Save Changes</button>
                        </div>
                    </div>
                )}
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={!!deleteConfirm}
                onClose={() => setDeleteConfirm(null)}
                title="Delete Expense"
            >
                <p>Are you sure you want to delete this expense? This action cannot be undone.</p>
                <div className="modal-actions">
                    <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                    <button className="btn btn-danger" onClick={handleDeleteConfirm}>Delete</button>
                </div>
            </Modal>
        </div>
    )
}
