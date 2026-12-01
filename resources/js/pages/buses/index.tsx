import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { BusFront, Save } from 'lucide-react';
import type { FormEvent } from 'react';

type BusRecord = {
    id: number;
    bus_company_id: number;
    bus_plate: string;
    total_seats: number;
    is_inspected: boolean;
    bus_company: {
        company_name: string;
    };
};

type Company = {
    id: number;
    company_name: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Buses', href: '/buses' },
];

const inputClass = 'mt-1 w-full rounded-md border border-[#2a3850] bg-[#0a1322] px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500';

function BusEditor({ bus, companies }: { bus: BusRecord; companies: Company[] }) {
    const form = useForm({
        bus_company_id: bus.bus_company_id,
        bus_plate: bus.bus_plate,
        total_seats: bus.total_seats,
        is_inspected: bus.is_inspected,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put(`/buses/${bus.id}`);
    }

    return (
        <form onSubmit={submit} className="grid gap-3 border-t border-[#202b3d] px-4 py-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="text-[11px] text-slate-400">
                Plate number
                <input className={inputClass} value={form.data.bus_plate} onChange={(event) => form.setData('bus_plate', event.target.value)} />
                {form.errors.bus_plate && <span className="mt-1 block text-red-400">{form.errors.bus_plate}</span>}
            </label>
            <label className="text-[11px] text-slate-400">
                Bus company
                <select
                    className={inputClass}
                    value={form.data.bus_company_id}
                    onChange={(event) => form.setData('bus_company_id', Number(event.target.value))}
                >
                    {companies.map((company) => (
                        <option key={company.id} value={company.id}>
                            {company.company_name}
                        </option>
                    ))}
                </select>
                {form.errors.bus_company_id && <span className="mt-1 block text-red-400">{form.errors.bus_company_id}</span>}
            </label>
            <label className="text-[11px] text-slate-400">
                Total seats
                <input
                    className={inputClass}
                    type="number"
                    min="1"
                    value={form.data.total_seats}
                    onChange={(event) => form.setData('total_seats', Number(event.target.value))}
                />
                {form.errors.total_seats && <span className="mt-1 block text-red-400">{form.errors.total_seats}</span>}
            </label>
            <label className="text-[11px] text-slate-400">
                Inspection
                <select
                    className={inputClass}
                    value={form.data.is_inspected ? 'true' : 'false'}
                    onChange={(event) => form.setData('is_inspected', event.target.value === 'true')}
                >
                    <option value="true">Inspected</option>
                    <option value="false">Not inspected</option>
                </select>
            </label>
            <div className="flex items-end">
                <button
                    type="submit"
                    disabled={form.processing}
                    className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-500 disabled:opacity-50"
                >
                    <Save className="size-3.5" aria-hidden="true" />
                    {form.processing ? 'Saving…' : 'Save changes'}
                </button>
            </div>
        </form>
    );
}

export default function BusesIndex({ buses, companies }: { buses: BusRecord[]; companies: Company[] }) {
    const form = useForm({
        bus_company_id: companies[0]?.id ?? 0,
        bus_plate: '',
        total_seats: 30,
        is_inspected: Boolean(false),
    });

    function createBus(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/buses', {
            onSuccess: () => form.reset('bus_plate'),
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bus Management" />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5 flex items-center gap-3">
                    <span className="rounded-lg bg-blue-500/15 p-2.5 text-blue-300">
                        <BusFront className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Bus Management</h1>
                        <p className="mt-1 text-xs text-slate-400">Add buses and update company, capacity, and inspection status.</p>
                    </div>
                </header>

                <section className="mb-5 rounded-lg border border-[#1e293b] bg-[#0e1728] p-4 sm:p-5">
                    <h2 className="text-sm font-semibold">Add a Bus</h2>
                    {companies.length > 0 ? (
                        <form onSubmit={createBus} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                            <label className="text-[11px] text-slate-400">
                                Plate number
                                <input
                                    className={inputClass}
                                    value={form.data.bus_plate}
                                    onChange={(event) => form.setData('bus_plate', event.target.value)}
                                />
                                {form.errors.bus_plate && <span className="mt-1 block text-red-400">{form.errors.bus_plate}</span>}
                            </label>
                            <label className="text-[11px] text-slate-400">
                                Bus company
                                <select
                                    className={inputClass}
                                    value={form.data.bus_company_id}
                                    onChange={(event) => form.setData('bus_company_id', Number(event.target.value))}
                                >
                                    {companies.map((company) => (
                                        <option key={company.id} value={company.id}>
                                            {company.company_name}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.bus_company_id && <span className="mt-1 block text-red-400">{form.errors.bus_company_id}</span>}
                            </label>
                            <label className="text-[11px] text-slate-400">
                                Total seats
                                <input
                                    className={inputClass}
                                    type="number"
                                    min="1"
                                    value={form.data.total_seats}
                                    onChange={(event) => form.setData('total_seats', Number(event.target.value))}
                                />
                                {form.errors.total_seats && <span className="mt-1 block text-red-400">{form.errors.total_seats}</span>}
                            </label>
                            <label className="text-[11px] text-slate-400">
                                Inspection
                                <select
                                    className={inputClass}
                                    value={form.data.is_inspected ? 'true' : 'false'}
                                    onChange={(event) => form.setData('is_inspected', event.target.value === 'true')}
                                >
                                    <option value="false">Not inspected</option>
                                    <option value="true">Inspected</option>
                                </select>
                            </label>
                            <div className="flex items-end">
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-500 disabled:opacity-50"
                                >
                                    {form.processing ? 'Adding…' : 'Add bus'}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <p className="mt-3 text-xs text-amber-300">Add a bus company before creating buses.</p>
                    )}
                </section>

                <section className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0e1728]">
                    <div className="border-b border-[#202b3d] px-4 py-3 sm:px-5">
                        <h2 className="text-sm font-semibold">Buses ({buses.length})</h2>
                    </div>
                    {buses.length ? (
                        buses.map((bus) => <BusEditor key={bus.id} bus={bus} companies={companies} />)
                    ) : (
                        <p className="px-5 py-8 text-center text-xs text-slate-500">No buses have been added yet.</p>
                    )}
                </section>
            </main>
        </AppLayout>
    );
}
