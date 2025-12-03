<?php

namespace App\Exceptions;

class OrderCannotBeCancelledException extends TravelOrderException
{
    public function __construct()
    {
        parent::__construct('Apenas pedidos com status "solicitado" podem ser cancelados', 422);
    }
}
