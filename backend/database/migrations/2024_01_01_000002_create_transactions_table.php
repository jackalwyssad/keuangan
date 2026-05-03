<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->enum('type', ['pemasukan', 'pengeluaran']);
            $table->decimal('amount', 15, 2);               // Jumlah transaksi (max 999.999.999.999,99)
            $table->date('date');                           // Tanggal transaksi
            $table->string('description')->nullable();      // Deskripsi singkat
            $table->text('notes')->nullable();              // Catatan panjang
            $table->string('attachment')->nullable();       // Path file bukti transaksi
            $table->timestamps();
            $table->softDeletes();                          // Soft delete untuk riwayat

            // Index untuk kolom yang sering di-query
            $table->index('user_id');
            $table->index('type');
            $table->index('date');
            $table->index('category_id');
            $table->index(['user_id', 'date']);             // Composite index untuk filter per user & tanggal
            $table->index(['user_id', 'type']);             // Composite index untuk summary
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
