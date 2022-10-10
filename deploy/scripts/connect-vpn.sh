#!/bin/bash
LOOP=1
SSH_HOST=$1

# Connecting to VPN
f5fpc -s -x -u ${SMI_VPN_USER} -p ${SMI_VPN_PASSWORD} -t ${SMI_VPN_HOST}

# Checking VPN connected
until ping -c3 ${SSH_HOST}
do
  ((LOOP++))
  if [[ "${LOOP}" -gt 15 ]]; then
    echo "Can't connect to server."
    exit 255
  fi
done
