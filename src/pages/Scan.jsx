import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { categories } from '../utils/categories'
import { analyzeReceiptWithGemini } from '../services/gemini'
import { showToast } from '../components/UI/Toast'

export default function Scan() {
    const navigate = useNavigate()
    const { addExpense, settings } = useApp()
    const fileInputRef = useRef(null)

    const [step, setStep] = useState('upload') // upload, preview, processing, results
    const [imageData, setImageData] = useState(null)
    const [result, setResult] = useState({
        amount: '',
        merchant: '',
        date: new Date().toISOString().split('T')[0],
        category: 'food',
        paymentMethod: 'upi',
        confidence: 0,
        note: ''
    })

    const handleFileSelect = (file) => {
        if (!file || !file.type.startsWith('image/')) {
            showToast('Please select an image file', 'error')
            return
        }

        const reader = new FileReader()
        reader.onload = (e) => {
            setImageData(e.target.result)
            setStep('preview')
        }
        reader.readAsDataURL(file)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.currentTarget.classList.remove('dragover')
        const file = e.dataTransfer.files[0]
        handleFileSelect(file)
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        e.currentTarget.classList.add('dragover')
    }

    const handleDragLeave = (e) => {
        e.currentTarget.classList.remove('dragover')
    }

    const processReceipt = async () => {
        setStep('processing')

        try {
            const data = await analyzeReceiptWithGemini(imageData)
            setResult({
                amount: data.amount || '',
                merchant: data.merchant || '',
                date: data.date || new Date().toISOString().split('T')[0],
                category: data.category || 'other',
                paymentMethod: data.paymentMethod || 'upi',
                confidence: Math.round((data.confidence || 0.85) * 100),
                note: ''
            })
            setStep('results')
        } catch (error) {
            console.error('Processing error:', error)
            showToast('Failed to process receipt', 'error')
            setStep('preview')
        }
    }

    const saveExpense = () => {
        if (!result.amount || !result.merchant) {
            showToast('Please fill in amount and merchant', 'error')
            return
        }

        addExpense({
            amount: parseFloat(result.amount),
            merchant: result.merchant,
            date: new Date(result.date).toISOString(),
            category: result.category,
            paymentMethod: result.paymentMethod,
            note: result.note || ''
        })

        showToast('Expense saved successfully!')
        navigate('/')
    }

    const resetScan = () => {
        setStep('upload')
        setImageData(null)
        setResult({
            amount: '',
            merchant: '',
            date: new Date().toISOString().split('T')[0],
            category: 'food',
            paymentMethod: 'upi',
            confidence: 0,
            note: ''
        })
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    return (
        <div className="page-content">
            <div className="page-header">
                <h1><i className="fas fa-camera"></i> Scan Receipt</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Upload or capture a receipt to extract expense details using AI</p>
            </div>

            <div className="scan-container">
                {/* Upload Step */}
                {step === 'upload' && (
                    <div
                        className="upload-area"
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                    >
                        <div className="upload-icon"><i className="fas fa-cloud-upload-alt"></i></div>
                        <h3>Upload Receipt</h3>
                        <p>Drag and drop an image or click to browse</p>
                        <input
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            hidden
                            onChange={(e) => handleFileSelect(e.target.files[0])}
                        />
                        <button className="btn btn-primary" onClick={() => fileInputRef.current?.click()}>
                            <i className="fas fa-folder-open"></i> Choose File
                        </button>
                        <span className="upload-divider">or</span>
                        <button className="btn btn-secondary" onClick={() => fileInputRef.current?.click()}>
                            <i className="fas fa-camera"></i> Take Photo
                        </button>
                    </div>
                )}

                {/* Preview Step */}
                {step === 'preview' && (
                    <div className="receipt-preview">
                        <img src={imageData} alt="Receipt preview" />
                        <div className="preview-actions">
                            <button className="btn btn-secondary" onClick={resetScan}>
                                <i className="fas fa-redo"></i> Retake
                            </button>
                            <button className="btn btn-primary" onClick={processReceipt}>
                                <i className="fas fa-magic"></i> Process with AI
                            </button>
                        </div>
                    </div>
                )}

                {/* Processing Step */}
                {step === 'processing' && (
                    <div className="processing-state">
                        <div className="processing-animation">
                            <div className="spinner"></div>
                            <i className="fas fa-receipt"></i>
                        </div>
                        <h3>Analyzing Receipt...</h3>
                        <p>AI is extracting data from your receipt</p>
                    </div>
                )}

                {/* Results Step */}
                {step === 'results' && (
                    <div className="scan-results">
                        <div className="confidence-badge">
                            <i className="fas fa-check-circle"></i>
                            <span>{result.confidence}% Confidence</span>
                        </div>

                        <div className="result-amount">
                            <span className="amount-label">Total Amount</span>
                            <div className="amount-value">
                                <span className="currency">{settings.currencySymbol}</span>
                                <input
                                    type="number"
                                    value={result.amount}
                                    onChange={(e) => setResult(r => ({ ...r, amount: e.target.value }))}
                                    className="amount-input"
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        <div className="result-fields">
                            <div className="field-group">
                                <label>Merchant</label>
                                <input
                                    type="text"
                                    value={result.merchant}
                                    onChange={(e) => setResult(r => ({ ...r, merchant: e.target.value }))}
                                    className="editable-field"
                                    placeholder="Store name"
                                />
                            </div>

                            <div className="field-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    value={result.date}
                                    onChange={(e) => setResult(r => ({ ...r, date: e.target.value }))}
                                    className="editable-field"
                                />
                            </div>

                            <div className="field-group">
                                <label>Category</label>
                                <select
                                    value={result.category}
                                    onChange={(e) => setResult(r => ({ ...r, category: e.target.value }))}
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
                                    value={result.paymentMethod}
                                    onChange={(e) => setResult(r => ({ ...r, paymentMethod: e.target.value }))}
                                    className="editable-field"
                                >
                                    <option value="upi">UPI</option>
                                    <option value="cash">Cash</option>
                                    <option value="card">Card</option>
                                    <option value="wallet">Wallet</option>
                                </select>
                            </div>

                            {/* Note Field */}
                            <div className="field-group field-full">
                                <label><i className="fas fa-sticky-note"></i> Add a Note (optional)</label>
                                <textarea
                                    value={result.note}
                                    onChange={(e) => setResult(r => ({ ...r, note: e.target.value }))}
                                    className="editable-field note-field"
                                    placeholder="e.g., Team lunch, Birthday gift, Monthly groceries..."
                                    rows={2}
                                />
                            </div>
                        </div>

                        <div className="result-actions">
                            <button className="btn btn-secondary" onClick={resetScan}>
                                <i className="fas fa-times"></i> Discard
                            </button>
                            <button className="btn btn-primary" onClick={saveExpense}>
                                <i className="fas fa-check"></i> Save Expense
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
