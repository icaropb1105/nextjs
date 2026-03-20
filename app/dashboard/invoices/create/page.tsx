import Form from '@/app/ui/invoices/create-form';
import { fetchCustomers } from '@/app/lib/data';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Invoice',
};

export default async function Page() {
  const customers = await fetchCustomers();


  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Create Invoice</h1>
      <Form customers={customers} />
    </main>
  );
}