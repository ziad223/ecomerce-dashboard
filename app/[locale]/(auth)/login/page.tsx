'use client';

import React, { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const t = useTranslations('auth.login');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const locale = useLocale()
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // تحقق من الإيميل والباسورد الثابت
   if (email === 'admin@ecommarc.com' && password === 'Admin@123') {
  document.cookie = "loggedIn=true; path=/";
  toast.success(t('success'));
  setTimeout(() => {
    window.location.href = `/${locale}`
  }, 1500);
}else {
      toast.error(t('invalid')); // خطأ إذا البيانات غلط
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="bg-white rounded-xl shadow-lg p-10 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">{t('title')}</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder={t('email')}
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
          <input
            type="password"
            placeholder={t('password')}
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              {t('remember')}
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {t('submit')}
          </button>
        </form>
        <p className="mt-4 text-center text-gray-500">
          {t('noAccount')}{' '}
          <Link href="/register" className="text-blue-600 font-medium">{t('register')}</Link>
        </p>
      </div>
    </div>
  );
}
