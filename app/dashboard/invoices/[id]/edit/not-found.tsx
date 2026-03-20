import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex h-full flex-col items-center justify-center">
      <h2>404 Not Found</h2>
      <p>Invoice not found.</p>

      <Link
        href="/dashboard/invoices"
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Go Back
      </Link>
    </main>
  );
}