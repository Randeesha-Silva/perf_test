#!bin/bash
set -e

if [[ $# -lt 3 ]]; then #Argument Check
  echo "Usage: $0 <X-API-Key> <TEST_FILE_PATH> <TEST_OPTION>"
  exit 1
fi


KEY="$1"   #arguments
OPTION="$3"
TEST_ARG="$2"


export X_API_KEY=$KEY
export OPTION


NAME="${TEST_ARG##*/}"             

NAME="${NAME%.js}"    

NAME="${NAME}_${OPTION}.html"
 
export K6_WEB_DASHBOARD=true
export K6_WEB_DASHBOARD_OPEN=true
export K6_WEB_DASHBOARD_EXPORT=$NAME
 npm test "$TEST_ARG"
