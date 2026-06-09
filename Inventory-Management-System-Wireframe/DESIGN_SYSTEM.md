# Inventory Management System - Design System Documentation

## Overview

A comprehensive, responsive inventory management system with full bilingual support (English/Arabic) and RTL/LTR layout capabilities. Built with React, TypeScript, and Tailwind CSS.

## Features

### Core Functionality
- **Multi-Role Access**: Guest, Stock Keeper, and Admin user roles
- **Bilingual Support**: Full English and Arabic translations with RTL/LTR switching
- **Responsive Design**: Optimized for desktop and mobile devices
- **Dashboard**: Real-time KPI widgets and stock alerts
- **Product Management**: Complete CRUD operations with stock tracking
- **Stock Movements**: Track inventory IN/OUT transactions
- **Supplier Management**: Manage supplier information
- **Reports**: Generate inventory and movement reports
- **User Management**: Admin-only user administration
- **Settings**: System configuration and preferences

## User Roles

### Guest
- View landing page with summary statistics
- Limited read-only access

### Stock Keeper
- Access to Dashboard
- Manage Products
- Record Stock Movements
- View Suppliers
- Generate Reports

### Admin
- Full Stock Keeper permissions
- User Management
- System Settings
- Role Assignment

## Demo Credentials

To test the system, use these credentials on the login page:

- **Admin**: username: `admin` / any password
- **Stock Keeper**: username: `john_doe` or `jane_smith` / any password
- **Guest**: username: `guest` / any password

## Pages & Routes

### Public Routes
- `/` - Landing page with overview statistics
- `/login` - User authentication
- `/style-guide` - Design system documentation

### Protected Routes (Authenticated Users)
- `/dashboard` - Main dashboard with KPIs and alerts
- `/products` - Product listing and management
- `/stock-movements` - Stock transaction history
- `/suppliers` - Supplier management
- `/reports` - Report generation and export

### Admin-Only Routes
- `/users` - User management
- `/settings` - System settings

## Design System

### Color Palette
- **Primary**: Main actions and navigation
- **Secondary**: Supporting elements
- **Orange**: Warning states and low stock alerts
- **Green**: Success states
- **Gray Scale**: Neutral backgrounds and text

### Typography
- **English**: Inter font family
- **Arabic**: Noto Kufi Arabic font family
- **Hierarchy**: H1-H4 headings with consistent sizing

### Components

#### Navigation
- **Header**: Global header with language toggle and user menu
- **Sidebar**: Collapsible navigation (desktop) / Drawer (mobile)

#### Data Display
- **KPI Cards**: Dashboard metrics with icons
- **Tables**: Sortable, filterable data grids
- **Badges**: Status indicators
- **Alerts**: Information, warning, and success notifications

#### Forms
- **Inputs**: Text, number, email, date fields
- **Selects**: Dropdown menus
- **Dialogs**: Modal forms for create/edit operations

#### Buttons
- Primary, Secondary, Outline, Ghost variants
- Small, Default, Large sizes

### Responsive Breakpoints
- **Mobile**: < 768px (single column, drawer navigation)
- **Tablet**: 768px - 1024px (adapted layouts)
- **Desktop**: > 1024px (full sidebar, multi-column layouts)

## RTL/LTR Support

The system automatically switches between LTR (Left-to-Right) and RTL (Right-to-Left) layouts based on the selected language:

- **English**: LTR layout
- **Arabic**: RTL layout with proper font rendering

### RTL Considerations
- Sidebar position flips to the right
- Text alignment adjusts automatically
- Icons and spacing mirror appropriately
- Form layouts adapt to RTL reading direction

## Key Interactions

### Language Switching
Click the language toggle button in the header to switch between English and Arabic. The UI direction and all text will update immediately.

### Recording Stock Movement
1. Navigate to Stock Movements page
2. Click "Record Movement"
3. Select product, type (IN/OUT), quantity
4. Add reference and notes
5. Submit - stock levels update instantly

### Low Stock Alerts
Products below their threshold automatically appear in:
- Dashboard low stock panel
- Products page (filter by "Low Stock Only")
- Orange warning indicators throughout the system

### Product Management
- Search and filter products
- Quick stock adjustment via dialog
- Edit product details
- Track current stock vs. threshold

## Technical Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives (shadcn/ui)
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Date Handling**: date-fns

## Component Naming Conventions

- **Pages**: `{Name}Page.tsx` (e.g., DashboardPage.tsx)
- **Components**: `{Name}.tsx` (e.g., Header.tsx)
- **Contexts**: `{Name}Context.tsx` (e.g., LanguageContext.tsx)
- **Data**: `{name}Data.ts` (e.g., mockData.ts)

## File Structure

```
src/app/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (shadcn/ui)
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── MainLayout.tsx
├── contexts/           # React contexts
│   ├── LanguageContext.tsx
│   └── AuthContext.tsx
├── data/              # Mock data and types
│   └── mockData.ts
├── pages/             # Route pages
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProductsPage.tsx
│   ├── StockMovementsPage.tsx
│   ├── SuppliersPage.tsx
│   ├── ReportsPage.tsx
│   ├── UsersPage.tsx
│   ├── SettingsPage.tsx
│   └── StyleGuidePage.tsx
├── routes.tsx         # Route configuration
└── App.tsx           # Main app component
```

## Customization

### Adding New Languages
1. Add translations to `contexts/LanguageContext.tsx`
2. Update language type union
3. Add font support in `styles/fonts.css`
4. Update direction logic if needed

### Modifying Colors
Update the color tokens in `styles/theme.css`:
- CSS variables in `:root`
- Dark mode variants in `.dark`

### Adding New Pages
1. Create page component in `pages/`
2. Add route in `routes.tsx`
3. Add navigation item in `Sidebar.tsx`
4. Add translations in `LanguageContext.tsx`

## Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Color contrast meets WCAG AA standards
- Screen reader friendly
- Focus indicators on all interactive elements

## Future Enhancements

- Real backend integration (Supabase recommended)
- Advanced search and filtering
- Bulk operations
- Data export (CSV, PDF)
- Email notifications
- Barcode scanning
- Multi-warehouse support
- Advanced reporting and analytics

## Notes

- Current implementation uses mock data
- Authentication is simulated for demo purposes
- Stock calculations are client-side only
- For production, implement proper backend and authentication
