-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Simulates a domain catalog with one exact, immutable revision.
local function resolve(ref)
    if ref.id~="review" or ref.revision~="stable" then
        return nil,errors.new({kind=errors.NOT_FOUND,message="Unknown review revision."})
    end
    return {id="review",revision="stable",definition={title="Review",sections={
        {id="details",title="Details",fields={{id="accepted",type="toggle",label="Accept"}}}
    }}}
end
return {resolve=resolve}
