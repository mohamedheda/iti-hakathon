# Inventory Management System

A fully responsive, bilingual (English/Arabic) inventory management system with role-based access control and comprehensive product tracking capabilities.

![Status](https://img.shields.io/badge/status-production--ready-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8)

## 🚀 Quick Start

### Test the Application

1. **Visit the landing page** at `/` to see the overview
2. **View the design system** at `/style-guide` 
3. **Login** at `/login` with these demo credentials:
   - Admin: `admin` / any password
   - Stock Keeper: `john_doe` or `jane_smith` / any password
   - Guest: `guest` / any password

### Key Features to Explore

- **Switch Language**: Click the language toggle in the header to switch between English/Arabic and see RTL/LTR layouts
- **Dashboard**: View KPIs, recent movements, and low stock alerts
- **Products**: Search, filter, and adjust stock levels
- **Stock Movements**: Record IN/OUT transactions
- **Reports**: Generate and export inventory reports
- **Admin Panel**: Access users and settings (admin only)

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop** (>1024px): Full sidebar, multi-column layouts
- **Tablet** (768-1024px): Adaptive layouts
- **Mobile** (<768px): Drawer navigation, single-column layouts

## 🌍 Bilingual Support

### English (LTR)
- Default language
- Left-to-right layout
- Inter font family

### Arabic (RTL)
- Right-to-left layout
- Noto Kufi Arabic font family
- Mirrored navigation and UI elements

## 👥 User Roles & Permissions

### Guest
- View public landing page
- Access to basic statistics

### Stock Keeper
- Full dashboard access
- Manage products
- Record stock movements
- View suppliers
- Generate reports

### Admin
- All Stock Keeper permissions
- User management
- System settings
- Role assignment

## 📊 Pages Overview

### Public Pages
- **Landing** (`/`) - Overview with statistics
- **Login** (`/login`) - User authentication
- **Style Guide** (`/style-guide`) - Design system documentation

### Protected Pages
- **Dashboard** (`/dashboard`) - KPIs, alerts, recent activity
- **Products** (`/products`) - Product listing, search, filtering, stock adjustment
- **Stock Movements** (`/stock-movements`) - Transaction history and recording
- **Suppliers** (`/suppliers`) - Supplier management
- **Reports** (`/reports`) - Report generation with date ranges

### Admin Pages
- **Users** (`/users`) - User management and role assignment
- **Settings** (`/settings`) - System configuration

## 🎨 Design System

### Color Palette
- **Primary**: Dark blue for main actions
- **Secondary**: Light gray for supporting elements
- **Orange**: Warning states and low stock alerts
- **Green**: Success states
- **Gray Scale**: Neutral backgrounds and text

### Components Library
- **Navigation**: Header, Sidebar with role-based menu
- **Data Display**: Tables, Cards, KPI widgets, Badges
- **Forms**: Inputs, Selects, Dialogs, Date pickers
- **Feedback**: Alerts, Toasts, Loading states
- **Layout**: Responsive grid, Containers, Spacing system

### Typography
- **Headings**: H1-H4 with consistent sizing
- **Body**: Regular paragraph text
- **Caption**: Secondary information
- **Monospace**: SKU codes and references

## 🔧 Technical Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router v7 (Data mode)
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI (shadcn/ui)
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Date Handling**: date-fns
- **State Management**: React Context API

## 📁 Project Structure

```
src/app/
├── components/          # Reusable components
│   ├── ui/             # Base UI library (shadcn/ui)
│   ├── Header.tsx      # Global header with language toggle
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── MainLayout.tsx  # Page layout wrapper
│   └── ResponsiveShowcase.tsx
├── contexts/           # React contexts
│   ├── LanguageContext.tsx  # i18n and RTL/LTR
│   └── AuthContext.tsx      # Authentication and roles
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
└── App.tsx           # Root component
```

## 💡 Usage Examples

### Recording a Stock Movement

1. Navigate to "Stock Movements" page
2. Click "Record Movement"
3. Select a product from the dropdown
4. Choose movement type (IN/OUT)
5. Enter quantity and reference number
6. Add optional notes
7. Submit - stock levels update automatically

### Managing Low Stock Items

Products below their threshold are highlighted throughout the system:
- Dashboard shows a dedicated "Low Stock Alerts" panel
- Products page displays orange warning icons
- Filter products by "Low Stock Only"
- Quick actions available for each low stock item

### Adjusting Stock Levels

1. Go to Products page
2. Find the product
3. Click "Adjust Stock" button
4. Use quick buttons (+10, -10, +1, -1)
5. Changes reflect immediately

### Switching Languages

Click the language toggle (globe icon) in the header:
- UI instantly switches to selected language
- Layout direction changes (LTR ↔ RTL)
- All text translates
- Navigation mirrors for RTL

## 🔒 Security Notes

**Current Implementation:**
- Mock authentication for demonstration
- Client-side role checking
- No real data persistence
- Simulated API calls

**Production Recommendations:**
- Implement proper backend authentication
- Use JWT tokens or session management
- Server-side role validation
- Secure API endpoints
- Environment variables for configuration
- HTTPS in production

## 🚀 Future Enhancements

- **Backend Integration**: Connect to Supabase or similar backend
- **Real-time Updates**: WebSocket for live stock updates
- **Barcode Scanning**: Mobile barcode scanner integration
- **Advanced Reports**: Charts, graphs, and analytics
- **Email Notifications**: Automated low stock alerts
- **Multi-warehouse**: Support for multiple warehouse locations
- **Bulk Operations**: Import/export via CSV
- **Audit Trail**: Complete change history
- **Advanced Search**: Full-text search across all entities
- **Mobile App**: Native mobile application

## 📝 Component Conventions

### Naming
- **Pages**: `{Name}Page.tsx`
- **Components**: `{Name}.tsx`
- **Contexts**: `{Name}Context.tsx`
- **Hooks**: `use{Name}.ts`

### File Organization
- Group related components in folders
- Keep UI primitives in `components/ui/`
- Business logic in contexts or hooks
- Mock data separate from components

## 🎯 Best Practices

### Responsive Design
- Mobile-first approach
- Test on multiple screen sizes
- Use responsive Tailwind classes (`sm:`, `md:`, `lg:`)
- Collapsible navigation for mobile

### Accessibility
- Proper ARIA labels
- Keyboard navigation
- Color contrast (WCAG AA)
- Screen reader support
- Focus indicators

### i18n (Internationalization)
- All user-facing text uses translation keys
- Separate language files
- RTL-aware layouts
- Number and date formatting per locale

### Performance
- Lazy load routes
- Optimize images
- Minimize bundle size
- Use React.memo for expensive components
- Virtualize long lists

## 📄 License

© 2026 Inventory Management System. All rights reserved.

## 🤝 Contributing

This is a demonstration project. For production use, consider:
- Adding comprehensive tests
- Setting up CI/CD pipelines
- Implementing proper error handling
- Adding logging and monitoring
- Creating API documentation
- Setting up staging environment

---

**Need Help?**
- Check the [Design System Documentation](DESIGN_SYSTEM.md)
- View the [Style Guide](/style-guide) in the app
- Review component examples in the code

**Demo Tip**: Start at the landing page, login as `admin`, and explore all features. Don't forget to switch languages to see the RTL layout!
