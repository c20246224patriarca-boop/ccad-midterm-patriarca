import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronLeft, ChevronRight, Headset } from 'lucide-react';

type ServiceRequest = {
    id: number;
    subject: string;
    message: string;
    status: string;
    created_at: string;
    user: {
        name: string;
        email: string;
    };
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Customer Service', href: '/customer-service-requests' },
];

export default function CustomerServiceInbox({ requests }: { requests: Paginated<ServiceRequest> }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Customer Service" />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5">
                    <Link href="/dashboard" className="mb-4 inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-slate-200">
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                        Back to dashboard
                    </Link>
                    <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-violet-500/15 p-2.5 text-violet-300">
                            <Headset className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Customer Service</h1>
                            <p className="mt-1 text-xs text-slate-400">Customer questions and support requests.</p>
                        </div>
                    </div>
                </header>

                <section className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0e1728]">
                    <div className="flex items-center justify-between border-b border-[#202b3d] px-4 py-3 sm:px-5">
                        <h2 className="text-sm font-semibold">Support requests</h2>
                        <span className="text-xs text-slate-400">{requests.total} records</span>
                    </div>
                    {requests.data.length ? (
                        <ul className="divide-y divide-[#202b3d]">
                            {requests.data.map((request) => (
                                <li key={request.id} className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-5">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-semibold text-slate-100">{request.subject}</h3>
                                            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium capitalize text-amber-300">
                                                {request.status.replace('_', ' ')}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs text-slate-400">
                                            {request.user.name} · {request.user.email}
                                        </p>
                                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-300">{request.message}</p>
                                    </div>
                                    <time className="text-xs text-slate-500 sm:text-right">
                                        {new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(request.created_at))}
                                    </time>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="px-5 py-12 text-center text-sm text-slate-500">No customer service requests yet.</p>
                    )}
                </section>
                <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                        Page {requests.current_page} of {requests.last_page}
                    </span>
                    <div className="flex gap-2">
                        {requests.prev_page_url ? (
                            <Link href={requests.prev_page_url} className="inline-flex items-center gap-1 rounded-md border border-[#253147] px-2.5 py-1.5 text-slate-300 hover:bg-[#172338]">
                                <ChevronLeft className="size-3.5" aria-hidden="true" /> Previous
                            </Link>
                        ) : (
                            <span className="inline-flex items-center gap-1 rounded-md border border-[#202b3d] px-2.5 py-1.5 text-slate-600">
                                <ChevronLeft className="size-3.5" aria-hidden="true" /> Previous
                            </span>
                        )}
                        {requests.next_page_url ? (
                            <Link href={requests.next_page_url} className="inline-flex items-center gap-1 rounded-md border border-[#253147] px-2.5 py-1.5 text-slate-300 hover:bg-[#172338]">
                                Next <ChevronRight className="size-3.5" aria-hidden="true" />
                            </Link>
                        ) : (
                            <span className="inline-flex items-center gap-1 rounded-md border border-[#202b3d] px-2.5 py-1.5 text-slate-600">
                                Next <ChevronRight className="size-3.5" aria-hidden="true" />
                            </span>
                        )}
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
