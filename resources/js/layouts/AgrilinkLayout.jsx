import { Link, usePage, router } from '@inertiajs/react';

export default function AgrilinkLayout({ title, children }) {
    const { auth, flash } = usePage().props;
    const isAdmin = auth?.user?.role === 'admin';

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-emerald-700 text-white shadow">
                <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <span className="font-bold text-lg tracking-wide">🌱 Agrilink ID</span>
                        <div className="flex items-center gap-4 text-sm">
                            <Link
                                href="/panen"
                                className="hover:text-emerald-200 font-medium"
                            >
                                Laporan Panen (AJAX)
                            </Link>
                            {isAdmin && (
                                <Link
                                    href="/admin/komoditas"
                                    className="hover:text-emerald-200 font-medium"
                                >
                                    Kelola Komoditas (Inertia)
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                        <span className="bg-emerald-800 px-2.5 py-1 rounded text-xs">
                            {auth?.user?.name} ({auth?.user?.role})
                        </span>
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs font-semibold cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-4 py-6">
                {title && <h1 className="text-2xl font-bold text-gray-800 mb-4">{title}</h1>}

                {flash?.success && (
                    <div className="mb-4 p-3 rounded bg-emerald-100 border border-emerald-400 text-emerald-800 text-sm">
                        {flash.success}
                    </div>
                )}

                {flash?.error && (
                    <div className="mb-4 p-3 rounded bg-red-100 border border-red-400 text-red-800 text-sm">
                        {flash.error}
                    </div>
                )}

                {children}
            </main>
        </div>
    );
}