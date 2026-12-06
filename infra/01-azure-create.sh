#!/usr/bin/env bash
# Step 1: create the Azure Static Web App (Free plan) that hosts the site,
# and hand its deploy token to GitHub Actions.
#
# Safe to re-run: existing resources are reused.
# Run from the repo root:  ./infra/01-azure-create.sh
set -euo pipefail
cd "$(dirname "$0")/.."
# shellcheck source=infra/config.sh
source infra/config.sh

need az "Install the Azure CLI (https://aka.ms/azcli) or run this in Azure Cloud Shell."

az account show >/dev/null 2>&1 || die "Not signed in to Azure. Run: az login"
log "Azure subscription: $(az account show --query name -o tsv)"

log "Resource group '$RESOURCE_GROUP' in $LOCATION"
az group create --name "$RESOURCE_GROUP" --location "$LOCATION" --output none

if az staticwebapp show --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" >/dev/null 2>&1; then
  ok "Static Web App '$APP_NAME' already exists, reusing it"
else
  log "Creating Static Web App '$APP_NAME' ($SKU plan)"
  # No --source: GitHub Actions in this repo does the deploying, so Azure
  # doesn't need access to the repository.
  az staticwebapp create \
    --name "$APP_NAME" \
    --resource-group "$RESOURCE_GROUP" \
    --location "$LOCATION" \
    --sku "$SKU" \
    --output none
  ok "Created"
fi

SWA_HOST=$(az staticwebapp show --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
  --query defaultHostname -o tsv)
ok "Default address: https://$SWA_HOST"

TOKEN=$(az staticwebapp secrets list --name "$APP_NAME" --resource-group "$RESOURCE_GROUP" \
  --query properties.apiKey -o tsv)
[ -n "$TOKEN" ] || die "Could not read the deploy token."

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  printf '%s' "$TOKEN" | gh secret set "$GITHUB_SECRET_NAME" --repo "$GITHUB_REPO"
  ok "Saved the deploy token as GitHub secret $GITHUB_SECRET_NAME on $GITHUB_REPO"
else
  cat <<EOF

The GitHub CLI isn't available or signed in here, so add the deploy token by hand:
  GitHub → $GITHUB_REPO → Settings → Secrets and variables → Actions → New repository secret
  Name:  $GITHUB_SECRET_NAME
  Value: run this to print it (treat it like a password):
         az staticwebapp secrets list -n $APP_NAME -g $RESOURCE_GROUP --query properties.apiKey -o tsv
EOF
fi

cat <<EOF

Next:
  1. Push to main (or re-run the "Deploy to Azure Static Web Apps" workflow) and
     check https://$SWA_HOST
  2. Connect the domain:  CF_API_TOKEN=... ./infra/02-connect-domain.sh
EOF
