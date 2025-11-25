<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Sustainability;
use App\Models\CompanyProfile;
use Inertia\Inertia;

class SustainabilityController extends Controller
{
    public function index()
    {
        return Inertia::render('Sustainability', [
            'sustainabilities' => Sustainability::all(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }
}
