<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Produk extends Model
{
    protected $table = 'produk';

    protected $fillable = [
        'nama_produk',
        'harga_per_kg',
        'stok_kg',
        'deskripsi',
        'foto',
        'kategori_id',
    ];

    protected $hidden = ['foto'];

    protected $appends = ['foto_url'];

    public function kategori(): BelongsTo
    {
        return $this->belongsTo(Kategori::class, 'kategori_id');
    }

    protected function fotoUrl(): Attribute
    {
        return Attribute::get(
            fn (): ?string => $this->foto
                ? url("/api/produk/{$this->id}/foto")
                : null
        );
    }
}