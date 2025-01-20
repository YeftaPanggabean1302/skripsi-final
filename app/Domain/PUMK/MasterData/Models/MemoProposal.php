<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class MemoProposal extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "memo_penyaluran_pumk";

    protected $guarded = ['id'];

    public function assessment()
    {
        return $this->belongsTo(Assessment::class, 'assessment_pumk_id', 'id');
    }

    public function created_by_user() {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }

    public function updated_by_user() {
        return $this->belongsTo(User::class, 'updated_by', 'id');
    }

    public function detailLabels()
    {
        $labels = [
            ["label" => "Nama File Assessment", "key" => "nama_file_assessment"],
            ["label" => "Nama File Memo", "key" => "nama_file_memo"],
            ["label" => "Tahun Penyaluran", "key" => "tahun_penyaluran"],
            ["label" => "Nomor Memo", "key" => "nomor_memo"],
            ["label" => "Perihal", "key" => "perihal"],
            ["label" => "Tanggal Memo", "key" => "tanggal_memo"],
            ["label" => "File Memo", "key" => "upload_file"],
        ];

        return $labels;
    }
}
