<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('saving_targets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name');                         // Nama target (Beli laptop, dll)
            $table->decimal('target_amount', 15, 2);        // Target nominal
            $table->decimal('saved_amount', 15, 2)->default(0); // Nominal yang sudah tersimpan
            $table->date('deadline')->nullable();           // Batas waktu pencapaian
            $table->string('icon')->nullable();
            $table->string('color', 7)->default('#7b5ce6');
            $table->text('notes')->nullable();
            $table->enum('status', ['aktif', 'tercapai', 'dibatalkan'])->default('aktif');
            $table->timestamps();
            $table->softDeletes();

            $table->index('user_id');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('saving_targets');
    }
};
