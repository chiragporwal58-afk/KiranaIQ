// In-memory database for hackathon demo
// In production, this would be MongoDB/PostgreSQL

let products = [
  {
    id: '1',
    name: 'Amul Milk Packet',
    category: 'Dairy',
    quantity: 40,
    expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    purchasePrice: 30,
    sellingPrice: 32,
    status: 'near_expiry',
    storeId: 'store1',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Bread Slice',
    category: 'Bakery',
    quantity: 20,
    expiryDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day from now
    purchasePrice: 25,
    sellingPrice: 28,
    status: 'critical',
    storeId: 'store1',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Coca Cola 500ml',
    category: 'Beverages',
    quantity: 20,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
    purchasePrice: 35,
    sellingPrice: 40,
    status: 'safe',
    storeId: 'store1',
    createdAt: new Date().toISOString()
  }
];

class Product {
  static getAll(storeId) {
    return products.filter(p => p.storeId === storeId);
  }

  static getById(id) {
    return products.find(p => p.id === id);
  }

  static create(productData) {
    const newProduct = {
      id: Date.now().toString(),
      ...productData,
      createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    return newProduct;
  }

  static update(id, updates) {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...updates };
    return products[index];
  }

  static delete(id) {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;
    return products.splice(index, 1)[0];
  }

  static getNearExpiry(storeId, days = 7) {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() + days);
    return products.filter(p => {
      if (p.storeId !== storeId) return false;
      const expiry = new Date(p.expiryDate);
      return expiry <= threshold && expiry >= new Date();
    });
  }

  static getExpired(storeId) {
    const now = new Date();
    return products.filter(p => {
      if (p.storeId !== storeId) return false;
      return new Date(p.expiryDate) < now;
    });
  }

  static calculatePotentialLoss(storeId) {
    const nearExpiry = this.getNearExpiry(storeId, 7);
    const expired = this.getExpired(storeId);
    
    let loss = 0;
    [...nearExpiry, ...expired].forEach(product => {
      const daysUntilExpiry = Math.ceil((new Date(product.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
      if (daysUntilExpiry < 0) {
        // Already expired - full loss
        loss += product.quantity * product.purchasePrice;
      } else if (daysUntilExpiry <= 3) {
        // Critical - 80% loss risk
        loss += product.quantity * product.purchasePrice * 0.8;
      } else {
        // Near expiry - 50% loss risk
        loss += product.quantity * product.purchasePrice * 0.5;
      }
    });
    
    return Math.round(loss);
  }
}

module.exports = Product;


