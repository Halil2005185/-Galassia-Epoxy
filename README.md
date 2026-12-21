# Galassia Epoxy Design

A full-stack, multilingual showcase website for **Galassia Epoxy Design**, a workshop that makes handmade epoxy resin and hardwood furniture.

The project has three separate applications:

- **Customer website**: a server-rendered, SEO-optimized catalog in Turkish, English and Arabic (with full right-to-left support).
- **REST API**: authentication, product and category management, and image uploads to cloud storage.
- **Admin dashboard**: a private panel where the owner manages the catalog without touching code.

The site works like a private commission gallery, not an online store. There is no cart and no price list. Every product page leads to a WhatsApp conversation with the workshop.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Cloudflare R2](https://img.shields.io/badge/Cloudflare-R2-F38020?logo=cloudflare&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)

---

## Screenshots

| Home page (English) | Home page (Arabic, RTL) |
|---|---|
| ![Home page in English](docs/screenshots/home-en.png) | ![Home page in Arabic with right-to-left layout](docs/screenshots/home-ar.png) |

| Product catalog with collection filters | Product page |
|---|---|
| ![Product catalog with search and collection tabs](docs/screenshots/products-en.png) | ![Product page with WhatsApp inquiry buttons](docs/screenshots/product-detail-en.png) |

| Product page (Arabic, RTL) | Collections |
|---|---|
| ![Product page in Arabic](docs/screenshots/product-detail-ar.png) | ![Collections page](docs/screenshots/categories-en.png) |

| Pieces in a collection | Admin dashboard login |
|---|---|
| ![Products inside the Wall Art & Geodes collection](docs/screenshots/category-detail-en.png) | ![Admin dashboard login screen](docs/screenshots/admin-login.png) |

<p align="center">
  <img src="docs/screenshots/home-mobile.png" alt="Home page on a mobile screen, in Turkish" width="280" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/products-mobile.png" alt="Product catalog on a mobile screen, in Turkish" width="280" />
  <br/>
  <em>Responsive mobile layout (Turkish, the default language)</em>
</p>

---

## Key features

### Customer website
- **Three languages, one codebase**: Turkish (default), English and Arabic, with locale-prefixed routes (`/tr`, `/en`, `/ar`). Arabic uses a full **RTL layout** and dedicated Arabic fonts (Amiri, Cairo).
- **Automatic language detection**: from a saved cookie or the browser's `Accept-Language` header, handled in Next.js middleware.
- **Live catalog**: products and categories are loaded from the API and rendered on the server.
- **Demo mode**: a built-in catalog of 47 products in all three languages (`frontend/lib/demo/catalog.ts`). The site uses it automatically when the API can't be reached, or always when `DEMO_MODE=true`. This means the site can be deployed and browsed without a database.
- **Client-side search and filtering** by collection on the products page.
- **WhatsApp-first contact flow**: each product has a pre-filled WhatsApp message that includes a link to that product.
- **SEO**:
  - per-page metadata
  - `hreflang` alternates and canonical URLs for every language
  - a dynamic `sitemap.xml` that includes every product
  - `robots.txt`
  - Open Graph tags, including generated Open Graph images
- **Editorial design system**: a parchment, charcoal and brass palette, with Playfair Display headings, Plus Jakarta Sans body text and sharp corners.
- **Optimized images**: served through `next/image` from Cloudflare R2, with long-lived caching.

### Admin dashboard
- Secure login with automatic, silent session refresh.
- Overview page with product and category counts and the API connection status.
- Create, edit and delete **products** and **categories**.
- Every name and description is entered in all three languages (AR / EN / TR).
- **Drag-and-drop image uploader** (up to 5 images per product) with previews.
- Automatic URL-slug generation.
- The interface is fully in Arabic. Error messages from the API are translated into Arabic before they are shown.

### Backend API
- RESTful API for products, categories and authentication.
- **JWT authentication with access and refresh tokens**:
  - Short-lived access token (15 minutes).
  - Refresh token stored in an **HttpOnly cookie** and replaced with a new one on every use.
  - Logout invalidates every active session at once, using a token-version counter on the admin account.
- **Image uploads** with Multer, stored on **Cloudflare R2** (S3-compatible) through the AWS SDK. Old images are deleted from storage when a product is updated or removed.
- Request validation with **Joi** and schema validation with **Mongoose**.
- One central error handler that maps database errors (invalid ID, duplicate key, validation) to clear HTTP responses.

---

## Tech stack

| Layer | Technologies |
|---|---|
| **Frontend (customer site)** | Next.js 16 (App Router, React Server Components), React 19, TypeScript, Tailwind CSS v4, i18next / react-i18next, Axios |
| **Admin dashboard** | React 19, Vite 8, TypeScript, Tailwind CSS v4, Axios (interceptors for automatic token refresh) |
| **Backend** | Node.js, Express 5, TypeScript (ES modules), tsx |
| **Database** | MongoDB Atlas with Mongoose 9 |
| **Authentication** | JSON Web Tokens (jsonwebtoken), bcrypt, cookie-parser |
| **File storage** | Cloudflare R2 through the AWS S3 SDK (`@aws-sdk/client-s3`), Multer |
| **Validation** | Joi, Mongoose schema validation |
| **Security** | Helmet, CORS allowlist, express-rate-limit |
| **Testing** | Playwright end-to-end tests (9 test suites, about 60 tests) |
| **Code quality** | ESLint, strict TypeScript |

---

## Architecture

```
┌──────────────────────┐        ┌──────────────────────┐
│   Customer website   │        │   Admin dashboard    │
│  Next.js (SSR / SEO) │        │   React + Vite SPA   │
└──────────┬───────────┘        └──────────┬───────────┘
           │  public GET requests          │  JWT-protected CRUD
           └──────────────┬────────────────┘
                          ▼
              ┌───────────────────────┐
              │   REST API (Express)  │
              └─────┬───────────┬─────┘
                    ▼           ▼
           ┌──────────────┐ ┌──────────────────┐
           │ MongoDB Atlas│ │  Cloudflare R2   │
           │  (Mongoose)  │ │ (product images) │
           └──────────────┘ └──────────────────┘
```

The three applications are deployed separately and talk to each other only through the API.

### Project structure

```
galassia-epoxy/
├── frontend/              # Customer website (Next.js)
│   ├── app/[locale]/      # Localized routes: home, products, categories, about, contact
│   ├── components/        # Header, Footer, ProductsBrowser, ProductImage...
│   ├── lib/               # API client, i18n, SEO helpers
│   ├── locales/{ar,en,tr} # Translation files
│   ├── proxy.ts           # Locale detection and redirect middleware
│   └── tests/             # Playwright E2E tests
├── backend/               # REST API (Express)
│   └── src/
│       ├── config/        # MongoDB connection, Cloudflare R2 client
│       ├── controllers/   # Auth, products, categories
│       ├── middleware/    # Auth guard, rate limiting, uploads, error handler
│       ├── model/         # Mongoose models + Joi validation
│       ├── routes/        # Route definitions
│       └── scripts/       # Admin account seeding and update
├── Admin/                 # Admin dashboard (React + Vite)
│   └── src/
│       ├── api/           # Axios client with refresh-token interceptor
│       ├── components/    # ImagePicker, LocalizedTextInput
│       └── pages/         # Login, Dashboard, Products, Categories
└── docs/screenshots/      # README images
```

---

## API overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public (rate-limited) | Admin login |
| `POST` | `/api/auth/refresh` | Refresh cookie | Get a new access token |
| `POST` | `/api/auth/logout` | Public | End all of the admin's sessions |
| `GET` | `/api/auth/me` | Admin | Return the logged-in admin |
| `GET` | `/api/products?page=&limit=` | Public | Paginated product list |
| `GET` | `/api/products/slug/:slug` | Public | One product by slug |
| `POST` | `/api/products/add-product` | Admin | Create a product (multipart, up to 5 images) |
| `PUT` | `/api/products/update-product/:id` | Admin | Update a product and its images |
| `DELETE` | `/api/products/delete-product/:id` | Admin | Delete a product and its images |
| `GET` | `/api/categories` | Public | All categories |
| `GET` | `/api/categories/slug/:slug` | Public | One category by slug |
| `POST` | `/api/categories/add-category` | Admin | Create a category |
| `PUT` | `/api/categories/update-category/:id` | Admin | Update a category |
| `DELETE` | `/api/categories/delete-category/:id` | Admin | Delete a category |

---

## Security

- Passwords are hashed with **bcrypt**. Login returns the same error whether the email or the password is wrong, so attackers cannot find out which emails exist.
- The JWT signing algorithm is fixed to HS256, which blocks algorithm-confusion attacks. Access and refresh tokens use different secrets.
- The refresh-token cookie is HttpOnly. In production it is also `Secure` and `SameSite=None`, and it is only sent to `/api/auth`.
- Rate limits: login 10 requests per 15 minutes, refresh 60 per 15 minutes, the whole API 600 per 15 minutes.
- Uploads accept only raster images (JPEG, PNG, WebP, GIF) up to 5 MB each. SVG is rejected because it can contain scripts.
- Helmet security headers, a CORS allowlist and a 100 KB limit on JSON request bodies.
- In production, unexpected server errors return a generic message, so internal details never reach the client.

---

## Getting started

### Prerequisites
- Node.js 20 or later
- A MongoDB database (for example, MongoDB Atlas)
- A Cloudflare R2 bucket (for product images)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env     # fill in MongoDB, R2 and JWT values
npm run seed:admin       # create the admin account from ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev              # http://localhost:5000
```

### 2. Customer website

```bash
cd frontend
npm install
cp .env.example .env     # API_BASE_URL=http://localhost:5000/api
npm run dev              # http://localhost:3000 (redirects to /tr)
```

> **No backend? No problem.** If the API is not running, the website falls back to the built-in demo catalog. Set `DEMO_MODE=true` in `frontend/.env` to always use it, for example when deploying the frontend on its own to Vercel.

### 3. Admin dashboard

```bash
cd Admin
npm install
cp .env.example .env     # VITE_API_BASE_URL=http://localhost:5000/api
npm run dev              # http://localhost:5173
```

### Running the tests

```bash
cd frontend
npx playwright install chromium
npm run test:e2e         # starts the backend and frontend automatically
```

The tests cover navigation, every page, language switching (including RTL), responsive layouts and SEO metadata.

---

## Environment variables (backend)

| Variable | Purpose |
|---|---|
| `MONGO_URL` | MongoDB connection string |
| `PORT` | Server port (default `5000`) |
| `NODE_ENV` | `production` turns on secure cookies and hides error details |
| `FRONTEND_URL`, `ADMIN_URL` | Allowed origins for CORS |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_URL` | Cloudflare R2 storage |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` | Token signing secrets |
| `ACCESS_TOKEN_EXPIRES_IN_MINUTES`, `REFRESH_TOKEN_EXPIRES_IN_DAYS` | Token lifetimes |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Used only by the admin seed and update scripts |

---

## Image credits

The product photos in the demo catalog are free stock images from [Pexels](https://www.pexels.com), used under the [Pexels License](https://www.pexels.com/license/). They are placeholders, not the workshop's own pieces.

---

## Author

**Halil Ismail**, full-stack developer.
GitHub: [@Halil2005185](https://github.com/Halil2005185)
