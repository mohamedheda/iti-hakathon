import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Search, Plus, Edit, TrendingUp, AlertTriangle } from 'lucide-react';
import { mockProducts, mockSuppliers, categories, type Product } from '../data/mockData';
import { toast } from 'sonner';

export const ProductsPage: React.FC = () => {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSupplier, setSelectedSupplier] = useState<string>('all');
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isAdjustDialogOpen, setIsAdjustDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSupplier = selectedSupplier === 'all' || product.supplier === selectedSupplier;
    const matchesLowStock = !showLowStockOnly || product.currentStock <= product.lowStockThreshold;
    
    return matchesSearch && matchesCategory && matchesSupplier && matchesLowStock;
  });

  const handleAdjustStock = (product: Product) => {
    setSelectedProduct(product);
    setIsAdjustDialogOpen(true);
  };

  const handleStockAdjustment = (adjustment: number) => {
    if (!selectedProduct) return;
    
    setProducts(prev => prev.map(p => 
      p.id === selectedProduct.id 
        ? { ...p, currentStock: Math.max(0, p.currentStock + adjustment) }
        : p
    ));
    
    toast.success(t('alert.stock_updated'), {
      description: `${selectedProduct.name} stock updated`
    });
    
    setIsAdjustDialogOpen(false);
    setSelectedProduct(null);
  };

  const suppliersList = Array.from(new Set(mockProducts.map(p => p.supplier)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">{t('products.title')}</h2>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 me-2" />
          {t('products.add_new')}
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('products.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ps-9"
          />
        </div>
        
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full lg:w-[180px]">
            <SelectValue placeholder={t('products.filter_category')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('products.filter_category')}</SelectItem>
            {categories.map(cat => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedSupplier} onValueChange={setSelectedSupplier}>
          <SelectTrigger className="w-full lg:w-[180px]">
            <SelectValue placeholder={t('products.filter_supplier')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('products.filter_supplier')}</SelectItem>
            {suppliersList.map(sup => (
              <SelectItem key={sup} value={sup}>{sup}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="low-stock"
            checked={showLowStockOnly}
            onCheckedChange={(checked) => setShowLowStockOnly(checked as boolean)}
          />
          <label
            htmlFor="low-stock"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {t('products.filter_low_stock')}
          </label>
        </div>
      </div>

      {/* Products Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('products.sku')}</TableHead>
              <TableHead>{t('products.name')}</TableHead>
              <TableHead>{t('products.category')}</TableHead>
              <TableHead>{t('products.supplier')}</TableHead>
              <TableHead className="text-end">{t('products.unit_price')}</TableHead>
              <TableHead className="text-end">{t('products.current_stock')}</TableHead>
              <TableHead className="text-end">{t('products.actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-mono">{product.sku}</TableCell>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {product.name}
                    {product.currentStock <= product.lowStockThreshold && (
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{product.category}</Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {product.supplier}
                </TableCell>
                <TableCell className="text-end">${product.unitPrice}</TableCell>
                <TableCell className="text-end">
                  <span className={product.currentStock <= product.lowStockThreshold ? 'text-orange-500 font-semibold' : ''}>
                    {product.currentStock}
                  </span>
                </TableCell>
                <TableCell className="text-end">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="ghost">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleAdjustStock(product)}
                    >
                      <TrendingUp className="h-4 w-4 me-1" />
                      {t('products.adjust')}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Adjust Stock Dialog */}
      <Dialog open={isAdjustDialogOpen} onOpenChange={setIsAdjustDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('products.adjust')}</DialogTitle>
            <DialogDescription>
              {selectedProduct?.name} - Current stock: {selectedProduct?.currentStock}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-20"
                onClick={() => handleStockAdjustment(10)}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">+10</div>
                  <div className="text-xs">Add Stock</div>
                </div>
              </Button>
              <Button
                variant="outline"
                className="h-20"
                onClick={() => handleStockAdjustment(-10)}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">-10</div>
                  <div className="text-xs">Remove Stock</div>
                </div>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                onClick={() => handleStockAdjustment(1)}
              >
                +1
              </Button>
              <Button
                variant="outline"
                onClick={() => handleStockAdjustment(-1)}
              >
                -1
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAdjustDialogOpen(false)}>
              {t('common.close')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t('products.add_new')}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sku">{t('products.sku')}</Label>
                <Input id="sku" placeholder="PRD-001" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">{t('products.name')}</Label>
                <Input id="name" placeholder="Product name" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">{t('products.category')}</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="supplier">{t('products.supplier')}</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSuppliers.map(sup => (
                      <SelectItem key={sup.id} value={sup.name}>{sup.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">{t('products.unit_price')}</Label>
                <Input id="price" type="number" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">{t('products.current_stock')}</Label>
                <Input id="stock" type="number" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="threshold">{t('products.low_stock_threshold')}</Label>
                <Input id="threshold" type="number" placeholder="10" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={() => {
              toast.success(t('alert.product_added'));
              setIsAddDialogOpen(false);
            }}>
              {t('common.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
