<?php

namespace App\Filament\Resources\CareerResource\Pages;

use App\Filament\Resources\CareerResource;
use Filament\Resources\Pages\ListRecords;
use Filament\Actions;

class ListCareers extends ListRecords
{
    protected static string $resource = CareerResource::class;
    protected function getHeaderActions(): array { return [Actions\CreateAction::make()]; }
}
