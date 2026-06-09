import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Header & Navigation
    'app.title': 'Inventory Management System',
    'nav.dashboard': 'Dashboard',
    'nav.products': 'Products',
    'nav.stock_movements': 'Stock Movements',
    'nav.suppliers': 'Suppliers',
    'nav.reports': 'Reports',
    'nav.settings': 'Settings',
    'nav.users': 'Users',
    'nav.logout': 'Logout',
    'nav.profile': 'Profile',
    
    // Landing Page
    'landing.total_products': 'Total Products',
    'landing.low_stock': 'Low Stock Items',
    'landing.recent_movements': 'Recent Movements',
    'landing.login': 'Login',
    'landing.welcome': 'Welcome to Inventory Management',
    'landing.description': 'Efficiently manage your inventory, track stock movements, and generate reports.',
    
    // Login
    'login.title': 'Sign In',
    'login.username': 'Username',
    'login.password': 'Password',
    'login.forgot_password': 'Forgot Password?',
    'login.submit': 'Sign In',
    'login.guest': 'Continue as Guest',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.total_skus': 'Total SKUs',
    'dashboard.total_value': 'Total Stock Value',
    'dashboard.low_stock_count': 'Low Stock Items',
    'dashboard.recent_movements': 'Recent Stock Movements',
    'dashboard.low_stock_alerts': 'Low Stock Alerts',
    'dashboard.create_po': 'Create PO',
    'dashboard.view_product': 'View Product',
    
    // Products
    'products.title': 'Products',
    'products.add_new': 'Add Product',
    'products.search': 'Search products...',
    'products.filter_category': 'All Categories',
    'products.filter_supplier': 'All Suppliers',
    'products.filter_low_stock': 'Low Stock Only',
    'products.sku': 'SKU',
    'products.name': 'Name',
    'products.category': 'Category',
    'products.supplier': 'Supplier',
    'products.unit_price': 'Unit Price',
    'products.current_stock': 'Current Stock',
    'products.actions': 'Actions',
    'products.edit': 'Edit',
    'products.adjust': 'Adjust Stock',
    'products.delete': 'Delete',
    'products.low_stock_threshold': 'Low Stock Threshold',
    'products.reorder_level': 'Reorder Level',
    
    // Stock Movements
    'movements.title': 'Stock Movements',
    'movements.record_new': 'Record Movement',
    'movements.product': 'Product',
    'movements.type': 'Movement Type',
    'movements.type_in': 'Stock IN',
    'movements.type_out': 'Stock OUT',
    'movements.quantity': 'Quantity',
    'movements.reference': 'Reference',
    'movements.note': 'Note',
    'movements.date': 'Date',
    'movements.user': 'User',
    'movements.submit': 'Submit',
    'movements.cancel': 'Cancel',
    
    // Suppliers
    'suppliers.title': 'Suppliers',
    'suppliers.add_new': 'Add Supplier',
    'suppliers.name': 'Name',
    'suppliers.contact': 'Contact Person',
    'suppliers.email': 'Email',
    'suppliers.phone': 'Phone',
    'suppliers.address': 'Address',
    
    // Reports
    'reports.title': 'Reports',
    'reports.type': 'Report Type',
    'reports.inventory_status': 'Inventory Status',
    'reports.stock_movements': 'Stock Movements',
    'reports.supplier_transactions': 'Supplier Transactions',
    'reports.date_range': 'Date Range',
    'reports.start_date': 'Start Date',
    'reports.end_date': 'End Date',
    'reports.generate': 'Generate Report',
    'reports.export_pdf': 'Export PDF',
    'reports.export_csv': 'Export CSV',
    
    // Users & Settings
    'users.title': 'Users',
    'users.add_new': 'Add User',
    'users.username': 'Username',
    'users.email': 'Email',
    'users.role': 'Role',
    'users.status': 'Status',
    'users.role_admin': 'Admin',
    'users.role_stock_keeper': 'Stock Keeper',
    'users.role_guest': 'Guest',
    
    'settings.title': 'Settings',
    'settings.system': 'System Settings',
    'settings.low_stock_threshold': 'Default Low Stock Threshold',
    'settings.currency': 'Currency',
    'settings.save': 'Save Changes',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.export': 'Export',
    'common.import': 'Import',
    'common.actions': 'Actions',
    'common.success': 'Success',
    'common.error': 'Error',
    'common.confirm': 'Confirm',
    'common.close': 'Close',
    
    // Alerts
    'alert.stock_updated': 'Stock updated successfully',
    'alert.product_added': 'Product added successfully',
    'alert.low_stock_warning': 'Warning: Product below threshold',
    'alert.delete_confirm': 'Are you sure you want to delete this item?',
  },
  ar: {
    // Header & Navigation
    'app.title': 'نظام إدارة المخزون',
    'nav.dashboard': 'لوحة المعلومات',
    'nav.products': 'المنتجات',
    'nav.stock_movements': 'حركات المخزون',
    'nav.suppliers': 'الموردون',
    'nav.reports': 'التقارير',
    'nav.settings': 'الإعدادات',
    'nav.users': 'المستخدمون',
    'nav.logout': 'تسجيل الخروج',
    'nav.profile': 'الملف الشخصي',
    
    // Landing Page
    'landing.total_products': 'إجمالي المنتجات',
    'landing.low_stock': 'منتجات منخفضة المخزون',
    'landing.recent_movements': 'الحركات الأخيرة',
    'landing.login': 'تسجيل الدخول',
    'landing.welcome': 'مرحبا بك في إدارة المخزون',
    'landing.description': 'إدارة المخزون بكفاءة، تتبع حركات المخزون، وإنشاء التقارير.',
    
    // Login
    'login.title': 'تسجيل الدخول',
    'login.username': 'اسم المستخدم',
    'login.password': 'كلمة المرور',
    'login.forgot_password': 'نسيت كلمة المرور؟',
    'login.submit': 'تسجيل الدخول',
    'login.guest': 'المتابعة كضيف',
    
    // Dashboard
    'dashboard.title': 'لوحة المعلومات',
    'dashboard.total_skus': 'إجمالي المنتجات',
    'dashboard.total_value': 'القيمة الإجمالية للمخزون',
    'dashboard.low_stock_count': 'منتجات منخفضة المخزون',
    'dashboard.recent_movements': 'حركات المخزون الأخيرة',
    'dashboard.low_stock_alerts': 'تنبيهات المخزون المنخفض',
    'dashboard.create_po': 'إنشاء طلب شراء',
    'dashboard.view_product': 'عرض المنتج',
    
    // Products
    'products.title': 'المنتجات',
    'products.add_new': 'إضافة منتج',
    'products.search': 'البحث عن المنتجات...',
    'products.filter_category': 'جميع الفئات',
    'products.filter_supplier': 'جميع الموردين',
    'products.filter_low_stock': 'المخزون المنخفض فقط',
    'products.sku': 'رمز المنتج',
    'products.name': 'الاسم',
    'products.category': 'الفئة',
    'products.supplier': 'المورد',
    'products.unit_price': 'سعر الوحدة',
    'products.current_stock': 'المخزون الحالي',
    'products.actions': 'الإجراءات',
    'products.edit': 'تعديل',
    'products.adjust': 'تعديل المخزون',
    'products.delete': 'حذف',
    'products.low_stock_threshold': 'حد المخزون المنخفض',
    'products.reorder_level': 'مستوى إعادة الطلب',
    
    // Stock Movements
    'movements.title': 'حركات المخزون',
    'movements.record_new': 'تسجيل حركة',
    'movements.product': 'المنتج',
    'movements.type': 'نوع الحركة',
    'movements.type_in': 'إدخال مخزون',
    'movements.type_out': 'إخراج مخزون',
    'movements.quantity': 'الكمية',
    'movements.reference': 'المرجع',
    'movements.note': 'ملاحظة',
    'movements.date': 'التاريخ',
    'movements.user': 'المستخدم',
    'movements.submit': 'إرسال',
    'movements.cancel': 'إلغاء',
    
    // Suppliers
    'suppliers.title': 'الموردون',
    'suppliers.add_new': 'إضافة مورد',
    'suppliers.name': 'الاسم',
    'suppliers.contact': 'جهة الاتصال',
    'suppliers.email': 'البريد الإلكتروني',
    'suppliers.phone': 'الهاتف',
    'suppliers.address': 'العنوان',
    
    // Reports
    'reports.title': 'التقارير',
    'reports.type': 'نوع التقرير',
    'reports.inventory_status': 'حالة المخزون',
    'reports.stock_movements': 'حركات المخزون',
    'reports.supplier_transactions': 'معاملات الموردين',
    'reports.date_range': 'نطاق التاريخ',
    'reports.start_date': 'تاريخ البداية',
    'reports.end_date': 'تاريخ النهاية',
    'reports.generate': 'إنشاء التقرير',
    'reports.export_pdf': 'تصدير PDF',
    'reports.export_csv': 'تصدير CSV',
    
    // Users & Settings
    'users.title': 'المستخدمون',
    'users.add_new': 'إضافة مستخدم',
    'users.username': 'اسم المستخدم',
    'users.email': 'البريد الإلكتروني',
    'users.role': 'الدور',
    'users.status': 'الحالة',
    'users.role_admin': 'مسؤول',
    'users.role_stock_keeper': 'أمين مخزون',
    'users.role_guest': 'ضيف',
    
    'settings.title': 'الإعدادات',
    'settings.system': 'إعدادات النظام',
    'settings.low_stock_threshold': 'حد المخزون المنخفض الافتراضي',
    'settings.currency': 'العملة',
    'settings.save': 'حفظ التغييرات',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.delete': 'حذف',
    'common.edit': 'تعديل',
    'common.view': 'عرض',
    'common.search': 'بحث',
    'common.filter': 'فلتر',
    'common.export': 'تصدير',
    'common.import': 'استيراد',
    'common.actions': 'الإجراءات',
    'common.success': 'نجح',
    'common.error': 'خطأ',
    'common.confirm': 'تأكيد',
    'common.close': 'إغلاق',
    
    // Alerts
    'alert.stock_updated': 'تم تحديث المخزون بنجاح',
    'alert.product_added': 'تمت إضافة المنتج بنجاح',
    'alert.low_stock_warning': 'تحذير: المنتج أقل من الحد الأدنى',
    'alert.delete_confirm': 'هل أنت متأكد أنك تريد حذف هذا العنصر؟',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
