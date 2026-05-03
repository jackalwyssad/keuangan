<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tambahkan kolom avatar & profile ke tabel users bawaan Laravel
        Schema::table('users', function (Blueprint $table) {
            $table->string('avatar')->nullable()->after('email');
            $table->string('phone', 20)->nullable()->after('avatar');
            $table->date('birth_date')->nullable()->after('phone');
            $table->string('currency', 5)->default('IDR')->after('birth_date');
            $table->string('timezone', 50)->default('Asia/Jakarta')->after('currency');
            $table->boolean('email_notification')->default(true)->after('timezone');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['avatar', 'phone', 'birth_date', 'currency', 'timezone', 'email_notification']);
        });
    }
};
