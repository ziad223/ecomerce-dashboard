'use client';

import React, { useState } from "react";
import { useTranslations } from "next-intl";

interface Props {
  show: boolean;
  onClose: () => void;
  onAdd: (coupon: any) => void;
}

export default function AddCouponModal({ show, onClose, onAdd }: Props) {
  const t = useTranslations("CouponsPage");
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [usageLimit, setUsageLimit] = useState(1);

  if (!show) return null;

  const handleSubmit = () => {
    onAdd({ id: Date.now().toString(), code, discount, usageLimit, status: "active" });
    onClose();
    setCode(""); setDiscount(0); setUsageLimit(1);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-96 p-6">
        <h2 className="text-xl font-bold mb-4">{t("modals.addTitle")}</h2>
        <input
          type="text"
          placeholder="Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full p-2 border rounded mb-3"
        />
        <input
          type="number"
          placeholder="Discount %"
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
          className="w-full p-2 border rounded mb-3"
        />
        <input
          type="number"
          placeholder="Usage Limit"
          value={usageLimit}
          onChange={(e) => setUsageLimit(Number(e.target.value))}
          className="w-full p-2 border rounded mb-4"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded border">{t("modals.cancel")}</button>
          <button onClick={handleSubmit} className="px-4 py-2 rounded bg-blue-600 text-white">{t("modals.submitAdd")}</button>
        </div>
      </div>
    </div>
  );
}
