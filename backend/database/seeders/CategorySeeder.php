<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            // Pemasukan
            ['name' => 'Gaji', 'type' => 'pemasukan', 'icon' => 'HiOutlineBanknotes', 'color' => '#22b693', 'bg_color' => '#e4fbf5', 'is_default' => true],
            ['name' => 'Bonus', 'type' => 'pemasukan', 'icon' => 'HiOutlineCurrencyDollar', 'color' => '#7dbb42', 'bg_color' => '#e7f5df', 'is_default' => true],
            ['name' => 'Freelance', 'type' => 'pemasukan', 'icon' => 'HiOutlineBriefcase', 'color' => '#4f7cff', 'bg_color' => '#edf3ff', 'is_default' => true],
            ['name' => 'Hadiah', 'type' => 'pemasukan', 'icon' => 'HiOutlineGift', 'color' => '#f72d73', 'bg_color' => '#ffe4ef', 'is_default' => true],
            ['name' => 'Saldo Awal', 'type' => 'pemasukan', 'icon' => 'HiOutlineWallet', 'color' => '#7b5ce6', 'bg_color' => '#ebe4fb', 'is_default' => true],

            // Pengeluaran
            ['name' => 'Belanja', 'type' => 'pengeluaran', 'icon' => 'HiOutlineShoppingBag', 'color' => '#4db5cf', 'bg_color' => '#dff4f8', 'is_default' => true],
            ['name' => 'Makan', 'type' => 'pengeluaran', 'icon' => 'LuUtensils', 'color' => '#f2b534', 'bg_color' => '#fff1d9', 'is_default' => true],
            ['name' => 'Nongki', 'type' => 'pengeluaran', 'icon' => 'LuCoffee', 'color' => '#7b5ce6', 'bg_color' => '#e8e6ff', 'is_default' => true],
            ['name' => 'Transport', 'type' => 'pengeluaran', 'icon' => 'HiOutlineTruck', 'color' => '#00acc1', 'bg_color' => '#e0f7fa', 'is_default' => true],
            ['name' => 'Tagihan', 'type' => 'pengeluaran', 'icon' => 'HiOutlineBolt', 'color' => '#f72d73', 'bg_color' => '#ffe4ef', 'is_default' => true],
            ['name' => 'Kebutuhan', 'type' => 'pengeluaran', 'icon' => 'HiOutlineHome', 'color' => '#f2b534', 'bg_color' => '#fff3dc', 'is_default' => true],
            ['name' => 'Hiburan', 'type' => 'pengeluaran', 'icon' => 'HiOutlineFilm', 'color' => '#ab47bc', 'bg_color' => '#f3e5f5', 'is_default' => true],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(
                ['name' => $cat['name'], 'type' => $cat['type']],
                $cat
            );
        }
    }
}
