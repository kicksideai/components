#!/usr/bin/env bash
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
set -euo pipefail
export WIPPY_TEST_REQUIRE_CASES=1
for stage in released upgraded; do
  case "$stage" in
    released) entry=work_released_install_test ;;
    upgraded) entry=work_install_upgrade_test ;;
  esac
  log=".wippy/work-$stage-install.log"
  "${WIPPY:-wippy}" test --profile "$stage-work-install" "$@" -- "app:$entry" 2>&1 | tee "$log"
  if grep -Eq 'FAILED|No tests found|No tests match' "$log" || ! grep -q 'PASSED' "$log"; then
    exit 1
  fi
done
