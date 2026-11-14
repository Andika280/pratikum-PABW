<?php

namespace Modules\Panen\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Panen extends Model
{
    protected $fillable = [
        'nama_petani',
        'komoditas',
        'jumlah_kg',
        'tanggal_panen',
        'lokasi_lahan',
        'bukti_panen',
        'nama_bukti_panen',
    ];

    protected $appends = ['bukti_url'];

    protected function buktiUrl(): Attribute
    {
        return Attribute::get(fn (): ?string => $this->bukti_panen
            ? asset('storage/' . $this->bukti_panen)
            : null);
    }
}