# Deploying selfclap.in: Azure Static Web Apps + Cloudflare

```
visitor ──► Cloudflare (DNS, CDN, SSL)  ──►  Azure Static Web Apps (Free plan)  ◄── GitHub Actions deploys every push to main
            selfclap.in / www.selfclap.in     selfclap-web.*.azurestaticapps.net
```

**Why Static Web Apps and not an App Service "Web App"?** The site is a static Vite build. App Service's free F1 plan can't use a custom domain (that needs a paid Basic plan or higher). Static Web Apps' Free plan includes custom domains, free auto-renewing SSL and global distribution, so everything below costs nothing.

**Cost:** Azure Static Web Apps Free, Cloudflare Free and GitHub Actions (free for public repos) are all ₹0. Azure still needs a subscription; signing up asks for a card for identity checks.

---

## What's automated

| File | What it does |
| --- | --- |
| `infra/01-azure-create.sh` | Creates the resource group and the Static Web App (Free), then stores its deploy token as a GitHub secret. |
| `infra/02-connect-domain.sh` | Creates the Cloudflare DNS records, adds `selfclap.in` and `www.selfclap.in` to Azure, publishes the TXT validation token, and waits until both have SSL. |
| `infra/03-cloudflare-proxy.sh on\|off` | Turns Cloudflare's proxy/CDN on (with SSL **Full (strict)** and Always Use HTTPS) or back off. |
| `.github/workflows/azure-static-web-apps.yml` | Starts when code is merged or pushed to `main` (or by hand from the Actions tab), then **waits for a maintainer to approve** before it builds and deploys. Pull requests don't trigger it. |
| `public/staticwebapp.config.json` | Azure hosting rules: long cache for hashed assets, no-cache for `index.html`, security headers. |

All scripts are safe to re-run. Settings (names, region, domain) are in `infra/config.sh`.

## What you have to do (in order)

### 1. Add the site to Cloudflare
1. Cloudflare dashboard → **Add a domain** → `selfclap.in` → choose the **Free** plan.
2. Cloudflare imports the existing GoDaddy records. Delete any GoDaddy "parked" `A` records for `@` or `www`; the scripts replace them anyway.
3. Note the **two nameservers** Cloudflare shows (e.g. `xxx.ns.cloudflare.com`).

### 2. Point GoDaddy at Cloudflare
1. GoDaddy → **My Products** → `selfclap.in` → **DNS** → **Nameservers** → **Change nameservers**.
2. Choose **I'll use my own nameservers** and enter Cloudflare's two nameservers.
3. If DNSSEC is on at GoDaddy, turn it **off** first (you can enable it in Cloudflare later).
4. Wait until Cloudflare shows the domain as **Active**. This is usually under an hour, at most 24 hours. Cloudflare emails you when it's done.

### 3. Create a Cloudflare API token
Cloudflare's token page now works with **policies**: you pick a zone inside each policy instead of in a separate "Zone resources" box.

1. Open the API tokens page:
   - **My Profile → API Tokens**, or in the newer Settings view: **profile icon → Settings → User settings → API credentials → API tokens**.
2. Select **Create token** and give it a name, e.g. `selfclap-deploy`.
3. Use the **Edit zone DNS** template. If you don't see it, choose **Start from scratch → Start with a Zone policy**.
4. In the **Zone policy**:
   - **Resources:** select **Include**, then pick the specific zone **selfclap.in** (not *All zones*).
   - **Permissions:** **DNS → Edit** and **Zone Settings → Edit**. Use *Bulk select* or search the permission list if they're not visible.
5. Optional: set an expiry (for example 30 days) since it's only needed for setup.
6. Select **Continue to summary → Create token**, then copy it straight away, because it's shown only once. New tokens start with `cfut_`.

Can't find **selfclap.in** in the zone picker? The domain hasn't been added to this Cloudflare account yet (step 1), or you're signed in to a different account. If the picker only offers **All zones** and this account has no other domains, that works the same way.

Don't commit the token or paste it into chat; export it in your terminal when running the scripts.

### 4. Create the Azure hosting
Easiest in **Azure Cloud Shell** (portal → the `>_` icon → Bash), which already has `az`, `git` and `jq`:

```bash
git clone https://github.com/jhaspider/FixWise.git && cd FixWise
./infra/01-azure-create.sh
```

Locally works too: install the [Azure CLI](https://aka.ms/azcli) and `jq`, run `az login`, then the script.

If the GitHub CLI (`gh`) isn't signed in, the script prints how to add the **`AZURE_STATIC_WEB_APPS_API_TOKEN`** secret by hand.

### 5. Add the form key to GitHub
GitHub → repo → **Settings → Secrets and variables → Actions**:
- Secret **`VITE_WEB3FORMS_ACCESS_KEY`**: your Web3Forms access key (the demo form needs it at build time).
- Optional variable **`VITE_GA_MEASUREMENT_ID`** if you add Google Analytics later.

### 6. Require maintainer approval for deploys
The workflow deploys through a GitHub environment called `production`. Set it up so every deploy waits for approval:

1. GitHub → repo → **Settings → Environments** → **New environment**, name it exactly `production` → **Configure environment**. If it already exists, open it.
2. Tick **Required reviewers** and add the maintainers who may approve deploys (up to 6 people or teams).
3. Leave **Prevent self-review** off if you're the only maintainer, otherwise you couldn't approve your own merges.
4. Optional: under **Deployment branches and tags**, choose **Selected branches and tags** and add `main`.
5. **Save protection rules**.

Do this **before** merging changes to `main`. Without required reviewers, the environment doesn't ask for approval and deploys go straight through.

**Approving a deploy:** after a merge, the run shows **Waiting** on the Actions tab, and the reviewers get a notification. Open the run → **Review deployments** → tick `production` → **Approve and deploy**, or **Reject**.

### 7. First deploy
Merge to `main`, or GitHub → **Actions** → *Deploy to Azure Static Web Apps* → **Run workflow**. When it's green, open the `https://…azurestaticapps.net` address that step 4 printed.

### 8. Connect the domain
After Cloudflare shows the domain as **Active** (step 2):

```bash
export CF_API_TOKEN=paste-your-token
./infra/02-connect-domain.sh
```

This takes 5–30 minutes and ends when Azure shows both domains as **Ready** with SSL. The records start as **DNS only** (grey cloud) because Azure has to see them directly to validate the domain.

### 9. Serve through Cloudflare
```bash
./infra/03-cloudflare-proxy.sh on
```
This turns on the orange cloud for both records, sets SSL/TLS to **Full (strict)** and forces HTTPS.

### 10. Optional: one canonical address
To send `www.selfclap.in` to `selfclap.in` (better for SEO), go to Cloudflare → **Rules → Redirect Rules** → **Create rule** → template **Redirect from WWW to root**. This only works while the proxy is on.

---

## Troubleshooting

- **Domain stuck on "Validating".** Check Cloudflare shows the domain as Active and the records exist (DNS → Records). Re-run `02-connect-domain.sh`. If it's still stuck after a day, delete the custom domain in the Azure portal (Static Web App → Custom domains) and run the script again.
- **Azure warns a certificate can't renew** (only possible while the Cloudflare proxy is on): run `./infra/03-cloudflare-proxy.sh off`, wait for **Ready**, then turn it `on` again.
- **Redirect loop or SSL error with the proxy on.** Make sure Cloudflare SSL/TLS is **Full (strict)**, not *Flexible*. The `on` script sets this.
- **Form says "Setup pending" on the live site.** The `VITE_WEB3FORMS_ACCESS_KEY` secret is missing. Add it and re-run the workflow.
- **Workflow shows "skipped deploying".** The `AZURE_STATIC_WEB_APPS_API_TOKEN` secret is missing. Re-run step 4.
