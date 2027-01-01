import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, AlertCircle } from 'lucide-react';
import type { OrderRecord } from '../LandingPageAdminPanel';
import { buildOrderRecord } from './templateTypes';

export interface OrderFormOnePackage {
  id: string;
  label: string;
  price: number;
  regularPrice?: number;
  badge?: string;
}

interface OrderFormOneProps {
  productName?: string;
  productPrice?: number;
  productImage?: string;
  variant?: 'charcoal' | 'coral' | 'emerald' | 'rosewood' | 'brassGold';
  sectionId?: string;
  headerTitle?: string;
  packages?: OrderFormOnePackage[];
  onPlaceOrder?: (order: OrderRecord) => void;
}

interface FormValues {
  name: string;
  address: string;
  phone: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
}

interface SubmittedOrder extends FormValues {
  orderNumber: string;
  quantity: number;
  total: number;
  paymentMethod: string;
}

function formatPrice(amount: number): string {
  return `৳ ${amount.toFixed(2)}`;
}

export default function OrderFormOne({
  productName = 'কালোজিরা ফুলের মধু',
  productPrice = 960,
  productImage = '/assets/templates8/images/kalojira_honey_jars_1798420579624.jpg',
  variant = 'charcoal',
  sectionId = 'order-form',
  headerTitle = 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
  packages,
  onPlaceOrder,
}: OrderFormOneProps) {
  const theme =
    variant === 'coral'
      ? {
          outerBg: 'bg-[#f8f8f8]',
          cardBorder: 'border border-[#f15a4a]/45 rounded-[4px] bg-white shadow-sm',
          headerBg: 'bg-white border-b border-gray-200',
          headerText: 'text-[#222222]',
          checkText: 'text-[#f15a4a]',
          totalText: 'text-[#e04838]',
          btn: 'bg-[#f15a4a] hover:bg-[#dc4838] text-white focus-visible:outline-[#f15a4a]',
          focus: 'focus-visible:ring-[#f15a4a]/35 focus-visible:border-[#f15a4a]',
          radio: 'accent-[#f15a4a]',
          noteBg: 'bg-[#fef2f0]',
          noteText: 'text-[#7c2d24]',
        }
      : variant === 'emerald'
        ? {
            outerBg: 'bg-[#f2fbf5]',
            cardBorder: 'border border-[#009944]/40 rounded-[6px] bg-white shadow-sm',
            headerBg: 'bg-[#009944]',
            headerText: 'text-white',
            checkText: 'text-[#009944]',
            totalText: 'text-[#007a36]',
            btn: 'bg-[#009944] hover:bg-[#007a36] text-white focus-visible:outline-[#009944]',
            focus: 'focus-visible:ring-[#009944]/35 focus-visible:border-[#009944]',
            radio: 'accent-[#009944]',
            noteBg: 'bg-[#e8f7ee]',
            noteText: 'text-[#0a5229]',
          }
        : variant === 'rosewood'
          ? {
              outerBg: 'bg-[#fdf8f6]',
              cardBorder:
                'border border-[#881337]/35 rounded-[6px] bg-white shadow-[0_6px_22px_rgba(136,19,55,0.08)]',
              headerBg: 'bg-[#881337]',
              headerText: 'text-white',
              checkText: 'text-[#9f1239]',
              totalText: 'text-[#9f1239]',
              btn: 'bg-[#9f1239] hover:bg-[#881337] text-white focus-visible:outline-[#881337]',
              focus: 'focus-visible:ring-[#9f1239]/30 focus-visible:border-[#881337]',
              radio: 'accent-[#881337]',
              noteBg: 'bg-[#fdf2f4]',
              noteText: 'text-[#6d142f]',
            }
          : variant === 'brassGold'
            ? {
                outerBg: 'bg-[#fffbeb]',
                cardBorder:
                  'border-2 border-[#b45309]/45 rounded-[5px] bg-white shadow-[0_8px_24px_rgba(180,83,9,0.10)]',
                headerBg: 'bg-[#b45309]',
                headerText: 'text-white',
                checkText: 'text-[#047857]',
                totalText: 'text-[#b45309]',
                btn: 'bg-[#047857] hover:bg-[#065f46] text-white focus-visible:outline-[#047857]',
                focus: 'focus-visible:ring-[#b45309]/35 focus-visible:border-[#b45309]',
                radio: 'accent-[#b45309]',
                noteBg: 'bg-[#fef3c7]/65',
                noteText: 'text-[#78350f]',
              }
            : {
                outerBg: 'bg-[#f7f7f7]',
                cardBorder:
                  'border border-[#374144]/30 rounded-[4px] bg-white shadow-[0_6px_22px_rgba(0,0,0,0.08)]',
                headerBg: 'bg-[#374144]',
                headerText: 'text-white',
                checkText: 'text-[#29a3e3]',
                totalText: 'text-[#dc2626]',
                btn: 'bg-[#ffc400] hover:bg-[#eab308] text-[#1a1a1a] focus-visible:outline-[#374144]',
                focus: 'focus-visible:ring-[#ffc400]/60 focus-visible:border-[#374144]',
                radio: 'accent-[#374144]',
                noteBg: 'bg-[#e6e9eb]',
                noteText: 'text-[#374144]',
              };
  const [form, setForm] = useState<FormValues>({
    name: '',
    address: '',
    phone: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages?.[0]?.id ?? '');
  const [paymentMethod, setPaymentMethod] = useState<'cod'>('cod');
  const [imageError, setImageError] = useState<boolean>(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  const activePackage =
    packages && packages.length > 0
      ? packages.find((p) => p.id === selectedPkgId) ?? packages[0]
      : null;
  const activeUnitPrice = activePackage ? activePackage.price : productPrice;
  const activeProductLabel = activePackage ? `${productName} (${activePackage.label})` : productName;

  const subtotal = activeUnitPrice * quantity;
  const total = subtotal;

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'আপনার নাম লিখুন';
    }
    if (!form.address.trim()) {
      next.address = 'আপনার সম্পূর্ণ ঠিকানা লিখুন';
    }
    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) {
      next.phone = 'আপনার ফোন নাম্বার লিখুন';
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
    setSubmittedOrder({
      orderNumber: orderNum,
      name: trimmedName,
      address: trimmedAddress,
      phone: trimmedPhone,
      quantity,
      total,
      paymentMethod: 'Cash on delivery',
    });
    onPlaceOrder?.(
      buildOrderRecord({
        orderNumber: orderNum,
        productTitle: activeProductLabel,
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        customerAddress: trimmedAddress,
        quantity,
        subtotal,
        deliveryCharge: 0,
        deliveryArea: 'inside',
        paymentMethod: 'cod',
        totalAmount: total,
      })
    );
  };

  const handleNewOrder = () => {
    setSubmittedOrder(null);
    setForm({ name: '', address: '', phone: '' });
    setQuantity(1);
    if (packages && packages.length > 0) {
      setSelectedPkgId(packages[0].id);
    }
    setErrors({});
  };

  return (
    <div
      id={sectionId}
      data-no-inline-edit="true"
      className={`w-full ${theme.outerBg} flex items-center justify-center px-3 py-8 sm:px-6 sm:py-12 font-sans`}
    >
      <section
        aria-label="Form 1 Order form"
        className={`w-full max-w-[960px] ${theme.cardBorder} overflow-hidden`}
      >
        <div className={`w-full ${theme.headerBg} px-4 py-3 sm:py-3.5 text-center`}>
          <h2 className={`font-headline text-[20px] sm:text-[26px] font-bold leading-snug ${theme.headerText} tracking-normal`}>
            {headerTitle}
          </h2>
        </div>

        {submittedOrder ? (
          <div className="p-6 sm:p-10">
            <div className="max-w-[540px] mx-auto bg-white border border-[#d6d6d6] rounded-[3px] p-6 sm:p-8 text-center">
              <CheckCircle2
                className={`w-11 h-11 ${theme.checkText} mx-auto mb-3`}
                aria-hidden="true"
              />
              <h3 className="font-bn text-[22px] font-bold text-[#1f1f1f]">
                আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে
              </h3>
              <p className="text-[14px] text-[#555555] mt-1.5 font-bn">
                অর্ডার নাম্বার{' '}
                <span className="font-sans font-semibold text-[#1f1f1f] tabular-nums">
                  #{submittedOrder.orderNumber}
                </span>
              </p>

              <dl className="mt-6 border-t border-b border-dashed border-[#d4d4d4] py-4 space-y-2.5 text-left text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">নাম</dt>
                  <dd className="text-[#1f1f1f] font-medium text-right">
                    {submittedOrder.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">ঠিকানা</dt>
                  <dd className="text-[#1f1f1f] font-medium text-right">
                    {submittedOrder.address}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">ফোন</dt>
                  <dd className="text-[#1f1f1f] font-medium tabular-nums text-right">
                    {submittedOrder.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">পণ্য</dt>
                  <dd className="text-[#1f1f1f] font-medium font-bn text-right">
                    {activeProductLabel}{' '}
                    <span className="font-sans tabular-nums">
                      × {submittedOrder.quantity}
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555]">Payment method</dt>
                  <dd className="text-[#1f1f1f] font-medium text-right">
                    {submittedOrder.paymentMethod}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-dashed border-[#e0e0e0]">
                  <dt className="text-[#1f1f1f] font-semibold">Total</dt>
                  <dd className={`${theme.totalText} font-bold tabular-nums text-[15px]`}>
                    {formatPrice(submittedOrder.total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[13px] text-[#555555] font-bn">
                খুব শীঘ্রই আমাদের প্রতিনিধি আপনার সাথে যোগাযোগ করবেন।
              </p>

              <button
                type="button"
                onClick={handleNewOrder}
                className={`mt-6 w-full sm:w-auto px-7 py-2.5 min-h-[44px] ${theme.btn} text-[15px] font-bold font-bn rounded-none shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap`}
              >
                নতুন অর্ডার করুন
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-5 sm:p-8 md:px-9 md:py-8"
          >
            {packages && packages.length > 0 && (
              <div className="mb-7 pb-6 border-b border-dashed border-[#cfcfcf]">
                <h3 className="font-bn text-[16px] font-bold text-[#222222] mb-3">
                  প্যাকেজ বেছে নিন (কম্বো অফার)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {packages.map((pkg) => {
                    const isSelected = activePackage?.id === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className={`text-left p-3.5 rounded-none border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? `${theme.noteBg} border-[#1f2937] shadow-xs`
                            : 'bg-[#fafafa] border-[#dcdcdc] hover:border-[#9ca3af]'
                        }`}
                      >
                        <div className="min-w-0">
                          {pkg.badge && (
                            <span className={`inline-block text-[11px] font-bold font-bn ${theme.totalText} mb-0.5`}>
                              {pkg.badge}
                            </span>
                          )}
                          <p className="font-bn text-[14.5px] font-bold text-[#1f1f1f] leading-snug">
                            {pkg.label}
                          </p>
                        </div>
                        <div className="text-right shrink-0 tabular-nums">
                          {pkg.regularPrice && (
                            <span className="block text-[11px] text-[#767676] line-through">
                              ৳{pkg.regularPrice}
                            </span>
                          )}
                          <span className={`block text-[15px] font-bold ${theme.totalText}`}>
                            ৳{pkg.price}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-8 md:gap-12 items-start">
              {/* Billing Details */}
              <div>
                <h3 className="text-[17px] font-semibold text-[#222222] mb-5">
                  Billing details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="f1-billing-name"
                      className="block font-bn text-[14px] font-medium text-[#2c2c2c] mb-1.5"
                    >
                      আপনার নাম{' '}
                      <span className="text-[#d63638]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="f1-billing-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'f1-billing-name-error' : undefined
                      }
                      className={`w-full h-[42px] min-h-[42px] bg-[#fbfbfb] border rounded-[3px] px-3 text-[15px] text-[#222222] placeholder:text-[#8c8c8c] transition-colors focus:outline-none focus-visible:ring-2 ${theme.focus} ${
                        errors.name ? 'border-[#dc2626]' : 'border-[#cfcfcf]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="f1-billing-name-error"
                        className="mt-1 flex items-center gap-1 text-[12px] text-[#c02a2c] font-bn"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f1-billing-address"
                      className="block font-bn text-[14px] font-medium text-[#2c2c2c] mb-1.5"
                    >
                      আপনার সম্পূর্ণ ঠিকানা{' '}
                      <span className="text-[#d63638]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="f1-billing-address"
                      name="address"
                      type="text"
                      required
                      autoComplete="street-address"
                      placeholder="House number and street name"
                      value={form.address}
                      onChange={(e) =>
                        handleFieldChange('address', e.target.value)
                      }
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={
                        errors.address ? 'f1-billing-address-error' : undefined
                      }
                      className={`w-full h-[42px] min-h-[42px] bg-[#fbfbfb] border rounded-[3px] px-3 text-[14px] text-[#222222] placeholder:text-[#767676] transition-colors focus:outline-none focus-visible:ring-2 ${theme.focus} ${
                        errors.address ? 'border-[#dc2626]' : 'border-[#cfcfcf]'
                      }`}
                    />
                    {errors.address && (
                      <p
                        id="f1-billing-address-error"
                        className="mt-1 flex items-center gap-1 text-[12px] text-[#c02a2c] font-bn"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f1-billing-phone"
                      className="block font-bn text-[14px] font-medium text-[#2c2c2c] mb-1.5"
                    >
                      আপনার ফোন নাম্বার{' '}
                      <span className="text-[#d63638]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="f1-billing-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'f1-billing-phone-error' : undefined
                      }
                      className={`w-full h-[42px] min-h-[42px] bg-[#fbfbfb] border rounded-[3px] px-3 text-[15px] text-[#222222] tabular-nums placeholder:text-[#8c8c8c] transition-colors focus:outline-none focus-visible:ring-2 ${theme.focus} ${
                        errors.phone ? 'border-[#dc2626]' : 'border-[#cfcfcf]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="f1-billing-phone-error"
                        className="mt-1 flex items-center gap-1 text-[12px] text-[#c02a2c] font-bn"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Your Order */}
              <div>
                <h3 className="text-[17px] font-semibold text-[#222222] mb-5">
                  Your order
                </h3>

                <div className="w-full text-[14px]">
                  <div className="flex items-center justify-between border-b border-dashed border-[#cfcfcf] pb-2.5 text-[13px] font-semibold text-[#2c2c2c]">
                    <span>Product</span>
                    <span>Subtotal</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#cfcfcf] py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-[52px] h-[52px] shrink-0 bg-white border border-[#dcdcdc] rounded-[2px] p-0.5 overflow-hidden">
                        {!imageError ? (
                          <img
                            src={productImage}
                            alt={productName}
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#e4d5cc] flex items-center justify-center text-[10px] font-bn text-[#5c311f] text-center leading-tight">
                            মধু
                          </div>
                        )}
                      </div>
                      <span className="font-bn text-[14px] font-medium text-[#333333] leading-snug">
                        {activeProductLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2c2c2c] tabular-nums"
                        aria-label="Quantity"
                      >
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            setQuantity((q) => Math.max(1, q - 1))
                          }
                          disabled={quantity <= 1}
                          className="w-5 h-5 inline-flex items-center justify-center rounded-[2px] text-[#555555] hover:bg-[#e5e7eb] hover:text-[#111111] disabled:opacity-35 disabled:hover:bg-transparent transition-colors focus-visible:outline-2 focus-visible:outline-[#374144] cursor-pointer disabled:cursor-default"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center select-none">
                          × {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            setQuantity((q) => Math.min(20, q + 1))
                          }
                          className="w-5 h-5 inline-flex items-center justify-center rounded-[2px] text-[#555555] hover:bg-[#e5e7eb] hover:text-[#111111] transition-colors focus-visible:outline-2 focus-visible:outline-[#374144] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-[14px] text-[#333333] tabular-nums whitespace-nowrap">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-b border-dashed border-[#cfcfcf] py-3 text-[14px]">
                    <span className="font-medium text-[#333333]">Subtotal</span>
                    <span className="text-[#333333] tabular-nums whitespace-nowrap">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="font-semibold text-[#1f1f1f]">Total</span>
                    <span className="font-bold text-[#1f1f1f] tabular-nums whitespace-nowrap">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <div className="mt-2 bg-[#f4f5f6] rounded-[3px] p-4 border border-black/5">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="radio"
                      name={`f1_payment_method_${sectionId}`}
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className={`w-3.5 h-3.5 ${theme.radio} cursor-pointer`}
                    />
                    <span className="text-[14px] font-medium text-[#222222]">
                      Cash on delivery
                    </span>
                  </label>
                  <div className={`relative mt-3 ${theme.noteBg} rounded-[2px] px-3.5 py-2.5 text-[13px] ${theme.noteText}`}>
                    <span
                      aria-hidden="true"
                      className={`absolute -top-1.5 left-4 w-3 h-3 ${theme.noteBg} rotate-45`}
                    />
                    <p className="relative">Pay with cash upon delivery.</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`mt-4 w-full min-h-[46px] ${theme.btn} active:scale-[0.99] font-headline text-[16px] font-bold px-5 py-3 rounded-none shadow-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap`}
                >
                  অর্ডার কনফার্ম করুন{' '}
                  <span className="font-sans tabular-nums">
                    {formatPrice(total)}
                  </span>
                </button>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
