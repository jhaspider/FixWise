#!/usr/bin/env bash
# Step 3 (after both domains show "Ready" in Azure): serve the site through
# Cloudflare's proxy and CDN, or switch back to DNS only.
#
#   CF_API_TOKEN=xxxx ./infra/03-cloudflare-proxy.sh on
#   CF_API_TOKEN=xxxx ./infra/03-cloudflare-proxy.sh off
#
# "on" also sets SSL/TLS to Full (strict) and turns on Always Use HTTPS, so the
# whole path (visitor → Cloudflare → Azure) stays encrypted with valid certificates.
set -euo pipefail
cd "$(dirname "$0")/.."
# shellcheck source=infra/config.sh
source infra/config.sh
# shellcheck source=infra/cloudflare-lib.sh
source infra/cloudflare-lib.sh

MODE=${1:-}
case "$MODE" in
  on)  PROXIED=true ;;
  off) PROXIED=false ;;
  *)   die "Usage: $0 on|off" ;;
esac

need az "Install the Azure CLI (https://aka.ms/azcli) or run this in Azure Cloud Shell."
cf_init

SWA_HOST=$(az staticwebapp show --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
  --query defaultHostname -o tsv)

if [ "$PROXIED" = "true" ]; then
  for h in "$DOMAIN" "$WWW_DOMAIN"; do
    STATUS=$(az staticwebapp hostname show -n "$APP_NAME" -g "$RESOURCE_GROUP" \
      --hostname "$h" --query status -o tsv 2>/dev/null || echo "missing")
    [ "$STATUS" = "Ready" ] || die "$h is '$STATUS' in Azure, not Ready. Finish ./infra/02-connect-domain.sh first."
  done

  cf PATCH "/zones/$CF_ZONE_ID/settings/ssl" '{"value":"strict"}' >/dev/null
  ok "SSL/TLS mode: Full (strict)"
  cf PATCH "/zones/$CF_ZONE_ID/settings/always_use_https" '{"value":"on"}' >/dev/null
  ok "Always Use HTTPS: on"
fi

cf_upsert CNAME "$WWW_DOMAIN" "$SWA_HOST" "$PROXIED"
cf_upsert CNAME "$DOMAIN"     "$SWA_HOST" "$PROXIED"

if [ "$PROXIED" = "true" ]; then
  cat <<EOF

Cloudflare is now in front of https://$DOMAIN
Note: Azure renews its certificates itself. If the Azure portal ever shows a
custom domain as failing to renew, run "$0 off", wait for it to show Ready
again, then run "$0 on".
EOF
fi
