// app/lib/sidebarControl.ts
'use client';

class SidebarControl {
  private isOpen = false;
  private listeners: Array<(isOpen: boolean) => void> = [];

  open() {
    this.isOpen = true;
    this.notifyListeners();
    // إرسال حدث للعناصر الأخرى
    window.dispatchEvent(new CustomEvent('sidebar-open'));
  }

  close() {
    this.isOpen = false;
    this.notifyListeners();
    // إرسال حدث للعناصر الأخرى
    window.dispatchEvent(new CustomEvent('sidebar-close'));
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.notifyListeners();
    window.dispatchEvent(new CustomEvent('sidebar-toggle', { 
      detail: { isOpen: this.isOpen } 
    }));
  }

  subscribe(callback: (isOpen: boolean) => void) {
    this.listeners.push(callback);
    // إرجاع دالة لإلغاء الاشتراك
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  getState() {
    return this.isOpen;
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.isOpen));
  }
}

export const sidebarControl = new SidebarControl();