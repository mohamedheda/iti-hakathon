import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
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
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { mockStockMovements, mockProducts, type StockMovement } from '../data/mockData';
import { toast } from 'sonner';

export const StockMovementsPage: React.FC = () => {
  const { t } = useLanguage();
  const [movements, setMovements] = useState<StockMovement[]>(mockStockMovements);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    productId: '',
    type: 'IN' as 'IN' | 'OUT',
    quantity: '',
    reference: '',
    note: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const product = mockProducts.find(p => p.id === formData.productId);
    if (!product) return;

    const newMovement: StockMovement = {
      id: (movements.length + 1).toString(),
      productId: formData.productId,
      productName: product.name,
      type: formData.type,
      quantity: parseInt(formData.quantity),
      reference: formData.reference,
      note: formData.note,
      date: new Date().toISOString().split('T')[0],
      user: 'Current User',
    };

    setMovements([newMovement, ...movements]);
    
    toast.success(t('alert.stock_updated'), {
      description: `${product.name} - ${formData.type} ${formData.quantity} units`
    });

    setIsDialogOpen(false);
    setFormData({
      productId: '',
      type: 'IN',
      quantity: '',
      reference: '',
      note: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">{t('movements.title')}</h2>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4 me-2" />
          {t('movements.record_new')}
        </Button>
      </div>

      {/* Movements Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('movements.date')}</TableHead>
              <TableHead>{t('products.name')}</TableHead>
              <TableHead>{t('movements.type')}</TableHead>
              <TableHead className="text-end">{t('movements.quantity')}</TableHead>
              <TableHead>{t('movements.reference')}</TableHead>
              <TableHead>{t('movements.user')}</TableHead>
              <TableHead>{t('movements.note')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {movements.map((movement) => (
              <TableRow key={movement.id}>
                <TableCell>{movement.date}</TableCell>
                <TableCell className="font-medium">{movement.productName}</TableCell>
                <TableCell>
                  <Badge 
                    variant={movement.type === 'IN' ? 'default' : 'secondary'}
                    className="flex items-center gap-1 w-fit"
                  >
                    {movement.type === 'IN' ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {movement.type === 'IN' ? t('movements.type_in') : t('movements.type_out')}
                  </Badge>
                </TableCell>
                <TableCell className="text-end font-semibold">
                  {movement.type === 'IN' ? '+' : '-'}{movement.quantity}
                </TableCell>
                <TableCell className="font-mono text-sm">{movement.reference}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{movement.user}</TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                  {movement.note}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Record Movement Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{t('movements.record_new')}</DialogTitle>
            <DialogDescription>
              Record a new stock movement transaction
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="product">{t('movements.product')}</Label>
                <Select
                  value={formData.productId}
                  onValueChange={(value) => setFormData({ ...formData, productId: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select product" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockProducts.map(product => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name} ({product.sku})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">{t('movements.type')}</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: 'IN' | 'OUT') => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IN">{t('movements.type_in')}</SelectItem>
                      <SelectItem value="OUT">{t('movements.type_out')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">{t('movements.quantity')}</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reference">{t('movements.reference')}</Label>
                <Input
                  id="reference"
                  placeholder="PO-2024-001"
                  value={formData.reference}
                  onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="note">{t('movements.note')}</Label>
                <Textarea
                  id="note"
                  placeholder="Additional notes..."
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                {t('movements.cancel')}
              </Button>
              <Button type="submit">
                {t('movements.submit')}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
