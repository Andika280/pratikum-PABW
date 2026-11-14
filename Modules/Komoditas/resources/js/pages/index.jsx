import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AgrilinkLayout from '../../../../../resources/js/layouts/AgrilinkLayout';

export default function Index({ komoditas, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/admin/komoditas', { search }, { preserveState: true, replace: true });
    };

    const handleDelete = (item) => {
        if (confirm(`Yakin ingin menghapus komoditas "${item.nama_komoditas}"?`)) {
            router.delete(`/admin/komoditas/${item.id}`);
        }
    };

    return (
        <AgrilinkLayout title="Kelola Komoditas Pertanian">
            <Head title="Kelola Komoditas" />

            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <form onSubmit={handleSearch} className="flex gap-2">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari komoditas / daerah..."
                        className="border rounded-lg px-3 py-2 text-sm bg-white w-64"
                    />
                    <button
                        type="submit"
                        className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 cursor-pointer"
                    >
                        Cari
                    </button>
                </form>

                <Link
                    href="/admin/komoditas/create"
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700"
                >
                    + Tambah Komoditas
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow overflow-x-auto border">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                        <tr>
                            <th className="px-4 py-3">No</th>
                            <th className="px-4 py-3">Nama Komoditas</th>
                            <th className="px-4 py-3">Kategori</th>
                            <th className="px-4 py-3">Harga / Kg</th>
                            <th className="px-4 py-3">Stok (Kg)</th>
                            <th className="px-4 py-3">Asal Daerah</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {komoditas.data.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                                    Belum ada data komoditas.
                                </td>
                            </tr>
                        ) : (
                            komoditas.data.map((item, idx) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3">{(komoditas.from ?? 1) + idx}</td>
                                    <td className="px-4 py-3 font-medium">{item.nama_komoditas}</td>
                                    <td className="px-4 py-3">{item.kategori}</td>
                                    <td className="px-4 py-3">Rp {Number(item.harga_per_kg).toLocaleString('id-ID')}</td>
                                    <td className="px-4 py-3">{item.stok_kg} Kg</td>
                                    <td className="px-4 py-3">{item.asal_daerah}</td>
                                    <td className="px-4 py-3 text-right space-x-2">
                                        <Link
                                            href={`/admin/komoditas/${item.id}/edit`}
                                            className="inline-block px-3 py-1 bg-amber-500 text-white rounded text-xs hover:bg-amber-600"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(item)}
                                            className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 cursor-pointer"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AgrilinkLayout>
    );
}