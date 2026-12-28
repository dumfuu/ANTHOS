# Publisher setup for two people

Creation, the album, file export and self-contained links work without a publisher account. Publish only information you are comfortable making public. A link ID is not a privacy control.

## Fast path for the second publisher

After the host setup below, the second person does the following once per browser.

1. Accept the owner's GitHub invitation to **dumfuu/ANTHOS-Bouquets**. Use your own GitHub account.
2. Open the V1 website using the owner's **Copy publisher setup link**. The link ends in `#publisher` and grants no access. Alternatively open Settings → GitHub publishing.
3. Keep the default data repository and main branch. Select **Remember this device** only on a trusted personal browser. Choose **Sign in with GitHub App**.
4. Open GitHub from the panel, enter the one-time device code and approve the named app. Never approve a code another person sent you. Return to the same studio tab and wait for your username and verification. On iPhone, use the same Safari tab or the same installed web app each time.
5. Choose a bouquet and use Share → Bouquet → Publish a new copy, or Gift → Publish gift snapshot. A confirmed link appears after GitHub accepts the write. Open it in a signed-out browser to verify the result.

The data repository is separate from the application. Both publishers can add files with random IDs. The album and list of managed publications remain local to each browser. Repository collaborators with write access can modify repository files outside ANTHOS. Use this arrangement only with trusted collaborators.

## Owner access without a relay

A single owner may connect immediately from a V1 deployment or a standalone copy.

1. At [GitHub fine-grained tokens](https://github.com/settings/personal-access-tokens/new), use the resource owner dumfuu. Give the token a meaningful device name and an expiry. Select **Only select repositories**, then **ANTHOS-Bouquets**. Grant **Contents → Read and write**. Retain required metadata access. Leave unrelated permissions off.
2. In Settings → GitHub publishing, confirm owner dumfuu, repository ANTHOS-Bouquets, branch main. Optionally select Remember this device. Paste the token into the password field and choose Verify and connect. No token belongs in a URL, message, source file or commit.
3. Use Check connection to check account, repository and branch. The app checks reported push permission when GitHub supplies it. The first successful publish proves write permission to the branch. A read-only token can pass a read check. For a local Windows file, enter the hosted V1 HTTPS address in Share before making a clickable link.

GitHub's [fine-grained token limitations](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) prevent a collaborator from obtaining an equivalent write token for another person's personal repository. Do not lend an owner token or use a broad classic token. For a second person use the GitHub App method below.

## One-time host setup for separate GitHub accounts

No GitHub App or sign-in service is deployed by this development branch. The studio can be reviewed independently. The following setup enables the sign-in button on a hosted V1 copy.

1. Invite the second account in [data repository settings](https://github.com/dumfuu/ANTHOS-Bouquets/settings/access). Leave the application repository permissions alone.
2. [Register a GitHub App](https://github.com/settings/apps/new) as the data owner. Give it a unique name and set the hosted studio as its homepage. Enable **Device Flow**, leave expiring user tokens enabled and disable webhooks. Grant repository **Contents → Read and write** only, plus automatically required metadata. Choose **Any account** to allow a separate account to authorize the app. Register it. Keep the Client ID available. The flow uses no private key or client secret.
3. In the GitHub App's **Install App** page, install it on dumfuu with **Only select repositories → ANTHOS-Bouquets**. Do not select the application repository. The collaborator authorizes this installation and does not need to install it elsewhere. A user token has the permissions shared by the app and the signed-in account.
4. Deploy [bridge.mjs](../publisher/bridge.mjs) as an HTTPS module Worker, for example in Cloudflare Workers via Create Worker → Edit code. Set **GITHUB_CLIENT_ID** to the app's Client ID and **STUDIO_ORIGIN** to the exact origin hosting the studio, such as `https://dumfuu.github.io` without a path or trailing slash. Redeploy. Use your own trusted worker. Disable request and response body logging, analytics that capture secrets and response caching. Apply the provider's rate controls if publicly exposed.
5. Serve a small file named publisher.json next to the hosted index.html. Replace the sample address with your own worker URL.

```json
{"bridge":"https://your-worker.example.org/"}
```

6. Open the hosted studio, try Sign in with GitHub App and verify a test publish. Copy the setup link to the second person. For review use a separate HTTPS preview origin or directory. Keep production frozen until approved.

The relay passes only GitHub App device authorization, polling and refresh requests to fixed GitHub endpoints. It processes sensitive short-lived responses and refresh tokens. It receives neither owner PATs nor bouquet contents. ANTHOS reads its URL only from the host's same-origin configuration. The browser sends tokens to GitHub as Authorization headers. Recipients use anonymous Contents reads. Never point the config to someone else's relay.

## Device storage, replacement and revocation

- By default credentials stay in the page session. Remember uses AES-GCM with a random IV and a non-exportable CryptoKey in the browser's IndexedDB. It first checks that storage works and reports a tab-only fallback if unavailable. Use HTTPS. Private browsing and Safari storage eviction may require signing in again.
- Encryption protects against plain-text storage. A script with this origin's authority, or someone using the unlocked device, can still exercise the connection. Prefer a dedicated origin if the account hosts other sites. Disconnect before using a shared device.
- Verify and replace checks the new identity before switching. Disconnect clears the local session and requests deletion of the remembered credential. Reload other open copies. Revocation is a separate GitHub action. Revoke a PAT in developer settings or a user grant in [Authorized GitHub Apps](https://github.com/settings/apps/authorizations). Remove a departing collaborator from the data repository to end their access. The second account's authorization is independent.
- Automatic refresh uses the GitHub App device grant. Expired or revoked refresh credentials require a new sign-in. If an update conflicts, compare revisions and publish a fresh copy. Unpublishing deletes a file from the selected branch. Git history and cached copies may remain.
- Do not use private data in tests. The included sample is accessible using `?g=AnthosNightDemo1&ref=v1-preview` on a V1 host. Its public JSON lives on the separate v1-preview branch of the data repository.

### Maintainer references

[GitHub App visibility](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/making-a-github-app-public-or-private) · [Device authorization](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app) · [Token refresh](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/refreshing-user-access-tokens) · [Contents API](https://docs.github.com/en/rest/repos/contents) · [OWASP browser storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html)
