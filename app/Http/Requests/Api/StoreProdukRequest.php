<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreProdukRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_produk' => ['required', 'string', 'max:255'],
            'harga_per_kg' => ['required', 'numeric', 'min:0'],
            'stok_kg' => ['required', 'integer', 'min:0'],
            'deskripsi' => ['nullable', 'string'],
            'kategori_id' => ['required', 'integer', 'exists:kategori,id'],
            'foto' => ['nullable', 'file', 'max:2048', 'mimes:jpg,jpeg,png,webp'],
        ];
    }

    public function messages(): array
    {
        return [
            'harga_per_kg.numeric' => 'Harga per kg harus berupa angka.',
            'stok_kg.integer' => 'Stok (kg) harus berupa angka bulat.',
            'kategori_id.exists' => 'Kategori produk tidak ditemukan.',
            'foto.max' => 'Ukuran foto produk maksimal 2 MB.',
            'foto.mimes' => 'Format foto produk harus jpg, jpeg, png, atau webp.',
        ];
    }
}