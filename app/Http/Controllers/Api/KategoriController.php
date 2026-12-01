<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreKategoriRequest;
use App\Http\Requests\Api\UpdateKategoriRequest;
use App\Models\Kategori;
use Illuminate\Http\JsonResponse;

class KategoriController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Kategori::with('produk')->latest()->get());
    }

    public function store(StoreKategoriRequest $request): JsonResponse
    {
        $kategori = Kategori::create($request->validated());
        return response()->json($kategori, 201);
    }

    public function show(int|string $id): JsonResponse
    {
        $kategori = Kategori::with('produk')->find($id);
        if (! $kategori) {
            abort(404, 'Kategori tidak ditemukan');
        }
        return response()->json($kategori);
    }

    public function update(UpdateKategoriRequest $request, int|string $id): JsonResponse
    {
        $kategori = Kategori::find($id);
        if (! $kategori) {
            abort(404, 'Kategori tidak ditemukan');
        }

        $kategori->update($request->validated());
        return response()->json($kategori);
    }

    public function destroy(int|string $id): JsonResponse
    {
        $kategori = Kategori::find($id);
        if (! $kategori) {
            abort(404, 'Kategori tidak ditemukan');
        }

        $kategori->delete();
        return response()->json(['message' => 'Kategori berhasil dihapus']);
    }
}