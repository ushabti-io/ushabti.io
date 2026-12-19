# Launching ushabti.io

Steps the repository owner does once, in GitHub and at the domain registrar. They cannot be done from a pull request.

## 1. Turn on GitHub Pages

Settings, Pages, Build and deployment, Source: **GitHub Actions**. The `deploy` job in `.github/workflows/deploy.yml` publishes on every push to `main`.

## 2. Verify the domain for the org (recommended)

GitHub lets an org verify a domain so no other account can claim it for Pages. Org settings, Pages, Add a domain: `ushabti.io`. GitHub shows a TXT record named `_github-pages-challenge-ushabti-io` to add at the registrar. See [Verifying your custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

## 3. DNS records at Squarespace

In Squarespace Domains, ushabti.io, DNS, Custom records. Values from [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain):

| Host | Type | Data |
|---|---|---|
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `@` | AAAA | `2606:50c0:8000::153` |
| `@` | AAAA | `2606:50c0:8001::153` |
| `@` | AAAA | `2606:50c0:8002::153` |
| `@` | AAAA | `2606:50c0:8003::153` |
| `www` | CNAME | `ushabti-io.github.io` |

Remove any Squarespace default A, CNAME or parking records on `@` and `www` first, or they will conflict.

Leave the Google Workspace records alone: the MX records and the TXT records (domain verification, SPF, DKIM) are for mail and do not conflict with the records above. A domain can hold A, AAAA, MX and TXT records on `@` at the same time.

## 4. Set the custom domain

Settings, Pages, Custom domain: `ushabti.io`. `public/CNAME` already holds it. Once the DNS check passes, tick **Enforce HTTPS** (the certificate can take up to an hour).
