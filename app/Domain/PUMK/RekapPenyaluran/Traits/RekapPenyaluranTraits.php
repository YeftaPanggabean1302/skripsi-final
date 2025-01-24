<?php

namespace App\Domain\PUMK\RekapPenyaluran\Traits;

use App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

trait RekapPenyaluranTraits
{
    public function createRekapPenyaluran($idLembagaPenyalurDetail, $created_by, $updated_by = null)
    {
        DB::beginTransaction();

        try {
            RekapPenyaluranModels::create([
                "id_lembaga_penyaluran_details_pumk" => $idLembagaPenyalurDetail,
                "created_by"            => $created_by,
                "updated_by"            => $updated_by,
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            throw $th;
        }
    }

    public function setTanggalMulai($idLembagaPenyalurDetail, $tanggal_mulai, $tanggal_mulai_by, $updated_by = null)
    {
        DB::beginTransaction();

        try {
            $rekapPenyaluran = RekapPenyaluranModels::where('id_lembaga_penyaluran_details_pumk', $idLembagaPenyalurDetail)->first();
            if(!$rekapPenyaluran){
                $rekapPenyaluran = RekapPenyaluranModels::create([
                    "id_lembaga_penyaluran_details_pumk" => $idLembagaPenyalurDetail,
                    "created_by"            => $updated_by ?? Auth::user()->id,
                    "updated_by"            => $updated_by,
                ]);
            }

            $rekapPenyaluran->update([
                'tanggal_mulai' => $tanggal_mulai,
                'tanggal_mulai_by' => $tanggal_mulai_by,
                "updated_by" => $updated_by,
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            throw $th;
        }
    }

    public function setUpdateTerakhir($idLembagaPenyalurDetail, $update_terakhir, $update_terakhir_by, $updated_by = null)
    {
        DB::beginTransaction();

        try {
            $rekapPenyaluran = RekapPenyaluranModels::where('id_lembaga_penyaluran_details_pumk', $idLembagaPenyalurDetail)->first();
            if(!$rekapPenyaluran){
                $rekapPenyaluran = RekapPenyaluranModels::create([
                    "id_lembaga_penyaluran_details_pumk" => $idLembagaPenyalurDetail,
                    "created_by"            => $updated_by ?? Auth::user()->id,
                    "updated_by"            => $updated_by,
                ]);
            }

            $rekapPenyaluran->update([
                'update_terakhir' => $update_terakhir,
                'update_terakhir_by' => $update_terakhir_by,
                "updated_by" => $updated_by,
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            dd($th);
            throw $th;
        }
    }

    public function setStatusTerkini($idLembagaPenyalurDetail, $status_terkini, $updated_by = null)
    {
        DB::beginTransaction();

        try {
            $rekapPenyaluran = RekapPenyaluranModels::where('id_lembaga_penyaluran_details_pumk', $idLembagaPenyalurDetail)->first();
            if(!$rekapPenyaluran){
                $rekapPenyaluran = RekapPenyaluranModels::create([
                    "id_lembaga_penyaluran_details_pumk" => $idLembagaPenyalurDetail,
                    "created_by"            => $updated_by ?? Auth::user()->id,
                    "updated_by"            => $updated_by,
                ]);
            }

            $rekapPenyaluran->update([
                'status_terkini' => $status_terkini,
                "updated_by" => $updated_by,
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            throw $th;
        }
    }

    public function getStatusTerkini($idLembagaPenyalurDetail)
    {
        try {
            $rekapPenyaluran = RekapPenyaluranModels::where('id_lembaga_penyaluran_details_pumk', $idLembagaPenyalurDetail)->first();
            return $rekapPenyaluran->status_terkini;
        } catch (\Throwable $th) {
            throw $th;
        }
    }

    public function setTahapanSelanjutnya($idLembagaPenyalurDetail, $tahapan_selanjutnya, $updated_by = null)
    {
        DB::beginTransaction();

        try {
            $rekapPenyaluran = RekapPenyaluranModels::where('id_lembaga_penyaluran_details_pumk', $idLembagaPenyalurDetail)->first();
            if(!$rekapPenyaluran){
                $rekapPenyaluran = RekapPenyaluranModels::create([
                    "id_lembaga_penyaluran_details_pumk" => $idLembagaPenyalurDetail,
                    "created_by"            => $updated_by ?? Auth::user()->id,
                    "updated_by"            => $updated_by,
                ]);
            }

            $rekapPenyaluran->update([
                'tahapan_selanjutnya' => $tahapan_selanjutnya,
                "updated_by" => $updated_by,
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            throw $th;
        }
    }
}
