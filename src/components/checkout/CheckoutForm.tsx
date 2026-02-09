import React, { useState } from 'react';
import type { CustomerInfo } from '../../types/orderDto';
import { validateEmail, validatePhone, validateRequired, validatePostalCode } from '../../utils/validators';
import { useLanguage } from '../../i18n/LanguageContext';

interface CheckoutFormProps {
  onSubmit: (customerInfo: CustomerInfo) => void;
  loading?: boolean;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ onSubmit, loading = false }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CustomerInfo]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<CustomerInfo> = {};

    if (!validateRequired(formData.name)) {
      newErrors.name = 'Name is required';
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Invalid phone number (format: 010-1234-5678)';
    }
    if (!validateRequired(formData.address)) {
      newErrors.address = 'Address is required';
    }
    if (!validateRequired(formData.city)) {
      newErrors.city = 'City is required';
    }
    if (!validatePostalCode(formData.postalCode)) {
      newErrors.postalCode = 'Invalid postal code (5 digits)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {t('shippingInfo')}
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {t('name')}
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${errors.name
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-200 dark:border-gray-800 focus:ring-gray-900 dark:focus:ring-gray-100'
            }`}
        />
        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {t('email')}
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${errors.email
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-200 dark:border-gray-800 focus:ring-gray-900 dark:focus:ring-gray-100'
            }`}
        />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {t('phone')}
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="010-1234-5678"
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${errors.phone
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-200 dark:border-gray-800 focus:ring-gray-900 dark:focus:ring-gray-100'
            }`}
        />
        {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {t('address')}
        </label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${errors.address
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-200 dark:border-gray-800 focus:ring-gray-900 dark:focus:ring-gray-100'
            }`}
        />
        {errors.address && <p className="mt-1 text-sm text-red-500">{errors.address}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
            {t('city')}
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${errors.city
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-200 dark:border-gray-800 focus:ring-gray-900 dark:focus:ring-gray-100'
              }`}
          />
          {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
            {t('postalCode')}
          </label>
          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="12345"
            className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${errors.postalCode
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-200 dark:border-gray-800 focus:ring-gray-900 dark:focus:ring-gray-100'
              }`}
          />
          {errors.postalCode && <p className="mt-1 text-sm text-red-500">{errors.postalCode}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-6 bg-black dark:bg-white text-white dark:text-black rounded-lg font-semibold hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? t('processing') : t('placeOrder')}
      </button>
    </form>
  );
};

export default CheckoutForm;
