import { fetchFilteredInvoices } from '@/app/lib/data';
import { UpdateInvoice, DeleteInvoice } from './buttons';

export default async function Table({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoices(query, currentPage);

  return (
    <table className="w-full border mt-4">
      <thead>
        <tr>
          <th className="border p-2">Customer</th>
          <th className="border p-2">Amount</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>

      <tbody>
        {invoices.map((invoice) => (
          <tr key={invoice.id}>
            <td className="border p-2">{invoice.name}</td>

            <td className="border p-2">
              ${(invoice.amount / 100).toFixed(2)}
            </td>

            <td className="border p-2">{invoice.status}</td>

            <td className="border p-2 flex gap-2">
              <UpdateInvoice id={invoice.id} />
              <DeleteInvoice id={invoice.id} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}