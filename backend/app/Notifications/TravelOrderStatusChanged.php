<?php

namespace App\Notifications;

use App\Models\TravelOrder;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TravelOrderStatusChanged extends Notification
{
    use Queueable;

    protected $order;
    protected $oldStatus;
    protected $newStatus;

    public function __construct(TravelOrder $order, $oldStatus, $newStatus)
    {
        $this->order = $order;
        $this->oldStatus = $oldStatus;
        $this->newStatus = $newStatus;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toArray($notifiable)
    {
        $statusMessages = [
            'solicitado' => 'solicitado',
            'aprovado' => 'aprovado',
            'cancelado' => 'cancelado',
        ];

        $statusText = $statusMessages[$this->newStatus] ?? $this->newStatus;

        return [
            'order_id' => $this->order->id,
            'destination' => $this->order->destination,
            'old_status' => $this->oldStatus,
            'new_status' => $this->newStatus,
            'message' => "Seu pedido de viagem para {$this->order->destination} foi {$statusText}",
        ];
    }
}
