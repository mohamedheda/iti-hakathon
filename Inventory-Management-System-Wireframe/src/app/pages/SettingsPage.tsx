import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';

export const SettingsPage: React.FC = () => {
  const { t } = useLanguage();

  const handleSave = () => {
    toast.success(t('common.success'), {
      description: 'Settings saved successfully'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">{t('settings.title')}</h2>
      </div>

      <div className="grid gap-6 max-w-2xl">
        {/* System Settings */}
        <Card>
          <CardHeader>
            <CardTitle>{t('settings.system')}</CardTitle>
            <CardDescription>
              Configure system-wide settings and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="threshold">{t('settings.low_stock_threshold')}</Label>
              <Input
                id="threshold"
                type="number"
                defaultValue="10"
                placeholder="10"
              />
              <p className="text-sm text-muted-foreground">
                Default threshold for low stock alerts
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">{t('settings.currency')}</Label>
              <Select defaultValue="usd">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD ($)</SelectItem>
                  <SelectItem value="eur">EUR (€)</SelectItem>
                  <SelectItem value="gbp">GBP (£)</SelectItem>
                  <SelectItem value="sar">SAR (﷼)</SelectItem>
                  <SelectItem value="aed">AED (د.إ)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Default currency for pricing
              </p>
            </div>

            <div className="pt-4">
              <Button onClick={handleSave}>
                {t('settings.save')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Additional Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notification Settings</CardTitle>
            <CardDescription>
              Configure notification preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All notifications</SelectItem>
                  <SelectItem value="critical">Critical only</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                Receive email alerts for stock levels and system events
              </p>
            </div>

            <div className="pt-4">
              <Button onClick={handleSave}>
                {t('settings.save')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
