// Gemini AI Service for Receipt Scanning

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''

// Use gemini-flash-latest (confirmed working with this API key)
const GEMINI_MODEL = 'gemini-flash-latest'

// Debug: Log API key status on load
console.log('🔑 Gemini API Status:', GEMINI_API_KEY ? `Key loaded (${GEMINI_API_KEY.substring(0, 10)}...)` : 'NO KEY FOUND')
console.log('🤖 Using model:', GEMINI_MODEL)

export async function analyzeReceiptWithGemini(imageBase64) {
    console.log('📷 Starting receipt analysis...')

    if (!GEMINI_API_KEY) {
        console.warn('⚠️ Gemini API key not configured, using demo data')
        return getDemoReceiptData()
    }

    console.log('🚀 Calling Gemini API...')

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [
                            {
                                text: `Analyze this receipt image and extract the following information in JSON format:
{
  "amount": <total amount as number>,
  "merchant": "<merchant/store name>",
  "date": "<date in YYYY-MM-DD format>",
  "category": "<one of: food, transport, shopping, entertainment, bills, health, groceries, travel, education, other>",
  "paymentMethod": "<one of: upi, cash, card, wallet>",
  "items": [{"name": "<item name>", "price": <price>}],
  "confidence": <0.0-1.0>
}
If you cannot determine a field, make a reasonable guess based on the merchant name or context. Return only valid JSON.`
                            },
                            {
                                inline_data: {
                                    mime_type: 'image/jpeg',
                                    data: imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '')
                                }
                            }
                        ]
                    }],
                    generationConfig: {
                        temperature: 0.1,
                        maxOutputTokens: 1024
                    }
                })
            }
        )

        console.log('📡 API Response Status:', response.status)

        const data = await response.json()
        console.log('📦 API Response:', data)

        // Check for API errors
        if (data.error) {
            console.error('❌ API Error:', data.error.message)
            console.error('Full error:', data.error)
            return getDemoReceiptData()
        }

        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            const text = data.candidates[0].content.parts[0].text
            console.log('📝 Raw AI Response:', text)

            const jsonMatch = text.match(/\{[\s\S]*\}/)
            if (jsonMatch) {
                const parsed = JSON.parse(jsonMatch[0])
                console.log('✅ Parsed Data:', parsed)
                return {
                    ...parsed,
                    date: parsed.date || new Date().toISOString().split('T')[0],
                    paymentMethod: parsed.paymentMethod || 'upi',
                    confidence: parsed.confidence || 0.85
                }
            }
        }

        console.warn('⚠️ Could not parse AI response, using demo data')
        return getDemoReceiptData()
    } catch (error) {
        console.error('❌ Gemini API error:', error)
        return getDemoReceiptData()
    }
}

export function getDemoReceiptData() {
    console.log('🎭 Using DEMO data (API not working)')

    const merchants = ['Swiggy', 'Zomato', 'Amazon', 'BigBasket', 'Uber', 'Ola', 'DMart', 'Flipkart', 'Myntra']
    const categoryMap = {
        'Swiggy': 'food',
        'Zomato': 'food',
        'Amazon': 'shopping',
        'BigBasket': 'groceries',
        'Uber': 'transport',
        'Ola': 'transport',
        'DMart': 'groceries',
        'Flipkart': 'shopping',
        'Myntra': 'shopping'
    }

    const merchant = merchants[Math.floor(Math.random() * merchants.length)]

    return {
        amount: Math.floor(Math.random() * 2000) + 100,
        merchant,
        date: new Date().toISOString().split('T')[0],
        category: categoryMap[merchant] || 'other',
        paymentMethod: 'upi',
        confidence: 0.85 + Math.random() * 0.1
    }
}
