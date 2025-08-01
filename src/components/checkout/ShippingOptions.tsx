'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck } from 'lucide-react';

interface ShippingOptionsProps {
  shipping: number;
}

export const ShippingOptions = ({ shipping }: ShippingOptionsProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Truck className="h-5 w-5 mr-3" />
          Shipping Method
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-2">
          <label className="inline-flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="shipping"
              value="standard"
              checked={shipping === 9.99}
              onChange={() => {}}
              disabled
            />
            <span>Standard Shipping (3-5 days) - 9.99 SEK</span>
          </label>
          <label className="inline-flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="shipping"
              value="free"
              checked={shipping === 0}
              onChange={() => {}}
              disabled
            />
            <span>Free Shipping (Orders over 100 SEK)</span>
          </label>
        </div>
      </CardContent>
    </Card>
  );
};
