# Catalogo Ventas

Catalogo Ventas is a full-stack ecommerce project for displaying products and managing sales. The repository contains a Next.js storefront and a Flask API scaffold.

## Technology

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS, and `next-intl`
- Backend: Flask 3 and Pydantic
- Local languages: Spanish and English

## Project Structure

```text
catalogo-ventas/
├── backend/
│   ├── main.py                 # Flask application entry point
│   ├── requirements.txt        # Python dependencies
│   └── routers/
│       └── products_routers.py # Product API routes
│   ├── schemas/
│   │   └── product_schema.py   # Product request validation
│   └── services/
│       └── products_service.py # SQLite persistence
└── frontend/
    └── ecommerce-frontend/
        ├── app/                # Pages and application layout
        ├── components/         # Shared storefront components
        ├── i18n/               # Locale and navigation configuration
        ├── messages/           # English and Spanish translations
        └── public/             # Static assets
```

## Prerequisites

- Node.js 20 or newer
- npm
- Python 3.12 or newer

## Environment Variables

No environment variables are currently required. The repository excludes local `.env` files through `.gitignore`; use `.env.example` as a template if configuration variables are added later.

## Frontend Setup

From the repository root:

```powershell
cd frontend\ecommerce-frontend
npm install
npm run dev
```

Open <http://localhost:3000>. The storefront supports `/es` and `/en`; Spanish is the default locale.

## Frontend Commands

```powershell
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Run the production build
npm run lint   # Run ESLint
```

## Backend Setup

Create and activate a virtual environment from the repository root:

```powershell
cd backend
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python main.py
```

The Flask development server uses port `5000` by default. The product API is available at:

- `GET /products` — list products.
- `GET /products/<id>` — retrieve one product.
- `POST /products` — create a product with JSON fields `id`, `price`, and `image`.

Product data is stored in `backend/instance/catalogo.db`, created automatically on startup. Set `CATALOG_DATABASE_PATH` to use a different SQLite file. The frontend still reads its catalog from local data and has not yet been connected to this API.

## Current Status

- Spanish and English landing-page localization is implemented.
- The landing page includes navigation, hero content, theme selection, and an about section.
- Login and product/cart route content is still under development.
- Product persistence and frontend-to-backend API integration have not been implemented yet.
