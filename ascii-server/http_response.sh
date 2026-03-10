#!/bin/bash
#
# This program is used in conjuction with `tcpserver` from the `ucspi-tcp` package.
#
# Usage:
#  $ tcpserver _host_ _port_ ./http_response.sh

set -euo pipefail

chars="abcdefghijklmnopqrstuvwxyz"
if [ "true" == "${NUMBERS_ONLY:-false}" ]; then
  chars="0123456789"
fi

length=$(( RANDOM % ${#chars} ))
if [ "${length}" -lt 1 ]; then length=1; fi

response=""
for (( i = 0; i < "$length"; i++ ))
do
  response+="${chars:$(( RANDOM % ${#chars} )):1}"
done

printf "%s %s %s\r\n" HTTP/1.0 200 OK
printf "Content-Type: text/plain\r\n"
printf "Content-Length: %s\r\n" "${length}"
printf "\r\n"
printf "%s" "${response}"
