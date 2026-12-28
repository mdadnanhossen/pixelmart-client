# PixelMart — Digital Product Marketplace

A modern digital marketplace where users can discover, purchase, and sell digital products through a clean and user-friendly platform.

## 🌐 Live Demo

**Live Website:** https://pixelmart-client-flame-three.vercel.app/

**Backend API:** https://pixelmart-server-nine.vercel.app/

## ✨ Features

- Modern and responsive user interface.
- User authentication and registration.
- Google OAuth authentication.
- Role-based access for Buyers, Sellers, and Admins.
- Browse and explore digital products.
- Product search and category filtering.
- Product details and preview images.
- Shopping cart management.
- Seller application and store management.
- Product creation and management for sellers.
- Admin dashboard and management interface.
- Checkout and payment integration architecture.
- Order success page.
- Responsive layouts for desktop, tablet, and mobile devices.

## 🛠️ Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Authentication:** Better Auth
- **Notifications:** Sonner
- **Deployment:** Vercel

## 📁 Project Structure

```text
pixelmart-client/
├── public/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── seller/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── login/
│   │   └── register/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── services/
├── .env.local
├── next.config.ts
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
cd pixelmart-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production, use your deployed backend URL:

```env
NEXT_PUBLIC_API_URL=https://pixelmart-server-nine.vercel.app
```

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Build for production

```bash
npm run build
```

## 🔐 Authentication

PixelMart uses Better Auth for authentication.

Supported authentication methods:

- Email and password.
- Google OAuth.

The platform implements role-based access for Buyers, Sellers, and Admins.

## 🚀 Deployment

The frontend is deployed on Vercel.

Production URL:

https://pixelmart-client-flame-three.vercel.app/

Configure the `NEXT_PUBLIC_API_URL` environment variable in Vercel before building the production deployment.

## 🔗 Backend Integration

The frontend communicates with the PixelMart Express API.

API Base URL:

```text
https://pixelmart-server-nine.vercel.app
```

API routes are organized under:

```text
/api/v1
```

Authentication endpoints are provided through:

```text
/api/auth
```

## 👨‍💻 Author

**Md Adnan Hossen**

- GitHub: https://github.com/mdadnanhossen
- LinkedIn: https://www.linkedin.com/in/adnan35/

---

<p align="center">
  Built with ❤️ for the digital creator community.
</p>