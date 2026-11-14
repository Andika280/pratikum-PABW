import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import AgrilinkLayout from '../../../../../resources/js/layouts/AgrilinkLayout';
import { http } from '../../../../../resources/js/lib/http';

const emptyForm = {
    nama_petani: '',
    komoditas: '',
    jumlah_kg: '',
    tanggal_panen: '',
    lokasi_lahan: '',
};

const fields = [
    { name: 'nama_petani', label: 'Nama Petani' },
    { name: 'komoditas', label: 'Komoditas' },
    { name: 'jumlah_kg', label: 'Jumlah Panen (Kg)', type: 'number' },
    { name: 'tanggal_panen', label: 'Tanggal Panen', type: 'date' },
    { name: 'lokasi_lahan', label: 'Lokasi Lahan' },
];

export default function Index() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [file, setFile] = useState(null);
    const [existingFile, setExistingFile] = useState(null);
    const [errors, setErrors] = useState({});
    const [flash, setFlash] = useState(null);
    const fileInputRef = useRef(null);

    const loadData = async () => {
        setLoading(true);
        const res = await http('/panen/data');
        if (res.ok) setItems(await res.json());
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const openCreate = () => {
        setEditingId(null);
        setForm(emptyForm);
        setFile(null);
        setExistingFile(null);
        setErrors({});
        if (fileInputRef.current) fileInputRef.current.value = '';
        setModalOpen(true);
    };

    const openEdit = async (id) => {
        const res = await http(`/panen/${id}/edit`);
        if (!res.ok) return;
        const data = await res.json();
        setEditingId(id);
        setForm({
            nama_petani: data.nama_petani,
            komoditas: data.komoditas,
            jumlah_kg: String(data.jumlah_kg),
            tanggal_panen: data.tanggal_panen,
            lokasi_lahan: data.lokasi_lahan,
        });
        setFile(null);
        setExistingFile(
            data.bukti_url && data.nama_bukti_panen
                ? { url: data.bukti_url, name: data.nama_bukti_panen }
                : null
        );
        setErrors({});
        if (fileInputRef.current) fileInputRef.current.value = '';
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});

        const formData = new FormData();
        Object.entries(form).forEach(([key, value]) => formData.append(key, value));
        if (file) formData.append('bukti_panen', file);
        if (editingId) formData.append('_method', 'PUT');

        const url = editingId ? `/panen/${editingId}` : '/panen';
        const res = await http(url, { method: 'POST', body: formData });
        setSaving(false);

        if (res.status === 422) {
            const payload = await res.json();
            setErrors(payload.errors ?? {});
            return;
        }

        if (res.ok) {
            const payload = await res.json();
            setModalOpen(false);
            setFlash({ type: 'success', text: payload.success });
            await loadData();
        }
    };

    const handleDelete = async (item) => {
        if (!confirm(`Yakin ingin menghapus laporan panen "${item.nama_petani}"?`)) return;

        const res = await http(`/panen/${item.id}`, { method: 'DELETE' });
        if (res.ok) {
            const payload = await res.json();
            setFlash({ type: 'success', text: payload.success });
            await loadData();
        }
    };

    return (
        <AgrilinkLayout title="Laporan Hasil Panen (AJAX)">
            <Head title="Laporan Panen" />

            <div className="flex justify-end mb-4">
                <button
                    onClick={openCreate}
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 cursor-pointer"
                >
                    + Tambah Laporan Panen
                </button>
            </div>

            {flash && (
                <div className="mb-4 p-3 rounded bg-emerald-100 border border-emerald-400 text-emerald-800 text-sm flex justify-between">
                    <span>{flash.text}</span>
                    <button onClick={() => setFlash(null)} className="font-bold cursor-pointer">×</button>
                </div>
            )}

            <div className="bg-white rounded-xl shadow overflow-x-auto border">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                        <tr>
                            <th className="px-4 py-3">No</th>
                            <th className="px-4 py-3">Nama Petani</th>
                            <th className="px-4 py-3">Komoditas</th>
                            <th className="px-4 py-3">Jumlah (Kg)</th>
                            <th className="px-4 py-3">Tanggal Panen</th>
                            <th className="px-4 py-3">Lokasi Lahan</th>
                            <th className="px-4 py-3">Bukti Panen</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {loading ? (
                            <tr>
                                <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                                    Memuat data...
                                </td>
                            </tr>
                        ) : items.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                                    Belum ada laporan panen.
                                </td>
                            </tr>
                        ) : (
                            items.map((item, idx) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3">{idx + 1}</td>
                                    <td className="px-4 py-3 font-medium">{item.nama_petani}</td>
                                    <td className="px-4 py-3">{item.komoditas}</td>
                                    <td className="px-4 py-3">{item.jumlah_kg} Kg</td>
                                    <td className="px-4 py-3">{item.tanggal_panen}</td>
                                    <td className="px-4 py-3">{item.lokasi_lahan}</td>
                                    <td className="px-4 py-3">
                                        {item.bukti_url ? (
                                            <a
                                                href={item.bukti_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-emerald-600 underline font-medium hover:text-emerald-800"
                                            >
                                                {item.nama_bukti_panen ?? 'Lihat Bukti'}
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-right space-x-2">
                                        <button
                                            onClick={() => openEdit(item.id)}
                                            className="px-3 py-1 bg-amber-500 text-white rounded text-xs hover:bg-amber-600 cursor-pointer"
                                        >
                                            Edit
                                        </button>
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

            {/* Modal Form AJAX */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl">
                        <h2 className="text-lg font-bold mb-4">
                            {editingId ? 'Edit Laporan Panen' : 'Tambah Laporan Panen'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            {fields.map(({ name, label, type = 'text' }) => (
                                <div key={name}>
                                    <label className="block text-sm font-medium mb-1">{label} *</label>
                                    <input
                                        type={type}
                                        value={form[name]}
                                        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
                                        className="w-full border rounded-lg px-3 py-2 text-sm"
                                    />
                                    {errors[name] && (
                                        <p className="text-red-600 text-xs mt-1">{errors[name][0]}</p>
                                    )}
                                </div>
                            ))}

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Bukti Panen (JPG/PNG/PDF, maks 2MB) {editingId ? '' : '*'}
                                </label>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.pdf"
                                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                                    className="w-full border rounded-lg px-3 py-2 text-sm"
                                />
                                {existingFile && !file && (
                                    <p className="text-xs text-gray-600 mt-1">
                                        File saat ini:{' '}
                                        <a href={existingFile.url} target="_blank" rel="noopener noreferrer" className="underline text-emerald-600">
                                            {existingFile.name}
                                        </a>
                                    </p>
                                )}
                                {errors.bukti_panen && (
                                    <p className="text-red-600 text-xs mt-1">{errors.bukti_panen[0]}</p>
                                )}
                            </div>

                            <div className="flex justify-end gap-2 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                                >
                                    {saving ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AgrilinkLayout>
    );
}