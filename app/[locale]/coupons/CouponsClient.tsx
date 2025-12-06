'use client';

import React, { useState, useMemo } from "react";
import DataTable , {Column} from "@/components/shared/reusableComponents/Table"; 
import {Edit, Trash2 , Plus } from "lucide-react";
import AddCouponModal from "./AddCouponModal";
import EditCouponModal from "./EditCouponModal";
import DeleteCouponModal from "./DeleteCouponModal";
import { useTranslations } from "next-intl";
import { } from "lucide-react";

interface Coupon {
  id: string;
  code: string;
  discount: number;
  status: "active" | "expired";
  usageLimit: number;
}

export default function CouponsClient() {
  const t = useTranslations("CouponsPage");

  const couponsData: Coupon[] = [
    { id: "1", code: "NEWYEAR2026", discount: 20, status: "active", usageLimit: 100 },
    { id: "2", code: "SUMMER50", discount: 50, status: "expired", usageLimit: 50 },
    { id: "3", code: "WELCOME10", discount: 10, status: "active", usageLimit: 200 },
  ];

  const [coupons, setCoupons] = useState<Coupon[]>(couponsData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "expired">("all");

  // Modals state
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);

  const filteredCoupons = useMemo(() => {
    return coupons
      .filter((c) => c.code.toLowerCase().includes(search.toLowerCase()))
      .filter((c) => (statusFilter === "all" ? true : c.status === statusFilter));
  }, [coupons, search, statusFilter]);

  const columns: Column<Coupon>[] = [
    { key: "code", header: t("table.code"), align: "right" },
    { key: "discount", header: t("table.discount"), align: "center", render: (v) => `${v}%` },
    { key: "usageLimit", header: t("table.usageLimit"), align: "center" },
    { key: "status", header: t("table.status"), align: "center", render: (v) =>
      v === "active" ? <span className="text-green-600">{t("filters.active")}</span> : <span className="text-red-600">{t("filters.expired")}</span>
    },
  ];

  return (
    <div className="space-y-6">
      {/* عنوان + زر إضافة */}
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded"
        >
          <Plus size={18} /> {t("actions.add")}
        </button>
      </div>

      {/* البحث + الفلاتر */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-5">
        <input
          type="text"
          placeholder={t("searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 rounded border border-gray-300 w-full md:w-1/3"
        />

        <div className="flex gap-2">
          <button
            className={`px-4 py-2 rounded ${statusFilter === "all" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
            onClick={() => setStatusFilter("all")}
          >
            {t("filters.all")}
          </button>
          <button
            className={`px-4 py-2 rounded ${statusFilter === "active" ? "bg-green-600 text-white" : "bg-gray-200"}`}
            onClick={() => setStatusFilter("active")}
          >
            {t("filters.active")}
          </button>
          <button
            className={`px-4 py-2 rounded ${statusFilter === "expired" ? "bg-red-600 text-white" : "bg-gray-200"}`}
            onClick={() => setStatusFilter("expired")}
          >
            {t("filters.expired")}
          </button>
        </div>
      </div>

      {/* جدول الكوبونات */}
      <DataTable
        columns={columns}
        data={filteredCoupons}
        actions={(row) => (
          <div className="flex items-center justify-center gap-3">
            <button
              className="text-blue-600 hover:underline"
              onClick={() => { setSelectedCoupon(row); setShowEdit(true); }}
            >
             <Edit size={18} />
            </button>
            <button
              className="text-red-600 hover:underline"
              onClick={() => { setSelectedCoupon(row); setShowDelete(true); }}
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
        emptyMessage={t("noResults")}
      />

      {/* Modals */}
      <AddCouponModal show={showAdd} onClose={() => setShowAdd(false)} onAdd={(c) => setCoupons([c, ...coupons])} />
      {selectedCoupon && (
        <EditCouponModal
          show={showEdit}
          onClose={() => setShowEdit(false)}
          coupon={selectedCoupon}
          onUpdate={(updated) =>
            setCoupons(coupons.map((c) => (c.id === updated.id ? updated : c)))
          }
        />
      )}
      {selectedCoupon && (
        <DeleteCouponModal
          show={showDelete}
          onClose={() => setShowDelete(false)}
          coupon={selectedCoupon}
          onDelete={() =>
            setCoupons(coupons.filter((c) => c.id !== selectedCoupon.id))
          }
        />
      )}
    </div>
  );
}
