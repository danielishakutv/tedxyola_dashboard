<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => config('app.name').' API',
        'status' => 'ok',
    ]);
});

// API-only app: there is no web login page. This named `login` route
// exists purely so Laravel's auth middleware has something to resolve
// when a non-JSON client hits a protected route — it answers 401 JSON
// instead of crashing with "Route [login] not defined".
Route::get('/login', function () {
    return response()->json(['message' => 'Unauthenticated.'], 401);
})->name('login');
