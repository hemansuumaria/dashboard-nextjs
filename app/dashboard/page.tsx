import { redirect } from 'next/navigation';
import { Metadata } from 'next';

export default function Page() {
  redirect('/dashboard/overview');
}

export const metadata: Metadata = {
  title: 'Invoices | Acme Dashboard',
};