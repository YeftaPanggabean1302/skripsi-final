<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Domain\IAM\Models\User;
class SurveyTjsl extends Model
{
    use HasFactory;
    use SoftDeletes;
    protected $table = 'survey_tjsl';
    
    protected $fillable = [
        'fsa_id',
        'tanggal_survey',
        'status_id',
        'lokasi_alamat',
        'longitude',
        'latitude',
        'kegiatan_survey',
        'dokument',
        'dokumen_hasil_survey',
        'users_pic_id',
        'created_by',
        'updated_by',
    ];

    public function fsa()
    {
        return $this->belongsTo(FSA::class, 'fsa_id', 'id');
    }
    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }
    public function users() {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($survey) {
            if ($survey->wasChanged('users_pic_id')) {
                // update proposal users_pic_id
                if ($survey->fsa->proposal && $survey->fsa->proposal->users_pic_id !== $survey->users_pic_id) {
                    $survey->fsa->proposal->users_pic_id = $survey->users_pic_id;
                    $survey->fsa->proposal->save();
                }
            }
        });
    }
    
}
