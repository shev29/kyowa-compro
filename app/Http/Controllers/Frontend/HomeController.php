<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\CompanyProfile;
use App\Models\News;
use App\Models\Service;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        return Inertia::render('Home', [
            'banners' => Banner::where('is_active', true)->orderBy('sort_order')->get(),
            'services' => Service::orderBy('sort_order')->take(3)->get(),
            'news' => News::latest('published_at')->take(3)->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }
}
