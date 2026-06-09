import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { cn } from '../components/ui/utils';
import { format } from 'date-fns';
import { CalendarIcon, FileDown } from 'lucide-react';
import { toast } from 'sonner';

export const ReportsPage: React.FC = () => {
  const { t } = useLanguage();
  const [reportType, setReportType] = useState('inventory_status');
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  const handleGenerateReport = () => {
    toast.success(t('common.success'), {
      description: 'Report generated successfully'
    });
  };

  const handleExport = (format: 'pdf' | 'csv') => {
    toast.success(t('common.success'), {
      description: `Report exported as ${format.toUpperCase()}`
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">{t('reports.title')}</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Report Configuration */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Report Configuration</CardTitle>
            <CardDescription>Select report type and date range</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="report-type">{t('reports.type')}</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inventory_status">
                    {t('reports.inventory_status')}
                  </SelectItem>
                  <SelectItem value="stock_movements">
                    {t('reports.stock_movements')}
                  </SelectItem>
                  <SelectItem value="supplier_transactions">
                    {t('reports.supplier_transactions')}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{t('reports.start_date')}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-start font-normal",
                      !startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="h-4 w-4 me-2" />
                    {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>{t('reports.end_date')}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-start font-normal",
                      !endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="h-4 w-4 me-2" />
                    {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <Button className="w-full" onClick={handleGenerateReport}>
              {t('reports.generate')}
            </Button>
          </CardContent>
        </Card>

        {/* Report Preview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Report Preview</CardTitle>
            <CardDescription>
              {reportType === 'inventory_status' && t('reports.inventory_status')}
              {reportType === 'stock_movements' && t('reports.stock_movements')}
              {reportType === 'supplier_transactions' && t('reports.supplier_transactions')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Sample Report Content */}
              <div className="border rounded-lg p-6 bg-gray-50 min-h-[400px]">
                <div className="text-center text-muted-foreground py-12">
                  <FileDown className="h-12 w-12 mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Report Preview</p>
                  <p className="text-sm">
                    Configure your report settings and click Generate to see the preview
                  </p>
                </div>
              </div>

              {/* Export Options */}
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleExport('pdf')}
                >
                  <FileDown className="h-4 w-4 me-2" />
                  {t('reports.export_pdf')}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleExport('csv')}
                >
                  <FileDown className="h-4 w-4 me-2" />
                  {t('reports.export_csv')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
