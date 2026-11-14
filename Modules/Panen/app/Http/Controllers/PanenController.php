<?php

namespace Modules\Panen\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Panen\Http\Requests\PanenRequest;
use Modules\Panen\Models\Panen;

class PanenController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Panen::index');
    }

    public function getData(): JsonResponse
    {
        return response()->json(Panen::latest()->get());
    }

    public function store(PanenRequest $request): JsonResponse
    {
        $data = $request->safe()->except('bukti_panen');
        $file = $request->file('bukti_panen');

        $data['bukti_panen'] = $file->store('bukti_panen', 'public');
        $data['nama_bukti_panen'] = $file->getClientOriginalName();

        Panen::create($data);

        return response()->json(['success' => 'Laporan panen berhasil disimpan.']);
    }

    public function edit(Panen $panen): JsonResponse
    {
        return response()->json($panen);
    }

    public function update(PanenRequest $request, Panen $panen): JsonResponse
    {
        $data = $request->safe()->except('bukti_panen');

        if ($request->hasFile('bukti_panen')) {
            if ($panen->bukti_panen) {
                Storage::disk('public')->delete($panen->bukti_panen);
            }
            $file = $request->file('bukti_panen');
            $data['bukti_panen'] = $file->store('bukti_panen', 'public');
            $data['nama_bukti_panen'] = $file->getClientOriginalName();
        }

        $panen->update($data);

        return response()->json(['success' => 'Laporan panen berhasil diperbarui.']);
    }

    public function destroy(Panen $panen): JsonResponse
    {
        if ($panen->bukti_panen) {
            Storage::disk('public')->delete($panen->bukti_panen);
        }
        $panen->delete();

        return response()->json(['success' => 'Laporan panen berhasil dihapus.']);
    }
}