<?php

namespace App\Http\Controllers\PUMK\ExcelController;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use Inertia\Inertia;
use PhpOffice\PhpSpreadsheet\IOFactory;

class IndexController extends Controller
{
    public function index() {

        return Inertia::render('PUMK/MasterData/Excel/Index');
    }
        public function import(Request $request)
    {
        // Validate file input
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv|max:2048', // Limit file size to 2MB
        ]);

        // Get the uploaded file
        $file = $request->file('file');

        // Load the file into PhpSpreadsheet
        $spreadsheet = IOFactory::load($file);

        // Get the first sheet
        $sheet = $spreadsheet->getActiveSheet();

        // Read data from the sheet into an array
        $data = $sheet->toArray(null, true, true, true); // Adjust these parameters as needed

        // Example: Store the data in the database
        foreach ($data as $row) {
            // Insert into your database, e.g., User model
            // Assuming columns: Name, Email, Phone
            // \App\Models\User::create([
            //     'name' => $row['A'], // Adjust column index based on your data
            //     'email' => $row['B'],
            //     'phone' => $row['C'],
            // ]);
        }

        return redirect()->back()->with('success', 'Data imported successfully!');
    }

    public function export()
    {
        // Example data to export
        $data = [
            ['Name', 'Email', 'Phone'],
            ['John Doe', 'john@example.com', '123-456-7890'],
            ['Jane Smith', 'jane@example.com', '987-654-3210'],
        ];

        // Create a new spreadsheet object
        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();

        // Add data to spreadsheet
        $sheet->fromArray($data, null, 'A1');

        // Create the Excel file writer
        $writer = new Xlsx($spreadsheet);

        // Set the file name for download
        $fileName = 'exported_data.xlsx';

        // Output the file to the browser for download
        return response()->stream(
            function () use ($writer) {
                $writer->save('php://output');
            },
            200,
            [
                'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'Content-Disposition' => 'attachment; filename="' . $fileName . '"',
            ]
        );
    }
}
