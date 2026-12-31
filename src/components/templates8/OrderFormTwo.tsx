import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, AlertCircle } from 'lucide-react';
import type { OrderRecord } from '../LandingPageAdminPanel';
import { buildOrderRecord } from './templateTypes';

interface OrderFormTwoProps {
  productName?: string;
  productPrice?: number;
  productImage?: string;
  insideDhakaCharge?: number;
  outsideDhakaCharge?: number;
  onPlaceOrder?: (order: OrderRecord) => void;
}

type ShippingOptionId = 'free' | 'inside_dhaka' | 'outside_dhaka';

interface FormValues {
  email: string;
  name: string;
  address: string;
  phone: string;
  notes: string;
}

interface FormErrors {
  email?: string;
  name?: string;
  address?: string;
  phone?: string;
}

interface SubmittedOrder extends FormValues {
  orderNumber: string;
  quantity: number;
  shippingLabel: string;
  shippingCost: number;
  total: number;
}

function formatTakaSuffix(amount: number): string {
  return `${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}৳`;
}

export default function OrderFormTwo({
  productName = 'নামাজের খিমার',
  productPrice = 1090,
  productImage = '/assets/templates8/images/khimar_floral_folded_1798432365673.jpg',
  insideDhakaCharge = 60,
  outsideDhakaCharge = 120,
  onPlaceOrder,
}: OrderFormTwoProps) {
  const SHIPPING_OPTIONS: Array<{
    id: ShippingOptionId;
    label: string;
    cost: number;
    priceText?: string;
  }> = [
    { id: 'free', label: 'Free shipping', cost: 0 },
    { id: 'inside_dhaka', label: 'Inside Dhaka', cost: insideDhakaCharge, priceText: `${insideDhakaCharge.toFixed(2)}৳` },
    { id: 'outside_dhaka', label: 'Outside Dhaka', cost: outsideDhakaCharge, priceText: `${outsideDhakaCharge.toFixed(2)}৳` },
  ];
  const [form, setForm] = useState<FormValues>({
    email: '',
    name: '',
    address: '',
    phone: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [quantity, setQuantity] = useState<number>(1);
  const [shippingId, setShippingId] = useState<ShippingOptionId>('free');
  const [imageError, setImageError] = useState<boolean>(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) ?? SHIPPING_OPTIONS[0];

  const subtotal = productPrice * quantity;
  const total = subtotal + selectedShipping.cost;

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors && errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.email.trim()) {
      next.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (!form.name.trim()) {
      next.name = 'আপনার নাম লিখুন';
    }
    if (!form.address.trim()) {
      next.address = 'আপনার ঠিকানা লিখুন';
    }
    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) {
      next.phone = 'ফোন নাম্বার লিখুন';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 14) {
      next.phone = 'সঠিক মোবাইল নাম্বার লিখুন';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const orderNum = String(Math.floor(1000 + Math.random() * 9000));
    const trimmedName = form.name.trim();
    const trimmedAddress = form.address.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedNotes = form.notes.trim();
    setSubmittedOrder({
      orderNumber: orderNum,
      email: form.email.trim(),
      name: trimmedName,
      address: trimmedAddress,
      phone: trimmedPhone,
      notes: trimmedNotes,
      quantity,
      shippingLabel: selectedShipping.label,
      shippingCost: selectedShipping.cost,
      total,
    });
    onPlaceOrder?.(
      buildOrderRecord({
        orderNumber: orderNum,
        productTitle: productName,
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        customerAddress: trimmedAddress,
        quantity,
        subtotal,
        deliveryCharge: selectedShipping.cost,
        deliveryArea: shippingId === 'outside_dhaka' ? 'outside' : 'inside',
        paymentMethod: 'cod',
        totalAmount: total,
        notes: trimmedNotes || undefined,
      })
    );
  };

  const handleNewOrder = () => {
    setSubmittedOrder(null);
    setForm({ email: '', name: '', address: '', phone: '', notes: '' });
    setQuantity(1);
    setShippingId('free');
    setErrors({});
  };

  const hasBillingErrors = Boolean(errors.name || errors.address || errors.phone);

  return (
    <div
      id="order-form-3"
      data-no-inline-edit="true"
      className="w-full bg-[#ff5a10] flex items-start justify-center px-3 py-8 sm:px-8 sm:py-12 font-sans"
    >
      <section
        aria-label="Form 2 Order form"
        className="w-full max-w-[1060px] bg-white rounded-[10px] border-t-[4px] border-t-[#5c54f5] shadow-[0_12px_36px_rgba(0,0,0,0.10)] overflow-hidden"
      >
        {submittedOrder ? (
          <div className="p-6 sm:p-12">
            <div className="max-w-[540px] mx-auto border border-[#e5e7eb] rounded-[8px] p-6 sm:p-8 text-center">
              <CheckCircle2
                className="w-11 h-11 text-[#ff5a10] mx-auto mb-3"
                aria-hidden="true"
              />
              <h2 className="font-bn text-[22px] font-bold text-[#1f2937]">
                আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে
              </h2>
              <p className="text-[14px] text-[#525866] mt-1.5 font-bn">
                অর্ডার নাম্বার{' '}
                <span className="font-sans font-semibold text-[#1f2937] tabular-nums">
                  #{submittedOrder.orderNumber}
                </span>
              </p>

              <dl className="mt-6 border-t border-b border-[#eceef1] py-4 space-y-2.5 text-left text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Email</dt>
                  <dd className="text-[#1f2937] font-medium text-right break-all">
                    {submittedOrder.email}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866] font-bn">নাম</dt>
                  <dd className="text-[#1f2937] font-medium text-right">
                    {submittedOrder.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866] font-bn">ঠিকানা</dt>
                  <dd className="text-[#1f2937] font-medium text-right">
                    {submittedOrder.address}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866] font-bn">ফোন</dt>
                  <dd className="text-[#1f2937] font-medium tabular-nums text-right">
                    {submittedOrder.phone}
                  </dd>
                </div>
                {submittedOrder.notes && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#525866]">Notes</dt>
                    <dd className="text-[#1f2937] font-medium text-right">
                      {submittedOrder.notes}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866] font-bn">পণ্য</dt>
                  <dd className="text-[#1f2937] font-medium font-bn text-right">
                    {productName}{' '}
                    <span className="font-sans tabular-nums">
                      × {submittedOrder.quantity}
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Shipping</dt>
                  <dd className="text-[#1f2937] font-medium text-right tabular-nums">
                    {submittedOrder.shippingCost === 0
                      ? submittedOrder.shippingLabel
                      : `${submittedOrder.shippingLabel} (${formatTakaSuffix(
                          submittedOrder.shippingCost
                        )})`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-2.5 border-t border-[#eceef1]">
                  <dt className="text-[#1f2937] font-semibold">Total</dt>
                  <dd className="text-[#ff5a10] font-bold tabular-nums text-[15px]">
                    {formatTakaSuffix(submittedOrder.total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[13px] text-[#525866] font-bn">
                খুব শীঘ্রই আমাদের প্রতিনিধি আপনার সাথে যোগাযোগ করবেন।
              </p>

              <button
                type="button"
                onClick={handleNewOrder}
                className="mt-6 w-full sm:w-auto px-7 py-2.5 min-h-[44px] bg-[#ff5a10] hover:bg-[#e64d09] text-white text-[15px] font-semibold font-bn rounded-[6px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a10] cursor-pointer whitespace-nowrap"
              >
                নতুন অর্ডার করুন
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-5 sm:p-9 lg:px-14 lg:py-11"
          >
            <div className="grid grid-cols-1 sm:grid-cols-[1.26fr_0.74fr] gap-8 sm:gap-9 lg:gap-14 items-start">
              {/* LEFT COLUMN on desktop, below Your order on mobile */}
              <div className="min-w-0 order-2 sm:order-1">
                {/* 1. Customer information */}
                <div>
                  <h2 className="text-[15px] font-semibold text-[#111827] mb-3">
                    Customer information
                  </h2>
                  <input
                    id="f2-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Email Address *"
                    aria-label="Email Address"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'f2-email-error' : undefined}
                    className={`w-full h-[46px] px-4 rounded-[5px] border bg-white text-[13.5px] text-[#111827] placeholder:text-[#8c94a0] transition-colors focus:outline-none focus-visible:border-[#5c54f5] focus-visible:ring-2 focus-visible:ring-[#5c54f5]/15 ${
                      errors.email ? 'border-[#dc2626]' : 'border-[#e2e5e9]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="f2-email-error"
                      className="mt-1.5 flex items-center gap-1 text-[12px] text-[#dc2626]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* 2. Billing details */}
                <div className="mt-7">
                  <h2 className="text-[15px] font-semibold text-[#111827] mb-3">
                    Billing details
                  </h2>
                  <div className="border border-[#e2e5e9] rounded-[5px] divide-y divide-[#eaedf0] bg-white overflow-hidden">
                    <div className="px-4 py-2.5 transition-colors focus-within:bg-[#fafbff]">
                      <label
                        htmlFor="f2-name"
                        className="block font-bn text-[11px] font-medium text-[#6b7280] leading-tight"
                      >
                        আপনার নাম{' '}
                        <span className="text-[#dc2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="f2-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="আপনার নাম লিখুন"
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full pt-0.5 text-[14px] font-bn text-[#111827] placeholder:text-[#a1a8b3] bg-transparent focus:outline-none"
                      />
                    </div>

                    <div className="px-4 py-2.5 transition-colors focus-within:bg-[#fafbff]">
                      <label
                        htmlFor="f2-address"
                        className="block font-bn text-[11px] font-medium text-[#6b7280] leading-tight"
                      >
                        আপনার সম্পূর্ণ ঠিকানা{' '}
                        <span className="text-[#dc2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="f2-address"
                        name="address"
                        type="text"
                        required
                        autoComplete="street-address"
                        placeholder="বাসা/রোড, এলাকা, জেলা"
                        value={form.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        aria-invalid={Boolean(errors.address)}
                        className="w-full pt-0.5 text-[14px] font-bn text-[#111827] placeholder:text-[#a1a8b3] bg-transparent focus:outline-none"
                      />
                    </div>

                    <div className="px-4 py-2.5 transition-colors focus-within:bg-[#fafbff]">
                      <label
                        htmlFor="f2-phone"
                        className="block font-bn text-[11px] font-medium text-[#6b7280] leading-tight"
                      >
                        ফোন নাম্বার{' '}
                        <span className="text-[#dc2626]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="f2-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        placeholder="01XXXXXXXXX"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full pt-0.5 text-[14px] text-[#111827] tabular-nums placeholder:text-[#a1a8b3] bg-transparent focus:outline-none"
                      />
                    </div>
                  </div>

                  {hasBillingErrors && (
                    <div className="mt-1.5 space-y-1">
                      {errors.name && (
                        <p className="flex items-center gap-1 text-[12px] text-[#dc2626] font-bn">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                      {errors.address && (
                        <p className="flex items-center gap-1 text-[12px] text-[#dc2626] font-bn">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.address}</span>
                        </p>
                      )}
                      {errors.phone && (
                        <p className="flex items-center gap-1 text-[12px] text-[#dc2626] font-bn">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  )}

                  <textarea
                    id="f2-notes"
                    name="notes"
                    rows={2}
                    placeholder="Notes about your order, e.g. special notes for delivery."
                    aria-label="Order notes"
                    value={form.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    className="mt-3 w-full px-4 py-3 rounded-[5px] border border-[#e2e5e9] bg-white text-[13px] text-[#111827] placeholder:text-[#8c94a0] resize-y transition-colors focus:outline-none focus-visible:border-[#5c54f5] focus-visible:ring-2 focus-visible:ring-[#5c54f5]/15"
                  />
                </div>

                {/* 3. Shipping */}
                <div className="mt-7">
                  <h2 className="text-[15px] font-semibold text-[#111827] mb-3">
                    Shipping
                  </h2>
                  <div className="border border-[#e2e5e9] rounded-[5px] divide-y divide-[#eaedf0] bg-white overflow-hidden">
                    {SHIPPING_OPTIONS.map((option) => {
                      const isSelected = shippingId === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-center justify-between gap-4 px-4 py-3 min-h-[46px] cursor-pointer transition-colors select-none ${
                            isSelected ? 'bg-[#fafbff]' : 'hover:bg-[#f9fafb]'
                          }`}
                        >
                          <span className="flex items-center gap-3 text-[13.5px] text-[#374151]">
                            <input
                              type="radio"
                              name="f2_shipping"
                              value={option.id}
                              checked={isSelected}
                              onChange={() => setShippingId(option.id)}
                              className="w-3.5 h-3.5 accent-[#5c54f5] cursor-pointer"
                            />
                            <span className={isSelected ? 'font-medium text-[#111827]' : ''}>
                              {option.label}
                            </span>
                          </span>
                          {option.priceText ? (
                            <span className="text-[13px] font-medium text-[#1f2937] tabular-nums whitespace-nowrap">
                              {option.priceText}
                            </span>
                          ) : null}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Payment */}
                <div className="mt-7">
                  <h2 className="text-[15px] font-semibold text-[#111827] mb-3">
                    Payment
                  </h2>
                  <div className="border border-[#e2e5e9] rounded-[5px] overflow-hidden bg-white">
                    <div className="px-4 py-3.5 border-b border-[#eaedf0]">
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <input
                          type="radio"
                          name="f2_payment"
                          value="cod"
                          checked
                          readOnly
                          className="w-3.5 h-3.5 accent-[#5c54f5] cursor-pointer"
                        />
                        <span className="text-[13.5px] font-medium text-[#111827]">
                          Cash on delivery
                        </span>
                      </label>
                    </div>
                    <div className="bg-[#f8f9fb] px-4 py-3 text-[12.5px] text-[#525866]">
                      Pay with cash upon delivery.
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-5 w-full min-h-[48px] bg-[#ff5a10] hover:bg-[#e64d09] active:scale-[0.99] text-white font-bn text-[16px] font-bold px-6 py-3 rounded-[5px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a10] cursor-pointer whitespace-nowrap"
                  >
                    অর্ডার কনফার্ম করুন{' '}
                    <span className="font-sans tabular-nums">
                      {formatTakaSuffix(total)}
                    </span>
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN on desktop, at the very top on mobile */}
              <div className="min-w-0 order-1 sm:order-2">
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3">
                  Your order
                </h2>
                <div className="border border-[#e2e5e9] rounded-[6px] bg-white overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#eaedf0] text-[13px] font-medium text-[#4b5563]">
                    <span>Product</span>
                    <span>Subtotal</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#eaedf0]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-[46px] h-[46px] shrink-0 rounded-[4px] border border-[#e5e7eb] overflow-hidden bg-[#f5f3ef]">
                        {!imageError ? (
                          <img
                            src={productImage}
                            alt={productName}
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] font-bn text-[#525866] text-center leading-tight">
                            খিমার
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bn text-[13.5px] font-medium text-[#1f2937] leading-snug truncate">
                          {productName}
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#6b7280] tabular-nums">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            disabled={quantity <= 1}
                            className="w-4 h-4 inline-flex items-center justify-center rounded-[2px] border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
                          >
                            <Minus className="w-2.5 h-2.5" aria-hidden="true" />
                          </button>
                          <span>× {quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                            className="w-4 h-4 inline-flex items-center justify-center rounded-[2px] border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6] transition-colors cursor-pointer"
                          >
                            <Plus className="w-2.5 h-2.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <span className="text-[13px] text-[#374151] tabular-nums whitespace-nowrap shrink-0">
                      {formatTakaSuffix(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#eaedf0] text-[13px]">
                    <span className="text-[#4b5563]">Subtotal</span>
                    <span className="text-[#374151] tabular-nums whitespace-nowrap">
                      {formatTakaSuffix(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#eaedf0] text-[13px]">
                    <span className="text-[#4b5563]">Shipping</span>
                    <span className="text-[#374151] tabular-nums whitespace-nowrap">
                      {selectedShipping.cost === 0
                        ? selectedShipping.label
                        : formatTakaSuffix(selectedShipping.cost)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between px-5 py-4 text-[15px]">
                    <span className="font-semibold text-[#111827]">Total</span>
                    <span className="font-bold text-[#111827] tabular-nums whitespace-nowrap">
                      {formatTakaSuffix(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
