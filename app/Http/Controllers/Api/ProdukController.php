<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreProdukRequest;
use App\Http\Requests\Api\UpdateProdukRequest;
use App\Models\Produk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProdukController extends Controller
{
    // GET /api/produk (Publik)
    public function index(): JsonResponse
    {
        return response()->json(Produk::with('kategori')->latest()->get());
    }

    // POST /api/produk (Wajib Login sebagai Petani/Admin)
    public function store(StoreProdukRequest $request): JsonResponse
    {
        $this->ensurePetani($request);

        $data = $request->safe()->only([
            'nama_produk',
            'harga_per_kg',
            'stok_kg',
            'deskripsi',
            'kategori_id',
        ]);

        if ($request->hasFile('foto')) {
            $data['foto'] = $this->storeFoto($request->file('foto'));
        }

        $produk = Produk::create($data);
        return response()->json($produk->load('kategori'), 201);
    }

    // GET /api/produk/{id} (Publik)
    public function show(int|string $id): JsonResponse
    {
        return response()->json($this->findProduk($id)->load('kategori'));
    }

    // PATCH /api/produk/{id} (Gunakan POST + _method=PATCH jika kirim foto)
    public function update(UpdateProdukRequest $request, int|string $id): JsonResponse
    {
        $this->ensurePetani($request);
        $produk = $this->findProduk($id);

        $data = $request->safe()->only([
            'nama_produk',
            'harga_per_kg',
            'stok_kg',
            'deskripsi',
            'kategori_id',
        ]);

        if ($request->hasFile('foto')) {
            $this->deleteFoto($produk);
            $data['foto'] = $this->storeFoto($request->file('foto'));
        } elseif ($request->boolean('remove_foto')) {
            $this->deleteFoto($produk);
            $data['foto'] = null;
        }

        $produk->update($data);
        return response()->json($produk->load('kategori'));
    }

    // DELETE /api/produk/{id}
    public function destroy(Request $request, int|string $id): JsonResponse
    {
        $this->ensurePetani($request);
        $produk = $this->findProduk($id);

        $this->deleteFoto($produk);
        $produk->delete();

        return response()->json(['message' => 'Produk berhasil dihapus']);
    }

    // GET /api/produk/{id}/foto (Publik)
    public function foto(int|string $id): StreamedResponse
    {
        $produk = $this->findProduk($id);

        if (! $produk->foto || ! Storage::disk('local')->exists($produk->foto)) {
            abort(404, 'Foto produk tidak ditemukan');
        }

        return Storage::disk('local')->response($produk->foto, null, [], 'inline');
    }

    private function ensurePetani(Request $request): void
    {
        if (! $request->user()->isAdmin()) {
            abort(403, 'Hanya akun Petani (admin) yang memiliki izin mengelola produk');
        }
    }

    private function storeFoto(UploadedFile $file): string
    {
        return $file->store('produk', 'local');
    }

    private function deleteFoto(Produk $produk): void
    {
        if ($produk->foto) {
            Storage::disk('local')->delete($produk->foto);
        }
    }

    private function findProduk(int|string $id): Produk
    {
        $produk = Produk::find($id);
        if (! $produk) {
            abort(404, 'Produk tidak ditemukan');
        }
        return $produk;
    }
}