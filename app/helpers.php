<?php

if (! function_exists('getValueOrDefault'))
{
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

if (! function_exists('csvToArray'))
{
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

if (! function_exists('resolveConcat'))
{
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

        if (! is_array($columns)) {
            $columns = explode(',', $columns);
        }

        $splitJoin = implode("], ' ', [", $columns);

        return "concat([" . $splitJoin . "], ' ')";
    }
}
