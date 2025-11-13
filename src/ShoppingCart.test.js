const ShoppingCart = require('./ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('Constructor', () => {
    test('should initialize with empty items array', () => {
      expect(cart.items).toEqual([]);
    });

    test('should initialize with empty discounts array', () => {
      expect(cart.discounts).toEqual([]);
    });
  });

  describe('addItem', () => {
    const validItem = { id: '1', name: 'Test Item', price: 10.99 };

    test('should add a new item to the cart', () => {
      cart.addItem(validItem);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0]).toMatchObject(validItem);
      expect(cart.items[0].quantity).toBe(1);
    });

    test('should add item with specified quantity', () => {
      cart.addItem(validItem, 5);
      expect(cart.items[0].quantity).toBe(5);
    });

    test('should increment quantity if item already exists', () => {
      cart.addItem(validItem, 2);
      cart.addItem(validItem, 3);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(5);
    });

    test('should throw error for invalid item (missing id)', () => {
      const invalidItem = { name: 'Test', price: 10 };
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item: must have id, name, and numeric price');
    });

    test('should throw error for invalid item (missing name)', () => {
      const invalidItem = { id: '1', price: 10 };
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item: must have id, name, and numeric price');
    });

    test('should throw error for invalid item (missing price)', () => {
      const invalidItem = { id: '1', name: 'Test' };
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item: must have id, name, and numeric price');
    });

    test('should throw error for non-numeric price', () => {
      const invalidItem = { id: '1', name: 'Test', price: 'free' };
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item: must have id, name, and numeric price');
    });

    test('should throw error for negative price', () => {
      const invalidItem = { id: '1', name: 'Test', price: -10 };
      expect(() => cart.addItem(invalidItem)).toThrow('Price cannot be negative');
    });

    test('should throw error for zero quantity', () => {
      expect(() => cart.addItem(validItem, 0)).toThrow('Quantity must be a positive number');
    });

    test('should throw error for negative quantity', () => {
      expect(() => cart.addItem(validItem, -5)).toThrow('Quantity must be a positive number');
    });

    test('should throw error for non-numeric quantity', () => {
      expect(() => cart.addItem(validItem, 'five')).toThrow('Quantity must be a positive number');
    });

    test('should accept item with price of 0', () => {
      const freeItem = { id: '1', name: 'Free Item', price: 0 };
      expect(() => cart.addItem(freeItem)).not.toThrow();
      expect(cart.items[0].price).toBe(0);
    });
  });

  describe('removeItem', () => {
    const item = { id: '1', name: 'Test Item', price: 10 };

    beforeEach(() => {
      cart.addItem(item, 5);
    });

    test('should remove all quantity of item when no quantity specified', () => {
      cart.removeItem('1');
      expect(cart.items).toHaveLength(0);
    });

    test('should decrease quantity when quantity specified', () => {
      cart.removeItem('1', 2);
      expect(cart.items[0].quantity).toBe(3);
    });

    test('should remove item when quantity reaches zero', () => {
      cart.removeItem('1', 5);
      expect(cart.items).toHaveLength(0);
    });

    test('should remove item when quantity exceeds current quantity', () => {
      cart.removeItem('1', 10);
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item not found', () => {
      expect(() => cart.removeItem('999')).toThrow('Item not found in cart');
    });

    test('should throw error for zero quantity', () => {
      expect(() => cart.removeItem('1', 0)).toThrow('Quantity must be a positive number');
    });

    test('should throw error for negative quantity', () => {
      expect(() => cart.removeItem('1', -1)).toThrow('Quantity must be a positive number');
    });

    test('should throw error for non-numeric quantity', () => {
      expect(() => cart.removeItem('1', 'two')).toThrow('Quantity must be a positive number');
    });
  });

  describe('updateQuantity', () => {
    const item = { id: '1', name: 'Test Item', price: 10 };

    beforeEach(() => {
      cart.addItem(item, 3);
    });

    test('should update item quantity', () => {
      cart.updateQuantity('1', 5);
      expect(cart.items[0].quantity).toBe(5);
    });

    test('should remove item when quantity is set to 0', () => {
      cart.updateQuantity('1', 0);
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item not found', () => {
      expect(() => cart.updateQuantity('999', 5)).toThrow('Item not found in cart');
    });

    test('should throw error for negative quantity', () => {
      expect(() => cart.updateQuantity('1', -1)).toThrow('Quantity must be a non-negative number');
    });

    test('should throw error for non-numeric quantity', () => {
      expect(() => cart.updateQuantity('1', 'five')).toThrow('Quantity must be a non-negative number');
    });
  });

  describe('getItem', () => {
    const item = { id: '1', name: 'Test Item', price: 10 };

    test('should return item by id', () => {
      cart.addItem(item);
      const foundItem = cart.getItem('1');
      expect(foundItem).toMatchObject(item);
    });

    test('should return undefined for non-existent item', () => {
      const foundItem = cart.getItem('999');
      expect(foundItem).toBeUndefined();
    });
  });

  describe('getItems', () => {
    test('should return empty array for empty cart', () => {
      expect(cart.getItems()).toEqual([]);
    });

    test('should return all items in cart', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10 });
      cart.addItem({ id: '2', name: 'Item 2', price: 20 });
      expect(cart.getItems()).toHaveLength(2);
    });

    test('should return a copy of items array', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10 });
      const items = cart.getItems();
      items.push({ id: '2', name: 'Item 2', price: 20 });
      expect(cart.items).toHaveLength(1);
    });
  });

  describe('getItemCount', () => {
    test('should return 0 for empty cart', () => {
      expect(cart.getItemCount()).toBe(0);
    });

    test('should return total quantity of all items', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10 }, 3);
      cart.addItem({ id: '2', name: 'Item 2', price: 20 }, 2);
      expect(cart.getItemCount()).toBe(5);
    });
  });

  describe('getSubtotal', () => {
    test('should return 0 for empty cart', () => {
      expect(cart.getSubtotal()).toBe(0);
    });

    test('should calculate subtotal correctly', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10.50 }, 2);
      cart.addItem({ id: '2', name: 'Item 2', price: 5.25 }, 3);
      expect(cart.getSubtotal()).toBe(36.75);
    });

    test('should handle single item', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 15.99 });
      expect(cart.getSubtotal()).toBe(15.99);
    });

    test('should handle items with price 0', () => {
      cart.addItem({ id: '1', name: 'Free Item', price: 0 }, 5);
      expect(cart.getSubtotal()).toBe(0);
    });
  });

  describe('applyDiscount', () => {
    beforeEach(() => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
    });

    test('should apply percentage discount', () => {
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
      expect(cart.discounts).toHaveLength(1);
      expect(cart.discounts[0].value).toBe(10);
    });

    test('should apply fixed discount', () => {
      cart.applyDiscount({ type: 'fixed', value: 20, code: 'SAVE20' });
      expect(cart.discounts).toHaveLength(1);
      expect(cart.discounts[0].value).toBe(20);
    });

    test('should allow multiple discounts', () => {
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
      cart.applyDiscount({ type: 'fixed', value: 5, code: 'SAVE5' });
      expect(cart.discounts).toHaveLength(2);
    });

    test('should throw error for duplicate discount code', () => {
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
      expect(() => cart.applyDiscount({ type: 'percentage', value: 15, code: 'SAVE10' }))
        .toThrow('Discount code already applied');
    });

    test('should throw error for invalid discount type', () => {
      expect(() => cart.applyDiscount({ type: 'invalid', value: 10 }))
        .toThrow('Discount type must be "percentage" or "fixed"');
    });

    test('should throw error for missing type', () => {
      expect(() => cart.applyDiscount({ value: 10 }))
        .toThrow('Invalid discount: must have type and numeric value');
    });

    test('should throw error for missing value', () => {
      expect(() => cart.applyDiscount({ type: 'percentage' }))
        .toThrow('Invalid discount: must have type and numeric value');
    });

    test('should throw error for non-numeric value', () => {
      expect(() => cart.applyDiscount({ type: 'percentage', value: 'ten' }))
        .toThrow('Invalid discount: must have type and numeric value');
    });

    test('should throw error for negative value', () => {
      expect(() => cart.applyDiscount({ type: 'percentage', value: -10 }))
        .toThrow('Discount value cannot be negative');
    });

    test('should throw error for percentage over 100', () => {
      expect(() => cart.applyDiscount({ type: 'percentage', value: 150 }))
        .toThrow('Percentage discount cannot exceed 100%');
    });

    test('should allow discount without code', () => {
      expect(() => cart.applyDiscount({ type: 'percentage', value: 10 })).not.toThrow();
    });
  });

  describe('removeDiscount', () => {
    beforeEach(() => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
    });

    test('should remove discount by code', () => {
      cart.removeDiscount('SAVE10');
      expect(cart.discounts).toHaveLength(0);
    });

    test('should throw error when discount not found', () => {
      expect(() => cart.removeDiscount('INVALID')).toThrow('Discount not found');
    });
  });

  describe('getDiscountAmount', () => {
    beforeEach(() => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
    });

    test('should return 0 when no discounts applied', () => {
      expect(cart.getDiscountAmount()).toBe(0);
    });

    test('should calculate percentage discount', () => {
      cart.applyDiscount({ type: 'percentage', value: 10 });
      expect(cart.getDiscountAmount()).toBe(10);
    });

    test('should calculate fixed discount', () => {
      cart.applyDiscount({ type: 'fixed', value: 15 });
      expect(cart.getDiscountAmount()).toBe(15);
    });

    test('should calculate multiple discounts', () => {
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
      cart.applyDiscount({ type: 'fixed', value: 5, code: 'SAVE5' });
      expect(cart.getDiscountAmount()).toBe(15);
    });

    test('should not exceed subtotal', () => {
      cart.applyDiscount({ type: 'fixed', value: 200 });
      expect(cart.getDiscountAmount()).toBe(100);
    });

    test('should return 0 for empty cart', () => {
      cart.clear();
      cart.applyDiscount({ type: 'percentage', value: 50 });
      expect(cart.getDiscountAmount()).toBe(0);
    });
  });

  describe('getTotal', () => {
    test('should return 0 for empty cart', () => {
      expect(cart.getTotal()).toBe(0);
    });

    test('should return subtotal when no discounts', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 50 });
      expect(cart.getTotal()).toBe(50);
    });

    test('should calculate total with percentage discount', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
      cart.applyDiscount({ type: 'percentage', value: 20 });
      expect(cart.getTotal()).toBe(80);
    });

    test('should calculate total with fixed discount', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
      cart.applyDiscount({ type: 'fixed', value: 25 });
      expect(cart.getTotal()).toBe(75);
    });

    test('should not go below 0', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 50 });
      cart.applyDiscount({ type: 'fixed', value: 100 });
      expect(cart.getTotal()).toBe(0);
    });
  });

  describe('getTotalWithTax', () => {
    beforeEach(() => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
    });

    test('should calculate total with tax', () => {
      const total = cart.getTotalWithTax(10);
      expect(total).toBe(110);
    });

    test('should calculate total with tax and discount', () => {
      cart.applyDiscount({ type: 'percentage', value: 20 });
      const total = cart.getTotalWithTax(10);
      expect(total).toBe(88);
    });

    test('should handle 0% tax rate', () => {
      const total = cart.getTotalWithTax(0);
      expect(total).toBe(100);
    });

    test('should throw error for negative tax rate', () => {
      expect(() => cart.getTotalWithTax(-5)).toThrow('Tax rate must be a non-negative number');
    });

    test('should throw error for non-numeric tax rate', () => {
      expect(() => cart.getTotalWithTax('ten')).toThrow('Tax rate must be a non-negative number');
    });

    test('should handle decimal tax rates', () => {
      const total = cart.getTotalWithTax(8.5);
      expect(total).toBeCloseTo(108.5, 2);
    });
  });

  describe('clear', () => {
    test('should clear all items', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10 });
      cart.addItem({ id: '2', name: 'Item 2', price: 20 });
      cart.clear();
      expect(cart.items).toHaveLength(0);
    });

    test('should clear all discounts', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 100 });
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
      cart.clear();
      expect(cart.discounts).toHaveLength(0);
    });
  });

  describe('isEmpty', () => {
    test('should return true for empty cart', () => {
      expect(cart.isEmpty()).toBe(true);
    });

    test('should return false when cart has items', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10 });
      expect(cart.isEmpty()).toBe(false);
    });

    test('should return true after clearing cart', () => {
      cart.addItem({ id: '1', name: 'Item 1', price: 10 });
      cart.clear();
      expect(cart.isEmpty()).toBe(true);
    });
  });

  describe('Complex scenarios', () => {
    test('should handle complex shopping scenario', () => {
      // Add multiple items
      cart.addItem({ id: '1', name: 'Laptop', price: 1000 }, 1);
      cart.addItem({ id: '2', name: 'Mouse', price: 25 }, 2);
      cart.addItem({ id: '3', name: 'Keyboard', price: 75 }, 1);

      expect(cart.getItemCount()).toBe(4);
      expect(cart.getSubtotal()).toBe(1125);

      // Apply discounts
      cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
      cart.applyDiscount({ type: 'fixed', value: 12.50, code: 'EXTRA' });

      expect(cart.getDiscountAmount()).toBe(125);
      expect(cart.getTotal()).toBe(1000);
      expect(cart.getTotalWithTax(8)).toBe(1080);
    });

    test('should handle item quantity updates in complex scenario', () => {
      cart.addItem({ id: '1', name: 'Item', price: 10 }, 5);
      expect(cart.getSubtotal()).toBe(50);

      cart.updateQuantity('1', 3);
      expect(cart.getSubtotal()).toBe(30);

      cart.addItem({ id: '1', name: 'Item', price: 10 }, 2);
      expect(cart.getSubtotal()).toBe(50);

      cart.removeItem('1', 4);
      expect(cart.getSubtotal()).toBe(10);
    });

    test('should maintain data integrity after multiple operations', () => {
      const item1 = { id: '1', name: 'Item 1', price: 50 };
      const item2 = { id: '2', name: 'Item 2', price: 30 };

      cart.addItem(item1, 2);
      cart.addItem(item2, 3);
      cart.applyDiscount({ type: 'percentage', value: 15, code: 'SAVE15' });

      const itemsCopy = cart.getItems();
      expect(itemsCopy).toHaveLength(2);
      expect(cart.getSubtotal()).toBe(190);
      expect(cart.getTotal()).toBeCloseTo(161.5, 2);

      cart.removeItem('1');
      expect(cart.getItems()).toHaveLength(1);
      expect(cart.getSubtotal()).toBe(90);
    });
  });
});
