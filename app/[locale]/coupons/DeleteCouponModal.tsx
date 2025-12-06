'use client';

import React from "react";
import { useTranslations } from "next-intl";

interface Props {
  show: boolean;
  onClose: () => void;
  coupon: any;
  onDelete: () => void;
}

export default function DeleteCouponModal({ show, onClose, coupon, onDelete }: Props) {
  const t = useTranslations("CouponsPage");

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-96 p-6">
        <h2 className="text-xl font-bold mb-4">{t("modals.deleteTitle")}</h2>
        <p className="mb-6">{t.rich("modals.deleteConfirm", { code: coupon.code })}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded border">{t("modals.cancel")}</button>
          <button onClick={onDelete} className="px-4 py-2 rounded bg-red-600 text-white">{t("modals.submitDelete")}</button>
        </div>
      </div>
    </div>
  );
}
