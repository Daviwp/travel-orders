<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'Travel Orders API',
        'version' => '1.0.0'
    ]);
});
