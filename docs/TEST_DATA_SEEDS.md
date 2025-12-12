# Test Data Seeds Documentation

## Document Information

| **Project Name**    |                          |
|---------------------|--------------------------|
| **Version**         | 1.0                      |
| **Date**            | [Date]                   |
| **Prepared By**     | [QA Engineer Name]       |
| **Last Updated**    | [Date]                   |

---

## Purpose

This document provides comprehensive documentation for test data seeds, including datasets, fixtures, and data generation strategies used across different testing environments. It ensures consistent, reliable, and maintainable test data management.

---

## Test Data Strategy

### Principles

1. **Isolation**: Each test uses independent data to avoid interference
2. **Repeatability**: Tests produce same results on every execution
3. **Realism**: Data resembles production patterns
4. **Security**: No real PII or sensitive data in test environments
5. **Maintainability**: Centralized seed management

### Data Refresh Strategy

- **Before Each Test Suite**: Full database reset + seed load
- **After Each Test**: Cleanup of test-created data
- **Daily**: Automated seed regeneration from templates
- **On Demand**: Manual seed refresh via scripts

---

## Test Environments

| **Environment** | **Data Source** | **Refresh Frequency** | **Data Size** |
|-----------------|-----------------|----------------------|---------------|
| Local Dev       | Minimal seed    | On demand            | ~100 records  |
| CI/CD           | Fresh seed      | Every pipeline run   | ~500 records  |
| UAT             | Production-like | Weekly               | ~10K records  |
| Staging         | Anonymized prod | Daily                | ~50K records  |
| Performance     | Large dataset   | Before load tests    | ~1M records   |

---

## Seed Data Structure

### Core Entities

#### 1. Users Seed

**File**: `seeds/users.json`

```json
{
  "users": [
    {
      "id": "user-001",
      "email": "admin@testmail.com",
      "password": "Test@1234",
      "firstName": "Admin",
      "lastName": "User",
      "role": "ADMIN",
      "status": "ACTIVE",
      "createdAt": "2024-01-01T00:00:00Z",
      "emailVerified": true
    },
    {
      "id": "user-002",
      "email": "customer@testmail.com",
      "password": "Test@1234",
      "firstName": "John",
      "lastName": "Doe",
      "role": "CUSTOMER",
      "status": "ACTIVE",
      "createdAt": "2024-01-15T00:00:00Z",
      "emailVerified": true
    },
    {
      "id": "user-003",
      "email": "inactive@testmail.com",
      "password": "Test@1234",
      "firstName": "Jane",
      "lastName": "Smith",
      "role": "CUSTOMER",
      "status": "INACTIVE",
      "createdAt": "2024-02-01T00:00:00Z",
      "emailVerified": false
    }
  ]
}
```

**Purpose**: Baseline users for authentication and authorization testing

**Usage**:

```typescript
import users from './seeds/users.json';
const adminUser = users.users.find(u => u.role === 'ADMIN');
```

---

#### 2. Products Seed

**File**: `seeds/products.json`

```json
{
  "products": [
    {
      "id": "prod-001",
      "name": "Laptop Dell XPS 15",
      "sku": "DELL-XPS-15-001",
      "category": "Electronics",
      "price": 1299.99,
      "stock": 50,
      "description": "High-performance laptop",
      "isActive": true,
      "tags": ["laptop", "electronics", "dell"]
    },
    {
      "id": "prod-002",
      "name": "Wireless Mouse Logitech",
      "sku": "LOG-MX-001",
      "category": "Accessories",
      "price": 29.99,
      "stock": 200,
      "description": "Ergonomic wireless mouse",
      "isActive": true,
      "tags": ["mouse", "accessories", "logitech"]
    },
    {
      "id": "prod-003",
      "name": "Out of Stock Item",
      "sku": "OUT-STOCK-001",
      "category": "Test",
      "price": 99.99,
      "stock": 0,
      "description": "Item for stock testing",
      "isActive": true,
      "tags": ["test", "out-of-stock"]
    }
  ]
}
```

**Purpose**: Product catalog for e-commerce testing

---

#### 3. Orders Seed

**File**: `seeds/orders.json`

```json
{
  "orders": [
    {
      "id": "order-001",
      "userId": "user-002",
      "orderNumber": "ORD-2024-001",
      "status": "DELIVERED",
      "totalAmount": 1329.98,
      "items": [
        {
          "productId": "prod-001",
          "quantity": 1,
          "unitPrice": 1299.99,
          "subtotal": 1299.99
        },
        {
          "productId": "prod-002",
          "quantity": 1,
          "unitPrice": 29.99,
          "subtotal": 29.99
        }
      ],
      "shippingAddress": {
        "street": "123 Main St",
        "city": "San Francisco",
        "state": "CA",
        "zipCode": "94102",
        "country": "USA"
      },
      "createdAt": "2024-03-01T10:00:00Z",
      "deliveredAt": "2024-03-05T14:30:00Z"
    },
    {
      "id": "order-002",
      "userId": "user-002",
      "orderNumber": "ORD-2024-002",
      "status": "PENDING",
      "totalAmount": 29.99,
      "items": [
        {
          "productId": "prod-002",
          "quantity": 1,
          "unitPrice": 29.99,
          "subtotal": 29.99
        }
      ],
      "shippingAddress": {
        "street": "123 Main St",
        "city": "San Francisco",
        "state": "CA",
        "zipCode": "94102",
        "country": "USA"
      },
      "createdAt": "2024-03-10T09:00:00Z"
    }
  ]
}
```

**Purpose**: Order history and status testing

---

### Fixture Files

#### API Responses

**File**: `fixtures/api/auth-response.json`

```json
{
  "success": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh-token-example",
    "user": {
      "id": "user-001",
      "email": "admin@testmail.com",
      "role": "ADMIN"
    },
    "expiresIn": 3600
  },
  "invalidCredentials": {
    "error": "INVALID_CREDENTIALS",
    "message": "Email or password is incorrect",
    "statusCode": 401
  },
  "accountLocked": {
    "error": "ACCOUNT_LOCKED",
    "message": "Account has been locked due to multiple failed login attempts",
    "statusCode": 403,
    "lockedUntil": "2024-03-15T12:00:00Z"
  }
}
```

---

#### Mock Server Data

**File**: `fixtures/mocks/payment-gateway.json`

```json
{
  "successfulPayment": {
    "transactionId": "TXN-123456789",
    "status": "SUCCESS",
    "amount": 1329.98,
    "currency": "USD",
    "paymentMethod": "CREDIT_CARD",
    "last4Digits": "4242",
    "timestamp": "2024-03-15T10:30:00Z"
  },
  "failedPayment": {
    "transactionId": "TXN-987654321",
    "status": "FAILED",
    "errorCode": "INSUFFICIENT_FUNDS",
    "errorMessage": "Card declined due to insufficient funds",
    "timestamp": "2024-03-15T10:35:00Z"
  },
  "pendingPayment": {
    "transactionId": "TXN-555666777",
    "status": "PENDING",
    "message": "Payment is being processed",
    "timestamp": "2024-03-15T10:40:00Z"
  }
}
```

---

## Seed Loading Scripts

### Database Seeder (SQL)

**File**: `scripts/seed-database.sql`

```sql
-- Clear existing data
TRUNCATE TABLE orders CASCADE;
TRUNCATE TABLE products CASCADE;
TRUNCATE TABLE users CASCADE;

-- Seed Users
INSERT INTO users (id, email, password_hash, first_name, last_name, role, status, email_verified, created_at)
VALUES 
  ('user-001', 'admin@testmail.com', '$2b$10$hashed...', 'Admin', 'User', 'ADMIN', 'ACTIVE', true, '2024-01-01'),
  ('user-002', 'customer@testmail.com', '$2b$10$hashed...', 'John', 'Doe', 'CUSTOMER', 'ACTIVE', true, '2024-01-15'),
  ('user-003', 'inactive@testmail.com', '$2b$10$hashed...', 'Jane', 'Smith', 'CUSTOMER', 'INACTIVE', false, '2024-02-01');

-- Seed Products
INSERT INTO products (id, name, sku, category, price, stock, description, is_active, tags)
VALUES 
  ('prod-001', 'Laptop Dell XPS 15', 'DELL-XPS-15-001', 'Electronics', 1299.99, 50, 'High-performance laptop', true, '{"laptop","electronics","dell"}'),
  ('prod-002', 'Wireless Mouse Logitech', 'LOG-MX-001', 'Accessories', 29.99, 200, 'Ergonomic wireless mouse', true, '{"mouse","accessories","logitech"}'),
  ('prod-003', 'Out of Stock Item', 'OUT-STOCK-001', 'Test', 99.99, 0, 'Item for stock testing', true, '{"test","out-of-stock"}');

-- Seed Orders
INSERT INTO orders (id, user_id, order_number, status, total_amount, shipping_address, created_at, delivered_at)
VALUES 
  ('order-001', 'user-002', 'ORD-2024-001', 'DELIVERED', 1329.98, '{"street":"123 Main St","city":"San Francisco","state":"CA","zipCode":"94102","country":"USA"}', '2024-03-01 10:00:00', '2024-03-05 14:30:00'),
  ('order-002', 'user-002', 'ORD-2024-002', 'PENDING', 29.99, '{"street":"123 Main St","city":"San Francisco","state":"CA","zipCode":"94102","country":"USA"}', '2024-03-10 09:00:00', NULL);
```

---

### TypeScript Seeder

**File**: `scripts/seed-database.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import users from '../seeds/users.json';
import products from '../seeds/products.json';
import orders from '../seeds/orders.json';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Clear existing data
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  console.log('Cleared existing data');

  // Seed users
  for (const user of users.users) {
    await prisma.user.create({ data: user });
  }
  console.log(`Seeded ${users.users.length} users`);

  // Seed products
  for (const product of products.products) {
    await prisma.product.create({ data: product });
  }
  console.log(`Seeded ${products.products.length} products`);

  // Seed orders
  for (const order of orders.orders) {
    await prisma.order.create({ data: order });
  }
  console.log(`Seeded ${orders.orders.length} orders`);

  console.log('Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

---

### Playwright Test Fixtures

**File**: `tests/fixtures/test-data.ts`

```typescript
import { test as base } from '@playwright/test';
import users from '../seeds/users.json';

// Extend Playwright test with custom fixtures
export const test = base.extend({
  adminUser: async ({}, use) => {
    const admin = users.users.find(u => u.role === 'ADMIN');
    await use(admin);
  },
  
  customerUser: async ({}, use) => {
    const customer = users.users.find(u => u.role === 'CUSTOMER');
    await use(customer);
  },

  authenticatedPage: async ({ page, customerUser }, use) => {
    // Login before test
    await page.goto('/login');
    await page.fill('[name="email"]', customerUser.email);
    await page.fill('[name="password"]', customerUser.password);
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    await use(page);
    
    // Logout after test
    await page.click('[data-testid="logout"]');
  }
});

export { expect } from '@playwright/test';
```

**Usage**:

```typescript
import { test, expect } from './fixtures/test-data';

test('customer can view orders', async ({ authenticatedPage, customerUser }) => {
  await authenticatedPage.goto('/orders');
  await expect(authenticatedPage.locator('.order-item')).toHaveCount(2);
});
```

---

## Data Generation Scripts

### Faker-based Generator

**File**: `scripts/generate-test-data.ts`

```typescript
import { faker } from '@faker-js/faker';
import fs from 'fs';

function generateUsers(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: `user-${String(i + 1).padStart(3, '0')}`,
    email: faker.internet.email(),
    password: 'Test@1234',
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    role: faker.helpers.arrayElement(['ADMIN', 'CUSTOMER', 'GUEST']),
    status: faker.helpers.arrayElement(['ACTIVE', 'INACTIVE', 'SUSPENDED']),
    createdAt: faker.date.past().toISOString(),
    emailVerified: faker.datatype.boolean()
  }));
}

function generateProducts(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: `prod-${String(i + 1).padStart(3, '0')}`,
    name: faker.commerce.productName(),
    sku: faker.string.alphanumeric(10).toUpperCase(),
    category: faker.commerce.department(),
    price: parseFloat(faker.commerce.price()),
    stock: faker.number.int({ min: 0, max: 500 }),
    description: faker.commerce.productDescription(),
    isActive: true,
    tags: [faker.commerce.productAdjective(), faker.commerce.productMaterial()]
  }));
}

// Generate and save
const users = generateUsers(100);
const products = generateProducts(50);

fs.writeFileSync('seeds/generated-users.json', JSON.stringify({ users }, null, 2));
fs.writeFileSync('seeds/generated-products.json', JSON.stringify({ products }, null, 2));

console.log('Generated test data files');
```

---

## Excel to JSON Converter

**File**: `scripts/excel-to-json.ts`

```typescript
import * as XLSX from 'xlsx';
import fs from 'fs';

/**
 * Converts Excel seed files to JSON
 * Usage: npm run convert-seeds -- path/to/excel.xlsx
 */

function excelToJson(excelFilePath: string, outputPath: string) {
  const workbook = XLSX.readFile(excelFilePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  // Convert to JSON
  const jsonData = XLSX.utils.sheet_to_json(worksheet);
  
  // Transform data (example: normalize field names)
  const transformedData = jsonData.map((row: any) => ({
    id: row.ID || row.id,
    email: row.Email || row.email,
    firstName: row['First Name'] || row.firstName,
    lastName: row['Last Name'] || row.lastName,
    role: row.Role || row.role,
    status: row.Status || row.status
  }));
  
  // Save to JSON
  fs.writeFileSync(
    outputPath,
    JSON.stringify({ users: transformedData }, null, 2)
  );
  
  console.log(`Converted ${excelFilePath} -> ${outputPath}`);
  console.log(`   Records: ${transformedData.length}`);
}

// CLI execution
const inputFile = process.argv[2];
const outputFile = process.argv[3] || 'seeds/converted-data.json';

if (!inputFile) {
  console.error('Usage: npm run convert-seeds -- input.xlsx [output.json]');
  process.exit(1);
}

excelToJson(inputFile, outputFile);
```

---

## Best Practices

### 1. Naming Conventions

- **IDs**: Use descriptive prefixes (e.g., `user-001`, `prod-001`, `order-001`)
- **Files**: Kebab-case (e.g., `test-users.json`, `payment-fixtures.json`)
- **Variables**: camelCase in code, snake_case in database

### 2. Data Versioning

- Version seed files alongside code
- Tag seed data versions (e.g., `seeds-v1.2.0`)
- Document breaking changes in seed structure

### 3. Sensitive Data

- Do not use real customer data
- Do not use real payment information
- Use faker for realistic but fake data
- Anonymize production data if used

### 4. Maintenance

- Review and update seeds quarterly
- Remove obsolete test data
- Keep seeds minimal but comprehensive
- Document special test cases

---

## CI/CD Integration

### Pipeline Seed Loading

```yaml
# .github/workflows/test.yml
steps:
  - name: Setup Database
    run: docker-compose up -d postgres

  - name: Run Migrations
    run: npm run db:migrate

  - name: Load Test Seeds
    run: npm run db:seed

  - name: Run Tests
    run: npm test
```

---

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Duplicate key errors | Ensure IDs are unique; clear database before seeding |
| Foreign key violations | Seed in correct order (users → products → orders) |
| JSON parsing errors | Validate JSON syntax using linter |
| Large seed files slow | Split into smaller files or use database dumps |

---

## Appendix: Seed File Index

| File | Entity | Records | Purpose |
|------|--------|---------|---------|
| `seeds/users.json` | Users | 3 | Core auth testing |
| `seeds/products.json` | Products | 3 | Product catalog |
| `seeds/orders.json` | Orders | 2 | Order processing |
| `fixtures/api/auth-response.json` | API Mock | - | Auth endpoint mocking |
| `fixtures/mocks/payment-gateway.json` | API Mock | - | Payment testing |

---

**Document Owner**: [QA Engineer Name]  
**Last Updated**: [Date]  
**Next Review**: [Date + 3 months]
