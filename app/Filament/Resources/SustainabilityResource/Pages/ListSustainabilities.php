<?php

namespace App\Filament\Resources\SustainabilityResource\Pages;

use App\Filament\Resources\SustainabilityResource;
use Filament\Resources\Pages\ListRecords;
use Filament\Actions;

class ListSustainabilities extends ListRecords
{
    protected static string $resource = SustainabilityResource::class;
    protected function getHeaderActions(): array { return [Actions\CreateAction::make()]; }
}
