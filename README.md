# Shopping Cart Workshop

A comprehensive shopping cart implementation with extensive unit tests demonstrating best practices in JavaScript testing.

## Features

- Add/remove items from cart
- Update item quantities
- Apply percentage and fixed discounts
- Calculate subtotals, discounts, and totals
- Tax calculation
- Comprehensive input validation
- 100% test coverage

## Installation

```bash
npm install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Usage

```javascript
const ShoppingCart = require('./src/ShoppingCart');

// Create a new cart
const cart = new ShoppingCart();

// Add items
cart.addItem({ id: '1', name: 'Laptop', price: 1000 }, 1);
cart.addItem({ id: '2', name: 'Mouse', price: 25 }, 2);

// Get cart information
console.log(cart.getItemCount()); // 3
console.log(cart.getSubtotal()); // 1050

// Apply discounts
cart.applyDiscount({ type: 'percentage', value: 10, code: 'SAVE10' });
console.log(cart.getTotal()); // 945

// Calculate total with tax
console.log(cart.getTotalWithTax(8)); // 1020.60

// Update quantities
cart.updateQuantity('2', 3);

// Remove items
cart.removeItem('1');

// Clear cart
cart.clear();
```

## API Reference

### `addItem(item, quantity)`
Add an item to the cart.
- `item`: Object with `id`, `name`, and `price` properties
- `quantity`: Number of items to add (default: 1)

### `removeItem(itemId, quantity)`
Remove an item from the cart.
- `itemId`: ID of the item to remove
- `quantity`: Optional quantity to remove (removes all if not specified)

### `updateQuantity(itemId, newQuantity)`
Update the quantity of an item.
- `itemId`: ID of the item to update
- `newQuantity`: New quantity value

### `getItem(itemId)`
Get a specific item by ID.

### `getItems()`
Get all items in the cart.

### `getItemCount()`
Get total number of items in the cart.

### `getSubtotal()`
Calculate subtotal (before discounts and tax).

### `applyDiscount(discount)`
Apply a discount to the cart.
- `discount`: Object with `type` ('percentage' or 'fixed'), `value`, and optional `code`

### `removeDiscount(discountCode)`
Remove a discount by code.

### `getDiscountAmount()`
Calculate total discount amount.

### `getTotal()`
Calculate total after discounts (before tax).

### `getTotalWithTax(taxRate)`
Calculate total including tax.
- `taxRate`: Tax rate as percentage (e.g., 8.5 for 8.5%)

### `clear()`
Clear all items and discounts from the cart.

### `isEmpty()`
Check if the cart is empty.

## Test Coverage

The test suite includes:
- Constructor initialization tests
- Item management (add, remove, update)
- Quantity validation
- Price calculations
- Discount functionality
- Tax calculations
- Edge cases and error handling
- Complex shopping scenarios

Run `npm run test:coverage` to see detailed coverage report.

## License

ISC
