# Shopery

A full-stack e-commerce web application built with Next.js, TypeScript, and Supabase. Shopery provides a complete shopping experience, including product discovery, user authentication, shopping cart, wishlist, checkout, and order management.

## Features

- **Authentication:** User registration, login, logout, and password reset.
- **Product Catalog:** Browse products with search, filtering, sorting, and pagination.
- **Product Details:** Dedicated product pages and quick view functionality.
- **Shopping Cart:** Add, remove, and update product quantities.
- **Wishlist:** Save and manage favorite products.
- **Checkout:** Place orders with address information and simulated payment processing.
- **Order Management:** View order history and detailed order information.
- **User Profile:** Manage account information and profile settings.
- **Inventory Management:** Update product stock when orders are placed.
- **Error Handling:** Centralized error handling across services and server actions.

## Tech Stack

**Frontend**
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

**Backend & Data Management**
- Supabase (Authentication and PostgreSQL Database)
- TanStack Query
- Axios

**Forms, Validation & UI**
- React Hook Form
- Zod
- shadcn/ui
- Embla Carousel
- Lucide React

## Getting Started

### Prerequisites

- Node.js
- pnpm
- A Supabase project

### Installation

Clone the repository:

```bash
git clone https://github.com/FireTabb/Shopery.git
```

Navigate to the project directory:

```bash
cd Shopery
```

Install dependencies:

```bash
pnpm install
```

### Environment Variables

Create a `.env.local` file in the root directory and configure your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Make sure your Supabase project is configured with the required database tables and security policies.

### Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |

## Notes

- Payment processing is simulated; no real payment gateway is integrated.
- This project was developed as a portfolio project to demonstrate frontend and full-stack web development skills.