# Shared settings for the SelfClap deploy scripts.
# Every value can be overridden by exporting it before running a script, e.g.
#   LOCATION=westeurope ./infra/01-azure-create.sh

# Azure
: "${RESOURCE_GROUP:=selfclap-rg}"
: "${APP_NAME:=selfclap-web}"          # Static Web App name (unique within your subscription)
: "${LOCATION:=eastasia}"              # Closest Static Web Apps region to India; content is served globally anyway
: "${SKU:=Free}"                       # Free plan: free SSL, 2 custom domains, 100 GB bandwidth/month

# Domain
: "${DOMAIN:=selfclap.in}"             # apex domain (served as the main site)
: "${WWW_DOMAIN:=www.${DOMAIN}}"

# GitHub (used to store the deploy token as an Actions secret, if the gh CLI is available)
: "${GITHUB_REPO:=jhaspider/FixWise}"
: "${GITHUB_SECRET_NAME:=AZURE_STATIC_WEB_APPS_API_TOKEN}"

# Cloudflare: export these yourself, never commit them.
#   CF_API_TOKEN  token with Zone > DNS > Edit and Zone > Zone Settings > Edit for selfclap.in
#   CF_ZONE_ID    optional; looked up from DOMAIN when not set
# shellcheck disable=SC2034 # used by infra/cloudflare-lib.sh
: "${CF_API:=https://api.cloudflare.com/client/v4}"

log()  { printf '\033[1;33m▸\033[0m %s\n' "$*"; }
ok()   { printf '\033[1;32m✓\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m✗ %s\033[0m\n' "$*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "'$1' is not installed. $2"; }
