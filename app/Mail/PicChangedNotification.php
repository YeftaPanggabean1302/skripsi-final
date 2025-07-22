<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class PicChangedNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $proposalNo;
    public $namaLembaga;
    public $stakeholder;
    public $fromPic;
    public $toPic;
    public $namaPenerima;

    /**
     * Create a new message instance.
     */
    public function __construct($proposalNo, $namaLembaga, $stakeholder, $fromPic = null, $toPic = null, $namaPenerima = null)
    {
        $this->proposalNo = $proposalNo;
        $this->namaLembaga = $namaLembaga;
        $this->stakeholder = $stakeholder;
        $this->fromPic = $fromPic;
        $this->toPic = $toPic;
        $this->namaPenerima = $namaPenerima;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('Notifikasi Perubahan PIC')
            ->view('emails.pic_changed_notification')
            ->with([
                'proposalNo' => $this->proposalNo,
                'namaLembaga' => $this->namaLembaga,
                'stakeholder' => $this->stakeholder,
                'fromPic' => $this->fromPic,
                'toPic' => $this->toPic,
                'namaPenerima' => $this->namaPenerima,
            ]);
    }
}
