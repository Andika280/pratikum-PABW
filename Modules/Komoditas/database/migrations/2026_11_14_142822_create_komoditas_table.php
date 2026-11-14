<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
    Schema::create('komoditas', function (Blueprint $table) {
        $table->id();
        $table->string('nama_komoditas');
        $table->string('kategori');
        $table->integer('harga_per_kg');
        $table->integer('stok_kg');
        $table->string('asal_daerah');
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('komoditas');
    }
};
