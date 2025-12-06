import AttributesClient from './AttributesClient';

export const metadata = {
  title: 'Attributes',
};

export default function Page() {
  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <AttributesClient />
    </main>
  );
}
