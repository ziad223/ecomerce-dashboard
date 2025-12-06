'use client';

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";

interface Props {
  show: boolean;
  onClose: () => void;
  coupon: any;
  onUpdate: (coupon: any) => void;
}

export default function EditCouponModal({ show, onClose, coupon, onUpdate }: Props) {
  const t = useTranslations("CouponsPage");
  const [code, setCode] = useState(coupon.code);
  const [discount, setDiscount] = useState(coupon.discount);
  const [usageLimit, setUsageLimit] = useState(coupon.usageLimit);

  useEffect(() => {
    setCode(coupon.code);
    setDiscount(coupon.discount);
    setUsageLimit(coupon.usageLimit);
  }, [coupon]);

  if (!show) return null;

  const handleSubmit = () => {
    onUpdate({ ...coupon, code, discount, usageLimit });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-96 p-6">
        <h2 className="text-xl font-bold mb-4">{t("modals.editTitle")}</h2>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full p-2 border rounded mb-3"
        />
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
          className="w-full p-2 border rounded mb-3"
        />
        <input
          type="number"
          value={usageLimit}
          onChange={(e) => setUsageLimit(Number(e.target.value))}
          className="w-full p-2 border rounded mb-4"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded border">{t("modals.cancel")}</button>
          <button onClick={handleSubmit} className="px-4 py-2 rounded bg-blue-600 text-white">{t("modals.submitEdit")}</button>
        </div>
      </div>
    </div>
  );
}
