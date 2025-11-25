<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    protected $fillable = ['job_title', 'slug', 'location', 'type', 'description', 'requirements', 'is_active', 'closing_date'];

    protected $casts = [
        'closing_date' => 'date',
        'is_active' => 'boolean',
    ];
}
