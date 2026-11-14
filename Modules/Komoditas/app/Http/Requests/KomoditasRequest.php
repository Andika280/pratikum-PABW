<?php

namespace Modules\Komoditas\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class KomoditasRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'nama_komoditas' => ['required', 'string', 'max:255'],
            'kategori'       => ['required', 'string', 'max:100'],
            'harga_per_kg'   => ['required', 'integer', 'min:100'],
            'stok_kg'        => ['required', 'integer', 'min:0'],
            'asal_daerah'    => ['required', 'string', 'max:255'],
        ];
    }

    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }
}