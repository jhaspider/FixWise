# Small Cloudflare API helpers shared by the domain scripts. Needs curl and jq.
# shellcheck shell=bash

cf() { # cf METHOD PATH [JSON_BODY]
  local method=$1 path=$2 body=${3:-}
  local args=(-sS -X "$method" "$CF_API$path"
    -H "Authorization: Bearer $CF_API_TOKEN" -H "Content-Type: application/json")
  [ -n "$body" ] && args+=(--data "$body")
  local res
  res=$(curl "${args[@]}") || die "Cloudflare API request failed: $method $path"
  if [ "$(jq -r '.success' <<<"$res")" != "true" ]; then
    die "Cloudflare API error on $method $path: $(jq -c '.errors' <<<"$res")"
  fi
  printf '%s' "$res"
}

cf_init() {
  need curl ""
  need jq "Install jq (https://jqlang.org)."
  [ -n "${CF_API_TOKEN:-}" ] || die "Set CF_API_TOKEN first (see docs/DEPLOY.md, step 3)."
  if [ -z "${CF_ZONE_ID:-}" ]; then
    CF_ZONE_ID=$(cf GET "/zones?name=$DOMAIN" | jq -r '.result[0].id // empty')
    [ -n "$CF_ZONE_ID" ] || die "No Cloudflare zone found for $DOMAIN. Add the site in Cloudflare first."
  fi
  ok "Cloudflare zone for $DOMAIN: $CF_ZONE_ID"
}

# cf_upsert TYPE NAME CONTENT PROXIED(true|false)
# Creates the record, or updates the existing one of the same type and name.
# A different record type on the same name (e.g. an old A record) is deleted,
# because Cloudflare won't allow a CNAME next to it.
cf_upsert() {
  local type=$1 name=$2 content=$3 proxied=$4
  local body
  body=$(jq -nc --arg t "$type" --arg n "$name" --arg c "$content" --argjson p "$proxied" \
    '{type:$t,name:$n,content:$c,ttl:1,proxied:(if $t=="TXT" then false else $p end),
      comment:"Managed by SelfClap infra scripts"}')

  if [ "$type" = "CNAME" ]; then
    local clash
    for clash in $(cf GET "/zones/$CF_ZONE_ID/dns_records?name=$name&per_page=100" \
        | jq -r '.result[] | select(.type=="A" or .type=="AAAA" or .type=="CNAME") | select(.type!="CNAME") | .id'); do
      cf DELETE "/zones/$CF_ZONE_ID/dns_records/$clash" >/dev/null
      log "Removed an old A/AAAA record on $name"
    done
  fi

  local existing
  if [ "$type" = "TXT" ]; then
    # Several TXT records can share a name (SPF etc.): only replace one with the same content.
    existing=$(cf GET "/zones/$CF_ZONE_ID/dns_records?type=TXT&name=$name&per_page=100" \
      | jq -r --arg c "$content" '[.result[] | select((.content|gsub("\"";""))==$c)][0].id // empty')
  else
    existing=$(cf GET "/zones/$CF_ZONE_ID/dns_records?type=$type&name=$name" | jq -r '.result[0].id // empty')
  fi

  if [ -n "$existing" ]; then
    cf PUT "/zones/$CF_ZONE_ID/dns_records/$existing" "$body" >/dev/null
    ok "Updated $type $name → $content (proxied: $proxied)"
  else
    cf POST "/zones/$CF_ZONE_ID/dns_records" "$body" >/dev/null
    ok "Created $type $name → $content (proxied: $proxied)"
  fi
}
