# KiranaIQ Web Frontend

Modern React web application for KiranaIQ - The Profit Leak Detector

## Features

- ✅ **Dashboard**: Profit Leak Score, quick stats, recommendations
- ✅ **Products Management**: Add, view, delete products with expiry tracking
- ✅ **Credits Management**: Track customer credits with WhatsApp integration
- ✅ **Reports**: Comprehensive daily reports with charts
- ✅ **WhatsApp Integration**: Send credit reminders directly via WhatsApp

## Setup

```bash
cd frontend
npm install
npm run dev
```

The app will run on `http://localhost:5173`

## Features in Detail

### Dashboard
- Real-time Profit Leak Score
- Quick stats (potential loss, near expiry items, outstanding credits)
- Loss breakdown by category
- Actionable recommendations

### Products
- Add products with expiry dates
- View all products with color-coded status
- Delete products
- Automatic expiry status calculation

### Credits
- Add customer credits with phone numbers
- View all credits with risk scores
- **WhatsApp Integration**: Click "Send WhatsApp" to send reminder
- Mark credits as paid
- Delete credits

### Reports
- Daily profit leak report
- Loss breakdown with detailed metrics
- Weekly trend chart
- Action items with potential savings

## WhatsApp Integration

When a customer has a credit and phone number:
1. Click the "💬 Send WhatsApp" button
2. WhatsApp Web/App opens with pre-filled message
3. Message includes:
   - Customer name
   - Outstanding amount
   - Credit date
   - Days since credit
   - Polite reminder

## API Connection

The frontend connects to the backend at `http://localhost:3000/api`

Make sure the backend is running before starting the frontend.

## Tech Stack

- React 18
- React Router
- Axios
- Recharts (for charts)
- Vite (build tool)
- Moment.js (date formatting)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.


