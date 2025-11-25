<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\CompanyProfile;
use Inertia\Inertia;

class ServiceController extends Controller
{
    public function index()
    {
        return Inertia::render('Services/Index', [
            'services' => Service::orderBy('sort_order')->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }

    public function show($slug)
    {
        $service = Service::where('slug', $slug)->firstOrFail();
        return Inertia::render('Services/Show', [
            'service' => $service,
            'otherServices' => Service::where('id', '!=', $service->id)->orderBy('sort_order')->take(3)->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }
}
