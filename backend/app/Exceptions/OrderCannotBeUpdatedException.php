<?php

namespace App\Exceptions;

class OrderCannotBeUpdatedException extends TravelOrderException
{
    public function __construct()
    {
        parent::__construct('Não é possível atualizar pedidos que não estão em status "solicitado"', 422);
    }
}
