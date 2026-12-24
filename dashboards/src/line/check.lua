-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local M = {}

-- The sentence in a stored answer. The answer is plain text, JSON text, or an object with the field result. JSON counts
-- only when it has the same form after encoding, because the decoder ignores the text after the first value.
function M.sentence(content)
    if type(content) ~= "string" then return nil end
    local ok, value, err = pcall(json.decode, content)
    if not ok or err or json.encode(value) ~= content then return content end
    if type(value) == "table" and type(value.result) == "string" then return value.result end
    return type(value) == "string" and value or content
end

function M.length(text)
    local _, count = text:gsub("[^\128-\191]", "")
    return count
end

-- Formatted values use ASCII digits. Reject other decimal scripts instead of skipping their numbers.
local decimal_zeroes = "٠۰߀०০੦૦୦௦౦೦൦෦๐໐༠၀႐០᠐᥆᧐᪀᪐᭐᮰᱀᱐꘠꣐꤀꧐꧰꩐꯰０𐒠𐴰𑁦𑃰𑄶𑇐𑋰𑑐𑓐𑙐𑛀𑜰𑣠𑥐𑱐𑵐𑶠𑽐𖩠𖫀𖭐𝟎𝟘𝟢𝟬𝟶𞅀𞋰𞓰𞥐🯰"
local function other_digits(text)
    for zero in decimal_zeroes:gmatch("[^\128-\191][\128-\191]*") do
        local first = zero:byte(-1)
        if text:find(zero:sub(1, -2) .. "[" .. string.char(first, 45, first + 9) .. "]") then return true end
    end
    return false
end

local function numbers(text, visit)
    for before, token in (" " .. text):gmatch("()([+-]?%d[%d,.]*%%?)") do
        token = token:gsub("[.,]+$", "")
        -- In a range such as 10-20 the sign is a dash.
        if (" " .. text):sub(before - 1, before - 1):find("[%d%%]") then token = token:gsub("^[+-]", "") end
        if not visit(token) then return false end
    end
    return true
end

-- Characters without a picture can hide between two digits. The line is saved without them.
local hidden = { "\194\173", "\226\128\139", "\226\128\142", "\226\128\143", "\226\128[\170-\174]",
    "\226\129[\160-\175]", "\239\187\191" }

function M.clean(line)
    if type(line) ~= "string" then return line end
    for _, pattern in ipairs(hidden) do line = line:gsub(pattern, "") end
    return line:match("^%s*(.-)%s*$")
end

-- The words for large numbers and for the direction of a change are known in English only.
local ways = { rose = "up", rise = "up", rises = "up", risen = "up", rising = "up", up = "up", increased = "up", increase = "up",
    increases = "up", grew = "up", grow = "up", grown = "up", higher = "up", climbed = "up", gained = "up",
    fell = "down", fall = "down", falls = "down", fallen = "down", falling = "down", down = "down", decreased = "down",
    decrease = "down", decreases = "down", dropped = "down", drop = "down", lower = "down", declined = "down", shrank = "down" }
local large = { hundred = true, thousand = true, million = true, billion = true, trillion = true,
    hundreds = true, thousands = true, millions = true, billions = true, trillions = true }

local codes = {}
local names = [[ AED AFN ALL AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BOV BRL BSD BTN BWP BYN BZD
 CAD CDF CHE CHF CHW CLF CLP CNY COP COU CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD
 GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD
 LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MXV MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR
 PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD
 TWD TZS UAH UGX USD USN UYI UYU UYW UZS VED VES VND VUV WST XAF XAG XAU XCD XCG XDR XOF XPF YER ZAR ZMW ZWG BTC ETH ]]
for name in names:gmatch("%u%u%u") do codes[name] = true end
local symbols = "$¢£¤¥֏؋৲৳૱௹฿៛₠₡₢₣₤₥₦₧₨₩₪₫€₭₮₯₰₱₲₳₴₵₶₷₸₹₺₻₼₽₾₿﷼﹩＄￠￡￥￦"

-- Codes that are also English words. In small letters they are words, also beside a number.
local ordinary = " ALL BOB CHE COP CUP GEL LAK MAD MOP PEN RUB SOS TOP TRY "

-- A code, a sign and a word of one currency mean the same.
local same = { EUR = "EUR", ["€"] = "EUR", euro = "EUR", euros = "EUR", GBP = "GBP", ["£"] = "GBP", pounds = "GBP",
    PLN = "PLN", ["zł"] = "PLN", zloty = "PLN", zlotys = "PLN", ["złoty"] = "PLN", ["złotych"] = "PLN",
    ["¥"] = "¥", ["￥"] = "¥", yen = "JPY", yuan = "CNY", INR = "INR", ["₹"] = "INR", rupee = "INR", rupees = "INR",
    ["$"] = "$", ["＄"] = "$", dollar = "$", dollars = "$", CHF = "CHF", franc = "CHF", francs = "CHF" }
local dollars = " USD AUD BBD BMD BND BSD BZD CAD FJD GYD HKD JMD KYD LRD NAD NZD SBD SGD SRD TTD TWD XCD "

local function currencies(text, visit)
    for before, word, after in text:gmatch("()([%a\128-\255]+)()") do
        local known = same[word] or same[word:lower()]
        if #word == 3 and codes[word:upper()] then
            -- A code in small letters counts only beside a number.
            local number = text:sub(1, before - 1):find("%d%s?$") or text:find("^%s?%d", after)
            if word == word:upper() or (number and not ordinary:find(" " .. word:upper() .. " ", 1, true)) then
                known = same[word:upper()] or word:upper()
            end
        end
        if known and not visit(known) then return false end
    end
    for sign in symbols:gmatch("[^\128-\191][\128-\191]*") do
        if text:find(sign, 1, true) and not visit(same[sign] or sign) then return false end
    end
    return true
end

local function plain(text, find)
    local out, from = {}, 1
    while true do
        local first, last = text:find(find, from, true)
        if not first or not last then break end
        out[#out + 1] = text:sub(from, first - 1)
        from = last + 1
    end
    return table.concat(out, " ") .. (#out > 0 and " " or "") .. text:sub(from)
end

function M.rule(line, values, about)
    if type(line) ~= "string" or not line:find("%S") or line:find("%c")
        or line:find("\226\128[\168\169]") or line:find("\194\133") then return "one_line" end
    if M.length(line) > 200 then return "length" end
    local lower = line:lower()
    if lower:find("://", 1, true) or lower:find("www%.") or (" " .. lower):find("[^%a]mailto:") or (" " .. lower):find("[^%a]tel:")
        or lower:find("[%w%-]+%.[a-z][a-z]+") or lower:find("//", 1, true) then return "link" end
    if line:find("[<>]") or line:find("&[%w#]+;") then return "html" end
    if line:find("^    ") or line:find("[*_%[%]`|]") or line:find("~~") or line:find("^%s*[#>]")
        or line:find("^%s*[-+]%s") or line:find("^%s*%d+[.)]%s") or line:find("^%s*%-%-%-") then
        return "markdown"
    end
    local allowed, money, changes = {}, {}, {}
    local function permit(code)
        money[code] = true
        if dollars:find(" " .. code .. " ", 1, true) then money["$"] = true end
        if code == "JPY" or code == "CNY" then money["¥"] = true end
        return true
    end
    currencies(about or "", permit)
    local amounts = line:gsub("(%d)\194\160?%%", "%1%%"):gsub("(%d)%s+%%", "%1%%"):gsub("(%d)%s+[Pp]er%s?[Cc]ent", "%1%%")
    for _, fact in ipairs(values) do
        local year = fact.value:match("^%a+ (%d%d%d%d)$") or fact.value:match("^(%d%d%d%d)%-%d%d")
        if year then
            -- The month and the day are no values. The line can have them only inside the complete date.
            amounts = plain(amounts, fact.value)
            allowed[year] = true
        elseif fact.value:find("^[+-]?%d[%d,.]*%%?$") then
            -- "Fell 5%" and "a change of +5%" say the same as the values -5% and 5%.
            local n = fact.value
            local size = n:gsub("^[+-]", "")
            allowed[n], allowed[size] = true, true
            if n:find("^%d.*%%$") then allowed["+" .. n] = true end
            if fact.name:find("change$") then changes[size] = n:find("^-") and "down" or "up" end
        else
            -- A number in the name of a group is not a value. The line can have it only inside the complete name.
            amounts = plain(amounts, fact.value)
            currencies(fact.value, permit)
        end
        currencies(fact.name, permit)
    end
    if not currencies(line, function(code) return money[code] end) then return "currency" end
    if other_digits(amounts) or amounts:find("−%d") or amounts:find("%d[eE][+-]?%d")
        or amounts:find("^[.,]%d") or amounts:find("[^%d][.,]%d") then return "number" end
    -- 42K and 42 bn are other numbers than 42.
    for _, unit in ipairs({ "[KkMBT]", "bn", "mn", "mln", "tn" }) do
        if (amounts .. " "):find("%d%s?" .. unit .. "[^%a]") then return "number" end
    end
    local way = {}
    for word in amounts:lower():gmatch("%a+") do
        if large[word] then return "number" end
        if ways[word] then way[ways[word]] = true end
    end
    if not numbers(amounts, function(n)
        -- "Rose 5%" is wrong when the change is -5%. A line with words for both ways cannot be checked.
        local right = changes[n]
        return allowed[n] and not (right and way.up ~= way.down and not way[right])
    end) then return "number" end
    return nil
end

return M
