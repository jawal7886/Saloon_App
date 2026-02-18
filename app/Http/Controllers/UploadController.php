<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    public function uploadLogo(Request $request)
    {
        if ($request->hasFile('logo')) {
            $file = $request->file('logo');
            // Store on the PUBLIC disk so it's served via /storage symlink
            $path = $file->store('logos', 'public');
            // Use direct PHP file serving to bypass Apache issues
            $filename = basename($path);
            $mediaRelative = '/serve-image.php?filename=' . urlencode($filename);
            // Build absolute using APP_URL to avoid Vite dev server host/port mismatches
            $appUrl = rtrim(config('app.url', ''), '/');
            $absolute = $appUrl ? ($appUrl . $mediaRelative) : url($mediaRelative);
            return response()->json(['url' => $mediaRelative, 'absolute' => $absolute]);
        }
        return response()->json(['error' => 'No file uploaded'], 400);
    }

    // Fallback media server for environments where public/storage symlink is not accessible
    public function serve(string $path)
    {
        // Normalize path to remove any leading slashes introduced by route matching
        $path = ltrim(str_replace('..', '', $path), '/');

        // Debug: Log the path being requested
        \Log::info('Media route requested path: ' . $path);

        // Try Laravel storage disk first
        if (Storage::disk('public')->exists($path)) {
            \Log::info('Found via Storage disk: ' . $path);
            return Storage::disk('public')->response($path);
        }

        // Fallback: directly serve from storage/app/public to avoid disk misconfig on some Windows setups
        $full = storage_path('app/public/' . $path);
        \Log::info('Checking direct file: ' . $full);
        if (is_file($full)) {
            \Log::info('Found via direct file: ' . $full);
            return response()->file($full);
        }

        \Log::error('File not found: ' . $path . ' (checked: ' . $full . ')');
        abort(404);
    }

    // Specific route for logo files
    public function serveLogo(string $filename)
    {
        $path = 'logos/' . $filename;
        \Log::info('Logo route requested: ' . $filename);
        
        if (Storage::disk('public')->exists($path)) {
            \Log::info('Found logo via Storage: ' . $path);
            return Storage::disk('public')->response($path);
        }
        
        $full = storage_path('app/public/' . $path);
        if (is_file($full)) {
            \Log::info('Found logo via direct file: ' . $full);
            return response()->file($full);
        }
        
        \Log::error('Logo not found: ' . $filename);
        abort(404);
    }
}