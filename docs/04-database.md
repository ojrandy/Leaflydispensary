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

## Added for v1.5 (migration 0002_catalogue_fields)

| Model | Change |
|---|---|
| ProductImage | add sourceName? (original file name) |
| Product | add sku (unique, optional for existing rows), brand?, strainType, unit?, effects[], flavours[], salePrice?, imageFiles[] |
| OrderStatusEvent (Should) | new: id, orderId, status, createdAt |

- `strainType`: INDICA, SATIVA, HYBRID, NONE.
- `salePrice` is an integer below `price`. When set, the server charges it.
- `imageFiles` holds the file names from the CSV, so a later image upload can be matched.
- One price and unit per product. Weight variants are not designed until the client's export is seen.
