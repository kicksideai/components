-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
return { broadcast = function(args)
    return { success = args.topic == "nav.changed" and next(args.data) == nil
        and security.can("realtime.broadcast", "kickside.realtime:nav.changed") == true }
end }
