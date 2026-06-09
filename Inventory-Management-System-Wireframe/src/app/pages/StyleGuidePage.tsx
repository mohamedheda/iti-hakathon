import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import { AlertTriangle, Info, CheckCircle, Package } from 'lucide-react';
import { ResponsiveShowcase } from '../components/ResponsiveShowcase';

export const StyleGuidePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Design System & Style Guide</h1>
        <p className="text-lg text-muted-foreground">
          Component library, tokens, and design guidelines for the Inventory Management System
        </p>
      </div>

      {/* Responsive Showcase */}
      <ResponsiveShowcase />

      {/* Color Palette */}
      <Card>
        <CardHeader>
          <CardTitle>Color Palette</CardTitle>
          <CardDescription>Professional neutral colors with accent colors for alerts and success</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="h-20 rounded-lg bg-primary mb-2"></div>
              <p className="text-sm font-medium">Primary</p>
              <p className="text-xs text-muted-foreground">Main actions</p>
            </div>
            <div>
              <div className="h-20 rounded-lg bg-secondary mb-2"></div>
              <p className="text-sm font-medium">Secondary</p>
              <p className="text-xs text-muted-foreground">Supporting actions</p>
            </div>
            <div>
              <div className="h-20 rounded-lg bg-orange-500 mb-2"></div>
              <p className="text-sm font-medium">Warning</p>
              <p className="text-xs text-muted-foreground">Low stock alerts</p>
            </div>
            <div>
              <div className="h-20 rounded-lg bg-green-500 mb-2"></div>
              <p className="text-sm font-medium">Success</p>
              <p className="text-xs text-muted-foreground">Success states</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader>
          <CardTitle>Typography</CardTitle>
          <CardDescription>Font hierarchy and text styles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h1>Heading 1 - Large Title</h1>
            <p className="text-xs text-muted-foreground">font-size: 2xl, font-weight: medium</p>
          </div>
          <div>
            <h2>Heading 2 - Section Title</h2>
            <p className="text-xs text-muted-foreground">font-size: xl, font-weight: medium</p>
          </div>
          <div>
            <h3>Heading 3 - Subsection</h3>
            <p className="text-xs text-muted-foreground">font-size: lg, font-weight: medium</p>
          </div>
          <div>
            <p className="text-base">Body Text - Regular paragraph text</p>
            <p className="text-xs text-muted-foreground">font-size: base, font-weight: normal</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Caption text - Secondary information</p>
            <p className="text-xs text-muted-foreground">font-size: sm, color: muted-foreground</p>
          </div>
        </CardContent>
      </Card>

      {/* Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Buttons</CardTitle>
          <CardDescription>Primary, secondary, outline, and ghost button variants</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button>Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="destructive">Destructive Button</Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </CardContent>
      </Card>

      {/* Form Inputs */}
      <Card>
        <CardHeader>
          <CardTitle>Form Inputs</CardTitle>
          <CardDescription>Text inputs, selects, and form controls</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 max-w-md">
            <Input placeholder="Text input" />
            <Input type="email" placeholder="Email input" />
            <Input type="number" placeholder="Number input" />
            <Input disabled placeholder="Disabled input" />
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Badges</CardTitle>
          <CardDescription>Status indicators and labels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge className="bg-green-500">Success</Badge>
            <Badge className="bg-orange-500">Warning</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Alerts & Notifications</CardTitle>
          <CardDescription>Information, warning, and success alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Information</AlertTitle>
            <AlertDescription>
              General information message for users
            </AlertDescription>
          </Alert>

          <Alert className="border-orange-500 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-500" />
            <AlertTitle className="text-orange-700">Low Stock Warning</AlertTitle>
            <AlertDescription className="text-orange-600">
              Product inventory is below the threshold level
            </AlertDescription>
          </Alert>

          <Alert className="border-green-500 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <AlertTitle className="text-green-700">Success</AlertTitle>
            <AlertDescription className="text-green-600">
              Stock movement recorded successfully
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Cards & Widgets */}
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Widgets</CardTitle>
          <CardDescription>KPI cards and summary widgets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">245</div>
                <p className="text-xs text-muted-foreground mt-1">Active SKUs</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-500">12</div>
                <p className="text-xs text-muted-foreground mt-1">Below threshold</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                <span className="text-muted-foreground">$</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$125,400</div>
                <p className="text-xs text-muted-foreground mt-1">Current inventory</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Tables */}
      <Card>
        <CardHeader>
          <CardTitle>Data Tables</CardTitle>
          <CardDescription>Product listings and data grids</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-end">Stock</TableHead>
                  <TableHead className="text-end">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono">LAP-001</TableCell>
                  <TableCell className="font-medium">Dell Laptop XPS 13</TableCell>
                  <TableCell><Badge variant="outline">Electronics</Badge></TableCell>
                  <TableCell className="text-end">15</TableCell>
                  <TableCell className="text-end">$1,200</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono">MOU-002</TableCell>
                  <TableCell className="font-medium">Logitech Mouse</TableCell>
                  <TableCell><Badge variant="outline">Accessories</Badge></TableCell>
                  <TableCell className="text-end text-orange-500 font-semibold">5</TableCell>
                  <TableCell className="text-end">$25</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Spacing & Layout */}
      <Card>
        <CardHeader>
          <CardTitle>Spacing & Layout</CardTitle>
          <CardDescription>Standard spacing tokens and grid system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Spacing Scale</p>
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <div className="w-20 text-sm text-muted-foreground">gap-2</div>
                  <div className="h-4 bg-primary" style={{ width: '0.5rem' }}></div>
                  <span className="text-xs">8px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 text-sm text-muted-foreground">gap-4</div>
                  <div className="h-4 bg-primary" style={{ width: '1rem' }}></div>
                  <span className="text-xs">16px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 text-sm text-muted-foreground">gap-6</div>
                  <div className="h-4 bg-primary" style={{ width: '1.5rem' }}></div>
                  <span className="text-xs">24px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 text-sm text-muted-foreground">gap-8</div>
                  <div className="h-4 bg-primary" style={{ width: '2rem' }}></div>
                  <span className="text-xs">32px</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Icons */}
      <Card>
        <CardHeader>
          <CardTitle>Icons</CardTitle>
          <CardDescription>Lucide React icon library</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-6">
            <div className="flex flex-col items-center gap-2">
              <Package className="h-6 w-6" />
              <span className="text-xs">Package</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <AlertTriangle className="h-6 w-6" />
              <span className="text-xs">Alert</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="h-6 w-6" />
              <span className="text-xs">Check</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Info className="h-6 w-6" />
              <span className="text-xs">Info</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};