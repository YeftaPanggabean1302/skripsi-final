<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

/**
 * Return `$default` if `$value` is null or empty or not in `$constraints`
 */
function getValueOrDefault($value, array $constraints, $default)
{
    return $value
        ? (array_search($value, $constraints) >= 0 ? $value : $default)
        : $default;
}
