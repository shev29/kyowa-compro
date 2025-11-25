<?php

namespace App\Filament\Resources\CompanyProfileResource\Pages;

use App\Filament\Resources\CompanyProfileResource;
use Filament\Resources\Pages\ListRecords;
use Filament\Actions;

class ListCompanyProfiles extends ListRecords
{
    protected static string $resource = CompanyProfileResource::class;

    protected function getHeaderActions(): array
    {
        // Only allow creating if no record exists
        return [
             Actions\CreateAction::make()->visible(fn () => \App\Models\CompanyProfile::count() === 0),
        ];
    }
}
