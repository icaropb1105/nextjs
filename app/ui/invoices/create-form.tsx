'use client';

import { useActionState } from 'react';
import { createInvoice, State } from '@/app/lib/actions';

export default function Form({ customers }: any) {
  const initialState: State = { message: null, errors: {} };
  const [state, formAction] = useActionState(createInvoice, initialState);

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
            defaultValue=""
            className="w-full rounded-md border p-2"
          >
            <option value="" disabled>
              Select a customer
            </option>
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
            placeholder="Enter amount"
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
            defaultValue=""
            className="w-full rounded-md border p-2"
          >
            <option value="" disabled>
              Select status
            </option>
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
          Create Invoice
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