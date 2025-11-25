<?php

namespace App\Filament\Resources\FacilityResource\Pages;

use App\Filament\Resources\FacilityResource;
use Filament\Resources\Pages\ListRecords;
use Filament\Actions;

class ListFacilities extends ListRecords
{
    protected static string $resource = FacilityResource::class;
    protected function getHeaderActions(): array { return [Actions\CreateAction::make()]; }
}
