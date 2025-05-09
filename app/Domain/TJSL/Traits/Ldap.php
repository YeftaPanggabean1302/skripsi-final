<?php

namespace App\Domain\TJSL\Traits;

use App\Domain\IAM\Models\User;

trait Ldap {

    public function ldapSearch($filter = '(&(objectClass=person)(mail=*))', $attributes = ['*'])
    {
        $host = 'ldap://192.168.29.2';
        $username = 'DCSMI\\staff5';
        $password = 'Smijan2016';
        $baseDn = 'DC=ptsmi,DC=local';

        $connection = ldap_connect($host);
        if (!$connection) {
            throw new \Exception('Could not connect to LDAP server');
        }

        ldap_set_option($connection, LDAP_OPT_PROTOCOL_VERSION, 3);
        ldap_set_option($connection, LDAP_OPT_REFERRALS, 0);

        $bind = @ldap_bind($connection, $username, $password);
        if (!$bind) {
            throw new \Exception('Could not bind to LDAP server');
        }

        $result = ldap_search($connection, $baseDn, $filter, $attributes);
        if (!$result) {
            ldap_close($connection);
            throw new \Exception('LDAP search failed');
        }

        $entries = ldap_get_entries($connection, $result);
        ldap_close($connection);

        return $entries;
    }

    public function searchEmail($email) {

        $search = User::where("email", $email)->first();

        if(empty($search)) return;

        return [
            'name' => $search->name,
            'email' => $search->email,
        ];

    }

}
