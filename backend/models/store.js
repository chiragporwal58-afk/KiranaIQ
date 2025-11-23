// Store model (placeholder for future multi-store support)

let stores = [
  {
    id: 'store1',
    name: 'Raju Kirana Store',
    owner: 'Raju',
    location: 'Mumbai, Maharashtra',
    createdAt: new Date().toISOString()
  }
];

class Store {
  static getAll() {
    return stores;
  }

  static getById(id) {
    return stores.find(s => s.id === id);
  }

  static create(storeData) {
    const newStore = {
      id: Date.now().toString(),
      ...storeData,
      createdAt: new Date().toISOString()
    };
    stores.push(newStore);
    return newStore;
  }
}

module.exports = Store;


