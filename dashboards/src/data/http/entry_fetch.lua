-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return {
    fetch = function(args) return require("fetch").get(args.url) end,
}
