"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Package, TrendingUp } from "lucide-react";

interface TopProductsCardProps {}

const TopProductsCard: React.FC<TopProductsCardProps> = () => {
  const t = useTranslations("Dashboard");

const products = [
  { 
    id: 1, 
    name: "Laptop", 
    sales: 145, 
    stock: 32, 
    category: "Electronics", 
    growth: 25 
  },
  { 
    id: 2, 
    name: "Phone", 
    sales: 98, 
    stock: 15, 
    category: "Phones", 
    growth: 18 
  },
  { 
    id: 3, 
    name: "Headphones", 
    sales: 76, 
    stock: 43, 
    category: "Headphones", 
    growth: 12 
  },
  { 
    id: 4, 
    name: "Smartwatch", 
    sales: 54, 
    stock: 8, 
    category: "Watches", 
    growth: 32 
  },
];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{t("topProducts")}</h3>
            <p className="text-sm text-gray-500 mt-1">{t("top4Products")}</p>
          </div>
          <Package className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      <div className="flex-1 p-6">
        <div className="space-y-4">
          {products.map((product, index) => (
            <div key={product.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center flex-1">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                  index === 0 ? 'bg-gradient-to-br from-amber-500 to-amber-600' :
                  index === 1 ? 'bg-gradient-to-br from-gray-500 to-gray-600' :
                  index === 2 ? 'bg-gradient-to-br from-amber-700 to-amber-800' :
                  'bg-gradient-to-br from-blue-500 to-blue-600'
                }`}>
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500 truncate">{product.category}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{product.sales.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{t("sales")}</p>
                </div>
                
                <div className={`flex items-center ${product.growth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  <TrendingUp className={`w-4 h-4 mr-1 ${product.growth >= 0 ? '' : 'rotate-180'}`} />
                  <span className="text-xs font-medium">{Math.abs(product.growth)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProductsCard;