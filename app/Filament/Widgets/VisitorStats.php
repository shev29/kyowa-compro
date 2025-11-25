<?php

namespace App\Filament\Widgets;

use App\Models\Visitor;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class VisitorStats extends BaseWidget
{
    protected function getStats(): array
    {
        return [
            Stat::make('Total Visitors', Visitor::count()),
            Stat::make('Unique Visitors', Visitor::distinct('ip_address')->count()),
            Stat::make('Today Visitors', Visitor::whereDate('created_at', today())->count()),
        ];
    }
}
