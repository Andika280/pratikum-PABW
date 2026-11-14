import { Head, Link, useForm } from '@inertiajs/react';
import AgrilinkLayout from '../../../../../resources/js/layouts/AgrilinkLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nama_komoditas: '',
        kategori: 'Sayuran',
        harga_per_kg: '',
        stok_kg: '',
        asal_daerah: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/komoditas');
    };

    return (
        <AgrilinkLayout title="Tambah Komoditas Baru">
            <Head title="Tambah Komoditas" />

            <form onSubmit={submit} className="max-w-xl bg-white p-6 rounded-xl shadow border space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Nama Komoditas *</label>
                    <input
                        type="text"
                        value={data.nama_komoditas}
                        onChange={(e) => setData('nama_komoditas', e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 text-sm"
                        placeholder="Contoh: Beras Pandan Wangi"
                    />
                    {errors.nama_komoditas && <p className="text-red-600 text-xs mt-1">{errors.nama_komoditas}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Kategori *</label>
                    <select
                        value={data.kategori}
                        onChange={(e) => setData('kategori', e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 text-sm"
                    >
                        <option value="Sayuran">Sayuran</option>
                        <option value="Buah-buahan">Buah-buahan</option>
                        <option value="Padi & Palawija">Padi & Palawija</option>
                        <option value="Rempah">Rempah</option>
                    </select>
                    {errors.kategori && <p className="text-red-600 text-xs mt-1">{errors.kategori}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Harga per Kg (Rp) *</label>
                        <input
                            type="number"
                            value={data.harga_per_kg}
                            onChange={(e) => setData('harga_per_kg', e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 text-sm"
                        />
                        {errors.harga_per_kg && <p className="text-red-600 text-xs mt-1">{errors.harga_per_kg}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Stok (Kg) *</label>
                        <input
                            type="number"
                            value={data.stok_kg}
                            onChange={(e) => setData('stok_kg', e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 text-sm"
                        />
                        {errors.stok_kg && <p className="text-red-600 text-xs mt-1">{errors.stok_kg}</p>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Asal Daerah *</label>
                    <input
                        type="text"
                        value={data.asal_daerah}
                        onChange={(e) => setData('asal_daerah', e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 text-sm"
                        placeholder="Contoh: Cianjur, Jawa Barat"
                    />
                    {errors.asal_daerah && <p className="text-red-600 text-xs mt-1">{errors.asal_daerah}</p>}
                </div>

                <div className="flex gap-2 pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <Link
                        href="/admin/komoditas"
                        className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300"
                    >
                        Batal
                    </Link>
                </div>
            </form>
        </AgrilinkLayout>
    );
}