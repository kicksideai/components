-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Only declarative operations have a client projection. No command names or provider bindings.
local json = require("json")
local M = {}
-- One request, as large as an item of Data Sync or an input of Workflows may be.
M.LIMIT = 1048576
-- The browser counts whole numbers exactly up to this one.
local EXACT = 9007199254740991
local measured = {text=true, email=true, textarea=true, decimal=true}
local types = {text=true, email=true, textarea=true, decimal=true, date=true, toggle=true,
    multi=true, ranking=true, rating=true, choice=true, file=true, lookup=true}
local function text(v)
    return type(v) == "string" and v:find("%S") ~= nil
end
-- length counts characters. A UTF-8 character has one byte outside the continuation range.
local function length(v)
    local _, continued = v:gsub("[\128-\191]", "")
    return #v - continued
end
local function whole(v)
    return type(v) == "number" and v % 1 == 0 and v >= -EXACT and v <= EXACT
end
-- count reads a whole number from JSON or from its one decimal spelling.
function M.count(v)
    if type(v) == "string" and (v == "0" or v:match("^[1-9]%d*$")) then v = tonumber(v) end
    if not whole(v) or v < 0 then return nil end
    return math.floor(v)
end
function M.revision(v)
    local number = M.count(v)
    return number ~= 0 and number or nil
end
local function key(v)
    return text(v) and v:match("^[a-zA-Z][a-zA-Z0-9_%-]*$") ~= nil
end
local function array(v)
    if type(v) ~= "table" or #v < 1 then return false end
    for k in pairs(v) do if type(k) ~= "number" or k < 1 or k > #v then return false end end
    return true
end
local function only(t, names)
    if type(t) ~= "table" then return false end
    for k in pairs(t) do if not names[k] then return false end end
    return true
end
local function includes(items, value)
    for _, item in ipairs(items) do if item == value then return true end end
    return false
end
local function date(v)
    local year, month, day = v:match("^(%d%d%d%d)%-(%d%d)%-(%d%d)$")
    if not year then return false end
    local y,m,d = tonumber(year),tonumber(month),tonumber(day)
    if not y or not m or not d then return false end
    local leap = y%4 == 0 and (y%100 ~= 0 or y%400 == 0)
    local days = {31,leap and 29 or 28,31,30,31,30,31,31,30,31,30,31}
    return y > 0 and m >= 1 and m <= 12 and d >= 1 and d <= days[m]
end
local function scalar(f, v)
    if f.type == "toggle" then return type(v) == "boolean" end
    if f.type=="multi" or f.type=="ranking" then
        if not array(v) or (f.type=="ranking" and #v~=#f.options) then return false end
        local seen={}
        for _,option in ipairs(v) do
            if not includes(f.options,option) or seen[option] then return false end
            seen[option]=true
        end
        return true
    end
    if not text(v) or (f.max and length(v) > f.max) then return false end
    if f.options then return includes(f.options, v) end
    if f.type == "email" then return v:match("^[^%s@]+@[^%s@]+%.[^%s@]+$") ~= nil end
    if f.type == "decimal" then return v:match("^%-?%d+$") or v:match("^%-?%d+%.%d+$") end
    if f.type == "date" then return date(v) end
    return true
end
-- Match the browser's serialized Origin. Only loopback development listeners
-- may use plain HTTP. The same rule applies to the optional embedding host.
function M.origin(value)
    if not text(value) then return nil end
    local address = value:lower()
    local scheme, host, rest = address:match("^(https?)://([%w%.%-]+)(.*)$")
    if not scheme or not host or not rest then return nil end
    if scheme == "http" and host ~= "localhost" and host ~= "127.0.0.1" then return nil end
    if host:match("^%.") or host:match("%.$") or host:find("..",1,true) then return nil end
    if rest == "" then return address end
    local port = tonumber(rest:match("^:(%d+)$") or "0") or 0
    if port < 1 or port > 65535 then return nil end
    local base = scheme .. "://" .. host
    if port == (scheme == "https" and 443 or 80) then return base end
    return base .. ":" .. tostring(port)
end
function M.check(d)
    if not only(d,{title=true, description=true, layout=true, theme=true, template=true, sections=true, audience=true,
        resume=true, insights=true, outcomes=true, placement=true, frame=true, submit=true, thanks=true}) or not text(d.title)
        or not array(d.sections) then return "Use a title and at least one section." end
    if d.template~=nil and not includes({"shell","split"},d.template) then return "Unknown page template." end
    if not includes({"steps","grid","stack"},d.layout or "stack")
        or not includes({"forest","paper","indigo"},d.theme or "forest")
        or not includes({"internal","open","invite"},d.audience or "internal") then return "Unknown layout, theme or audience." end
    for _, name in ipairs({"description","thanks","submit"}) do
        if d[name] ~= nil and type(d[name]) ~= "string" then return "Invalid form text." end
    end
    if d.placement and d.placement ~= "" and not key(d.placement) then return "A placement starts with a letter and holds letters, digits, - and _." end
    if d.frame ~= nil and d.frame ~= "" and not M.origin(d.frame) then
        return "Enter an exact HTTPS embedding origin without a path."
    end
    if (d.resume~=nil and type(d.resume)~="boolean") or (d.insights~=nil and type(d.insights)~="boolean") then
        return "Invalid response settings."
    end
    if d.outcomes~=nil then
        if not array(d.outcomes) then return "Provide at least one score outcome." end
        local previous
        for _, ending in ipairs(d.outcomes) do
            if not only(ending,{minimum=true,message=true}) or not text(ending.message)
                or not whole(ending.minimum) or (previous and ending.minimum<=previous) then
                return "Use increasing whole score thresholds and a message."
            end
            previous = ending.minimum
        end
    end
    local ids, controls = {}, {}
    for _, s in ipairs(d.sections) do
        if not only(s,{id=true,title=true,fields=true,repeated=true,when=true}) or not key(s.id) or ids[s.id]
            or not text(s.title) or not array(s.fields) or (s.repeated~=nil and type(s.repeated)~="boolean") then
            return "Each section needs a distinct ID, title and at least one field."
        end
        if s.when~=nil then
            if d.layout~="steps" or not only(s.when,{field=true,equals=true}) or not controls[s.when.field]
                or not scalar(controls[s.when.field],s.when.equals) then
                return "Step conditions require an earlier nonrepeating choice or toggle."
            end
        end
        ids[s.id]=true
        local prior={}
        for _,f in ipairs(s.fields) do
            if not only(f,{id=true,label=true,type=true,help=true,required=true,options=true,when=true,
                points=true,max=true,wide=true,control=true}) or not key(f.id) or ids[f.id] or not types[f.type] or not text(f.label)
                then return "Check field IDs, labels and types." end
            if f.help~=nil and type(f.help)~="string" then return "Check field help." end
            if f.control and not (f.control=="cards" and f.type=="choice") then return "Unregistered control." end
            if (f.required~=nil and type(f.required)~="boolean") or (f.wide~=nil and type(f.wide)~="boolean")
                or (f.max~=nil and (not measured[f.type] or not whole(f.max) or f.max<1)) then return "Invalid field constraints." end
            if f.type=="choice" or f.type=="lookup" or f.type=="multi" or f.type=="ranking" or f.type=="rating" then
                if not array(f.options) then return "Provide choices." end
                local seen={}
                for _, option in ipairs(f.options) do
                    if not text(option) or seen[option] then return "Choices must be unique and nonempty." end
                    seen[option]=true
                end
            elseif f.options~=nil then return "Choices require a choice or lookup field." end
            if f.points~=nil then
                if (f.type~="choice" and f.type~="rating") or not array(f.points) or #f.points~=#f.options then
                    return "Set one score per choice."
                end
                for _,points in ipairs(f.points) do
                    if not whole(points) then return "Use whole numbers as scores." end
                end
            end
            if not s.repeated and (f.type=="choice" or f.type=="rating" or f.type=="toggle") then controls[f.id]=f end
            if f.when~=nil then
                if not only(f.when,{field=true,equals=true}) or not prior[f.when.field] or prior[f.when.field].type=="multi" or prior[f.when.field].type=="ranking"
                    or not scalar(prior[f.when.field], f.when.equals) then return "Conditions need an earlier field and a valid value." end
            end
            prior[f.id]=f
            ids[f.id]=true
        end
    end
    if #json.encode(d) > M.LIMIT then return "This form is too large. Shorten its texts or split it into two forms." end
end
function M.project(d)
    return {resume=d.resume,insights=d.insights,title=d.title,description=d.description,sections=d.sections,theme=d.theme,layout=d.layout,submit=d.submit,thanks=d.thanks}
end
local function issue(s,row,f,message)
    return {section=s.id,rowId=row,field=f and f.id or "",message=message}
end
local function validate_section(s,rows,observed,files)
    if not array(rows) or (not s.repeated and #rows>1) then return issue(s,"",nil,"Check the row count.") end
    local seen={}
    for _,row in ipairs(rows) do
        if not only(row,{id=true,values=true}) or not key(row.id) or seen[row.id] or type(row.values)~="table" then
            return issue(s,"",nil,"Check row identity.")
        end
        seen[row.id]=true
        local allowed={}
        for _,f in ipairs(s.fields) do
            local active=not f.when or (allowed[f.when.field] and row.values[f.when.field]==f.when.equals)
            local v=row.values[f.id]
            if active then
                allowed[f.id]=true
                if not s.repeated then observed[f.id]=v end
                if v==nil or v=="" then
                    if f.required then return issue(s,row.id,f,"Complete "..f.label..".") end
                elseif not scalar(f,v) then return issue(s,row.id,f,"Check "..f.label..".")
                elseif f.type=="file" then files[#files+1]={id=v,section=s.id,rowId=row.id,field=f.id} end
            elseif v~=nil then return issue(s,row.id,f,"Inactive field.") end
        end
        if not only(row.values,allowed) then return issue(s,row.id,nil,"Unexpected field.") end
    end
end
-- oversized names the longest answer of a request above the limit, if it has one.
local function oversized(d, answers, size)
    if size <= M.LIMIT then return nil end
    -- An empty text takes two bytes and cannot be shortened.
    local longest, most = nil, 2
    for _,s in ipairs(d.sections) do
        for _,row in ipairs(answers[s.id] or {}) do
            for _,f in ipairs(s.fields) do
                local v = row.values[f.id]
                local bytes = v ~= nil and #json.encode(v) or 0
                if bytes > most then
                    longest, most = issue(s,row.id,f,"Your answers are too long to send. Shorten "..f.label.." first."), bytes
                end
            end
        end
    end
    return longest or {message="Your answers are too long to send. Remove some items first."}
end
function M.validate(d, answers, size)
    if type(answers)~="table" then return {message="Expected answers."} end
    local known,files,observed={},{},{}
    for _,s in ipairs(d.sections) do
        if not s.when or observed[s.when.field]==s.when.equals then
            known[s.id]=true
            local problem = validate_section(s,answers[s.id],observed,files)
            if problem then return problem end
        end
    end
    if not only(answers,known) then return {message="Unexpected section."} end
    return oversized(d,answers,size),files
end
-- Only validated, active answers reach this calculation.
function M.outcome(d, answers)
    local score, message = 0, d.thanks
    for _,section in ipairs(d.sections) do
        for _,row in ipairs(answers[section.id] or {}) do
            for _,field in ipairs(section.fields) do
                if field.points then
                    for i,value in ipairs(field.options) do
                        if row.values[field.id]==value then score=score+field.points[i] end
                    end
                end
            end
        end
    end
    for _,ending in ipairs(d.outcomes or {}) do
        if score>=ending.minimum then message=ending.message end
    end
    return score,message
end
return M
