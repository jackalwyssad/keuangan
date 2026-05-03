<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Ambil semua kategori, bisa difilter berdasarkan type (pemasukan/pengeluaran)
     */
    public function index(Request $request)
    {
        $query = Category::orderBy('name', 'asc');

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        $categories = $query->get();

        return $this->successResponse(
            CategoryResource::collection($categories), 
            'Data kategori berhasil diambil.'
        );
    }
}
