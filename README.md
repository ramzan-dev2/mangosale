# 🥭 Mango E-Commerce - Next.js Bilingual Frontend

Professional mango e-commerce platform built with **Next.js**, **TypeScript**, and **Tailwind CSS** with full **English/Urdu** bilingual support.

## ✨ Features

- **🌐 Bilingual Interface** - Full English & Urdu support with RTL for Urdu
- **⚡ Next.js 14** - Latest React framework with App Router
- **🎨 Beautiful UI** - Dark theme with gradient accents
- **📱 Responsive Design** - Mobile-first approach
- **🔄 i18n Support** - Using next-intl for internationalization
- **🥭 Mango Showcase** - 7 mango varieties with gallery
- **🛒 Product Grid** - Featured mango products
- **📊 Analytics Display** - Key metrics and statistics

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd mango-nextjs
npm install
# or
yarn install
```

### Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
mango-nextjs/
├── app/
│   ├── [locale]/              # Dynamic locale routes
│   │   ├── page.tsx           # Home page
│   │   └── layout.tsx         # Layout with i18n
│   └── layout.tsx             # Root layout
├── components/
│   ├── Header.tsx             # Navigation & language switcher
│   ├── Hero.tsx               # Hero section
│   ├── ContentBoost.tsx       # Statistics section
│   ├── ProductGrid.tsx        # Product showcase
│   ├── VarietiesSection.tsx   # Mango varieties
│   └── Footer.tsx             # Footer
├── messages/
│   ├── en.json                # English translations
│   └── ur.json                # Urdu translations
├── middleware.ts              # Locale middleware
├── i18n.ts                    # i18n configuration
├── global.css                 # Global styles
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript config
└── next.config.js             # Next.js config
```

## 🌍 Language Support

### English
- Navigate to `/en`
- Default language
- LTR layout

### Urdu (اردو)
- Navigate to `/ur`
- RTL layout
- Native font support

### Language Switching
Use the language buttons in the header to switch between EN and اردو

## 🎨 Color Theme

- **Primary Accent**: `#fbbf24` (Amber)
- **Secondary Accent**: `#f59e0b` (Amber-600)
- **Tertiary Accent**: `#d97706` (Amber-700)
- **Dark Background**: `#0F1419`
- **Darker Background**: `#020617`
- **Border Color**: `#1e293b`

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 900px
- Desktop: > 900px

## 🔗 API Integration

Update `.env.local` with your Laravel backend URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 📦 Dependencies

- **next** - React framework
- **next-intl** - Internationalization
- **react** - UI library
- **tailwindcss** - CSS framework
- **lucide-react** - Icon library

## 🎯 Key Sections

### Header
- Responsive navigation
- Search functionality
- Language switcher (EN/اردو)
- Cart indicator

### Hero Section
- Animated title with gradient text
- Platform statistics
- Call-to-action buttons
- Feature cards

### Content Boost
- Key metrics display
- Icon-based statistics
- Gradient backgrounds

### Product Grid
- 4 featured mango products
- Product images from Unsplash
- Hover animations
- Add to cart functionality

### Varieties Section
- 7 mango varieties (Alphonso, Chaunsa, Anwar Ratol, etc.)
- 3 images per variety
- Gallery layout
- Interactive cards

### Footer
- Multi-column layout
- Quick links
- Copyright info

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 License

MIT License - Feel free to use this project

## 👥 Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ for Mango Lovers 🥭**
