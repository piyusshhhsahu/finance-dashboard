# Finance Dashboard

A modern, responsive personal finance dashboard built with React, Tailwind CSS, Recharts, Context API, and LocalStorage.

![Dashboard Preview](placeholder_overview.png)
*(Note: Replace placeholder with actual screenshot of your overview page)*

## Features

1. **Dashboard Overview**
   - High-level summary of total balance, income, and expenses.
   - Interactive charts using `recharts` for visual balance trends and spending breakdowns.

2. **Transactions Management**
   - View a detailed list of transactions.
   - Sort columns by Date or Amount.
   - Search by transaction description.
   - Filter by Income/Expense type and Category.
   - Edit, delete, and add new transactions via Context API.
   - Real-time updates stored persistently in **LocalStorage**.

3. **Financial Insights**
   - AI-driven dynamic insights showing your highest spending category.
   - Spend ratio analytics and automatic budget warnings.

4. **Role-Based Simulation**
   - **Viewer:** Read-only access to transactions; UI automatically hides destructive buttons.
   - **Admin:** Full access to Add, Edit, and Delete transactions via the Dashboard toolbar.

5. **Modern & Responsive UI**
   - Fully optimized for desktop, tablet, and mobile devices with collapsible navigation.
   - Integrated **Dark Mode** support for a sleek, premium look.
   - Micro-animations and hover transitions for optimal user experience.

## Tech Stack

- **Framework**: [React](https://react.dev/) (via [Vite](https://vitejs.dev/))
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React `Context` + LocalStorage
- **Utilities**: `clsx`, `tailwind-merge`, `date-fns`

## Folder Structure

```
finance-dashboard/
├── src/
│   ├── components/      # Reusable UI components (Modals, Cards)
│   ├── context/         # Centralized React Context (FinanceContext)
│   ├── data/            # Local mock data sets
│   ├── layout/          # Structural wrappers (Navbar, Sidebar, DashboardLayout)
│   ├── pages/           # High-level section views
│   ├── utils/           # Helper and formatting utilities
│   ├── App.jsx          # Root rendering application
│   └── index.css        # Tailwind directives and CSS variables
├── tailwind.config.js   # Tailwind theme configurations
└── package.json         # Project dependencies
```

## Setup & Running Locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`.
