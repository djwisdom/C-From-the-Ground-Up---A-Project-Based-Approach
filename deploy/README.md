# Static releases for cfromthegroundup.com

Run `make verify GCC=gcc-16` and `make site-e2e` in the source checkout.
Review the complete diff and the Caddy fragment. Push the tested commit to
both mirrors. The shared host's web-platform and recovery runbooks govern
the production steps. Use only with the maintainer's deployment approval.

1. Fast-forward the clean Ubuntu checkout to the verified main commit.
   Confirm the full SHA against both mirrors and review the exact
   `deploy/Caddyfile` at that SHA. Stage the reviewed file as root at
   `/root/web-reviewed/cfromthegroundup.com-$sha/Caddyfile` under a root-owned
   directory. Never take privileged configuration from build output.
2. As root, with `sha` set to the verified 40-character commit, run

   ```sh
   /usr/local/sbin/web-release build cfromthegroundup.com "$sha"
   /usr/local/sbin/with-deploy-lock /usr/local/sbin/web-release activate cfromthegroundup.com "$sha"
   ```

   Stop on any failure. The first command runs the build as `web-build` in
   an isolated git archive using Node 26.13.1 and pnpm 12.18.0. Its entry
   point is `bash deploy/build-static SHA /absolute/new/release`. The result
   contains only `REVISION` and `build/`, with the identical revision plus
   newline in `build/version.txt`. The shared tooling promotes and verifies
   the candidate before activation. Activation switches the current link,
   applies the reviewed Caddy site through the host helper and checks the
   live files. Fix failures forward with a reviewed commit.

## Checks

Check the revision and real content through HTTPS, then confirm both missing
pages and retired endpoints return 404.

```sh
base=https://cfromthegroundup.com
test "$(curl -fsS "$base/version.txt")" = "$sha"
curl -fsS "$base/lessons/01-hello-world" | grep -F 'Hello, World!' >/dev/null
curl -fsSI "$base/lessons/31-makefiles/files/Makefile"
curl -fsSI "$base/downloads/c-from-the-ground-up.zip"
for path in missing-page account api/account api/progress healthz; do
    test "$(curl -sS -o /dev/null -w '%{http_code}' "$base/$path")" = 404 || exit 1
done
```

The Makefile must be plain text, the archive a ZIP, and version.txt must
revalidate. Verify search, lesson progress after reload, the www redirect
with its path and query, and the shared backup and restore inventory for the
static release. Only `build/` is public. No runtime secrets, service,
application port, migration or database is required.
