# KiranaIQ Backend API

RESTful API server for KiranaIQ - The Profit Leak Detector

## Setup

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/health` - Server status

### Products
- `GET /api/products/:storeId` - Get all products
- `GET /api/products/:storeId/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/:storeId/alerts/near-expiry?days=7` - Get near-expiry products
- `GET /api/products/:storeId/alerts/expired` - Get expired products
- `GET /api/products/:storeId/loss/potential` - Calculate potential loss

### Credits
- `GET /api/credits/:storeId` - Get all credits
- `GET /api/credits/:storeId/:id` - Get credit by ID
- `POST /api/credits` - Create new credit
- `PUT /api/credits/:id` - Update credit
- `DELETE /api/credits/:id` - Delete credit
- `GET /api/credits/:storeId/alerts/high-risk` - Get high-risk credits
- `GET /api/credits/:storeId/summary/total` - Get total outstanding
- `GET /api/credits/:storeId/summary/recoverable` - Get recoverable amount

### Reports
- `GET /api/reports/:storeId/daily` - Get daily profit leak report
- `GET /api/reports/:storeId/score` - Get profit leak score

### OCR
- `POST /api/ocr/extract-expiry` - Extract expiry date from image
  - Body: `multipart/form-data` with `image` field
  - Returns: expiry date, days until expiry, status, recommendation

## Request/Response Examples

### Create Product
```json
POST /api/products
{
  "name": "Amul Milk Packet",
  "category": "Dairy",
  "quantity": 40,
  "expiryDate": "2024-01-15",
  "purchasePrice": 30,
  "sellingPrice": 32,
  "storeId": "store1"
}
```

### Daily Report Response
```json
{
  "success": true,
  "data": {
    "date": "2024-01-10",
    "profitLeakScore": 65,
    "losses": {
      "expiry": {
        "amount": 360,
        "items": 2,
        "critical": 1
      },
      "credit": {
        "amount": 1000,
        "totalOutstanding": 2800,
        "highRiskCustomers": 1
      },
      "inventory": {
        "amount": 500,
        "slowMovingItems": 3
      }
    },
    "totalPotentialLoss": 1860,
    "recommendations": [...]
  }
}
```

## Environment Variables

Create `.env` file:
```
PORT=3000
NODE_ENV=development
```

## Notes

- Uses in-memory storage for hackathon demo
- In production, replace with MongoDB/PostgreSQL
- OCR uses Tesseract.js (can be replaced with Google Vision API for better accuracy)
- Image uploads stored in `uploads/` directory


