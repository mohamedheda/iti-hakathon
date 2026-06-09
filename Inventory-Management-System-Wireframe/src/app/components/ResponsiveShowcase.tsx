import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Smartphone, Monitor } from 'lucide-react';

export const ResponsiveShowcase: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Responsive Design Showcase</h2>
        <p className="text-muted-foreground">
          The inventory system adapts seamlessly across all device sizes
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Desktop Layout */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              <CardTitle>Desktop View</CardTitle>
            </div>
            <CardDescription>
              Full sidebar navigation with multi-column layouts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gray-100 rounded-lg border-2 border-gray-300 p-4">
              <div className="flex gap-2 h-full">
                {/* Sidebar */}
                <div className="w-16 bg-primary rounded flex flex-col gap-1 p-1">
                  <div className="h-2 bg-white/30 rounded"></div>
                  <div className="h-2 bg-white/30 rounded"></div>
                  <div className="h-2 bg-white/30 rounded"></div>
                  <div className="h-2 bg-white/30 rounded"></div>
                </div>
                {/* Main Content */}
                <div className="flex-1 space-y-2">
                  {/* Header */}
                  <div className="h-4 bg-gray-300 rounded"></div>
                  {/* Cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-12 bg-gray-300 rounded"></div>
                    <div className="h-12 bg-gray-300 rounded"></div>
                    <div className="h-12 bg-gray-300 rounded"></div>
                  </div>
                  {/* Table */}
                  <div className="h-20 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <Badge>Sidebar always visible</Badge>
              <Badge>Multi-column grids</Badge>
              <Badge>Larger spacing</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Mobile Layout */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              <CardTitle>Mobile View</CardTitle>
            </div>
            <CardDescription>
              Hamburger menu with single-column stacked layouts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-[9/16] max-h-96 mx-auto bg-gray-100 rounded-lg border-2 border-gray-300 p-3">
              <div className="space-y-2 h-full">
                {/* Header with hamburger */}
                <div className="flex items-center justify-between h-6 bg-gray-300 rounded px-2">
                  <div className="w-4 h-3 bg-white/60 rounded-sm"></div>
                  <div className="w-4 h-3 bg-white/60 rounded-sm"></div>
                </div>
                {/* Stacked cards */}
                <div className="space-y-2">
                  <div className="h-12 bg-gray-300 rounded"></div>
                  <div className="h-12 bg-gray-300 rounded"></div>
                  <div className="h-12 bg-gray-300 rounded"></div>
                </div>
                {/* Content */}
                <div className="h-32 bg-gray-300 rounded"></div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <Badge>Drawer navigation</Badge>
              <Badge>Single column</Badge>
              <Badge>Compact spacing</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Breakpoint Information */}
      <Card>
        <CardHeader>
          <CardTitle>Responsive Breakpoints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm font-medium">Mobile</div>
              <div className="flex-1 h-2 bg-gradient-to-r from-blue-500 to-blue-300 rounded"></div>
              <div className="text-sm text-muted-foreground">{"< 768px"}</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm font-medium">Tablet</div>
              <div className="flex-1 h-2 bg-gradient-to-r from-purple-500 to-purple-300 rounded"></div>
              <div className="text-sm text-muted-foreground">768px - 1024px</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm font-medium">Desktop</div>
              <div className="flex-1 h-2 bg-gradient-to-r from-green-500 to-green-300 rounded"></div>
              <div className="text-sm text-muted-foreground">{"> 1024px"}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
