'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin } from 'lucide-react';
import { CheckoutForm, FormField } from './types';

interface ShippingAddressFormProps {
  formData: CheckoutForm;
  formErrors: Partial<CheckoutForm>;
  onInputChange: (field: FormField, value: string) => void;
}

export const ShippingAddressForm = ({
  formData,
  formErrors,
  onInputChange,
}: ShippingAddressFormProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <MapPin className="h-5 w-5 mr-3" />
          Shipping Address
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="address">Address *</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => onInputChange('address', e.target.value)}
            className={formErrors.address ? 'border-red-500' : ''}
          />
          {formErrors.address && (
            <p className="text-red-500 text-sm">{formErrors.address}</p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              value={formData.city}
              onChange={(e) => onInputChange('city', e.target.value)}
              className={formErrors.city ? 'border-red-500' : ''}
            />
            {formErrors.city && (
              <p className="text-red-500 text-sm">{formErrors.city}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">State / Province</Label>
            <Input
              id="state"
              value={formData.state}
              onChange={(e) => onInputChange('state', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zipCode">ZIP / Postal Code *</Label>
            <Input
              id="zipCode"
              value={formData.zipCode}
              onChange={(e) => onInputChange('zipCode', e.target.value)}
              className={formErrors.zipCode ? 'border-red-500' : ''}
            />
            {formErrors.zipCode && (
              <p className="text-red-500 text-sm">{formErrors.zipCode}</p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Select
            value={formData.country}
            onValueChange={(value) => onInputChange('country', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SE">Sweden</SelectItem>
              <SelectItem value="NO">Norway</SelectItem>
              <SelectItem value="FI">Finland</SelectItem>
              <SelectItem value="DK">Denmark</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};
