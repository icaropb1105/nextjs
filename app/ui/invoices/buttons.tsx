import Link from 'next/link';
import { deleteInvoice } from '@/app/lib/actions';

export function CreateInvoice() {
  return (
    <Link
      href="/dashboard/invoices/create"
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      + Create Invoice
    </Link>
  );
}

export function UpdateInvoice({ id }: { id: string }) {
  return (
    <Link
      href={`/dashboard/invoices/${id}/edit`}
      className="bg-yellow-500 text-white px-2 py-1 rounded"
    >
      Edit
    </Link>
  );
}

export function DeleteInvoice({ id }: { id: string }) {
  const deleteInvoiceWithId = deleteInvoice.bind(null, id);

  return (
    <form action={deleteInvoiceWithId}>
      <button className="bg-red-500 text-white px-2 py-1 rounded">
        Delete
      </button>
    </form>
  );
}