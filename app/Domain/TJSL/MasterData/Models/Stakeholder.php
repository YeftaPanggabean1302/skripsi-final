<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stakeholder extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'stakeholder_tjsl';

    protected $guarded = ['id'];

    public function partai()
    {
        return $this->belongsTo(PartaiTJSL::class, 'partai_id');
    }

    public function jenis_stakeholder()
    {
        return $this->belongsTo(JenisStakeholder::class, 'jenis_stakeholder_id');
    }

    public function proposal()
    {
        return $this->hasMany(Proposal::class, 'stakeholder_id');
    }

    public function dataBantuanStakeholer($year = null)
    {
        $data = [];
        $stakeholders = self::with(['proposal.fpkk.termins', 'jenis_stakeholder'])
            ->whereHas('proposal.assessment', function ($query) use ($year) {
                if ($year) {
                    $query->where('tahun_penyaluran', $year);
                }
            })->get();

        foreach ($stakeholders as $item) {
            $jenisId = $item->jenis_stakeholder_id;
            $nama = $item->jenis_stakeholder->nama ?? '';
            foreach ($item->proposal as $proposal) {
                if (!$proposal->fpkk) {
                    continue;
                }
                $jumlahBantuan = $proposal->jumlah_bantuan ?? 0;
                $termins = $proposal->fpkk->termins ?? collect();
                $terminsCount = $termins->count();
                $terminsJumlahSum = $termins->whereNotNull('kwitansi')->sum('nominal');

                if (!isset($data[$jenisId])) {
                    $data[$jenisId] = [
                        'jenis_stakeholder_id' => $jenisId,
                        'nama' => $nama,
                        'jumlah_bantuan' => 0,
                        'termins_count' => 0,
                        'termins_jumlah_sum' => 0,
                    ];
                }

                $data[$jenisId]['jumlah_bantuan'] += $jumlahBantuan;
                $data[$jenisId]['termins_count'] += $terminsCount;
                $data[$jenisId]['termins_jumlah_sum'] += $terminsJumlahSum;
            }
        }

        return array_values($data);
    }
}
