import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import { Package, DollarSign, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { mockProducts, mockStockMovements } from '../data/mockData';

export const DashboardPage: React.FC = () => {
  const { t } = useLanguage();

  const totalSKUs = mockProducts.length;
  const totalValue = mockProducts.reduce((sum, p) => sum + (p.currentStock * p.unitPrice), 0);
  const lowStockCount = mockProducts.filter(p => p.currentStock <= p.lowStockThreshold).length;
  const lowStockProducts = mockProducts.filter(p => p.currentStock <= p.lowStockThreshold);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">{t('dashboard.title')}</h2>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t('dashboard.total_skus')}
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSKUs}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active product SKUs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t('dashboard.total_value')}
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Current inventory value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t('dashboard.low_stock_count')}
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">{lowStockCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Items below threshold
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Stock Movements */}
        <Card>
          <CardHeader>
            <CardTitle>{t('dashboard.recent_movements')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('products.name')}</TableHead>
                  <TableHead>{t('movements.type')}</TableHead>
                  <TableHead className="text-end">{t('movements.quantity')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockStockMovements.slice(0, 5).map((movement) => (
                  <TableRow key={movement.id}>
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
                    <TableCell className="text-end">{movement.quantity}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              {t('dashboard.low_stock_alerts')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <div 
                  key={product.id}
                  className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {t('products.sku')}: {product.sku} • Stock: {product.currentStock}/{product.lowStockThreshold}
                    </p>
                  </div>
                  <div className="flex gap-2 ms-4">
                    <Button size="sm" variant="outline">
                      {t('dashboard.view_product')}
                    </Button>
                  </div>
                </div>
              ))}
              {lowStockProducts.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No low stock items
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
