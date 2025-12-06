"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Calendar, Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react";

interface Order {
  id: number;
  customer: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  time: string;
  items: number;
}

interface RecentOrdersTableProps {
  locale: string;
}

const RecentOrdersTable: React.FC<RecentOrdersTableProps> = ({ locale }) => {
  const t = useTranslations("Dashboard");
  const tStatus = useTranslations("Status");
  const tCommon = useTranslations("Common");

const orders: Order[] = [
  { 
    id: 1, 
    customer: "Ahmed", 
    amount: 1500, 
    status: "completed", 
    date: "15 Jan",
    time: "14:30",
    items: 3
  },
  { 
    id: 2, 
    customer: "Mohammed", 
    amount: 2300, 
    status: "pending", 
    date: "15 Jan",
    time: "12:15",
    items: 5
  },
  { 
    id: 3, 
    customer: "Fatima", 
    amount: 800, 
    status: "completed", 
    date: "14 Jan",
    time: "16:45",
    items: 2
  },
  { 
    id: 4, 
    customer: "Khaled", 
    amount: 3200, 
    status: "failed", 
    date: "14 Jan",
    time: "11:20",
    items: 8
  },
];

  const getStatusConfig = (status: string) => {
    switch(status) {
      case "completed":
        return {
          icon: CheckCircle,
          bgColor: "bg-emerald-50",
          textColor: "text-emerald-700",
          borderColor: "border-emerald-200"
        };
      case "pending":
        return {
          icon: AlertCircle,
          bgColor: "bg-amber-50",
          textColor: "text-amber-700",
          borderColor: "border-amber-200"
        };
      case "failed":
        return {
          icon: XCircle,
          bgColor: "bg-rose-50",
          textColor: "text-rose-700",
          borderColor: "border-rose-200"
        };
      default:
        return {
          icon: AlertCircle,
          bgColor: "bg-gray-50",
          textColor: "text-gray-700",
          borderColor: "border-gray-200"
        };
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{t("recentOrders")}</h3>
            <p className="text-sm text-gray-500 mt-1">{t("last4Orders")}</p>
          </div>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
            {tCommon("viewAll")} →
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="overflow-x-auto h-full">
          <div className="min-w-full">
            <div className="bg-gray-50">
              <div className="grid grid-cols-4 py-3 px-6">
                <div className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("customer")}
                </div>
                <div className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("amount")}
                </div>
                <div className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("status")}
                </div>
                <div className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("date")}
                </div>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200">
              {orders.map((order) => {
                const statusConfig = getStatusConfig(order.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <div key={order.id} className="hover:bg-gray-50 transition-colors">
                    <div className="grid grid-cols-4 py-4 px-6">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-medium text-sm ml-3">
                          {order.customer.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{order.customer}</p>
                          <p className="text-xs text-gray-500">{order.items} {t("items")}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-end">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">${order.amount.toLocaleString()}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-end">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor} border ${statusConfig.borderColor}`}>
                          <StatusIcon className="w-3 h-3 ml-1" />
                          {tStatus(order.status)}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-end">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 ml-1" />
                          <span>{order.date}</span>
                          <Clock className="w-4 h-4 mr-2 ml-3" />
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentOrdersTable;