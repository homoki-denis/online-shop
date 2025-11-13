# Online Shop Application

A full-stack e-commerce application built with **Spring Boot** backend and **React + TypeScript** frontend. This application allows users to add products and browse them with filtering capabilities.

## 📋 Table of Contents

- [Quick Start Instructions](#quick-start-instructions)
- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Backend](#backend)
- [Frontend](#frontend)
- [Setup & Installation](#setup--installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Features](#features)

---

## ⚡ Quick Start Instructions

Follow these steps to get the application running on your machine:

### Step 1: Prerequisites Check

Make sure you have installed:

- ✅ **MySQL** (v8.0 or higher) - [Download here](https://dev.mysql.com/downloads/mysql/)
- ✅ **Java 17** - [Download here](https://www.oracle.com/java/technologies/downloads/#java17)
- ✅ **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- ✅ **Maven** (optional, usually comes with Java IDEs) - [Download here](https://maven.apache.org/)

### Step 2: Clone/Download the Project

```bash
# If cloning from git
git clone <repository-url>
cd shop-online

# Or navigate to the project folder if already downloaded
cd c:\Users\<your-username>\Desktop\tema-magazin
```

### Step 3: Setup the Database

1. Change the spring.datasource.username and spring.datasource.password=enteryourpassword names
2. Start MySQL server (ensure it's running)
3. Open a terminal and navigate to the project root directory
4. Run the database creation script:

```bash
mysql -u root -p < db_create.sql
```

4. When prompted, enter your MySQL password (default is often `root` or just press Enter)

**What this does:**

- Creates a database named `shopdb`
- Creates a `product` table with all necessary columns
- Sets up UTF-8 encoding for proper Unicode support

### Step 4: Start the Backend (Java Spring Boot)

1. Open a **new terminal** window
2. Navigate to the backend folder:

```bash
cd backend
```

3. Build and run the backend:

```bash
# Option A: Using Maven (recommended)
mvn clean install
mvn spring-boot:run

# Option B: If Maven is not available, use the wrapper
./mvnw spring-boot:run
```

4. Wait until you see: `Started BackendApplication in X.XXX seconds`
5. The backend is now running on `http://localhost:8080`

**Troubleshooting:**

- If you get a "connection refused" error, check that MySQL is running
- If the port 8080 is already in use, update the port in `backend/src/main/resources/application.properties`

### Step 5: Start the Frontend (React + TypeScript)

1. Open a **new terminal** window (keep the backend terminal open)
2. Navigate to the frontend folder:

```bash
cd frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Wait until you see: `VITE v7.x.x ready in XXX ms`
6. The frontend is now running on `http://localhost:5173`

### Step 6: Access the Application

1. Open your web browser
2. Go to: `http://localhost:5173`
3. You should see the **"Online Shop"** interface with:
   - A form to add new products (left side)
   - A section to view and filter products (right side)

### Step 7: Test the Application

1. **Add a Product:**

   - Fill in the form fields (Name is required)
   - Click "Add product"
   - You should see a success message and the form clears

2. **View Products:**

   - Products automatically appear in the right section
   - The page shows all products added to the database

3. **Filter Products:**

   - Enter a product name and click "Apply Filters" to search
   - Or enter min/max price and click "Apply Filters" to filter by price range
   - Click "Apply Filters" with empty fields to see all products again

4. **Delete Products:**
   - Click a product and press the delete button then confirm

### ✅ Congratulations!

Your full-stack application is now running successfully! 🎉

---

## 🎯 Project Overview

This is a simple but functional online shop application where:

- Users can add new products to the inventory
- Users can browse all products
- Users can filter products by name or price range
- Data is persisted in a MySQL database

The application follows a modern client-server architecture with a REST API backend and a responsive React frontend.

---

## 🛠 Technology Stack

### Backend

- **Spring Boot 3.5.7** - Java web framework
- **Java 17** - Programming language
- **Spring Data JPA** - ORM for database operations
- **MySQL 8.0+** - Relational database
- **Lombok** - Reduces boilerplate code
- **Maven** - Build automation tool

### Frontend

- **React 19.2.0** - UI library
- **TypeScript 5.9** - Type-safe JavaScript
- **Vite 7.2** - Fast build tool and dev server
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Axios 1.13** - HTTP client library
- **Lucide React** - Icon library
- **Radix UI** - Unstyled accessible components

---

## 📁 Project Structure

```
tema-magazin/
├── db_create.sql          # Database initialization script
├── backend/               # Spring Boot application
│   ├── pom.xml
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/exampleshop/backend/
│   │   │   │   ├── BackendApplication.java      # Main Spring Boot app
│   │   │   │   ├── controller/
│   │   │   │   │   └── ProductController.java   # REST endpoints
│   │   │   │   ├── model/
│   │   │   │   │   └── Product.java             # JPA entity
│   │   │   │   └── repository/
│   │   │   │       └── ProductRepository.java   # Data access layer
│   │   │   └── resources/
│   │   │       └── application.properties       # Configuration
│   │   └── test/
│   │       └── BackendApplicationTests.java
│   └── target/            # Compiled artifacts
│
└── frontend/              # React + TypeScript application
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── index.html
    ├── src/
    │   ├── App.tsx                    # Main app component
    │   ├── main.tsx                   # Entry point
    │   ├── types.ts                   # TypeScript type definitions
    │   ├── components/
    │   │   ├── NewProduct.tsx         # Add product form
    │   │   ├── Overview.tsx           # Products display & filters
    │   │   ├── OverviewProducts/
    │   │   │   ├── OverviewHeading.tsx
    │   │   │   ├── OverviewProductCard.tsx    # Product card
    │   │   │   └── OverviewProductsList.tsx  # Products list
    │   │   └── UI/                    # Reusable UI components
    │   │       ├── Button.tsx
    │   │       ├── Heading.tsx
    │   │       └── TextInput.tsx
    │   ├── hooks/
    │   │   ├── useProductForm.ts      # Form state management
    │   │   └── useOverviewProducts.ts # Products fetching & filtering
    │   ├── utils/
    │   │   └── productApi.ts          # API client
    │   ├── constants/
    │   │   ├── formFields.ts          # Add product form fields
    │   │   ├── filteredFilds.ts       # Filter fields
    │   │   └── productForm.ts         # Initial product state & API URL
    │   └── assets/
    └── public/
```

---

## 🖥 Backend

### Overview

The backend is a Spring Boot REST API that manages product data. It uses Spring Data JPA with MySQL for data persistence.

### Key Components

#### **Product Model** (`Product.java`)

Represents a product entity with the following fields:

```java
- id: Long (Auto-incremented primary key)
- name: String (Required)
- description: String
- category: String
- subcategory: String
- seller_name: String
- price: Double (Required)
- quantity: Integer (Required)
- createdAt: Timestamp (Auto-generated)
```

#### **ProductRepository** (`ProductRepository.java`)

Spring Data JPA repository with custom query methods:

- `findAll()` - Get all products
- `findByNameContainingIgnoreCase(String name)` - Search products by name (case-insensitive)
- `findByPriceBetween(Double minPrice, Double maxPrice)` - Filter by price range

#### **ProductController** (`ProductController.java`)

REST controller exposed at `/api/products` with endpoints:

**GET** `/api/products`

- Optional parameters:
  - `name` - Filter by product name
  - `minPrice` - Minimum price filter
  - `maxPrice` - Maximum price filter
- Returns: List of products matching criteria

**POST** `/api/products`

- Body: Product object
- Validations:
  - `name` is required
  - `seller_name` defaults to "Unknown" if not provided
  - `price` defaults to 0.0 if not provided
  - `quantity` defaults to 0 if not provided
- Returns: Created product with generated ID

---

#### **DELETE** `/api/products/{id}`

Delete an existing product by its ID.

**Path parameter:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | number | ID of the product to delete |

**Example:**

```bash
curl -X DELETE http://localhost:8080/api/products/1
```

**Responses:**

- `204 No Content` — Product deleted successfully (empty body).
- `404 Not Found` — No product exists with the provided ID.

Note: The frontend includes a basic delete action that calls this endpoint and refreshes the product list on success.

### Configuration (`application.properties`)

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/shopdb
spring.datasource.username=enteryourrootname
spring.datasource.password=enteryourpassword
spring.jpa.hibernate.ddl-auto=none
server.port=8080
```

---

## 🎨 Frontend

### Overview

The frontend is a modern React application built with TypeScript and styled using Tailwind CSS. It provides an intuitive interface for managing products.

### Key Components

#### **App.tsx** - Main Application

- Layout with two-column design
- Left column: Form to add new products
- Right column: Product listing and filtering
- Manages refresh state for real-time updates

#### **NewProduct.tsx** - Add Product Form

- Form for creating new products
- Uses `useProductForm` hook for state management
- Calls `productApi.create()` on submit
- Displays form fields from constants

#### **Overview.tsx** - Products Listing & Filtering

- Displays all products or filtered results
- Filter inputs for:
  - Product name search
  - Price range (min/max)
- "Apply Filters" button to trigger search
- Auto-fetches products when the parent component refreshes

#### **OverviewProductsList.tsx** - Products List Container

- Maps through products array
- Renders `OverviewProductCard` for each product

#### **OverviewProductCard.tsx** - Individual Product Card

- Displays product information:
  - Name, description
  - Category, subcategory
  - Seller, price, quantity
- Styled with Tailwind CSS

#### **UI Components** - Reusable Components

- `Button.tsx` - Customizable button with variants
- `Heading.tsx` - Heading component with different levels
- `TextInput.tsx` - Form input field

### Custom Hooks

#### **useProductForm.ts**

Manages form state for adding new products:

- Tracks product object
- `handleChange()` - Updates product field on input change
- `resetForm()` - Clears form to initial state
- Type coercion for number fields

#### **useOverviewProducts.ts**

Manages product fetching and filtering:

- `products` - Array of fetched products
- `filters` - Object with filter values (name, minPrice, maxPrice)
- `fetchProducts()` - Fetches products with current filters
- `updateFilter()` - Updates a specific filter value

### API Integration (`productApi.ts`)

Axios-based API client:

- `create(product)` - POST request to create a new product
- Base URL: `http://localhost:8080/api/products`

### Type Definitions (`types.ts`)

```typescript
type Product = {
  id?: number;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  seller_name: string;
  price: number;
  quantity: number;
};
```

### Constants

- **formFields.ts** - Defines fields for the add product form
- **filteredFilds.ts** - Defines fields for the filter section
- **productForm.ts** - Initial product state and API endpoints

---

## 🚀 Setup & Installation

### Prerequisites

- **Node.js 16+** (for frontend)
- **Java 17** (for backend)
- **Maven 3.6+** (for backend)
- **MySQL 8.0+** (for database)

### Database Setup

1. Open MySQL and run the SQL script to create the database:

```bash
mysql -u root -p < db_create.sql
```

This will create:

- Database: `shopdb` (UTF-8 encoding)
- Table: `product` with required columns

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Build the project with Maven:

```bash
mvn clean install
```

3. Update `application.properties` if needed (database credentials, port)

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

---

## ▶️ Running the Application

### Start Backend

From the `backend` directory:

```bash
# Using Maven
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

Alternatively, if a JAR is built:

```bash
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Start Frontend

From the `frontend` directory:

```bash
# Development mode
npm run dev
```

The frontend will start on `http://localhost:5173`

### Build Frontend for Production

```bash
npm run build
```

The built files will be in the `frontend/dist` directory.

### Lint Frontend Code

```bash
npm run lint
```

---

## 🔌 API Endpoints

### Base URL

```
http://localhost:8080/api/products
```

### Endpoints

#### **GET** `/api/products`

Retrieve all products or filter by criteria

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `name` | string (optional) | Filter by product name (case-insensitive) |
| `minPrice` | number (optional) | Minimum price filter |
| `maxPrice` | number (optional) | Maximum price filter |

**Examples:**

```bash
# Get all products
GET http://localhost:8080/api/products

# Search by name
GET http://localhost:8080/api/products?name=laptop

# Filter by price range
GET http://localhost:8080/api/products?minPrice=100&maxPrice=500
```

**Response:**

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "description": "High-performance laptop",
    "category": "Electronics",
    "subcategory": "Computers",
    "seller_name": "TechStore",
    "price": 899.99,
    "quantity": 5,
    "createdAt": "2025-11-12T10:30:00"
  }
]
```

#### **POST** `/api/products`

Create a new product

**Request Body:**

```json
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "category": "Electronics",
  "subcategory": "Computers",
  "seller_name": "TechStore",
  "price": 899.99,
  "quantity": 5
}
```

**Validations:**

- `name` is required (throws error if empty)
- `price` defaults to 0.0 if not provided
- `quantity` defaults to 0 if not provided
- `seller_name` defaults to "Unknown" if not provided

**Response:**

```json
{
  "id": 1,
  "name": "Laptop",
  "description": "High-performance laptop",
  "category": "Electronics",
  "subcategory": "Computers",
  "seller_name": "TechStore",
  "price": 899.99,
  "quantity": 5,
  "createdAt": "2025-11-12T10:30:00"
}
```

---

#### **DELETE** `/api/products/{id}`

Delete an existing product by its ID.

**Path parameter:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | number | ID of the product to delete |

**Example:**

```bash
curl -X DELETE http://localhost:8080/api/products/1
```

**Responses:**

- `204 No Content` — Product deleted successfully (empty body).
- `404 Not Found` — No product exists with the provided ID.

Note: The frontend includes a basic delete action that calls this endpoint and refreshes the product list on success.

---

## ✨ Features

### Current Features

✅ Add new products with detailed information
✅ View all products in the database
✅ Filter products by name (case-insensitive search)
✅ Filter products by price range
✅ Real-time UI updates after adding products
✅ Responsive design (mobile-friendly)
✅ Form validation on the backend
✅ Type-safe TypeScript frontend
✅ Product delete functionality

### Possible Future Enhancements

- [ ] User authentication and authorization
- [ ] Product reviews and ratings
- [ ] Shopping cart and checkout
- [ ] Order management system
- [ ] Admin dashboard
- [ ] Product images/gallery
- [ ] Inventory management
- [ ] Email notifications
- [ ] Payment gateway integration

---

## 📝 Notes

- **CORS Configuration**: The backend allows requests from `http://localhost:5173` (frontend dev server)
- **Database Encoding**: Uses UTF-8 MB4 for full Unicode support
- **Auto-increment**: Product IDs are auto-generated by the database
- **Timestamps**: Created timestamps are automatically set by the database

---

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

## 📄 License

This project is provided as-is for educational purposes.

---

**Last Updated:** November 13, 2025
