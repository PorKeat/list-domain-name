# PES EXPO Domain Search

A modern, highly-optimized, and aesthetically premium domain name search application built with Next.js and integrated securely with the Name.com v4 API. 

This application provides real-time domain availability and pricing checks across 25 of the most popular Top-Level Domains (TLDs) with a sleek, minimalist UI featuring seamless dark/light mode integration.

---

## ✨ Features

- **Real-Time Live Search**: Instantly checks domain availability via a 500ms debounced auto-search—no submit buttons required.
- **Massive TLD Support**: Simultaneously queries 25 popular extensions (including `.com`, `.net`, `.ai`, `.app`, `.io`, and more).
- **Premium UI/UX**: Built with a sleek, minimalist glassmorphism aesthetic, custom headless dropdowns, and highly-responsive layouts.
- **Advanced Filtering & Sorting**: Filter results by availability, adjust display limits dynamically, and sort by price or alphabetical order.
- **Secure API Proxy Architecture**: Securely routes all Name.com API calls through a Next.js serverless backend, ensuring API tokens and credentials are never exposed to the public browser.
- **Tailwind CSS v4**: Utilizes the latest iteration of Tailwind for lightning-fast styling with proper OS-level and toggle-level dark mode support.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Theme Management**: `next-themes`
- **Domain API Backend**: [Name.com v4 API](https://www.name.com/api-docs)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- npm, pnpm, or yarn

You will also need an active Name.com account with an API token. 

### 1. Clone & Install

Clone the repository and install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root of your project directory and add your Name.com credentials:

```env
NAMECOM_USERNAME="your-namecom-username"
NAMECOM_TOKEN="your-namecom-api-token"
NAMECOM_PRODUCTION="true" # Set to "true" for live pricing, or "false" to use the dev/test environment
```

> **Important Security Note regarding Name.com API:** 
> Name.com requires your API Token to be strictly whitelisted to specific IP addresses. When running locally, you must whitelist your personal IP address in the Name.com dashboard. When deploying to production (e.g., Vercel), you must update the whitelist to include the static IP addresses of your hosting provider, as the API requests originate from your backend server. Furthermore, Name.com API access is disabled if your account has Two-Factor Authentication (2FA) enabled.

### 3. Run the Development Server

Start the application locally:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🏗️ Project Structure

```
├── public/                 # Static assets (Logos)
├── src/
│   ├── app/
│   │   ├── api/            # Next.js Serverless Route Handlers (API Proxy)
│   │   ├── globals.css     # Global CSS and Tailwind directives
│   │   ├── layout.tsx      # Root layout and ThemeProvider wrapper
│   │   └── page.tsx        # Main search page layout
│   ├── components/         # Reusable UI Components
│   │   ├── CustomSelect.tsx# Headless styling for dropdown menus
│   │   ├── DomainCard.tsx  # Results display card
│   │   ├── DomainList.tsx  # Search logic, filtering, and API consumption
│   │   ├── DomainSearch.tsx# Debounced search bar input
│   │   ├── Header.tsx      # Navigation and Logo
│   │   └── ThemeToggle.tsx # Light/Dark mode switcher
│   └── lib/                # Utility functions
```

---

## 🔒 Security Architecture

This application utilizes the **BFF (Backend For Frontend)** proxy pattern.
The browser (`DomainList.tsx`) never speaks directly to Name.com. Instead, the browser makes a local request to `/api/domains?query=domain`. The Next.js backend (`route.ts`) safely retrieves the environment variables (`NAMECOM_USERNAME`, `NAMECOM_TOKEN`) from the server environment, constructs the Basic Auth header, queries the Name.com API, and sanitizes the response back to the client. This ensures zero credential leakage.

---

## 🌐 Deployment

The easiest way to deploy this Next.js application is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js).

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Ensure you add `NAMECOM_USERNAME`, `NAMECOM_TOKEN`, and `NAMECOM_PRODUCTION` to your Vercel Environment Variables settings.
4. **Important**: You must whitelist Vercel's outbound IP addresses in your Name.com API Token settings for the deployed app to successfully fetch domains.

---

*Designed and engineered for PES EXPO.*
