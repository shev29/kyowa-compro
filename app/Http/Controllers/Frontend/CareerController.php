<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Career;
use App\Models\CompanyProfile;
use Inertia\Inertia;

class CareerController extends Controller
{
    public function index()
    {
        return Inertia::render('Career', [
            'careers' => Career::where('is_active', true)->orderBy('created_at', 'desc')->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }
}
