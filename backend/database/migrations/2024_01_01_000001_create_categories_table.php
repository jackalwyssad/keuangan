<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');                         // Nama kategori (Makan, Gaji, dll)
            $table->enum('type', ['pemasukan', 'pengeluaran']); // Tipe kategori
            $table->string('icon')->nullable();             // Nama ikon react-icons
            $table->string('color', 7)->default('#888888'); // Warna hex
            $table->string('bg_color', 7)->default('#ededed'); // Background color
            $table->boolean('is_default')->default(false);  // Kategori bawaan sistem
            $table->timestamps();

            $table->index('type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
