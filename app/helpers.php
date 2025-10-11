<?php

use App\Domain\Common\Models\MaxFlowUser;
use App\Domain\IAM\Models\Role;
use Carbon\Carbon;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Collection;
use App\Domain\MasterData\Models\TemplateForm;
use App\Domain\Notification\Models\ReminderLog;
use App\Domain\TJSL\MasterData\Models\GeneralSetting;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

if (!function_exists('getValueOrDefault')) {
    /**
     * Return `$default` if `$value` is null or empty or not in `$constraints`
     *
     * @param string|null $value value to find
     * @param array $constraints array to match with $value
     * @param string $default default value if the $value is not match
     * @return string
     */
    function getValueOrDefault(string|null $value, array $constraints, string $default): string
    {
        return $value
            ? (array_search($value, $constraints) >= 0 ? $value : $default)
            : $default;
    }
}

if (!function_exists('csvToArray')) {
    /**
     * Return array from file csv
     *
     * @param array $headers
     * @param string $filename
     * @param string $delimiter
     * @return array
     */
    function csvToArray(array $headers, string $filename, string $delimiter = ';'): array
    {
        $data = [];

        if (!file_exists($filename) || !is_readable($filename)) {
            return $data;
        }

        if (($handle = fopen($filename, 'r')) !== false) {
            while (($row = fgetcsv($handle, 1000, $delimiter)) !== false) {
                $data[] = array_combine($headers, $row);
            }
            fclose($handle);
        }

        return $data;
    }
}

if (!function_exists('resolveConcat')) {
    /**
     * Resolve SQL concat with columns
     *
     * @param array|string $columns
     * @return string|null
     */
    function resolveConcat(array|string $columns): string|null
    {
        if (empty($columns)) {
            return null;
        }

        if (!is_array($columns)) {
            $columns = explode(',', $columns);
        }

        $splitJoin = implode("], ' ', [", $columns);

        return "concat([" . $splitJoin . "], ' ')";
    }
}

if (!function_exists('convertToSelectOptions')) {
    /**
     * Convert data array to frontend component select options
     *
     * @param Collection|array $collection
     * @param string|null $column_value
     * @param string|array|null $column_label
     * @return array
     */
    function convertToSelectOptions(Collection|array $collection, ?string $column_value = null, string|array|null $column_label = null): array
    {
        if (is_array($collection)) {
            $collection = collect($collection);
        }

        return $collection
            ->map(function ($datum) use ($column_value, $column_label) {
                $label = "";
                if (isset($column_label)) {
                    if (is_array($column_label)) {
                        foreach ($column_label as $item) {
                            $label .= next($column_label) ? "{$datum[$item]} - " : $datum[$item];
                        }
                    } else {
                        $label = $datum[$column_label];
                    }
                } else {
                    $label = $datum;
                }

                return [
                    'value' => isset($column_value) ? $datum[$column_value] : $datum,
                    'label' => $label,
                ];
            })
            ->toArray();
    }
}

if (!function_exists('attachmentResource')) {
    /**
     * Fungsi ini untuk menampilkan data attachment lengkap dengan url nya
     *
     * @param string|null $upload_file
     * @return array|null
     */
    function attachmentResource(?string $upload_file = null): ?array
    {
        if (empty($upload_file)) {
            return null;
        }

        $split = explode('/', $upload_file);

        return [
            'upload_file' => $upload_file,
            'upload_file_url' => count($split) > 1
                ? route('common.attachment.show', ['module' => $split[0], 'filename' => $split[1]])
                : null,
        ];
    }
}

if (!function_exists('insertLogArray')) {
    /**
     * This function is used to insert the log data into the selected array
     *
     * @return array
     * @throws \Throwable
     */
    function insertLogArray(string $description, Carbon $date, User|Role|null $user): array
    {
        $logData = $user ? [
            'description' => $description,
            'causer_name' => $user->name,
            'causer_role' => $user->role->name ?? $user->name,
            'created_at' => $date->format('d F Y'),
        ] : [];

        return $logData;
    }
}

if (!function_exists('getFileLinkTemplateForm')) {
    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama
     *
     * @param string $name
     * @return string|null
     */
    function getFileLinkTemplateForm(string $name): ?string
    {
        $templateForm = TemplateForm::whereName($name)->firstOrFail();
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }
}

if (!function_exists('numberFormatId')) {
    /**
     * Format a number Indonesia
     *
     * @param float $currency
     * @return string
     */
    function numberFormatId(float $currency): string
    {
        return number_format($currency, 0, ',', '.');
    }
}

if (!function_exists('updateProposalSelectability')) {
    /**
     * Update a feature proposal selectability status
     *
     * @param array $attribute
     * @param string $modelPath
     * @param int $proposalId
     * @return void
     */
    function updateProposalSelectability(array $attribute, string $modelPath, int $proposalId): void
    {
        if ($find = $modelPath::where('proposal_id', $proposalId)->latest()->first()) {
            $find->update($attribute);
        }
    }
}

if (!function_exists('renderDoubleCurlyBrackets')) {
    /**
     * Render double curly brackets
     * https://onecompiler.com/php/3yke955ae
     *
     * @param string $string
     * @param array $data
     * @return string
     */
    function renderDoubleCurlyBrackets(string $string, array $data): string
    {
        $rendered = $string;

        foreach ($data as $key => $value) {
            $rendered = str_replace('{{' . $key . '}}', $value, $rendered);
        }

        return $rendered;
    }
}

if (!function_exists('activityLogCustom')) {
    /**
     * Custom activity method with conditional
     *
     * @param boolean $condition
     * @param Model $model
     * @param string $description
     * @return void
     */
    function activityLogCustom(bool $condition, Model $model, string $description = '', string $event = 'created'): void
    {
        if ($condition) {
            activity()
                ->causedBy(auth()->user())
                ->performedOn($model)
                ->event($event)
                ->log($description);
        }
    }
}

if (!function_exists('requestLogTransaction')) {
    /**
     * Custom log transaction method
     *
     * @param boolean $condition
     * @param Model $model
     * @param string $description
     * @return void
     */
    function requestLogTransaction(string $messageEvent, array $attributeValues = [], array $existData = []): void
    {
        $data = [];
        if (count($attributeValues) > 0) {
            $data['requests'] = $attributeValues;
        }

        if (count($existData) > 0) {
            $data['exist'] = $existData;
        }

        Log::channel('transaction')->info($messageEvent, $data);
    }
}

if (!function_exists('reminderLog')) {
    /**
     * Create reminder log
     *
     * @param Model $model
     * @param string $description
     * @return void
     */
    function reminderLog(Model $model, string $description): void
    {
        ReminderLog::create([
            'module_id' => $model->id,
            'module_type' => $model::class,
            'description' => $description,
        ]);
    }
}

if (!function_exists('formatDate')) {
    /**
     * Format date
     *
     * @param string|null $date
     * @param string $fromFormat
     * @param string $toFormat
     * @return string
     */
    function formatDate(?string $date, string $fromFormat, string $toFormat): ?string
    {
        if (empty($date)) {
            return null;
        }

        if (DateTime::createFromFormat($fromFormat, $date)) {
            return Carbon::createFromFormat($fromFormat, $date)->translatedFormat($toFormat);
        }

        return Carbon::parse($date)->translatedFormat($toFormat);
    }
}

if (!function_exists('fileUploadNameUnix')) {
    function fileUploadNameUnix(?string $name): ?string
    {
        if (empty($name)) {
            return null;
        }
        $timestamp = now()->format('YmdHis');
        $filenameWithoutExt = pathinfo($name, PATHINFO_FILENAME);
        $extension = pathinfo($name, PATHINFO_EXTENSION);
        $unixId = $filenameWithoutExt . '_' . $timestamp . ($extension ? '.' . $extension : '');

        return $unixId;
    }
}

if (!function_exists('getSettingTJSL')) {

    function getSettingTJSL(?string $key): ?string
    {
        if (empty($key)) {
            return null;
        }
        $setting = GeneralSetting::where('name', $key)->first();

        return $setting;
    }
}

if (!function_exists('checkUserFromMaxFlow')) {

    function checkUserFromMaxFlow($email)
    {
        if (empty($email)) {
            return Auth::user();
        }

        // Try to find existing user
        $user = User::where('email', $email)->first();

        if ($user) {
            return $user;
        }

        try {
            // Try to get user info from MaxFlow
            $maxFlowUser = MaxFlowUser::where('Email', $email)->first();

            // Suggest username based on email (before @)
            $username = explode('@', $email)[0];

            // Create new user
            $user = User::create([
                'name' => $maxFlowUser->Employee_Name ?? '-',
                'email' => $email,
                'division' => $maxFlowUser->positions->masterPosition->Section ?? null,
                'email_verified_at' => now(),
                'remember_token' => Str::random(10),
                'role_id' => 5, // Default role for TJSL users
                'username' => $username,
                'is_active' => true,
                'posisi' => $maxFlowUser->positions->masterPosition->Position_Name ?? null,
                'password' => bcrypt('Smijan2016'),
            ]);

            return $user;
        } catch (\Exception $e) {
            Log::error('Error creating user: ' . $e->getMessage());
            // Return authenticated user as fallback
            return Auth::user();
        }
    }
}

if (!function_exists('getStatusIdByNameTjsl')) {
    function getStatusIdByNameTjsl(string $statusName)
    {
        $s = StatusTJSL::where('status', Str::title($statusName))->first();
        return $s?->id;
    }
}

if (!function_exists('getRoleIdsByPermissionKey')) {
    function getRoleIdsByPermissionKey(string $permissionKey)
    {
        $userList = User::query()
            ->where(function ($q) use ($permissionKey) {
                $q->whereHas('role.permissions', function ($p) use ($permissionKey) {
                    $p->where('key', $permissionKey);
                });
            })
            ->whereNotNull('email')
            ->get()
            ->unique('email');

        return $userList->isNotEmpty() ? array_unique($userList->pluck('role_id')->toArray()) : [];
    }
}
