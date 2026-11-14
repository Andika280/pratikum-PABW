<?php

namespace Modules\Panen\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PanenRequest extends FormRequest
{
    public function rules(): array
    {
        $panen = $this->route('panen');

        return [
            'nama_petani'   => ['required', 'string', 'max:255'],
            'komoditas'     => ['required', 'string', 'max:255'],
            'jumlah_kg'     => ['required', 'integer', 'min:1'],
            'tanggal_panen' => ['required', 'date'],
            'lokasi_lahan'  => ['required', 'string', 'max:255'],
            'bukti_panen'   => [$panen ? 'nullable' : 'required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:2048'],
        ];
    }

    public function authorize(): bool
    {
        return true;
    }
}