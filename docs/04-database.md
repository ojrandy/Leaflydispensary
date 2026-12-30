# Database

| Model | Fields |
|---|---|
| AdminUser | id, email (unique), passwordHash, createdAt |
| Category | id, name, slug (unique), position |
| Product | id, categoryId, name, slug (unique), description, price, stock, thc?, cbd?, featured, active, createdAt, updatedAt |
| ProductImage | id, productId, path, alt, position |
| Order | id, number (unique), status, fulfilment, customerName, phone, email, address?, note?, subtotal, deliveryFee, total, emailError?, createdAt |
| OrderItem | id, orderId, productId, name, unitPrice, quantity |

Enums:
- `status`: NEW, CONFIRMED, READY, COMPLETED, CANCELLED
- `fulfilment`: DELIVERY, PICKUP

Rules:
- `price`, `subtotal`, `deliveryFee`, `total`, `unitPrice` are integers (smallest unit).
- OrderItem copies name and price so old orders never change.
- Products in orders are hidden (`active = false`), not deleted.
- Index: Product(categoryId, active), Order(status, createdAt).
