import ProductsClient from './ProductsClient';
import { getTranslations } from 'next-intl/server';

export default async function ProductsPage() {
  const t = await getTranslations("ProductsPage");

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="text-gray-500">{t("description")}</p>

      {/* Client Component */}
      <ProductsClient />
    </div>
  );
}
