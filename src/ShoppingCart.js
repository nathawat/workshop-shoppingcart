class ShoppingCart {
  constructor() {
    this.items = [];
    this.discounts = [];
  }

  /**
   * Add an item to the shopping cart
   * @param {Object} item - Item to add
   * @param {string} item.id - Unique identifier for the item
   * @param {string} item.name - Name of the item
   * @param {number} item.price - Price of the item
   * @param {number} quantity - Quantity to add (default: 1)
   */
  addItem(item, quantity = 1) {
    if (!item || !item.id || !item.name || typeof item.price !== 'number') {
      throw new Error('Invalid item: must have id, name, and numeric price');
    }

    if (typeof quantity !== 'number' || quantity <= 0) {
      throw new Error('Quantity must be a positive number');
    }

    if (item.price < 0) {
      throw new Error('Price cannot be negative');
    }

    const existingItem = this.items.find(i => i.id === item.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({ ...item, quantity });
    }
  }

  /**
   * Remove an item from the shopping cart
   * @param {string} itemId - ID of the item to remove
   * @param {number} quantity - Quantity to remove (optional, removes all if not specified)
   */
  removeItem(itemId, quantity) {
    const itemIndex = this.items.findIndex(i => i.id === itemId);

    if (itemIndex === -1) {
      throw new Error('Item not found in cart');
    }

    if (quantity === undefined) {
      this.items.splice(itemIndex, 1);
    } else {
      if (typeof quantity !== 'number' || quantity <= 0) {
        throw new Error('Quantity must be a positive number');
      }

      const item = this.items[itemIndex];
      item.quantity -= quantity;

      if (item.quantity <= 0) {
        this.items.splice(itemIndex, 1);
      }
    }
  }

  /**
   * Update the quantity of an item
   * @param {string} itemId - ID of the item to update
   * @param {number} newQuantity - New quantity
   */
  updateQuantity(itemId, newQuantity) {
    if (typeof newQuantity !== 'number' || newQuantity < 0) {
      throw new Error('Quantity must be a non-negative number');
    }

    const item = this.items.find(i => i.id === itemId);

    if (!item) {
      throw new Error('Item not found in cart');
    }

    if (newQuantity === 0) {
      this.removeItem(itemId);
    } else {
      item.quantity = newQuantity;
    }
  }

  /**
   * Get an item from the cart by ID
   * @param {string} itemId - ID of the item
   * @returns {Object|undefined} The item or undefined if not found
   */
  getItem(itemId) {
    return this.items.find(i => i.id === itemId);
  }

  /**
   * Get all items in the cart
   * @returns {Array} Array of items
   */
  getItems() {
    return [...this.items];
  }

  /**
   * Get the total number of items in the cart
   * @returns {number} Total quantity of all items
   */
  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  /**
   * Calculate subtotal (before discounts and tax)
   * @returns {number} Subtotal amount
   */
  getSubtotal() {
    return this.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  /**
   * Apply a discount to the cart
   * @param {Object} discount - Discount to apply
   * @param {string} discount.type - Type of discount ('percentage' or 'fixed')
   * @param {number} discount.value - Discount value
   * @param {string} discount.code - Discount code (optional)
   */
  applyDiscount(discount) {
    if (!discount || !discount.type || typeof discount.value !== 'number') {
      throw new Error('Invalid discount: must have type and numeric value');
    }

    if (discount.value < 0) {
      throw new Error('Discount value cannot be negative');
    }

    if (discount.type === 'percentage' && discount.value > 100) {
      throw new Error('Percentage discount cannot exceed 100%');
    }

    if (!['percentage', 'fixed'].includes(discount.type)) {
      throw new Error('Discount type must be "percentage" or "fixed"');
    }

    // Check if discount code already applied
    if (discount.code && this.discounts.some(d => d.code === discount.code)) {
      throw new Error('Discount code already applied');
    }

    this.discounts.push(discount);
  }

  /**
   * Remove a discount from the cart
   * @param {string} discountCode - Code of the discount to remove
   */
  removeDiscount(discountCode) {
    const index = this.discounts.findIndex(d => d.code === discountCode);
    if (index === -1) {
      throw new Error('Discount not found');
    }
    this.discounts.splice(index, 1);
  }

  /**
   * Calculate total discount amount
   * @returns {number} Total discount amount
   */
  getDiscountAmount() {
    const subtotal = this.getSubtotal();
    let totalDiscount = 0;

    for (const discount of this.discounts) {
      if (discount.type === 'percentage') {
        totalDiscount += (subtotal * discount.value / 100);
      } else if (discount.type === 'fixed') {
        totalDiscount += discount.value;
      }
    }

    // Discount cannot exceed subtotal
    return Math.min(totalDiscount, subtotal);
  }

  /**
   * Calculate total (after discounts, before tax)
   * @returns {number} Total amount
   */
  getTotal() {
    const subtotal = this.getSubtotal();
    const discount = this.getDiscountAmount();
    return Math.max(0, subtotal - discount);
  }

  /**
   * Calculate total with tax
   * @param {number} taxRate - Tax rate as percentage (e.g., 8.5 for 8.5%)
   * @returns {number} Total amount including tax
   */
  getTotalWithTax(taxRate) {
    if (typeof taxRate !== 'number' || taxRate < 0) {
      throw new Error('Tax rate must be a non-negative number');
    }

    const total = this.getTotal();
    const tax = total * (taxRate / 100);
    return total + tax;
  }

  /**
   * Clear all items from the cart
   */
  clear() {
    this.items = [];
    this.discounts = [];
  }

  /**
   * Check if cart is empty
   * @returns {boolean} True if cart is empty
   */
  isEmpty() {
    return this.items.length === 0;
  }
}

module.exports = ShoppingCart;
