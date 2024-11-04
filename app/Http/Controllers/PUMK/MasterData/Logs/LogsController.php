<?php

namespace App\Http\Controllers\PUMK\MasterData\Logs;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class LogsController extends Controller
{
    public function getLogs()
    {
        // Example log data with types: workflow, history, reminder
        $logs = [
            [
                'user' => 'Super Admin',
                'date' => '29 Oktober 2024',
                'message' => 'Data proposal baru telah ditambahkan dengan status draft',
                'type' => 'workflow'
            ],
            [
                'user' => 'Admin User',
                'date' => '30 Oktober 2024',
                'message' => 'File proposal diunggah dengan nama file "proposal_v1.pdf"',
                'type' => 'history'
            ],
            [
                'user' => 'Reminder Bot',
                'date' => '31 Oktober 2024',
                'message' => 'Proposal perlu ditinjau sebelum 5 November 2024',
                'type' => 'reminder'
            ],
            [
                'user' => 'Super Admin',
                'date' => '1 November 2024',
                'message' => 'Data proposal telah diperbarui ke status "Ditinjau"',
                'type' => 'workflow'
            ],
            [
                'user' => 'Admin User',
                'date' => '2 November 2024',
                'message' => 'File proposal diubah dengan nama file "proposal_v2.pdf"',
                'type' => 'history'
            ],
            [
                'user' => 'Reminder Bot',
                'date' => '3 November 2024',
                'message' => 'Jadwal presentasi proposal pada 7 November 2024',
                'type' => 'reminder'
            ],
        ];

        return response()->json($logs);
    }
}

