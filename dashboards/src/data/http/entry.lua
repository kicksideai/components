-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return {
    read = function(args) return require("source").read(args) end,
    describe = function(args) return require("source").describe(args) end,
}
