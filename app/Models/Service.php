<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = ['title', 'slug', 'short_description', 'content', 'icon', 'image_path', 'sort_order'];
}
