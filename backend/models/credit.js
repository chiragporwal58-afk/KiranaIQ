// In-memory database for customer credits

let credits = [
  {
    id: '1',
    customerName: 'Ramesh',
    amount: 1500,
    date: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(), // 50 days ago
    storeId: 'store1',
    status: 'overdue',
    riskScore: 8,
    phone: '+91 9876543210',
    notes: 'Regular customer, but payment delayed'
  },
  {
    id: '2',
    customerName: 'Amit',
    amount: 500,
    date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(), // 25 days ago
    storeId: 'store1',
    status: 'pending',
    riskScore: 6,
    phone: '+91 9876543211',
    notes: 'Usually pays on time'
  },
  {
    id: '3',
    customerName: 'Sunil',
    amount: 800,
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
    storeId: 'store1',
    status: 'pending',
    riskScore: 3,
    phone: '+91 9876543212',
    notes: 'Good payment history'
  }
];

class Credit {
  static getAll(storeId) {
    return credits.filter(c => c.storeId === storeId);
  }

  static getById(id) {
    return credits.find(c => c.id === id);
  }

  static create(creditData) {
    const daysSince = Math.ceil((new Date() - new Date(creditData.date)) / (1000 * 60 * 60 * 24));
    let riskScore = 3;
    let status = 'pending';

    if (daysSince > 45) {
      riskScore = 8;
      status = 'overdue';
    } else if (daysSince > 30) {
      riskScore = 6;
      status = 'overdue';
    } else if (daysSince > 15) {
      riskScore = 4;
    }

    const newCredit = {
      id: Date.now().toString(),
      ...creditData,
      riskScore,
      status,
      createdAt: new Date().toISOString()
    };
    credits.push(newCredit);
    return newCredit;
  }

  static update(id, updates) {
    const index = credits.findIndex(c => c.id === id);
    if (index === -1) return null;
    credits[index] = { ...credits[index], ...updates };
    return credits[index];
  }

  static delete(id) {
    const index = credits.findIndex(c => c.id === id);
    if (index === -1) return null;
    return credits.splice(index, 1)[0];
  }

  static getHighRisk(storeId) {
    return credits.filter(c => c.storeId === storeId && c.riskScore >= 6);
  }

  static getTotalOutstanding(storeId) {
    return credits
      .filter(c => c.storeId === storeId)
      .reduce((sum, c) => sum + c.amount, 0);
  }

  static getRecoverableAmount(storeId) {
    const highRisk = this.getHighRisk(storeId);
    // Assume 60% recovery rate for high-risk credits
    return Math.round(highRisk.reduce((sum, c) => sum + c.amount, 0) * 0.6);
  }
}

module.exports = Credit;


