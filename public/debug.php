<?php
$path = __DIR__ .'\uploads\assessment_pumk';
$file = fopen($path . '/test.txt', 'w');

if($file){
    echo "File opened succesfully!";
    fclose($file);
    // unlink($path . '/test.txt');
} else {
    echo "Failed to open file in {$path}.";
    echo "Check permissions or directory existence";
}