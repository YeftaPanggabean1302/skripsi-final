<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Domain\IAM\Models\Permission;

class UpdatePermission20112023Seeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $changePermissions = [
            'detail-fsa' => ['Edit FSA', 'edit-fsa'],
            'detail-survey-lapangan' => ['Edit Survey Lapangan', 'edit-survey-lapangan'],
        ];

        $removePermissions = [
            'keputusan-fsa',
            'upload-fsa-final',
            'keputusan-survey-lapangan',
            'upload-survey-lapangan-final',
            'keputusan-assessment',
            'upload-assessment-final',
            'keputusan-memo-penyaluran',
            'upload-memo-penyaluran-final',
        ];

        $queryChangePermissions = Permission::whereIn('key', array_keys($changePermissions))->get();
        if ($queryChangePermissions->count() > 0) {
            foreach ($queryChangePermissions as $permission) {
                $checkPermission = Permission::where('key', $changePermissions[$permission->key][1])->exists();
                if (!$checkPermission) {
                    $permission->name = $changePermissions[$permission->key][0];
                    $permission->key = $changePermissions[$permission->key][1];
                    $permission->save();
                }
            }
        }

        $queryRemovePermissions = Permission::with('roles')->whereIn('key', $removePermissions)->get();
        if ($queryRemovePermissions->count() > 0) {
            foreach ($queryRemovePermissions as $permission) {
                $permission->roles()->detach();
                $permission->delete();
            }
        }
    }
}
