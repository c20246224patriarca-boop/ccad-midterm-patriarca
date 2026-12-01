import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Save, UsersRound } from 'lucide-react';
import type { FormEvent } from 'react';

type DriverRecord = {
    id: number;
    driver_name: string;
    license_number: string;
    status: 'active' | 'suspended';
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Drivers', href: '/drivers' },
];

const inputClass = 'mt-1 w-full rounded-md border border-[#2a3850] bg-[#0a1322] px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500';

function DriverEditor({ driver }: { driver: DriverRecord }) {
    const form = useForm({
        driver_name: driver.driver_name,
        license_number: driver.license_number,
        status: driver.status,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put(`/drivers/${driver.id}`);
    }

    return (
        <form onSubmit={submit} className="grid gap-3 border-t border-[#202b3d] px-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="text-[11px] text-slate-400">
                Driver name
                <input className={inputClass} value={form.data.driver_name} onChange={(event) => form.setData('driver_name', event.target.value)} />
                {form.errors.driver_name && <span className="mt-1 block text-red-400">{form.errors.driver_name}</span>}
            </label>
            <label className="text-[11px] text-slate-400">
                License number
                <input
                    className={inputClass}
                    value={form.data.license_number}
                    onChange={(event) => form.setData('license_number', event.target.value)}
                />
                {form.errors.license_number && <span className="mt-1 block text-red-400">{form.errors.license_number}</span>}
            </label>
            <label className="text-[11px] text-slate-400">
                Status
                <select
                    className={inputClass}
                    value={form.data.status}
                    onChange={(event) => form.setData('status', event.target.value as DriverRecord['status'])}
                >
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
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

export default function DriversIndex({ drivers }: { drivers: DriverRecord[] }) {
    const form = useForm({
        driver_name: '',
        license_number: '',
        status: 'active' as DriverRecord['status'],
    });

    function createDriver(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/drivers', {
            onSuccess: () => form.reset(),
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Driver Management" />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5 flex items-center gap-3">
                    <span className="rounded-lg bg-sky-500/15 p-2.5 text-sky-300">
                        <UsersRound className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Driver Management</h1>
                        <p className="mt-1 text-xs text-slate-400">Add drivers and update license and service status.</p>
                    </div>
                </header>

                <section className="mb-5 rounded-lg border border-[#1e293b] bg-[#0e1728] p-4 sm:p-5">
                    <h2 className="text-sm font-semibold">Add a Driver</h2>
                    <form onSubmit={createDriver} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <label className="text-[11px] text-slate-400">
                            Driver name
                            <input
                                className={inputClass}
                                value={form.data.driver_name}
                                onChange={(event) => form.setData('driver_name', event.target.value)}
                            />
                            {form.errors.driver_name && <span className="mt-1 block text-red-400">{form.errors.driver_name}</span>}
                        </label>
                        <label className="text-[11px] text-slate-400">
                            License number
                            <input
                                className={inputClass}
                                value={form.data.license_number}
                                onChange={(event) => form.setData('license_number', event.target.value)}
                            />
                            {form.errors.license_number && <span className="mt-1 block text-red-400">{form.errors.license_number}</span>}
                        </label>
                        <label className="text-[11px] text-slate-400">
                            Status
                            <select
                                className={inputClass}
                                value={form.data.status}
                                onChange={(event) => form.setData('status', event.target.value as DriverRecord['status'])}
                            >
                                <option value="active">Active</option>
                                <option value="suspended">Suspended</option>
                            </select>
                        </label>
                        <div className="flex items-end">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-500 disabled:opacity-50"
                            >
                                {form.processing ? 'Adding…' : 'Add driver'}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0e1728]">
                    <div className="border-b border-[#202b3d] px-4 py-3 sm:px-5">
                        <h2 className="text-sm font-semibold">Drivers ({drivers.length})</h2>
                    </div>
                    {drivers.length ? (
                        drivers.map((driver) => <DriverEditor key={driver.id} driver={driver} />)
                    ) : (
                        <p className="px-5 py-8 text-center text-xs text-slate-500">No drivers have been added yet.</p>
                    )}
                </section>
            </main>
        </AppLayout>
    );
}
