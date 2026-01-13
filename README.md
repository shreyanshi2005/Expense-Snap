# 💰 ExpenseSnap

> **AI-Powered Smart Expense Tracker** - Scan receipts, track expenses, and gain financial insights with the power of Google Gemini AI!

![ExpenseSnap Banner](https://img.shields.io/badge/ExpenseSnap-Smart%20Expense%20Tracker-coral?style=for-the-badge&logo=react)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

### 📸 AI Receipt Scanning
- **Powered by Google Gemini AI** - Upload a receipt image and let AI extract all the details
- Automatically detects merchant name, amount, date, and category
- High accuracy with confidence scoring

### 📊 Smart Dashboard
- **Gen-Z Style UI** - Modern, playful design with warm pastel colors
- Bento grid layout with animated emojis
- Real-time expense tracking and budget monitoring
- AI-powered spending insights

### 💳 Expense Management
- Add, edit, and delete expenses with ease
- Search and filter by category, date, or payment method
- Add personal notes to each expense
- Export data to CSV

### 📈 Analytics
- Beautiful charts showing spending trends
- Category-wise breakdown with pie charts
- Monthly spending comparison
- Budget progress tracking

### 🔐 Multiple Login Options
- **Email/Password** authentication
- **GitHub** OAuth integration
- **Google** sign-in
- Guest access for quick trial

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- A Google Gemini API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shreyanshi2005/Expense-Snap.git
   cd Expense-Snap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. **Get your Gemini API Key** (Free!)
   - Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Click "Create API Key"
   - Copy and paste into your `.env` file

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
ExpenseSnapWeb/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Layout/       # Sidebar, MobileNav, Header
│   │   └── UI/           # Toast, Modal
│   ├── context/          # React Context for state management
│   ├── pages/            # Page components
│   │   ├── Dashboard.jsx # Main dashboard with Gen-Z UI
│   │   ├── Scan.jsx      # AI receipt scanning
│   │   ├── Expenses.jsx  # Expense list & management
│   │   ├── Analytics.jsx # Charts & insights
│   │   ├── Settings.jsx  # User preferences
│   │   └── Login.jsx     # Authentication
│   ├── services/         # API integrations
│   │   └── gemini.js     # Google Gemini AI service
│   ├── utils/            # Helper functions
│   ├── App.jsx           # Main app with routing
│   ├── main.jsx          # Entry point
│   └── index.css         # Complete design system
├── .env.example          # Environment template
├── package.json
├── vite.config.js
└── index.html
```

## 🎨 Design System

ExpenseSnap uses a **warm pastel color palette**:

| Color | Hex | Usage |
|-------|-----|-------|
| Peach | `#FFCDB2` | Primary backgrounds |
| Coral | `#FFB4A2` | Primary actions |
| Rose | `#E5989B` | Accents |
| Mint | `#98D8C8` | Success states |
| Lavender | `#C9B1FF` | Highlights |
| Butter | `#FFE5A0` | Warnings/Notes |

## 🔧 Tech Stack

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite 5
- **Routing**: React Router v6
- **Charts**: Chart.js with React-Chartjs-2
- **AI**: Google Gemini Vision API
- **Styling**: Vanilla CSS with CSS Variables
- **State**: React Context + localStorage

## 📱 Responsive Design

ExpenseSnap is fully responsive:
- 💻 Desktop (1024px+) - Full sidebar navigation
- 📱 Tablet (768px-1024px) - Collapsible sidebar
- 📲 Mobile (<768px) - Bottom navigation bar

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👩‍💻 Author

**Shreyanshi** - [GitHub](https://github.com/shreyanshi2005)

---

<p align="center">
  Made with ❤️ and ☕ | Built with React + Vite + Gemini AI
</p>
