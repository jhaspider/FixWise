#!/usr/bin/env bash
# Step 2: point selfclap.in and www.selfclap.in at the Static Web App and let
# Azure validate them and issue free SSL certificates.
#
# Prerequisites: step 1 done, the domain's nameservers already moved to
# Cloudflare (docs/DEPLOY.md), and a Cloudflare API token.
#
#   CF_API_TOKEN=xxxx ./infra/02-connect-domain.sh
#
# Records are created as "DNS only" (grey cloud) because Azure must see them
# directly to validate the domain. Turn the Cloudflare proxy on afterwards
# with ./infra/03-cloudflare-proxy.sh on
set -euo pipefail
cd "$(dirname "$0")/.."
# shellcheck source=infra/config.sh
source infra/config.sh
# shellcheck source=infra/cloudflare-lib.sh
source infra/cloudflare-lib.sh

need az "Install the Azure CLI (https://aka.ms/azcli) or run this in Azure Cloud Shell."
az account show >/dev/null 2>&1 || die "Not signed in to Azure. Run: az login"
cf_init

SWA_HOST=$(az staticwebapp show --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
  --query defaultHostname -o tsv 2>/dev/null) || true
[ -n "${SWA_HOST:-}" ] || die "Static Web App '$APP_NAME' not found. Run ./infra/01-azure-create.sh first."
ok "Static Web App address: $SWA_HOST"

# 1) DNS records, unproxied while Azure validates.
#    Cloudflare flattens the apex CNAME automatically, so selfclap.in can point at Azure too.
cf_upsert CNAME "$WWW_DOMAIN" "$SWA_HOST" false
cf_upsert CNAME "$DOMAIN"     "$SWA_HOST" false

# 2) www: validated through the CNAME above.
log "Adding $WWW_DOMAIN to the Static Web App (CNAME validation)"
az staticwebapp hostname set --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
  --hostname "$WWW_DOMAIN" --validation-method cname-delegation --no-wait --output none

# 3) Apex: validated with a TXT token.
log "Adding $DOMAIN to the Static Web App (TXT validation)"
az staticwebapp hostname set --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
  --hostname "$DOMAIN" --validation-method dns-txt-token --no-wait --output none

log "Waiting for Azure to generate the TXT token (up to 5 minutes)"
TOKEN=""
for _ in $(seq 1 30); do
  TOKEN=$(az staticwebapp hostname show --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
    --hostname "$DOMAIN" --query validationToken -o tsv 2>/dev/null || true)
  [ -n "$TOKEN" ] && break
  sleep 10
done
[ -n "$TOKEN" ] || die "No TXT token yet. Re-run this script in a few minutes (it is safe to re-run)."

# Azure has documented both placements over time; publishing both is harmless.
cf_upsert TXT "$DOMAIN"            "$TOKEN" false
cf_upsert TXT "_dnsauth.$DOMAIN"   "$TOKEN" false

# 4) Wait for both domains to be validated and have certificates.
log "Waiting for Azure to validate both domains (usually 5–30 minutes; Ctrl+C is safe)"
for _ in $(seq 1 60); do
  WWW_STATUS=$(az staticwebapp hostname show -n "$APP_NAME" -g "$RESOURCE_GROUP" \
    --hostname "$WWW_DOMAIN" --query status -o tsv 2>/dev/null || echo "?")
  APEX_STATUS=$(az staticwebapp hostname show -n "$APP_NAME" -g "$RESOURCE_GROUP" \
    --hostname "$DOMAIN" --query status -o tsv 2>/dev/null || echo "?")
  printf '  %s: %-12s %s: %s\n' "$WWW_DOMAIN" "$WWW_STATUS" "$DOMAIN" "$APEX_STATUS"
  if [ "$WWW_STATUS" = "Ready" ] && [ "$APEX_STATUS" = "Ready" ]; then
    ok "Both domains are live with SSL: https://$DOMAIN and https://$WWW_DOMAIN"
    echo
    echo "Next (optional): put Cloudflare in front of the site:  ./infra/03-cloudflare-proxy.sh on"
    exit 0
  fi
  sleep 30
done

cat <<EOF
Still validating after 30 minutes. That's normal right after a nameserver change.
Check later with:
  az staticwebapp hostname list -n $APP_NAME -g $RESOURCE_GROUP -o table
or in the Azure portal → $APP_NAME → Custom domains. Re-running this script is safe.
EOF
