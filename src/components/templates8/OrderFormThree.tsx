import React, { useState } from 'react';
import { CheckCircle2, Lock, Minus, Plus, AlertCircle } from 'lucide-react';
import type { OrderRecord } from '../LandingPageAdminPanel';
import { buildOrderRecord } from './templateTypes';

export interface OrderFormThreePackage {
  id: string;
  label: string;
  price: number;
  regularPrice?: number;
  badge?: string;
}

interface OrderFormThreeProps {
  productName?: string;
  productPrice?: number;
  productImage?: string;
  variant?:
    | 'green'
    | 'blue'
    | 'freshGreen'
    | 'maroon'
    | 'navy'
    | 'royalTeal'
    | 'royalNavy'
    | 'techOrange'
    | 'cobaltSecurity'
    | 'royalViolet';
  sectionId?: string;
  showHeader?: boolean;
  headerTitle?: string;
  packages?: OrderFormThreePackage[];
  insideDhakaCharge?: number;
  outsideDhakaCharge?: number;
  paymentPhone?: string;
  onPlaceOrder?: (order: OrderRecord) => void;
}

type ShippingId = 'inside_dhaka' | 'outside_dhaka';
type PaymentId = 'cod' | 'bkash' | 'rocket' | 'nagad';

interface FormValues {
  name: string;
  address: string;
  phone: string;
  senderNumber: string;
  trxId: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
  senderNumber?: string;
  trxId?: string;
}

interface SubmittedOrder {
  orderNumber: string;
  name: string;
  address: string;
  phone: string;
  quantity: number;
  shippingLabel: string;
  shippingCost: number;
  paymentLabel: string;
  senderNumber?: string;
  trxId?: string;
  total: number;
}

function formatPrice(amount: number): string {
  return `৳ ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function PaymentBadge({ id }: { id: PaymentId }) {
  if (id === 'bkash') {
    return (
      <img
        src="/assets/payments/bkash.svg"
        alt="bKash"
        className="h-5 w-auto max-w-[54px] object-contain shrink-0"
        draggable={false}
      />
    );
  }
  if (id === 'rocket') {
    return (
      <span
        className="inline-flex items-center justify-center w-[28px] h-[16px] rounded-[2px] bg-[#8C3494] text-white text-[8px] font-bold tracking-tight select-none"
        aria-hidden="true"
      >
        RKT
      </span>
    );
  }
  if (id === 'nagad') {
    return (
      <img
        src="/assets/payments/nagad.svg"
        alt="Nagad"
        className="h-5 w-auto max-w-[58px] object-contain shrink-0"
        draggable={false}
      />
    );
  }
  return null;
}

export default function OrderFormThree({
  productName = 'আমন ধানের লাল চাল',
  productPrice = 150,
  productImage = '/assets/templates8/images/red_rice_product_bowl_1798431789018.jpg',
  variant = 'green',
  sectionId = 'order-form-2',
  showHeader = true,
  headerTitle = 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
  packages,
  insideDhakaCharge = 70,
  outsideDhakaCharge = 130,
  paymentPhone = '01869721691',
  onPlaceOrder,
}: OrderFormThreeProps) {
  const SHIPPING_OPTIONS: Array<{
    id: ShippingId;
    label: string;
    cost: number;
  }> = [
    { id: 'inside_dhaka', label: 'ঢাকার ভিতরে', cost: insideDhakaCharge },
    { id: 'outside_dhaka', label: 'ঢাকার বাহিরে', cost: outsideDhakaCharge },
  ];

  const PAYMENT_OPTIONS: Array<{
    id: PaymentId;
    label: string;
    accountHint?: string;
  }> = [
    { id: 'cod', label: 'Cash on delivery' },
    { id: 'bkash', label: 'bKash', accountHint: `Send Money to ${paymentPhone} (Personal)` },
    { id: 'rocket', label: 'Rocket', accountHint: `Send Money to ${paymentPhone} (Personal)` },
    { id: 'nagad', label: 'Nagad', accountHint: `Send Money to ${paymentPhone} (Personal)` },
  ];
  const themeMap = {
    green: {
      accentBtn: 'bg-[#007a00] hover:bg-[#006200] focus-visible:outline-[#007a00]',
      accentText: 'text-[#007a00]',
      accentRadio: 'accent-[#007a00]',
      accentFocus: 'focus-visible:border-[#007a00] focus-visible:ring-[#007a00]/15',
      accentInputFocus: 'focus-visible:border-[#007a00]',
      selectedRowBg: 'bg-[#f1f8f1]',
      noteBg: 'bg-[#f4f7f4]',
      outerBg: 'bg-[#f4f6f4]',
      cardBorder: 'border border-[#007a00]/35 rounded-[3px] shadow-[0_6px_22px_rgba(0,0,0,0.06)]',
      headerBg: 'bg-[#007a00]',
      headerText: 'text-white',
    },
    blue: {
      accentBtn: 'bg-[#5161db] hover:bg-[#4352c4] focus-visible:outline-[#5161db]',
      accentText: 'text-[#5161db]',
      accentRadio: 'accent-[#5161db]',
      accentFocus: 'focus-visible:border-[#5161db] focus-visible:ring-[#5161db]/15',
      accentInputFocus: 'focus-visible:border-[#5161db]',
      selectedRowBg: 'bg-[#f8f9fd]',
      noteBg: 'bg-[#f9fafb]',
      outerBg: 'bg-[#f5f6f8]',
      cardBorder: 'border border-[#7d838a] rounded-[2px]',
      headerBg: 'bg-[#5161db]',
      headerText: 'text-white',
    },
    freshGreen: {
      accentBtn: 'bg-[#5fb823] hover:bg-[#4d9c19] focus-visible:outline-[#54b41e]',
      accentText: 'text-[#4da81a]',
      accentRadio: 'accent-[#54b41e]',
      accentFocus: 'focus-visible:border-[#54b41e] focus-visible:ring-[#54b41e]/15',
      accentInputFocus: 'focus-visible:border-[#54b41e]',
      selectedRowBg: 'bg-[#f3faee]',
      noteBg: 'bg-[#f4f8f1]',
      outerBg: 'bg-[#f9fbf7]',
      cardBorder: 'border-2 border-[#54b41e]/55 rounded-[4px] shadow-sm',
      headerBg: 'bg-white border-b border-[#54b41e]/30',
      headerText: 'text-[#4da81a]',
    },
    maroon: {
      accentBtn: 'bg-[#34403f] hover:bg-[#26302f] focus-visible:outline-[#5b1126]',
      accentText: 'text-[#5b1126]',
      accentRadio: 'accent-[#5b1126]',
      accentFocus: 'focus-visible:border-[#5b1126] focus-visible:ring-[#5b1126]/15',
      accentInputFocus: 'focus-visible:border-[#5b1126]',
      selectedRowBg: 'bg-[#faf2f4]',
      noteBg: 'bg-[#f6f1f2]',
      outerBg: 'bg-[#f6eff1]',
      cardBorder: 'border border-[#5b1126]/45 rounded-[8px] shadow-sm',
      headerBg: 'bg-white border-b border-[#5b1126]/15',
      headerText: 'text-[#5b1126]',
    },
    navy: {
      accentBtn: 'bg-[#0f172a] hover:bg-[#1e293b] focus-visible:outline-[#0f172a]',
      accentText: 'text-[#b45309]',
      accentRadio: 'accent-[#0f172a]',
      accentFocus: 'focus-visible:border-[#0f172a] focus-visible:ring-[#0f172a]/15',
      accentInputFocus: 'focus-visible:border-[#0f172a]',
      selectedRowBg: 'bg-[#f1f5f9]',
      noteBg: 'bg-[#f8fafc]',
      outerBg: 'bg-[#f1f5f9]',
      cardBorder: 'border border-[#0f172a]/35 rounded-[4px] shadow-[0_8px_24px_rgba(15,23,42,0.08)]',
      headerBg: 'bg-[#0f172a]',
      headerText: 'text-[#fbbf24]',
    },
    royalTeal: {
      accentBtn: 'bg-[#0b3b36] hover:bg-[#082c28] focus-visible:outline-[#0b3b36]',
      accentText: 'text-[#0b3b36]',
      accentRadio: 'accent-[#0b3b36]',
      accentFocus: 'focus-visible:border-[#0b3b36] focus-visible:ring-[#0b3b36]/15',
      accentInputFocus: 'focus-visible:border-[#0b3b36]',
      selectedRowBg: 'bg-[#f0f7f6]',
      noteBg: 'bg-[#f3f8f7]',
      outerBg: 'bg-[#f2f5f4]',
      cardBorder: 'border-2 border-[#0b3b36] rounded-[4px] shadow-[0_8px_24px_rgba(11,59,54,0.10)]',
      headerBg: 'bg-[#0b3b36]',
      headerText: 'text-[#ffd200]',
    },
    royalNavy: {
      accentBtn: 'bg-[#dc2626] hover:bg-[#b91c1c] focus-visible:outline-[#0a1a38]',
      accentText: 'text-[#0a1a38]',
      accentRadio: 'accent-[#0a1a38]',
      accentFocus: 'focus-visible:border-[#0a1a38] focus-visible:ring-[#0a1a38]/15',
      accentInputFocus: 'focus-visible:border-[#0a1a38]',
      selectedRowBg: 'bg-[#f1f5f9]',
      noteBg: 'bg-[#f8fafc]',
      outerBg: 'bg-[#f3f5f9]',
      cardBorder: 'border-2 border-[#0a1a38] rounded-[4px] shadow-[0_10px_28px_rgba(10,26,56,0.12)]',
      headerBg: 'bg-[#0a1a38]',
      headerText: 'text-[#ffd200]',
    },
    techOrange: {
      accentBtn: 'bg-[#ff5722] hover:bg-[#e64a19] focus-visible:outline-[#ff5722]',
      accentText: 'text-[#e64a19]',
      accentRadio: 'accent-[#ff5722]',
      accentFocus: 'focus-visible:border-[#ff5722] focus-visible:ring-[#ff5722]/15',
      accentInputFocus: 'focus-visible:border-[#ff5722]',
      selectedRowBg: 'bg-[#fff5f2]',
      noteBg: 'bg-[#fff7f4]',
      outerBg: 'bg-[#f4f4f5]',
      cardBorder: 'border-2 border-[#111827] rounded-[4px] shadow-[0_10px_28px_rgba(0,0,0,0.12)]',
      headerBg: 'bg-[#111827]',
      headerText: 'text-[#ff7043]',
    },
    cobaltSecurity: {
      accentBtn: 'bg-[#0c2854] hover:bg-[#081d3f] focus-visible:outline-[#0c2854]',
      accentText: 'text-[#0c2854]',
      accentRadio: 'accent-[#0284c7]',
      accentFocus: 'focus-visible:border-[#0284c7] focus-visible:ring-[#0284c7]/15',
      accentInputFocus: 'focus-visible:border-[#0284c7]',
      selectedRowBg: 'bg-[#f0f7ff]',
      noteBg: 'bg-[#f3f8ff]',
      outerBg: 'bg-[#f1f5f9]',
      cardBorder: 'border-2 border-[#0c2854] rounded-[4px] shadow-[0_10px_26px_rgba(12,40,84,0.10)]',
      headerBg: 'bg-[#0c2854]',
      headerText: 'text-white',
    },
    royalViolet: {
      accentBtn: 'bg-[#6d28d9] hover:bg-[#5b21b6] focus-visible:outline-[#6d28d9]',
      accentText: 'text-[#6d28d9]',
      accentRadio: 'accent-[#6d28d9]',
      accentFocus: 'focus-visible:border-[#6d28d9] focus-visible:ring-[#6d28d9]/15',
      accentInputFocus: 'focus-visible:border-[#6d28d9]',
      selectedRowBg: 'bg-[#f5f3ff]',
      noteBg: 'bg-[#f5f3ff]',
      outerBg: 'bg-[#f5f3ff]',
      cardBorder: 'border-2 border-[#6d28d9]/60 rounded-[6px] shadow-[0_10px_26px_rgba(109,40,217,0.10)]',
      headerBg: 'bg-[#5b21b6]',
      headerText: 'text-white',
    },
  };
  const {
    accentBtn,
    accentText,
    accentRadio,
    accentFocus,
    accentInputFocus,
    selectedRowBg,
    noteBg,
    outerBg,
    cardBorder,
    headerBg,
    headerText,
  } = themeMap[variant];
  const [form, setForm] = useState<FormValues>({
    name: '',
    address: '',
    phone: '',
    senderNumber: '',
    trxId: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages?.[0]?.id ?? '');
  const [shippingId, setShippingId] = useState<ShippingId>('inside_dhaka');
  const [paymentId, setPaymentId] = useState<PaymentId>('cod');
  const [showPrivacyNote, setShowPrivacyNote] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  const activePackage =
    packages && packages.length > 0
      ? packages.find((p) => p.id === selectedPkgId) ?? packages[0]
      : null;
  const activeUnitPrice = activePackage ? activePackage.price : productPrice;
  const activeProductLabel = activePackage ? `${productName} (${activePackage.label})` : productName;

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) ?? SHIPPING_OPTIONS[0];
  const selectedPayment =
    PAYMENT_OPTIONS.find((opt) => opt.id === paymentId) ?? PAYMENT_OPTIONS[0];

  const subtotal = activeUnitPrice * quantity;
  const total = subtotal + selectedShipping.cost;

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePaymentChange = (id: PaymentId) => {
    setPaymentId(id);
    if (id === 'cod') {
      setErrors((prev) => ({ ...prev, senderNumber: undefined, trxId: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name';
    }
    if (!form.address.trim()) {
      next.address = 'Please enter your street address';
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) {
      next.phone = 'Please enter your phone number';
    } else if (phoneDigits.length < 10 || phoneDigits.length > 14) {
      next.phone = 'Please enter a valid mobile number';
    }
    if (paymentId !== 'cod') {
      const senderDigits = form.senderNumber.replace(/[^\d]/g, '');
      if (!form.senderNumber.trim() || senderDigits.length < 10) {
        next.senderNumber = `Enter your ${selectedPayment.label} number`;
      }
      if (!form.trxId.trim()) {
        next.trxId = 'Enter the transaction ID';
      }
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
    const senderNumber = paymentId !== 'cod' ? form.senderNumber.trim() : undefined;
    const trxId = paymentId !== 'cod' ? form.trxId.trim() : undefined;
    setSubmittedOrder({
      orderNumber: orderNum,
      name: trimmedName,
      address: trimmedAddress,
      phone: trimmedPhone,
      quantity,
      shippingLabel: selectedShipping.label,
      shippingCost: selectedShipping.cost,
      paymentLabel: selectedPayment.label,
      senderNumber,
      trxId,
      total,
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
        deliveryCharge: selectedShipping.cost,
        deliveryArea: shippingId === 'outside_dhaka' ? 'outside' : 'inside',
        paymentMethod: paymentId === 'bkash' ? 'bkash' : paymentId === 'nagad' ? 'nagad' : 'cod',
        totalAmount: total,
        notes: trxId ? `${selectedPayment.label}: ${senderNumber} | TrxID: ${trxId}` : undefined,
      })
    );
  };

  const handleNewOrder = () => {
    setSubmittedOrder(null);
    setForm({ name: '', address: '', phone: '', senderNumber: '', trxId: '' });
    setQuantity(1);
    if (packages && packages.length > 0) {
      setSelectedPkgId(packages[0].id);
    }
    setShippingId('inside_dhaka');
    setPaymentId('cod');
    setErrors({});
  };

  return (
    <div
      id={sectionId}
      data-no-inline-edit="true"
      className={`w-full ${outerBg} flex items-center justify-center px-3 py-8 sm:px-6 sm:py-12 font-sans`}
    >
      <section
        aria-label="Order form"
        className={`w-full max-w-[1000px] bg-white ${cardBorder} overflow-hidden`}
      >
        {showHeader && (
          <div className={`w-full ${headerBg} px-4 py-3 sm:py-3.5 text-center`}>
            <h2 className={`font-headline text-[20px] sm:text-[26px] font-bold leading-snug ${headerText}`}>
              {headerTitle}
            </h2>
          </div>
        )}

        {submittedOrder ? (
          <div className="p-6 sm:p-12">
            <div className="max-w-[540px] mx-auto border border-[#e5e7eb] rounded-[6px] p-6 sm:p-8 text-center">
              <CheckCircle2
                className={`w-11 h-11 ${accentText} mx-auto mb-3`}
                aria-hidden="true"
              />
              <h3 className="font-bn text-[22px] font-bold text-[#111827]">
                আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে
              </h3>
              <p className="text-[14px] text-[#525866] mt-1.5">
                Order number{' '}
                <span className="font-semibold text-[#111827] tabular-nums">
                  #{submittedOrder.orderNumber}
                </span>
              </p>

              <dl className="mt-6 border-t border-b border-[#eceef1] py-4 space-y-2.5 text-left text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Name</dt>
                  <dd className="text-[#111827] font-medium text-right">
                    {submittedOrder.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Address</dt>
                  <dd className="text-[#111827] font-medium text-right">
                    {submittedOrder.address}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Phone</dt>
                  <dd className="text-[#111827] font-medium tabular-nums text-right">
                    {submittedOrder.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Product</dt>
                  <dd className="text-[#111827] font-medium font-bn text-right">
                    {productName}{' '}
                    <span className="font-sans tabular-nums">
                      × {submittedOrder.quantity}
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Shipping</dt>
                  <dd className="text-[#111827] font-medium text-right font-bn">
                    {submittedOrder.shippingLabel}{' '}
                    <span className="font-sans tabular-nums">
                      ({formatPrice(submittedOrder.shippingCost)})
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Payment</dt>
                  <dd className="text-[#111827] font-medium text-right">
                    {submittedOrder.paymentLabel}
                  </dd>
                </div>
                {submittedOrder.trxId && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#525866]">TrxID</dt>
                    <dd className="text-[#111827] font-medium tabular-nums text-right">
                      {submittedOrder.trxId}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-2.5 border-t border-[#eceef1]">
                  <dt className="text-[#111827] font-semibold">Total</dt>
                  <dd className={`${accentText} font-bold tabular-nums text-[15px]`}>
                    {formatPrice(submittedOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleNewOrder}
                className={`mt-6 w-full sm:w-auto px-7 py-2.5 min-h-[44px] ${accentBtn} text-white text-[14px] font-semibold rounded-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap`}
              >
                Place Another Order
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-5 sm:p-8 lg:px-10 lg:py-9"
          >
            {packages && packages.length > 0 && (
              <div className="mb-7 pb-6 border-b border-[#e5e7eb]">
                <h3 className="font-bn text-[15px] font-bold text-[#111827] mb-3">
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
                            ? `${selectedRowBg} border-[#111827] shadow-xs`
                            : 'bg-white border-[#e5e7eb] hover:border-[#9ca3af]'
                        }`}
                      >
                        <div className="min-w-0">
                          {pkg.badge && (
                            <span className={`inline-block text-[11px] font-bold font-bn ${accentText} mb-0.5`}>
                              {pkg.badge}
                            </span>
                          )}
                          <p className="font-bn text-[14px] font-bold text-[#111827] leading-snug">
                            {pkg.label}
                          </p>
                        </div>
                        <div className="text-right shrink-0 tabular-nums">
                          {pkg.regularPrice && (
                            <span className="block text-[11px] text-[#6b7280] line-through">
                              ৳{pkg.regularPrice}
                            </span>
                          )}
                          <span className={`block text-[14.5px] font-bold ${accentText}`}>
                            ৳{pkg.price}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-[1.28fr_0.72fr] gap-8 sm:gap-9 lg:gap-10 items-start">
              {/* LEFT COLUMN on desktop, below Your order on mobile */}
              <div className="min-w-0 order-2 sm:order-1">
                <h3 className="text-[15px] font-semibold text-[#111827] mb-3.5">
                  Customer information
                </h3>

                {/* Billing details */}
                <div>
                  <h4 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">
                    Billing details
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="f3-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="f3-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name *"
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full h-[42px] px-3.5 border rounded-[3px] bg-white text-[13px] text-[#111827] placeholder:text-[#7c8490] transition-colors focus:outline-none focus-visible:ring-2 ${accentFocus} ${
                          errors.name ? 'border-[#dc2626]' : 'border-[#e5e7eb]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#dc2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="f3-address" className="sr-only">
                        House number and street name
                      </label>
                      <input
                        id="f3-address"
                        name="address"
                        type="text"
                        required
                        autoComplete="street-address"
                        placeholder="House number and street name *"
                        value={form.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        aria-invalid={Boolean(errors.address)}
                        className={`w-full h-[42px] px-3.5 border rounded-[3px] bg-white text-[13px] text-[#111827] placeholder:text-[#7c8490] transition-colors focus:outline-none focus-visible:ring-2 ${accentFocus} ${
                          errors.address ? 'border-[#dc2626]' : 'border-[#e5e7eb]'
                        }`}
                      />
                      {errors.address && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#dc2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.address}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="f3-phone" className="sr-only">
                        Phone
                      </label>
                      <input
                        id="f3-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        placeholder="Phone *"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full h-[42px] px-3.5 border rounded-[3px] bg-white text-[13px] text-[#111827] tabular-nums placeholder:text-[#7c8490] transition-colors focus:outline-none focus-visible:ring-2 ${accentFocus} ${
                          errors.phone ? 'border-[#dc2626]' : 'border-[#e5e7eb]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#dc2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shipping */}
                <div className="mt-6">
                  <h4 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">
                    Shipping
                  </h4>
                  <div className="border border-[#e5e7eb] rounded-[3px] divide-y divide-[#eef0f3] bg-white overflow-hidden">
                    {SHIPPING_OPTIONS.map((option) => {
                      const isSelected = shippingId === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-center justify-between gap-4 px-4 py-3 min-h-[44px] cursor-pointer transition-colors select-none ${
                            isSelected ? selectedRowBg : 'hover:bg-[#fafafa]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-[13px] text-[#374151]">
                            <input
                              type="radio"
                              name="f3_shipping"
                              value={option.id}
                              checked={isSelected}
                              onChange={() => setShippingId(option.id)}
                              className={`w-3.5 h-3.5 ${accentRadio} cursor-pointer`}
                            />
                            <span
                              className={`font-bn ${
                                isSelected ? 'font-medium text-[#111827]' : ''
                              }`}
                            >
                              {option.label}
                            </span>
                          </span>
                          <span className="text-[13px] font-medium text-[#111827] tabular-nums whitespace-nowrap">
                            {formatPrice(option.cost)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Payment */}
                <div className="mt-6">
                  <h4 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">
                    Payment
                  </h4>
                  <div className="border border-[#e5e7eb] rounded-[3px] divide-y divide-[#eaedf0] bg-white overflow-hidden">
                    {PAYMENT_OPTIONS.map((option) => {
                      const isSelected = paymentId === option.id;
                      return (
                        <div key={option.id}>
                          <label className="flex items-center gap-2.5 px-4 py-3 min-h-[44px] cursor-pointer hover:bg-[#fafafa] transition-colors select-none">
                            <input
                              type="radio"
                              name="f3_payment"
                              value={option.id}
                              checked={isSelected}
                              onChange={() => handlePaymentChange(option.id)}
                              className={`w-3.5 h-3.5 ${accentRadio} cursor-pointer`}
                            />
                            <span
                              className={`text-[13px] ${
                                isSelected
                                  ? 'font-medium text-[#111827]'
                                  : 'text-[#374151]'
                              }`}
                            >
                              {option.label}
                            </span>
                            <PaymentBadge id={option.id} />
                          </label>

                          {isSelected && option.id === 'cod' && (
                            <div className={`${noteBg} border-t border-[#eaedf0] px-4 py-3 text-[12px] text-[#4b5563]`}>
                              Pay with cash upon delivery.
                            </div>
                          )}

                          {isSelected && option.id !== 'cod' && (
                            <div className={`${noteBg} border-t border-[#eaedf0] px-4 py-3 space-y-2.5`}>
                              <p className="text-[12px] text-[#4b5563]">
                                {option.accountHint}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                  <input
                                    type="tel"
                                    inputMode="tel"
                                    placeholder={`${option.label} Sender Number *`}
                                    value={form.senderNumber}
                                    onChange={(e) =>
                                      handleFieldChange('senderNumber', e.target.value)
                                    }
                                    className={`w-full h-[38px] px-3 border rounded-[3px] bg-white text-[12.5px] text-[#111827] tabular-nums placeholder:text-[#8c94a0] focus:outline-none ${accentInputFocus} ${
                                      errors.senderNumber
                                        ? 'border-[#dc2626]'
                                        : 'border-[#d8dce2]'
                                    }`}
                                  />
                                  {errors.senderNumber && (
                                    <p className="mt-1 text-[11px] text-[#dc2626]">
                                      {errors.senderNumber}
                                    </p>
                                  )}
                                </div>
                                <div>
                                  <input
                                    type="text"
                                    placeholder="Transaction ID (TrxID) *"
                                    value={form.trxId}
                                    onChange={(e) =>
                                      handleFieldChange('trxId', e.target.value)
                                    }
                                    className={`w-full h-[38px] px-3 border rounded-[3px] bg-white text-[12.5px] text-[#111827] placeholder:text-[#8c94a0] focus:outline-none ${accentInputFocus} ${
                                      errors.trxId
                                        ? 'border-[#dc2626]'
                                        : 'border-[#d8dce2]'
                                    }`}
                                  />
                                  {errors.trxId && (
                                    <p className="mt-1 text-[11px] text-[#dc2626]">
                                      {errors.trxId}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Privacy policy text */}
                  <p className="mt-3 text-[11px] leading-relaxed text-[#6b7280]">
                    Your personal data will be used to process your order, support your
                    experience throughout this website, and for other purposes described in
                    our{' '}
                    <button
                      type="button"
                      onClick={() => setShowPrivacyNote((prev) => !prev)}
                      className={`${accentText} hover:underline font-medium cursor-pointer`}
                    >
                      privacy policy
                    </button>
                    .
                  </p>
                  {showPrivacyNote && (
                    <p className={`mt-1.5 text-[11px] text-[#4b5563] ${noteBg} border border-[#e2e8f0] rounded-[3px] px-3 py-2`}>
                      Your contact and delivery information is used strictly to fulfill and
                      confirm this order.
                    </p>
                  )}

                  {/* Place Order CTA */}
                  <button
                    type="submit"
                    className={`mt-3.5 w-full min-h-[46px] ${accentBtn} active:scale-[0.99] text-white font-headline text-[15px] font-bold px-5 py-3 rounded-none inline-flex items-center justify-center gap-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap`}
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Place Order{' '}
                      <span className="tabular-nums">{formatPrice(total)}</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN on desktop, at the very top on mobile */}
              <div className="min-w-0 order-1 sm:order-2">
                <h3 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">
                  Your order
                </h3>
                <div className="border border-[#e5e7eb] rounded-[4px] bg-white overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#eaedf0] text-[12.5px] font-medium text-[#4b5563]">
                    <span>Product</span>
                    <span>Subtotal</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[#eaedf0]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-[46px] h-[46px] shrink-0 rounded-[3px] border border-[#e5e7eb] overflow-hidden bg-[#f3f4f6]">
                        {!imageError ? (
                          <img
                            src={productImage}
                            alt={productName}
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#e4eee0] flex items-center justify-center text-[10px] font-bn text-[#2f5d24] text-center leading-tight">
                            লাল চাল
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bn text-[13px] font-medium text-[#1f2937] leading-snug truncate">
                          {activeProductLabel}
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
                    <span className="text-[12.5px] text-[#374151] tabular-nums whitespace-nowrap shrink-0">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#eaedf0] text-[12.5px]">
                    <span className="text-[#4b5563]">Subtotal</span>
                    <span className="text-[#374151] tabular-nums whitespace-nowrap">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[#eaedf0] text-[12.5px]">
                    <span className="text-[#4b5563]">Shipping</span>
                    <div className="text-right">
                      <div className="font-bn text-[#4b5563] leading-snug">
                        {selectedShipping.label}
                      </div>
                      <div className="text-[#374151] font-medium tabular-nums">
                        {formatPrice(selectedShipping.cost)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-4 py-3.5 text-[14px]">
                    <span className="font-semibold text-[#111827]">Total</span>
                    <span className="font-bold text-[#111827] tabular-nums whitespace-nowrap">
                      {formatPrice(total)}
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
