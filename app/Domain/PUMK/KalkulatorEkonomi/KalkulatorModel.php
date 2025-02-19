<?php

namespace App\Domain\PUMK\KalkulatorEkonomi;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KalkulatorModel extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "kalkulator_ekonomi_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran() {
        return $this->hasOne(LembagaPenyalurModels::class, 'id', 'lembaga_penyaluran_pumk_id');
    }

    public function getKalkulatorData($institution, $currentYear){
        $kalkulatorData = KalkulatorModel::select('kalkulator')
                ->where('lembaga_penyaluran_pumk_id', $institution)
                ->whereRaw('YEAR(kalkulator_date) = ?', [$currentYear])->first();
                // ->where('tahun_penyaluran', $currentYear)->first();
        $kalkulatorData = json_decode($kalkulatorData ? $kalkulatorData->kalkulator : "{}", true);

        return $kalkulatorData;
    }

    // Get the table label for Kalkulator Ekonomi
    public static function getKalkulatorLabels()
    {
        $ikhtisarLabels = [
            [ "label" => "Pertumbuhan Laba Usaha", "value" => "pertumbuhan_laba_usaha", "unit" => "%", "position" => "back"],
            [ "label" => "Pertumbuhan Laba Bersih", "value" => "pertumbuhan_laba_bersih", "unit" => "%", "position" => "back"],
            [ "label" => "Current Ratio", "value" => "current_ratio", "unit" => "%", "position" => "back" ],
            [ "label" => "Debt to Equity Ratio (Gearing Factors)", "value" => "debt_to_equity_ratio_gearing_factors", "unit" => "%", "position" => "back"],
            [ "label" => "Pertumbuhan Assets (%)", "value" => "pertumbuhan_assets", "unit" => "%", "position" => "back" ],
            [ "label" => "Pertumbuhan Equity", "value" => "pertumbuhan_equity", "unit" => "%", "position" => "back" ],
            [ "label" => "Porsi Pembiayaan Anjak Piutang (%)", "value" => "porsi_pembiayaan_anjak_piutang", "unit" => "%", "position" => "back" ],
            [ "label" => "Porsi Piutang Usaha (%)", "value" => "porsi_piutang_usaha", "unit" => "%", "position" => "back" ],
            [ "label" => "Total Lending Out", "value" => "total_lending_out", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Pertumbuhan Lending Out", "value" => "pertumbuhan_lending_out", "unit" => "%", "position" => "back" ],
            [ "label" => "ROE", "value" => "roe_ikhtisar", "unit" => "%", "position" => "back" ],
            [ "label" => "ROA", "value" => "roa_ikhtisar", "unit" => "%", "position" => "back" ],
        ];

        $aktivaLabels = [
            [ "label" => "Kas, Bank, dan Deposito", "value" => "kas_bank_dan_deposito", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Penanaman Netto Guna Usaha", "value" => "penanaman_netto_guna_usaha" , "unit" => "Rp", "position" => "front" ],
            [ "label" => "Piutang Usaha", "value" => "piutang_usaha", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Piutang Lain-lain", "value" => "piutang_lain_lain", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Uang Muka", "value" => "uang_muka", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Aktiva Pajak Tangguhan", "value" => "aktiva_pajak_tangguhan", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Aktiva Lancar Lainnya", "value" => "aktiva_lancar_lainnya", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Aktiva Lancar", "value" => "total_aktiva_lancar", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Aktiva Tetap (net book value)", "value" => "total_aktiva_tetap_netbook_value", "unit" => "Rp", "position" => "front"],
            [ "label" => "Aktiva Lain-lain", "value" => "aktiva_lain_lain", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Piutang Kredit Jk Panjang", "value" => "piutang_kredit_jangka_panjang", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Penyertaan", "value" => "penyertaan", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Aktiva Tetap", "value" => "total_aktiva_tetap", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Aktiva", "value" => "total_aktiva", "unit" => "Rp", "position" => "front" ],
        ];

        $kewajibanModalLabels = [
            [ "label" => "Hutang Bank (Jangka Pendek)", "value" => "hutang_bank_jangka_pendek", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Hutang Usaha", "value" => "hutang_usaha", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Hutang Lain-lain & biaya masih harus dibayar", "value" => "hutang_lain_lain_dan_biaya_masih_harus_di_bayar", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Hutang Pajak", "value" => "hutang_pajak", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Uang Muka", "value" => "uang_muka", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Kewajiban Jangka Pendek", "value" => "total_kewajiban_jangka_pendek", "unit" => "Rp", "position" => "front"],
            [ "label" => "Cadangan Manfaat Karyawan", "value" => "cadangan_manfaat_karyawan", "unit" => "Rp", "position" => "front"],
            [ "label" => "Hutang Bank (Jangka Panjang)", "value" => "hutang_bank_jangka_panjang", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Kewajiban Jangka Panjang", "value" => "total_kewajiban_jangka_panjang", "unit" => "Rp", "position" => "front"],
            [ "label" => "Total Kewajiban", "value" => "total_kewajiban", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Modal Disetor", "value" => "modal_disetor", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Laba Ditahan", "value" => "laba_ditahan", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Saldo Laba (Rugi)", "value" => "saldo_laba_rugi", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Hak Pemegang Saham Minoritas", "value" => "hak_pemegang_saham_minoritas", "unit" => "Rp", "position" => "front"],
            [ "label" => "Modal/Equity", "value" => "modal_equity", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Kewajiban Modal", "value" => "total_kewajiban_modal", "unit" => "Rp", "position" => "front" ],
        ];

        $laporanLabaRugiLabels = [
            [ "label" => "Interest Income", "value" => "interest_income", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Other Income from Operating", "value" => "other_income_from_operating", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Operating Income", "value" => "total_operating_income", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Interest Expenses", "value" => "interest_expenses", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Operating Expenses", "value" => "operating_expenses", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Other Operating Expenses", "value" => "other_operating_expenses", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Total Operating Expenses", "value" => "total_operating_expenses", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Net Operating Income", "value" => "net_operating_income", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Other Incomes", "value" => "others_income", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Other Expenses", "value" => "other_expenses", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Non-operating Income Expenses", "value" => "non_operating_income", "unit" => "Rp", "position" => "front"],
            [ "label" => "EBT", "value" => "ebt", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Provision for income taxes", "value" => "provision_for_income_taxes", "unit" => "Rp", "position" => "front"],
            [ "label" => "Laba Kepemilikan Minoritas", "value" => "laba_kepemilikan_minoritas", "unit" => "Rp", "position" => "front"],
            [ "label" => "NET Income/Profit", "value" => "net_income_profit", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Retained Earning and Year", "value" => "retained_earning_year", "unit" => "Rp", "position" => "front" ],
        ];

        $outputLabels = [
            [ "label" => "Penyusutan dan Amortisasi", "value" => "penyusutan_dan_amortisasi", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Ebitda (GI + Depreciation / amortization)", "value" => "ebitda_gi", "unit" => "Rp", "position" => "front" ],
            [ "label" => "Rasio", "value" => "rasio", "unit" => "", "position" => "front"],
            [ "label" => "EBITDA to Interest Coverage Ratio", "value" => "ebitda_to_interest_coverage_ratio", "unit" => "x", "position" => "back" ],
            [ "label" => "DSCR", "value" => "dscr", "unit" => "x", "position" => "back" ],
            [ "label" => "Current Ratio", "value" => "current_ratio_output", "unit" => "%", "position" => "back" ],
            [ "label" => "Debt to Equity Ratio (Gearing Factor)", "value" => "debt_to_equity_ratio_gearing_factor", "unit" => "%", "position" => "back"],
            [ "label" => "Debt to EBITDA", "value" => "debt_to_ebitda", "unit" => "x", "position" => "back"],
            [ "label" => "EBITDA Margin", "value" => "ebitda_margin", "unit" => "x", "position" => "back" ],
            [ "label" => "Gross Margin", "value" => "gross_margin", "unit" => "%", "position" => "back" ],
            [ "label" => "Operating Margin", "value" => "operating_margin", "unit" => "%", "position" => "back" ],
            [ "label" => "Net Margin", "value" => "net_margin", "unit" => "%", "position" => "back" ],
            [ "label" => "ROE", "value" => "roe", "unit" => "%", "position" => "back" ],
            [ "label" => "ROA", "value" => "roa", "unit" => "%", "position" => "back" ],
        ];

        $kalkulatorLabels = [
            "ikhtisar" => $ikhtisarLabels,
            "aktiva" => $aktivaLabels,
            "kewajiban_modal" => $kewajibanModalLabels,
            "laporan_laba_rugi" => $laporanLabaRugiLabels,
            "output" => $outputLabels,
        ];

        return $kalkulatorLabels;
    }

    // Functions to calculate "Ikhtisar Keuangan"
    public function calculateIkhtisarTable($institution, $currentColIndex, $currentYear, $previousYear){
        $currentData = KalkulatorModel::select('kalkulator')
                        ->where('lembaga_penyaluran_pumk_id', $institution)
                        ->whereRaw("JSON_VALUE(kalkulator, '$.rasio') = $currentYear")->first();
        $currentData = json_decode($currentData ? $currentData->kalkulator : "");

        $previousData = KalkulatorModel::select('kalkulator')
                        ->where('lembaga_penyaluran_pumk_id', $institution)
                        ->whereRaw("JSON_VALUE(kalkulator, '$.rasio') = $previousYear")->first();
        $previousData = json_decode($previousData ? $previousData->kalkulator : "");

        $data = [
            'pertumbuhan_laba_usaha' => 0,
            'pertumbuhan_laba_bersih' => 0,
        ];
        $pertumbuhanLabaUsaha = $currentData ? $this->calculatePertumbuhanLabaUsaha($currentColIndex, $previousData ? ($previousData->net_operating_income ?? 0) : 0, $currentData ? ($currentData->net_operating_income ?? 0) : 0) : 0;
        $pertumbuhanLabaBersih = $currentData ? $this->calculatePertumbuhanLabaBersih($currentColIndex, $previousData ? ($previousData->net_income_profit ?? 0) : 0, $currentData ? ($currentData->net_income_profit ?? 0) : 0) : 0;
        $currentRatio = $currentData ? $this->calculateCurrentRatio($currentData ? ($currentData->total_aktiva_lancar ?? 0) : 0, $currentData ? ($currentData->total_kewajiban_jangka_pendek ?? 0) : 0) : 0;
        $debtToEquityRatio = $currentData ? $this->calculateDebtToEquityRatio($currentData ? ($currentData->total_kewajiban ?? 0) : 0, $currentData ? ($currentData->modal_equity ?? 0) : 0) : 0;
        $pertumbuhanAssets = $currentData ? $this->calculatePertumbuhanAssets($currentColIndex, $previousData ? ($previousData->total_aktiva ?? 0) : 0, $currentData ? ($currentData->total_aktiva ?? 0) : 0) : 0;
        $pertumbuhanEquity = $currentData ? $this->calculatePertumbuhanEquity($currentColIndex, $previousData ? ($previousData->modal_equity ?? 0) : 0, $currentData ? ($currentData->modal_equity ?? 0) : 0) : 0;
        $totalLendingOut = $currentData ? $this->calculateTotalLendingOut($currentData ? ($currentData->penanaman_netto_guna_usaha ?? 0) : 0, $currentData ? ($currentData->piutang_usaha ?? 0) : 0) : 0;
        $porsiPembiayaanAnjakPiutang = $currentData ? $this->calculatePorsiPembiayaanAnjakPiutang($currentData ? ($currentData->penanaman_netto_guna_usaha ?? 0) : 0, ($totalLendingOut ?? 0)) : 0;
        $porsiPiutangUsaha = $currentData ? $this->calculatePorsiPiutangUsaha($currentData ? ($currentData->piutang_usaha ?? 0) : 0, ($totalLendingOut  ?? 0)) : 0;
        $pertumbuhanLendingOut = $currentData ? $this->calculatePertumbuhanLendingOut($currentColIndex, $this->calculateTotalLendingOut($previousData ? ($previousData->penanaman_netto_guna_usaha ?? 0) : 0, $previousData ? ($previousData->piutang_usaha ?? 0) : 0), ($totalLendingOut ?? 0)) : 0;
        $roe = $currentData ? $this->calculateROE($currentData ? ($currentData->net_income_profit ?? 0) : 0, $currentData ? ($currentData->modal_equity ?? 0) : 0) : 0;
        $roa = $currentData ? $this->calculateROA($currentData ? ($currentData->net_income_profit ?? 0) : 0, $currentData ? ($currentData->total_aktiva ?? 0) : 0) : 0;
        $data = [
            'pertumbuhan_laba_usaha' => $pertumbuhanLabaUsaha,
            'pertumbuhan_laba_bersih' => $pertumbuhanLabaBersih,
            'current_ratio' => $currentRatio,
            'debt_to_equity_ratio_gearing_factors' => $debtToEquityRatio,
            'pertumbuhan_assets' => $pertumbuhanAssets,
            'pertumbuhan_equity' => $pertumbuhanEquity,
            'porsi_pembiayaan_anjak_piutang' => $porsiPembiayaanAnjakPiutang,
            'porsi_piutang_usaha' => $porsiPiutangUsaha,
            'total_lending_out' => $totalLendingOut,
            'pertumbuhan_lending_out' => $pertumbuhanLendingOut,
            'roe_ikhtisar' => $roe,
            'roa_ikhtisar' => $roa,
        ];


        return $data;

    }

    private function isDenominator($denominator)
    {
        if ($denominator) {
            if ($denominator == 0) {
                return 1;
            }
            return $denominator;
        }
        return 1;
    }

    // Calculation functions for Ikhtisar table
    private function calculatePertumbuhanLabaUsaha($colIndex, $net_operating_income_1, $net_operating_income_2)
    {
        $net_operating_income_1_int = $net_operating_income_1
            ? (int) str_replace('.', '', $net_operating_income_1)
            : 0;
        $net_operating_income_2_int = $net_operating_income_2
            ? (int) str_replace('.', '', $net_operating_income_2)
            : 0;

        if ($colIndex == 0) {
            return 0;
        } else {
            return round(
                (($net_operating_income_2_int - $net_operating_income_1_int) /
                    $this->isDenominator($net_operating_income_1_int)) *
                    100
            );
        }
    }

    private function calculatePertumbuhanLabaBersih($colIndex, $net_income_profit_1, $net_income_profit_2)
    {
        $net_income_profit_1_int = $net_income_profit_1
            ? (int) str_replace('.', '', $net_income_profit_1)
            : 0;
        $net_income_profit_2_int = $net_income_profit_2
            ? (int) str_replace('.', '', $net_income_profit_2)
            : 0;
        if ($colIndex == 0) {
            return 0;
        } else {
            return round(
                (($net_income_profit_2_int - $net_income_profit_1_int) /
                    $this->isDenominator($net_income_profit_1_int)) *
                    100
            );
        }
    }

    private function calculateCurrentRatio($total_aktiva_lancar, $total_kewajiban_jangka_pendek)
    {
        $total_aktiva_lancar_int = $total_aktiva_lancar
            ? (int) str_replace('.', '', $total_aktiva_lancar)
            : 0;
        $total_kewajiban_jangka_pendek_int = $total_kewajiban_jangka_pendek
            ? (int) str_replace('.', '', $total_kewajiban_jangka_pendek)
            : 0;
        return round(
            ($total_aktiva_lancar_int /
                $this->isDenominator($total_kewajiban_jangka_pendek_int)) *
                100
        );
    }

    private function calculateDebtToEquityRatio($total_kewajiban, $modal_equity)
    {
        $total_kewajiban_int = $total_kewajiban
            ? (int) str_replace('.', '', $total_kewajiban)
            : 0;
        $modal_equity_int = $modal_equity
            ? (int) str_replace('.', '', $modal_equity)
            : 0;
        return round(
            ($total_kewajiban_int / $this->isDenominator($modal_equity_int)) * 100
        );
    }

    private function calculatePertumbuhanAssets($colIndex, $total_aktiva_1, $total_aktiva_2)
    {
        $total_aktiva_1_int = $total_aktiva_1
            ? (int) str_replace('.', '', $total_aktiva_1)
            : 0;
        $total_aktiva_2_int = $total_aktiva_2
            ? (int) str_replace('.', '', $total_aktiva_2)
            : 0;
        if ($colIndex == 0) {
            return 0;
        } else {
            return round(
                (($total_aktiva_2_int - $total_aktiva_1_int) /
                    $this->isDenominator($total_aktiva_1_int)) *
                    100
            );
        }
    }

    private function calculatePertumbuhanEquity($colIndex, $modal_equity_1, $modal_equity_2)
    {
        $modal_equity_1_int = $modal_equity_1
            ? (int) str_replace('.', '', $modal_equity_1)
            : 0;
        $modal_equity_2_int = $modal_equity_2
            ? (int) str_replace('.', '', $modal_equity_2)
            : 0;
        if ($colIndex == 0) {
            return 0;
        } else {
            return round(
                (($modal_equity_2_int - $modal_equity_1_int) /
                    $this->isDenominator($modal_equity_1_int)) *
                    100
            );
        }
    }

    private function calculatePorsiPembiayaanAnjakPiutang($penanaman_netto_guna_usaha, $total_lending_out)
    {
        $penanaman_netto_guna_usaha_int = $penanaman_netto_guna_usaha
            ? (int) str_replace('.', '', $penanaman_netto_guna_usaha)
            : 0;
        $total_lending_out_int = $total_lending_out
            ? (int) str_replace('.', '', $total_lending_out)
            : 0;
        return round(
            (($penanaman_netto_guna_usaha_int ?? 0) /
                $this->isDenominator($total_lending_out_int)) *
                100
        );
    }

    private function calculatePorsiPiutangUsaha($piutang_usaha, $total_lending_out)
    {
        $piutang_usaha_int = $piutang_usaha
            ? (int) str_replace('.', '', $piutang_usaha)
            : 0;
        $total_lending_out_int = $total_lending_out
            ? (int) str_replace('.', '', $total_lending_out)
            : 0;
        return round(
            (($piutang_usaha_int ?? 0) / $this->isDenominator($total_lending_out_int)) * 100
        );
    }

    private function calculateTotalLendingOut($penanaman_netto_guna_usaha, $piutang_usaha)
    {
        $penanaman_netto_guna_usaha_int = $penanaman_netto_guna_usaha
            ? (int) str_replace('.', '', $penanaman_netto_guna_usaha)
            : 0;
        $piutang_usaha_int = $piutang_usaha
            ? (int) str_replace('.', '', $piutang_usaha)
            : 0;

        return $penanaman_netto_guna_usaha_int + $piutang_usaha_int;
    }

    private function calculatePertumbuhanLendingOut($colIndex, $lending_out_1, $lending_out_2)
    {
        $lending_out_1_int = $lending_out_1
            ? (int) str_replace('.', '', $lending_out_1)
            : 0;
        $lending_out_2_int = $lending_out_2
            ? (int) str_replace('.', '', $lending_out_2)
            : 0;
        if ($colIndex == 0) {
            return 0;
        } else {
            return round(
                (($lending_out_2_int - $lending_out_1_int) /
                    $this->isDenominator($lending_out_1_int)) *
                    100
            );
        }
    }

    private function calculateROE($net_income_profit, $modal_equity)
    {
        $net_income_profit_int = $net_income_profit
            ? (int) str_replace('.', '', $net_income_profit)
            : 0;
        $modal_equity_int = $modal_equity
            ? (int) str_replace('.', '', $modal_equity)
            : 0;

        return round(
            (($net_income_profit_int ?? 0) / $this->isDenominator($modal_equity_int)) * 100
        );
    }

    private function calculateROA($net_income_profit, $total_aktiva)
    {
        $net_income_profit_int = $net_income_profit
            ? (int) str_replace('.', '', $net_income_profit)
            : 0;
        $total_aktiva_int = $total_aktiva
            ? (int) str_replace('.', '', $total_aktiva)
            : 0;
        return round(
            (($net_income_profit_int ?? 0) / $this->isDenominator($total_aktiva_int)) * 100
        );
    }
}
