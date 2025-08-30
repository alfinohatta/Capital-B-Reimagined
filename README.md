# Capital B Reimagined

This is a Next.js project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Overview

This project is a modern, vibrant, and fully responsive website for Capital B Reimagined, a fictional Bitcoin Treasury Company. It is built with a professional tech stack and features a clean, component-based architecture.

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src
│   ├── app
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout for the application
│   │   └── page.tsx        # The main entry point for the homepage
│   ├── components
│   │   ├── layout          # Layout components (Header, Footer, Section)
│   │   ├── sections        # Components for each section of the homepage
│   │   └── ui              # Reusable UI components from ShadCN
│   └── lib
│       └── utils.ts        # Utility functions, like cn for classnames
├── public                  # Static assets (images, fonts, etc.)
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

## Tech Stack

This project is built with the following technologies:

- **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/) for a set of pre-built, accessible, and customizable React components
- **Icons**: [Lucide React](https://lucide.dev/) for a clean and consistent icon set
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Getting Started

To run the project locally, follow these steps:

### 1. Install Dependencies

First, you'll need to install the project dependencies using `npm`:

```bash
npm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the development server, usually on [http://localhost:9002](http://localhost:9002). Open this URL in your browser to see the application.

The page will auto-update as you edit the code.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Lints the code to catch errors and enforce code style.
