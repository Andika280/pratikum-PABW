<?php

namespace Modules\Komoditas\Models;

use Illuminate\Database\Eloquent\Model;

class Komoditas extends Model
{
    protected $table = 'komoditas';

    protected $fillable = [
        'nama_komoditas',
        'kategori',
        'harga_per_kg',
        'stok_kg',
        'asal_daerah',
    ];
}