<?php

namespace Modules\Komoditas\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Komoditas\Http\Requests\KomoditasRequest;
use Modules\Komoditas\Models\Komoditas;

class KomoditasController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->string('search')->trim()->toString();

        $komoditas = Komoditas::query()
            ->when($search !== '', fn ($q) => $q->where('nama_komoditas', 'like', "%{$search}%")
                ->orWhere('asal_daerah', 'like', "%{$search}%"))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Komoditas::index', [
            'komoditas' => $komoditas,
            'filters'   => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Komoditas::create');
    }

    public function store(KomoditasRequest $request): RedirectResponse
    {
        Komoditas::create($request->validated());

        return redirect()->route('admin.komoditas.index')
            ->with('success', 'Data komoditas berhasil ditambahkan.');
    }

    public function edit(Komoditas $komodita): Response
    {
        return Inertia::render('Komoditas::edit', [
            'item' => $komodita,
        ]);
    }

    public function update(KomoditasRequest $request, Komoditas $komodita): RedirectResponse
    {
        $komodita->update($request->validated());

        return redirect()->route('admin.komoditas.index')
            ->with('success', 'Data komoditas berhasil diperbarui.');
    }

    public function destroy(Komoditas $komodita): RedirectResponse
    {
        $komodita->delete();

        return redirect()->route('admin.komoditas.index')
            ->with('success', 'Data komoditas berhasil dihapus.');
    }
}