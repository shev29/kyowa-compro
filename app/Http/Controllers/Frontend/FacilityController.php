<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use App\Models\CompanyProfile;
use Inertia\Inertia;

class FacilityController extends Controller
{
    public function index()
    {
        return Inertia::render('Facilities', [
            'facilities' => Facility::orderBy('sort_order')->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }
}
