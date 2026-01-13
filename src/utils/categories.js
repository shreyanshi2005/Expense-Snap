// Category configuration
export const categories = {
    food: { icon: 'fa-utensils', color: '#FF8A65', label: 'Food & Dining', emoji: '🍔' },
    transport: { icon: 'fa-car', color: '#4FC3F7', label: 'Transport', emoji: '🚗' },
    shopping: { icon: 'fa-shopping-bag', color: '#BA68C8', label: 'Shopping', emoji: '🛍️' },
    entertainment: { icon: 'fa-gamepad', color: '#FFD54F', label: 'Entertainment', emoji: '🎮' },
    bills: { icon: 'fa-file-invoice', color: '#7986CB', label: 'Bills & Utilities', emoji: '📄' },
    health: { icon: 'fa-heartbeat', color: '#4DB6AC', label: 'Healthcare', emoji: '🏥' },
    groceries: { icon: 'fa-shopping-cart', color: '#81C784', label: 'Groceries', emoji: '🛒' },
    travel: { icon: 'fa-plane', color: '#64B5F6', label: 'Travel', emoji: '✈️' },
    education: { icon: 'fa-graduation-cap', color: '#9575CD', label: 'Education', emoji: '📚' },
    other: { icon: 'fa-ellipsis-h', color: '#90A4AE', label: 'Other', emoji: '📦' }
}

export const paymentMethods = {
    upi: { label: 'UPI', icon: 'fa-mobile-alt' },
    cash: { label: 'Cash', icon: 'fa-money-bill' },
    card: { label: 'Card', icon: 'fa-credit-card' },
    wallet: { label: 'Wallet', icon: 'fa-wallet' }
}

export const getCategoryInfo = (category) => categories[category] || categories.other
