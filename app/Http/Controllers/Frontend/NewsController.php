<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Models\CompanyProfile;
use Inertia\Inertia;

class NewsController extends Controller
{
    public function index()
    {
        return Inertia::render('News/Index', [
            'news' => News::latest('published_at')->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }

    public function show($slug)
    {
        $newsItem = News::where('slug', $slug)->firstOrFail();
        return Inertia::render('News/Show', [
            'newsItem' => $newsItem,
            'recentNews' => News::where('id', '!=', $newsItem->id)->latest('published_at')->take(3)->get(),
            'companyProfile' => CompanyProfile::first(),
        ]);
    }
}
