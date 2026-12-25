-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- JWT/JWKS helpers for OIDC id_token validation.
--
-- The runtime's crypto.jwt.verify accepts an RS256 or ES256 PEM public key but there
-- is no built-in JWK→PEM conversion, so this builds the SubjectPublicKeyInfo DER from
-- an RSA JWK's (n, e) or an EC P-256 JWK's (x, y) and wraps it as a "PUBLIC KEY" PEM.
-- DER encoding of a public key is standard and deterministic, so it is unit-tested
-- against known vectors (see test/suites/connectors/jwk_test.lua).

local base64 = require("base64")
local errors = require("errors")
local json = require("json")
local http_client = require("http_client")
local util = require("sso_util")

local M = {}

local function invalid(message: string, code: string): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = code } }) :: error
end

local function unavailable(message: string, code: string): error
    return errors.new({ kind = errors.UNAVAILABLE, message = message, details = { code = code } }) :: error
end

-- AlgorithmIdentifier SEQUENCE for rsaEncryption (OID 1.2.840.113549.1.1.1, NULL).
local RSA_ALG_ID = string.char(
    0x30, 0x0d,
    0x06, 0x09, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x01,
    0x05, 0x00
)

local EC_P256_ALG_ID = string.char(
    0x30, 0x13,
    0x06, 0x07, 0x2a, 0x86, 0x48, 0xce, 0x3d, 0x02, 0x01,
    0x06, 0x08, 0x2a, 0x86, 0x48, 0xce, 0x3d, 0x03, 0x01, 0x07
)

local P256_COORD_LEN = 32

local ALG_BY_KEY_TYPE: { [string]: string } = { RSA = "RS256", EC = "ES256" }

local function der_length(n: number): string
    if n < 0x80 then
        return string.char(n)
    end
    local bytes: { string } = {}
    local rem = n
    while rem > 0 do
        table.insert(bytes, 1, string.char(rem % 256))
        rem = math.floor(rem / 256)
    end
    return string.char(0x80 + #bytes) .. table.concat(bytes)
end

local function der_tlv(tag: number, content: string): string
    return string.char(tag) .. der_length(#content) .. content
end

-- der_uint encodes raw big-endian bytes as a DER INTEGER: strip leading zeros,
-- then prepend 0x00 if the high bit is set so the value stays positive.
local function der_uint(bytes: string): string
    local i = 1
    while i < #bytes and bytes:byte(i) == 0 do i = i + 1 end
    local trimmed = bytes:sub(i)
    if #trimmed > 0 and trimmed:byte(1) >= 0x80 then
        trimmed = string.char(0) .. trimmed
    end
    return der_tlv(0x02, trimmed)
end

local function rsa_spki(jwk: { [string]: unknown }): (string?, error?)
    if type(jwk.n) ~= "string" or type(jwk.e) ~= "string" then
        return nil, invalid("jwk missing n/e", "JWK_MISSING_RSA_PARAMS")
    end

    local n = util.base64url_decode(jwk.n)
    local e = util.base64url_decode(jwk.e)
    if not n or not e or n == "" or e == "" then
        return nil, invalid("invalid jwk n/e", "JWK_INVALID_RSA_PARAMS")
    end

    local rsa_pubkey = der_tlv(0x30, der_uint(n) .. der_uint(e))
    local bit_string = der_tlv(0x03, string.char(0) .. rsa_pubkey)
    return der_tlv(0x30, RSA_ALG_ID .. bit_string), nil
end

local function ec_spki(jwk: { [string]: unknown }): (string?, error?)
    if jwk.crv ~= "P-256" then
        return nil, invalid("unsupported jwk crv", "JWK_UNSUPPORTED_CURVE")
    end
    if type(jwk.x) ~= "string" or type(jwk.y) ~= "string" then
        return nil, invalid("jwk missing x/y", "JWK_MISSING_EC_PARAMS")
    end

    local x = util.base64url_decode(jwk.x)
    local y = util.base64url_decode(jwk.y)
    if not x or not y or #x ~= P256_COORD_LEN or #y ~= P256_COORD_LEN then
        return nil, invalid("invalid jwk x/y", "JWK_INVALID_EC_PARAMS")
    end

    local uncompressed_point = string.char(0x04) .. x .. y
    local bit_string = der_tlv(0x03, string.char(0) .. uncompressed_point)
    return der_tlv(0x30, EC_P256_ALG_ID .. bit_string), nil
end

-- to_pem converts an RSA JWK ({ n, e }) or an EC P-256 JWK ({ crv, x, y }), all
-- base64url, into a SPKI "PUBLIC KEY" PEM.
function M.to_pem(jwk: unknown): (string?, error?)
    if type(jwk) ~= "table" then
        return nil, invalid("jwk missing n/e", "JWK_INVALID")
    end
    local key_tbl = jwk :: { [string]: unknown }

    local spki: string?
    local serr: error?
    if key_tbl.kty == "EC" then
        spki, serr = ec_spki(key_tbl)
    else
        spki, serr = rsa_spki(key_tbl)
    end
    if not spki then
        return nil, serr
    end

    local b64, err = base64.encode(spki)
    if err or type(b64) ~= "string" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "failed to encode public key", details = { code = "JWK_ENCODE_FAILED" } }) :: error
    end

    local lines: { string } = {}
    for i = 1, #b64, 64 do
        lines[#lines + 1] = b64:sub(i, i + 63)
    end
    return "-----BEGIN PUBLIC KEY-----\n" .. table.concat(lines, "\n") .. "\n-----END PUBLIC KEY-----\n", nil
end

-- decode_segment base64url-decodes one JWT segment and JSON-parses it.
function M.decode_segment(segment: unknown): ({ [string]: unknown }?, error?)
    local raw = util.base64url_decode(segment)
    if not raw then return nil, invalid("malformed JWT segment", "JWT_MALFORMED_SEGMENT") end
    local obj, err = json.decode(raw)
    if err or type(obj) ~= "table" then return nil, invalid("malformed JWT JSON", "JWT_MALFORMED_JSON") end
    return obj :: { [string]: unknown }, nil
end

-- header returns the decoded JWT header (for the kid / alg).
function M.header(jwt: unknown): ({ [string]: unknown }?, error?)
    if type(jwt) ~= "string" then return nil, invalid("malformed JWT", "JWT_MALFORMED") end
    local dot = jwt:find(".", 1, true)
    if not dot then return nil, invalid("malformed JWT", "JWT_MALFORMED") end
    return M.decode_segment(jwt:sub(1, dot - 1))
end

-- payload returns the decoded JWT claim set (the middle segment).
function M.payload(jwt: unknown): ({ [string]: unknown }?, error?)
    if type(jwt) ~= "string" then return nil, invalid("malformed JWT", "JWT_MALFORMED") end
    local first = jwt:find(".", 1, true)
    if not first then return nil, invalid("malformed JWT", "JWT_MALFORMED") end
    local second = jwt:find(".", first + 1, true)
    if not second then return nil, invalid("malformed JWT", "JWT_MALFORMED") end
    return M.decode_segment(jwt:sub(first + 1, second - 1))
end

-- pem_for_token fetches the JWKS and returns the PEM whose kid matches the token
-- header and prefers its signing algorithm, together with that algorithm as the
-- third value. Retain the first kid candidate when no algorithm matches, so the
-- verifier rejects the mismatch instead of entering claims-only validation.
function M.pem_for_token(jwks_uri: unknown, jwt: unknown): (string?, error?, string?)
    if type(jwks_uri) ~= "string" or jwks_uri == "" then
        return nil, unavailable("no jwks_uri", "JWKS_URI_MISSING"), nil
    end

    local hdr, herr = M.header(jwt)
    if herr then return nil, herr, nil end
    local kid: unknown = type(hdr) == "table" and (hdr :: { [string]: unknown }).kid or nil
    local token_alg: unknown = type(hdr) == "table" and (hdr :: { [string]: unknown }).alg or nil

    local resp, err = http_client.get(jwks_uri, { headers = { ["Accept"] = "application/json" } })
    if err or not resp then return nil, unavailable("jwks fetch failed", "JWKS_FETCH_FAILED"), nil end
    if resp.status_code >= 400 then
        return nil, unavailable("jwks http " .. tostring(resp.status_code), "JWKS_HTTP_ERROR"), nil
    end

    local data, derr = json.decode(resp.body or "")
    if derr then return nil, unavailable("jwks parse failed", "JWKS_PARSE_FAILED"), nil end
    if type(data) ~= "table" or type((data :: { [string]: unknown }).keys) ~= "table" then
        return nil, unavailable("jwks has no keys", "JWKS_EMPTY"), nil
    end

    local selected: { [string]: unknown }? = nil
    local selected_alg: string? = nil
    for _, k in ipairs((data :: { keys: { unknown } }).keys) do
        if type(k) == "table" then
            local kt = k :: { [string]: unknown }
            local alg = type(kt.kty) == "string" and ALG_BY_KEY_TYPE[kt.kty :: string] or nil
            local supported = alg ~= nil and (kt.kty ~= "EC" or kt.crv == "P-256")
            if supported and (kid == nil or kt.kid == kid) then
                if not selected or alg == token_alg then
                    selected, selected_alg = kt, alg
                end
                if alg == token_alg then break end
            end
        end
    end
    if selected then
        local pem, perr = M.to_pem(selected)
        if not pem then return nil, perr, nil end
        return pem, nil, selected_alg
    end
    return nil, unavailable("no matching jwk", "JWKS_KEY_NOT_FOUND"), nil
end

return M
