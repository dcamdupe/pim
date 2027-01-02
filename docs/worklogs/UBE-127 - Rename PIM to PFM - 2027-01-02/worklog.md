# UBE-127: Rename PIM to PFM

## Linear issue

https://linear.app/uberconcept/issue/UBE-127/rename-pim-to-pfm

## Description

Rename the app from PIM to PFM (personal finance manager) in code and display names. AWS resource
names stay as they are, because changing them would recreate resources and lose data.

Acceptance criteria:

- No user-visible "PIM" remains.
- The solution builds in Release, and all test suites pass.
- The production deploy works, with no AWS resources recreated.

## Scope

| Area | Change |
| --- | --- |
| .NET | `Pim.*` namespaces, 3 csproj files, `Pim.sln`, `Pim.Api.http`, JWT issuer/audience in `appsettings.json` |
| CI | `dotnet.yml`, `functional-tests.yml`, `library-check.yml` |
| Terraform | Lambda `handler` only, plus comments and README text |
| FrontEnd | Page title, NavBar, `pim.*` localStorage keys, and the tests that use them |
| iOS | `PimApiClient`, display name, Face ID text, view titles, UserDefaults and Keychain keys |
| FileDownloader | `pim.ts`, `PimClient`, config fields |
| Other | `scripts/run_local.sh`, `.vscode`, `README.md`, `CLAUDE.md`, `docs/design` |

Not changed:

- Terraform `application = "pim"`, the state bucket and the state key.
- Past worklogs.
- iOS bundle ID `com.uberconcept.pim`: a new ID would install as a separate app.
- Domains, the Cognito prefix and the `pim://` callback scheme (optional in the issue).
- The GitHub repo name (optional in the issue).

## Findings

- **Lambda handler:** the issue wants the handler and assembly changed in the same deploy, but they
  ship separately. `terraform.yml` sets the handler and ignores code changes; `deploy.yml` updates
  only the code. The API will be down between the two runs, so run them back to back.
- **FileDownloader env vars:** `WestpacPimAccount`, `TmbankPimAccount` and `PimApiKey` are in the
  encrypted `.env.age`. Renaming them means re-encrypting it and redeploying to the Pi. The plan keeps
  these three names and renames only the code.
- **Repo rename:** the issue calls this safe because the OIDC trust uses immutable IDs. An earlier
  note records the `sub` claim as `repo:dcamdupe@<id>/pim@<id>:...`, which also contains the repo
  name. A rename would probably break AWS auth in CI until the trust policy is updated.
- **Sign-outs:** the new storage keys log the user out once on web and iOS, and reset saved filters.

## Plan

1. Rename the .NET projects, solution and namespaces, and update CI, scripts and `.vscode`.
2. Change the Lambda handler to `Pfm.Api`.
3. Rename the FrontEnd display names and storage keys, and update the unit and functional tests.
4. Rename the iOS client, display text and storage keys.
5. Rename the FileDownloader code, keeping its env var names.
6. Update the docs.
7. Search for leftover references, then build in Release and run all test suites.
8. After merge, check that `terraform plan` shows only an in-place Lambda update, then run the
   Terraform apply and `deploy.yml` back to back.

## Checklist

- [x] Retrieve issue details from Linear
- [x] Create branch `UBE-127/rename-pim-to-pfm` off `main`
- [x] Create worklog
- [x] Confirm plan
- [x] Rename .NET projects, solution and namespaces
- [x] Update CI workflows, scripts and `.vscode`
- [x] Update Lambda handler
- [x] Rename FrontEnd display names and storage keys
- [x] Update FrontEnd unit tests and functional tests
- [x] Rename iOS references
- [x] Rename FileDownloader code
- [x] Update docs
- [x] Check for leftover references
- [x] Release build, and all test suites pass
- [ ] iOS app builds
- [x] Commit and open PR (after approval)
- [ ] Production: check the Terraform plan, apply, deploy, and smoke test

## Session log

### Prompt 1

> start a worklog for UBE-127

### Response 1

Retrieved the issue from Linear, listed the existing PIM references, created branch
`UBE-127/rename-pim-to-pfm` off the latest `origin/main`, and created this worklog. Raised the
findings above. Waiting for confirmation of the plan before starting work.

### Prompt 2

> I can live with the downtime, make it a single step change. Leave the repo rename for now. Leave the FileDownloder env vars

### Response 2

Plan confirmed: one PR changes the handler and assembly together, with the short downtime accepted.
The repo rename and FileDownloader env vars are left alone. Started the rename.

Rename finished. The Release build has no warnings. Passing: 114 Api unit tests, 88 integration
tests, 280 FrontEnd unit tests and 41 Playwright tests, plus the FrontEnd build and lint.

- This machine has no valid ASP.NET HTTPS dev certificate, so the first Playwright run failed because
  the Api could not start. The passing run used the Api over HTTP on port 5037.
- The iOS app has not been built, because full Xcode is not active here. The Swift files passed a
  syntax check only, which does not catch type errors.
- The displayed name is now "PFM" everywhere (the NavBar and iOS titles previously said "Pim").

Commit and PR are waiting for approval.

### Prompt 3

> commit and raise the PR

### Response 3

Committed the rename, pushed the branch and opened the PR. The iOS build and the production deploy
are still to do.
