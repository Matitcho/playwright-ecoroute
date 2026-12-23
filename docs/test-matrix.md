# Test Case Matrix

| ID | Title | Module | Priority | Spec file |
| --- | --- | --- | --- | --- |
| TC-01 | Valid login leaves the login page | Authentication and session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-02 | Wrong credentials show an error | Authentication and session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-03 | Empty submit is rejected | Authentication and session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-04 | Missing password is rejected | Authentication and session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-05 | Password field masks its input | Authentication and session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-06 | Logout clears the session | Authentication and session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-07 | Welcome page requires login when signed out | Authentication and session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-33 | Login form fits a mobile screen | Mobile viewport signed out | Medium | `tests/e2e/profile-or-settings/mobile.spec.ts` |
| TC-34 | Shows the product name and tagline | Welcome page | Medium | `tests/e2e/onboarding/welcome.spec.ts` |
| TC-35 | Explains the four process steps | Welcome page | Low | `tests/e2e/onboarding/welcome.spec.ts` |
| TC-36 | Get Started leaves the welcome page | Welcome page | High | `tests/e2e/onboarding/welcome.spec.ts` |
| TC-37 | Get Started is reachable on a mobile screen | Welcome page | Medium | `tests/e2e/onboarding/welcome.spec.ts` |
| TC-38 | Get Started is visible on desktop | Welcome page | Low | `tests/e2e/onboarding/welcome.spec.ts` |
| TC-39 | Lists all 17 predefined areas | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-40 | With nothing selected keeps Continue disabled | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-41 | Selecting an area updates the counter and enables Continue | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-42 | Unchecking the only area disables Continue | Collection area selection | Medium | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-43 | Select All checks every area | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-44 | Clear removes all selections | Collection area selection | Medium | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-45 | Search filters the area list | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-46 | Search ignores letter case | Collection area selection | Low | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-47 | Search with no match shows no areas | Collection area selection | Medium | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-48 | Selection survives searching | Collection area selection | Medium | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-49 | Destination is SRP Dumpsite and can be changed | Collection area selection | Medium | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-50 | Map legend explains the markers | Collection area selection | Low | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-51 | Map offers zoom controls | Collection area selection | Low | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-52 | Continue sends the selected areas | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-53 | Setup page stays available after reload | Collection area selection | Medium | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-54 | Logout leaves the setup page | Collection area selection | High | `tests/e2e/routes/collection-areas.spec.ts` |
| TC-55 | Sign up link opens the signup page | Login page options | Medium | `tests/e2e/auth/login-options.spec.ts` |
| TC-56 | Forgot password link opens the reset page | Login page options | Medium | `tests/e2e/auth/login-options.spec.ts` |
| TC-57 | Remember me can be ticked | Login page options | Low | `tests/e2e/auth/login-options.spec.ts` |
| TC-58 | Server error 500 keeps the user on login | Login API failure | High | `tests/e2e/auth/login-errors.spec.ts` |
