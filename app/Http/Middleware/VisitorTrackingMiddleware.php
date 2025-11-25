<?php

namespace App\Http\Middleware;

use App\Models\Visitor;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VisitorTrackingMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->is('admin*') && ! $request->is('api*') && $request->method() === 'GET') {
             // Basic implementation of visitor tracking
             // In a real scenario, we might use a queue or ensure we don't track bots too heavily
             Visitor::create([
                 'ip_address' => $request->ip(),
                 'user_agent' => $request->userAgent(),
                 'device_type' => $this->getDeviceType($request->userAgent()),
                 'url' => $request->fullUrl(),
                 'referer' => $request->header('referer'),
                 // Country and city would typically require a geoip service
             ]);
        }

        return $next($request);
    }

    private function getDeviceType($userAgent)
    {
        if (empty($userAgent)) {
            return 'desktop';
        }

        $mobileKeywords = ['Mobile', 'Android', 'Silk/', 'Kindle', 'BlackBerry', 'Opera Mini', 'Opera Mobi'];

        foreach ($mobileKeywords as $keyword) {
            if (str_contains($userAgent, $keyword)) {
                return 'mobile';
            }
        }

        return 'desktop';
    }
}
