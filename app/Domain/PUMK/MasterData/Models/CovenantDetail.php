<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use App\Domain\PUMK\Notification\Models\Notification;
use App\Domain\PUMK\Reminder\ReminderModel;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class CovenantDetail extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = 'covenant_details_pumk';

    protected $guarded = ['id'];

    public function covenant()
    {
        return $this->belongsTo(Covenant::class, 'covenant_pumk_id', 'id');
    }

    public function approvals()
    {
        return $this->morphMany(Approval::class, 'requestable');
    }

    public function created_by_user()
    {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }

    public function attachments(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id')
            ->orderByDesc('id');
    }

    public function setReminderJatuhTempo1()
    {
        $now = Carbon::now();
        $jatuh_tempo = Carbon::createFromFormat('Y-m-d', $this->tanggal_jatuh_tempo);
        $daysDifference = $now->diffInWeekdays($jatuh_tempo);

        if ($now->startOfDay()->lte($jatuh_tempo->startOfDay())) {
            $user = User::find($this->updated_by);
            if ($daysDifference == 0) {
                ReminderModel::create(
                    ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => "<strong>" . $this->nama_dokumen . "</strong> telah jatuh tempo pada hari ini, mohon untuk segera mengumpulkan dokumen.", "to_role" => json_encode([$user->role_id])]
                );
            } elseif ($daysDifference == 1) {
                ReminderModel::create(
                    ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => "<strong>" . $this->nama_dokumen . "</strong>, akan jatuh tempo besok pada tanggal " . date_format($jatuh_tempo, "d F Y") . ", mohon untuk segera mengumpulkan dokumen.", "to_role" => json_encode([$user->role_id])]
                );
            } elseif (in_array($daysDifference, [2, 3])) {
                ReminderModel::create(
                    ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => "<strong>" . $this->nama_dokumen . "</strong>, akan jatuh tempo " . $daysDifference . " hari lagi pada tangal " . date_format($jatuh_tempo, "d F Y") . ", mohon untuk segera mengumpulkan dokumen.", "to_role" => json_encode([$user->role_id])]
                );
            }
        }
    }

    public function setReminderJatuhTempo(Notification $notification)
    {
        $now = Carbon::now();
        $jatuh_tempo = Carbon::createFromFormat('Y-m-d', $this->tanggal_jatuh_tempo);

        $daysDifference = $now->diffInWeekdays($jatuh_tempo);
        $due = json_decode($notification->due, true);
        $due = $due ? $due[0] : 0;

        if ($notification->trigger === "sebelum_jatuh_tempo") {
            if ($notification->schedule === 'd+') {
                if ($now->startOfDay()->gt($jatuh_tempo->startOfDay())) {
                    $user = User::find($this->updated_by);
                    if ($daysDifference == $due) {
                        if ($notification->media === "email") {
                            $notification->sendEmail([]);
                        } else {
                            ReminderModel::create(
                                ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => $notification->message, "to_role" => json_encode([$user->role_id])]
                            );
                        }
                    }
                }
            } elseif ($notification->schedule === 'd-') {
                if ($now->startOfDay()->lt($jatuh_tempo->startOfDay())) {
                    $user = User::find($this->updated_by);
                    if ($daysDifference == $due) {
                        if ($notification->media === "email") {
                            $notification->sendEmail([]);
                        } else {
                            ReminderModel::create(
                                ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => $notification->message, "to_role" => json_encode([$user->role_id])]
                            );
                        }
                    }
                }
            }
        } elseif ($notification->trigger === "jatuh_tempo") {
            if ($now->startOfDay()->equalTo($jatuh_tempo->startOfDay())) {
                $user = User::find($this->updated_by);
                if ($notification->media === "email") {
                    $notification->sendEmail([]);
                } else {
                    ReminderModel::create(
                        ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => $notification->message, "to_role" => json_encode([$user->role_id])]
                    );
                }
            }
        } elseif ($notification->trigger === "sudah_jatuh_tempo") {
            if ($now->startOfDay()->gte($jatuh_tempo->startOfDay()) && $now->isWednesday()) {
                $user = User::find($this->updated_by);
                if ($daysDifference >= 0) {
                    if ($notification->media === "email") {
                        $notification->sendEmail([]);
                    } else {
                        ReminderModel::create(
                            ["ids_primary_module" => $this->id, "module" => "covenant", "messages" => $notification->message, "to_role" => json_encode([$user->role_id])]
                        );
                    }
                }
            }
        }
    }

    public function detailCovenantLabels()
    {
        $labels = [
            ["header" => "Nama Dokumen", "accessorKey" => "nama_dokumen"],
            ["header" => "Tanggal Jatuh Tempo", "accessorKey" => "tanggal_jatuh_tempo"],
            ["header" => "Tanggal Pemenuhan", "accessorKey" => "tanggal_pemenuhan"],
            ["header" => "Dokumen", "accessorKey" => "dokumen"],
            ["header" => "Status", "accessorKey" => "request_status"],
            ["header" => "Alasan", "accessorKey" => "alasan"],
            ["header" => "Action", "accessorKey" => "id"]
        ];

        return $labels;
    }
}
