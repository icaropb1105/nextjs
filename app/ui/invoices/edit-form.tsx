'use client';

import { useActionState } from 'react';
import { updateInvoice, State } from '@/app/lib/actions';

export default function EditForm({ invoice, customers }: any) {
  const initialState: State = { message: null, errors: {} };

  const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);
  const [state, formAction] = useActionState(
    updateInvoiceWithId,
    initialState
  );

  return (
    <form action={formAction} className="max-w-xl space-y-6">
      <div className="rounded-lg bg-white p-6 shadow">

        {/* CUSTOMER */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium">
            Customer
          </label>

          <select
            name="customerId"
            defaultValue={invoice.customer_id}
            className="w-full rounded-md border p-2"
          >
            {customers.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {state.errors?.customerId?.map((e) => (
            <p key={e} className="text-sm text-red-500 mt-1">{e}</p>
          ))}
        </div>

        {/* AMOUNT */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium">
            Amount
          </label>

          <input
            name="amount"
            type="number"
            defaultValue={invoice.amount}
            className="w-full rounded-md border p-2"
          />

          {state.errors?.amount?.map((e) => (
            <p key={e} className="text-sm text-red-500 mt-1">{e}</p>
          ))}
        </div>

        {/* STATUS */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium">
            Status
          </label>

          <select
            name="status"
            defaultValue={invoice.status}
            className="w-full rounded-md border p-2"
          >
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
          </select>

          {state.errors?.status?.map((e) => (
            <p key={e} className="text-sm text-red-500 mt-1">{e}</p>
          ))}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
        >
          Update Invoice
        </button>

        {/* GLOBAL ERROR */}
        {state.message && (
          <p className="text-sm text-red-500 mt-3 text-center">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}