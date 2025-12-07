"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { 
  LayoutDashboard, 
  FolderTree, 
  Package, 
  Tag, 
  Bell, 
  Image as ImageIcon,
  Settings,
  ChevronRight,
  ChevronLeft,
  Home,
  LogOut,
  User,
  ClipboardList,
  Coins,
  X
} from "lucide-react";
import { sidebarControl } from "./sidebarControl"; // تأكد من المسار الصحيح

interface DashboardSidebarProps {
  locale: string;
}

const Sidebar: React.FC<DashboardSidebarProps> = ({ locale }) => {
  const t = useTranslations("Dashboard");
  const tCommon = useTranslations("Common");
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // الاستماع لأحداث التحكم في السايدبار
  useEffect(() => {
    const handleOpenSidebar = () => {
      setIsMobileMenuOpen(true);
    };

    const handleCloseSidebar = () => {
      setIsMobileMenuOpen(false);
    };

    // استمع للأحداث العالمية
    window.addEventListener('sidebar-open', handleOpenSidebar);
    window.addEventListener('sidebar-close', handleCloseSidebar);
    
    // اشترك في خدمة التحكم
    const unsubscribe = sidebarControl.subscribe((isOpen) => {
      setIsMobileMenuOpen(isOpen);
    });

    return () => {
      window.removeEventListener('sidebar-open', handleOpenSidebar);
      window.removeEventListener('sidebar-close', handleCloseSidebar);
      unsubscribe();
    };
  }, []);

  // أغلق السايدبار عند تغيير المسار
  useEffect(() => {
    if (isMobile) {
      setIsMobileMenuOpen(false);
      sidebarControl.close();
    }
  }, [pathname, isMobile]);

  // أغلق السايدبار عند الضغط خارجيه
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobile && 
          isMobileMenuOpen && 
          sidebarRef.current && 
          !sidebarRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
        sidebarControl.close();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, isMobileMenuOpen]);

  const menuItems = [
    { 
      id: "dashboard", 
      label: t("dashboard"), 
      icon: <LayoutDashboard size={20} />, 
      href: `/` 
    },
    { 
      id: "categories", 
      label: t("categories"), 
      icon: <FolderTree size={20} />, 
      href: `/${locale}/categories` 
    },
    { 
      id: "products", 
      label: t("products"), 
      icon: <Package size={20} />, 
      href: `/${locale}/products` 
    },
    { 
      id: "orders", 
      label: t("orders"), 
      icon: <ClipboardList size={20} />, 
      href: `/${locale}/orders` 
    },
    { 
      id: "attributes", 
      label: t("attributes"), 
      icon: <Tag size={20} />, 
      href: `/${locale}/attributes` 
    },
    { 
      id: "coupons", 
      label: t("coupons"), 
      icon: <Tag size={20} />, 
      href: `/${locale}/coupons` 
    },
    { 
      id: "loyalty-points-transaction", 
      label: t("loyalty-points-transaction"), 
      icon: <Coins size={20} />, 
      href: `/${locale}/loyalty-points-transaction` 
    },
    { 
      id: "notifications", 
      label: t("notifications"), 
      icon: <Bell size={20} />, 
      href: `/${locale}/notifications` 
    },
    { 
      id: "banners", 
      label: t("banners"), 
      icon: <ImageIcon size={20} />, 
      href: `/${locale}/banners` 
    },
    { 
      id: "settings", 
      label: t("settings"), 
      icon: <Settings size={20} />, 
      href: `/${locale}/settings` 
    },
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = () => {
    router.push(`/${locale}`);
  };

  const handleGoHome = () => {
    router.push(`/${locale}`);
  };

  const handleCloseMobileSidebar = useCallback(() => {
    setIsMobileMenuOpen(false);
    sidebarControl.close();
  }, []);

  return (
    <>
      {isMobile && isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={handleCloseMobileSidebar}
        />
      )}
      
      <aside 
        ref={sidebarRef}
        className={`
          fixed sidebar md:relative overflow-y-auto h-screen bg-gradient-to-b from-gray-900 to-gray-800 
          text-white transition-all duration-300 z-50
          ${locale === "ar" ? "right-0 border-l" : "left-0 border-r"} border-gray-700
          ${collapsed ? "w-16" : "w-64"}
          ${isMobile ? (
            isMobileMenuOpen ? "translate-x-0" : 
            locale === "ar" ? "translate-x-full" : "-translate-x-full"
          ) : "translate-x-0"}
        `}
      >
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <LayoutDashboard size={20} />
              </div>
              <h2 className="font-bold text-lg">{t("adminPanel")}</h2>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            {isMobile && !collapsed && (
              <button
                onClick={handleCloseMobileSidebar}
                className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="Close sidebar"
              >
                <X size={20} />
              </button>
            )}
            
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              aria-label={collapsed ? t("expandSidebar") : t("collapseSidebar")}
            >
              {collapsed ? 
                (locale === "ar" ? <ChevronLeft size={20} /> : <ChevronRight size={20} />) : 
                (locale === "ar" ? <ChevronRight size={20} /> : <ChevronLeft size={20} />)
              }
            </button>
          </div>
        </div>
        
        <nav className="p-4 space-y-2 flex-1">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={handleCloseMobileSidebar}
              className={`
                flex items-center gap-3 p-3 rounded-lg transition-all
                ${isActive(item.href) 
                  ? "bg-blue-600 text-white" 
                  : "hover:bg-gray-700 text-gray-300"
                }
                ${collapsed ? "justify-center" : ""}
              `}
              title={collapsed ? item.label : undefined}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          ))}
        </nav>
        
        {/* <div className="p-4 border-t border-gray-700 space-y-2">
          <button
            onClick={() => {
              handleGoHome();
              handleCloseMobileSidebar();
            }}
            className={`
              w-full flex items-center gap-3 p-3 rounded-lg 
              hover:bg-gray-700 text-gray-300 transition-all
              ${collapsed ? "justify-center" : ""}
            `}
            title={collapsed ? t("home") : undefined}
          >
            <Home size={20} />
            {!collapsed && <span>الرئيسية</span>}
          </button>
          
        
          
          {!collapsed && (
            <div className="pt-4 border-t border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                  <User size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">Admin User</p>
                  <p className="text-sm text-gray-400 truncate">Administrator</p>
                </div>
              </div>
            </div>
          )}
        </div> */}
      </aside>
    </>
  );
};

export default Sidebar;