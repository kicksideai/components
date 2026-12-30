-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Only declarative operations have a client projection. No command names or provider bindings.
local M = {}
local types = {text=true, email=true, textarea=true, decimal=true, date=true, toggle=true,
    choice=true, file=true, lookup=true}
local function text(v, limit)
    return type(v) == "string" and #v <= limit and v:find("%S") ~= nil
end
local function key(v)
    return text(v, 64) and v:match("^[a-zA-Z][a-zA-Z0-9_%-]*$") and v ~= "constructor" and v ~= "prototype"
end
local function array(v, max)
    if type(v) ~= "table" or #v < 1 or #v > max then return false end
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
    if not text(v, f.max or 4096) then return false end
    if f.type == "choice" or f.type == "lookup" then return includes(f.options, v) end
    if f.type == "email" then return v:match("^[^%s@]+@[^%s@]+%.[^%s@]+$") ~= nil end
    if f.type == "decimal" then return v:match("^%-?%d+$") or v:match("^%-?%d+%.%d+$") end
    if f.type == "date" then return date(v) end
    if f.type == "file" then return #v == 36 and v:match("^[%da-f%-]+$") end
    return true
end
-- Match the browser's serialized Origin. Only loopback development listeners
-- may use plain HTTP. The same rule applies to the optional embedding host.
function M.origin(value)
    if not text(value,255) then return nil end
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
        placement=true, frame=true, submit=true, thanks=true}) or not text(d.title,120)
        or not array(d.sections,24) then return "Use a title and 1–24 sections." end
    if d.template~=nil and not includes({"shell","split"},d.template) then return "Unknown page template." end
    if not includes({"steps","grid","stack"},d.layout or "stack")
        or not includes({"forest","paper","indigo"},d.theme or "forest")
        or not includes({"internal","open","invite"},d.audience or "internal") then return "Unknown layout, theme or audience." end
    for _, name in ipairs({"description","thanks","submit"}) do
        if d[name] ~= nil and (type(d[name]) ~= "string" or #d[name]>1000) then return "Invalid form text." end
    end
    if d.placement and d.placement ~= "" and not key(d.placement) then return "Use a placement ID starting with a letter." end
    if d.frame ~= nil and d.frame ~= "" and not M.origin(d.frame) then
        return "Enter an exact HTTPS embedding origin without a path."
    end
    local ids = {}
    for _, s in ipairs(d.sections) do
        if not only(s,{id=true,title=true,fields=true,repeated=true}) or not key(s.id) or ids[s.id]
            or not text(s.title,120) or not array(s.fields,48) or (s.repeated~=nil and type(s.repeated)~="boolean") then
            return "Each section needs a distinct ID, title and 1–48 fields."
        end
        ids[s.id]=true
        local prior={}
        for _,f in ipairs(s.fields) do
            if not only(f,{id=true,label=true,type=true,help=true,required=true,options=true,when=true,
                max=true,wide=true,control=true}) or not key(f.id) or ids[f.id] or not types[f.type] or not text(f.label,160)
                then return "Check field IDs, labels and types." end
            if f.help~=nil and (type(f.help)~="string" or #f.help>500) then return "Check field help." end
            if f.control and not (f.control=="cards" and f.type=="choice") then return "Unregistered control." end
            if (f.required~=nil and type(f.required)~="boolean") or (f.wide~=nil and type(f.wide)~="boolean")
                or (f.max~=nil and (type(f.max)~="number" or f.max<1 or f.max>16384 or f.max%1~=0)) then return "Invalid field constraints." end
            if f.type=="choice" or f.type=="lookup" then
                if not array(f.options,100) then return "Provide choices." end
                local seen={}
                for _, option in ipairs(f.options) do
                    if not text(option,120) or seen[option] then return "Choices must be unique and nonempty." end
                    seen[option]=true
                end
            elseif f.options~=nil then return "Choices require a choice or lookup field." end
            if f.when then
                if not only(f.when,{field=true,equals=true}) or not prior[f.when.field]
                    or not scalar(prior[f.when.field], f.when.equals) then return "Conditions need an earlier field and a valid value." end
            end
            prior[f.id]=f
            ids[f.id]=true
        end
    end
end
function M.project(d)
    return {title=d.title,description=d.description,sections=d.sections,theme=d.theme,layout=d.layout,submit=d.submit,thanks=d.thanks}
end
local function issue(s,row,f,message)
    return {section=s.id,rowId=row,field=f and f.id or "",message=message}
end
function M.validate(d, answers)
    if type(answers)~="table" then return {message="Expected answers."} end
    local known,files={},{}
    for _,s in ipairs(d.sections) do
        known[s.id]=true
        local rows=answers[s.id]
        if not array(rows,s.repeated and 50 or 1) then return issue(s,"",nil,"Check the row count.") end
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
                    if v==nil or v=="" then
                        if f.required then return issue(s,row.id,f,"Complete "..f.label..".") end
                    elseif not scalar(f,v) then return issue(s,row.id,f,"Check "..f.label..".")
                    elseif f.type=="file" then files[#files+1]={id=v,field=f.id} end
                elseif v~=nil then return issue(s,row.id,f,"Inactive field.") end
            end
            if not only(row.values,allowed) then return issue(s,row.id,nil,"Unexpected field.") end
        end
    end
    if not only(answers,known) then return {message="Unexpected section."} end
    return nil,files
end
return M
