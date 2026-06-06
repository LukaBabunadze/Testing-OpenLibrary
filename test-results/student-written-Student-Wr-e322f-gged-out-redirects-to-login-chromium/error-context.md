# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: student-written.spec.js >> Student-Written: Unauthenticated Access to Protected Pages >> visiting list creation while logged out redirects to login
- Location: tests/student-written.spec.js:175:3

# Error details

```
TimeoutError: page.goto: Timeout 20000ms exceeded.
Call log:
  - navigating to "https://openlibrary.org/list/create", waiting until "domcontentloaded"

```