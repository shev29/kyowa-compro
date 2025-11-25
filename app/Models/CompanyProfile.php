<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompanyProfile extends Model
{
    protected $fillable = [
        'company_name', 'about_us', 'vision', 'mission', 'logo_path',
        'phone', 'email', 'address', 'linkedin_url', 'instagram_url', 'facebook_url'
    ];
}
