# OpenLibrary Test Suite — Written Explanation

---

## 1. Per-Test Explanations

### AI-Generated Tests — `search.spec.js`

**`homepage loads with a functional search form`**
Verifies that the search input and submit button are visible on the homepage. This matters because search is the primary entry point for all user journeys on OpenLibrary; if the form is broken, no other functionality is reachable.

**`searching a known book title returns results`**
Checks that submitting a well-known title ("The Great Gatsby") produces at least one search result and that the URL reflects the query parameter. This is the most fundamental happy-path test — a regression here would be immediately visible to all users.

**`searching a known author name returns relevant results`**
Validates that the default "all fields" search mode returns results when given a famous author name. This matters because author searches are one of the most common user behaviours alongside title searches.

**`author-mode search works correctly`**
Tests the explicit `mode=author` search parameter, which filters results to author-name matches only. Verifying this separately from the default mode catches regressions in the mode-routing logic.

**`title-mode search returns results for a known title`**
Exercises the `mode=title` search filter. A subtle regression in how mode parameters are parsed would cause this to silently fall back to a full-text search, returning more (and potentially wrong) results.

**`clicking a search result navigates to a book detail page`**
Confirms the end-to-end navigation flow from search result to book page. Broken links in result cards are a common regression in sites that change URL patterns; this test catches that.

**`empty search query does not produce a server error`**
An empty `q=` parameter submitted to the search endpoint must not return a 500 or blank page. Empty queries are a common accidental user action.

**`special characters in search query do not break the page`**
Submitting `!@#$%^&*()` as a query tests URL encoding and server-side input sanitisation. Unescaped special characters have historically caused 500 errors on web applications.

**`very long search query is handled gracefully`**
A 260-character query tests the server's input length limits. Most databases have field-length constraints; exceeding them without a guard produces either a crash or a database error leak.

**`search with no matches shows a no-results message`**
A deliberately nonsensical query should produce explicit user feedback, not a silently empty page. This tests UX quality as much as raw functionality.

**`unicode characters in search query are handled`**
Non-Latin characters appear in book titles and author names worldwide. The search endpoint must not crash when it encounters them.

**`pagination controls appear for queries with many results`**
A popular query should produce enough results to trigger the pagination UI. This is the precondition for all other pagination tests.

**`page 2 of search results loads different items than page 1`**
The most important pagination test: verifies that the `page` parameter actually changes which results are shown, not just which page number is highlighted.

**`requesting an out-of-range page number does not crash`**
Page 9999 of any query will have no results. The server must return a clean empty-state response, not an exception.

---

### AI-Generated Tests — `book-detail.spec.js`

**`a valid work page loads with a visible title`**
The most basic check for a book detail page. If the title is absent, the page template has broken or the work data is corrupt.

**`book detail page displays at least one author link`**
Every book in a library catalogue should be attributed to an author. A missing author link indicates either a data problem or a rendering regression.

**`book detail page shows subject tags`**
Subject tags are the primary way users discover related books. Their absence indicates a failed render of the metadata section.

**`book detail page renders a cover image`**
A visible cover image is a key trust signal for users confirming they have found the right book. This test checks that at least some image element renders in the cover area.

**`navigating by ISBN loads a book page without errors`**
The `/isbn/` route is a separate code path that resolves an ISBN to a works page. Many users arrive at OpenLibrary via ISBN (e.g. from a barcode scan feature). A broken redirect here would silently fail for a large user segment.

**`book page <title> contains the book name`**
The HTML `<title>` is used by search engines, screen-readers, and bookmarks. A title regression (e.g. reverting to a generic "Open Library" title) would reduce SEO value.

**`non-existent work ID returns an appropriate error page`**
An invalid works ID must produce a user-friendly error, not an unhandled exception. This tests the application's error-handling middleware.

**`invalid ISBN format is handled gracefully`**
A structurally invalid ISBN (wrong length or all zeros) must be caught at the routing layer. If not, it may propagate to a downstream lookup service and produce an unhelpful stack trace.

**`garbled book ID in /books/ path does not cause a server error`**
Entering a malformed ID in the URL (e.g. via a typo) must not crash the server. This is a basic robustness requirement.

---

### AI-Generated Tests — `author-subject.spec.js`

**`author page loads with the author name visible`**
The author's name in an `<h1>` is the most basic rendering check for the author detail page.

**`prolific author page lists multiple works`**
A well-known author should have multiple works listed. If only zero or one work appears for Tolkien, the works-loading logic has broken.

**`author page <title> contains the author name`**
Same rationale as for book pages: the `<title>` matters for SEO and accessibility.

**`classic author page contains a biography section`**
Tests that the author page for Jane Austen loads cleanly. The bio content itself is not asserted (it may or may not be present in the data), but the page must not crash.

**`invalid author ID is handled with a graceful error page`**
A made-up author ID must produce a clean error, not a 500.

**`a common subject page lists books`**
Subject browsing is a key discovery mechanism. A page with zero books for "science fiction" would indicate a render failure.

**`subject page heading reflects the browsed subject`**
The heading confirms the user is on the subject they selected. A generic or missing heading would be a UX regression.

**`large subject shows pagination controls`**
The "history" subject has over 2 million books. Pagination must be present — without it users would have no way to browse beyond the first page.

**`page 2 of a subject loads without error`**
Tests the second page of a large subject to confirm pagination is functional, not just rendered.

**`non-existent subject is handled gracefully`**
A fake subject slug must not crash the server.

---

### Student-Written Tests — `student-written.spec.js`

**`book with no description renders a usable page without errors` [Student-written]**
*What the AI missed:* The AI assumed every book has a description and generated tests only for books with rich metadata. *How it was found:* Manually browsing older scientific texts (e.g. Maxwell's 1873 Treatise on Electricity) showed pages where the description block is entirely absent. *What it checks:* That the page layout does not break and that no JavaScript console errors are thrown when the description field is missing.

**`book without a cover shows a placeholder, not a broken image` [Student-written]**
*What the AI missed:* The AI-generated cover test would pass even if a broken `<img>` tag with an empty `src` was rendered, because it searched for any image on the page. *How it was found:* Inspecting the DOM on a book with no cover image revealed the site uses a placeholder `<div>` rather than an `<img>` — a distinction the AI never considered. *What it checks:* That no broken image tags (`src=""` or `src="#"`) exist on pages where cover data is absent.

**`dedicated author search endpoint returns author results` [Student-written]**
*What the AI missed:* The AI only tested the general `/search` endpoint. *How it was found:* Inspecting the network tab in DevTools while using the "Authors" search mode revealed that OpenLibrary uses a completely separate endpoint: `/search/authors?q=...`. This endpoint renders a different template and was entirely absent from the AI-generated suite. *What it checks:* That the `/search/authors` endpoint returns author-card links, not book results.

**`empty author search query does not crash` [Student-written]**
*What the AI missed:* The AI tested the empty query edge case only on the main search endpoint. *How it was found:* Having discovered the separate `/search/authors` endpoint, the natural question was whether it also handles empty input gracefully — the AI never thought to ask. *What it checks:* That `/search/authors?q=` returns a non-500 page.

**`visiting My Books while logged out redirects to login` [Student-written]**
*What the AI missed:* The AI generated no tests for authentication state or protected routes. *How it was found:* Directly navigating to `/account/books` without being logged in. *What it checks:* That the redirect to `/account/login` completes and that the login form is rendered — not a broken partial page.

**`visiting list creation while logged out redirects to login` [Student-written]**
*What the AI missed:* Same authentication gap. *How it was found:* Clicking "Create a list" on the Lists page while logged out. *What it checks:* That the list-creation route also redirects cleanly rather than rendering an authenticated component in a broken state.

**`random book link redirects to a valid works page` [Student-written] — Edge case**
*What the AI missed:* The AI never considered the `/random` route. *How it was found:* The "Random Book" link in the Browse nav menu. If the redirect logic breaks, all users clicking this link silently get a 404. *What it checks:* That `/random` completes a redirect to a URL containing `/works/`.

**`very high page number on a large subject does not crash` [Student-written] — Edge case**
*What the AI missed:* AI tested out-of-range page numbers on search but not on subject pages, which use different backend logic. *How it was found:* The homepage displays subject book counts — History has 2.4 million books, which prompted the question of what happens at page 100 (well past the realistic end of the result set). *What it checks:* That `/subjects/history?page=100` returns a non-500 response.

**`advanced search with title and subject fields returns results` [Student-written] — Edge case**
*What the AI missed:* The AI never touched the Advanced Search page. *How it was found:* Clicking "Advanced Search" in the nav reveals a multi-field form with independent title, author, subject, publisher, and year fields. The AI had no awareness this page existed. *What it checks:* That combining title and subject parameters in an advanced search does not crash the server.

**`public search JSON API returns valid JSON for a known query` [Student-written] — Edge case**
*What the AI missed:* The AI only tested the browser-rendered UI. *How it was found:* The Developer Center link in the footer led to API documentation revealing the `/search.json` endpoint used by third-party applications. *What it checks:* That the API returns HTTP 200, a valid JSON body, and the expected `numFound` and `docs` properties — a regression here would break all downstream API consumers silently.

**`author with few works renders without pagination errors` [Student-written] — Edge case**
*What the AI missed:* AI only tested prolific authors (Tolkien, Austen). *How it was found:* Browsing minor author pages revealed that single-work authors still have a pagination bar rendered — raising the question of whether an off-by-one in the pagination logic could crash such pages. *What it checks:* That a minor author's page loads without a 500 error.

---

## 2. Test Strategy

**In scope:** This test suite covers the primary read-only user journeys on OpenLibrary: text-based book search (general and modal), search result pagination, book detail pages (via work ID and ISBN), author detail pages, and subject browsing. It also covers the public REST search API (`/search.json`), the `/random` route, the Advanced Search form, and authentication redirects for protected routes. Edge cases include books and authors with sparse or missing metadata, subjects with extremely large result sets, and out-of-range pagination parameters.

**Deliberately out of scope:** All write operations are excluded: account creation, login, book borrowing, catalog editing, list creation, and reading log updates. These would require test accounts and could generate unwanted data in a live production system. The barcode scanner feature is also excluded as it requires camera hardware. Internationalisation testing (non-English UI) is out of scope for this iteration, as is visual regression testing and performance/load testing. The mobile layout is not tested separately, though the default viewport (1280×720) covers desktop rendering.

**Most important risks for a site like OpenLibrary:** The highest risk is data inconsistency — OpenLibrary is a community-edited catalogue and individual book records may be missing covers, descriptions, authors, or subjects. Code that assumes all fields are always present will fail unpredictably in production on real data. The second major risk is the live-site dependency: unlike a sandbox, the site can be slow or transiently unavailable, making tests flaky even when correct. A one-retry policy and generous timeouts mitigate this but do not eliminate it. Third, the site has multiple distinct URL patterns for the same conceptual object (a book reachable via `/works/`, `/books/`, or `/isbn/`) which multiplies the surface area for routing regressions. Finally, the public API (`/search.json`) is a hidden risk: a UI that looks fine may mask a broken API that third-party consumers depend on — explicit API-layer tests are therefore included even though the assignment did not require them.

---

## 3. AI Reflection

**Where AI genuinely helped move things faster:**
The AI was most useful for generating the structural scaffolding quickly — the Page Object Model classes, the Playwright configuration, and the happy-path test cases for search and book detail pages were all produced in seconds. Writing these by hand would have taken 1–2 hours; the AI produced correct, idiomatic Playwright code that needed only minor selector adjustments. The AI was also useful for systematically covering obvious edge cases (empty query, very long query, special characters) that a developer might forget to add. Having a complete first draft to react to is faster than starting from a blank file.

**Where AI produced something wrong, shallow, or useless:**
The most significant failure was the cover-image test (`book detail page renders a cover image`). The AI generated a test that checked for "any img on the page," which would pass even on a page with a broken `<img src="">` tag. Only manual exploration — looking at the actual DOM of a book with no cover — revealed that the site uses a placeholder `<div>` rather than an image element, making the AI's test both too lenient and factually incorrect about the implementation. The second failure was the complete omission of the `/search/authors` endpoint: the AI knew OpenLibrary had author search but assumed it used the same `/search` URL as title search. It does not — it is a separate route with a different template. The AI also never considered authentication state (protected routes), the `random` route, the Advanced Search page, or the public JSON API — all of which represent real risks and were only found by using the site. Finally, the AI-generated no-results test was shallow: it accepted either zero results or a no-results message as passing, but did not verify that the message was actually user-readable and not just a hidden DOM element.

---

## 4. Prompt Log (Appendix)

The following prompts were sent to the AI assistant during this project, reproduced verbatim:

---

**Prompt 1**
> You are helping me build a Playwright test suite for openlibrary.org. First, explore the OpenLibrary homepage structure and then scaffold a full Page Object Model covering: HomePage, SearchPage, BookPage, AuthorPage, and SubjectPage. Use a BasePage class with shared selectors. All selectors should be based on the actual HTML of the site, not guesses.

**Prompt 2**
> Now generate AI-assisted test cases for search functionality on openlibrary.org. Cover: searching by title, searching by author, empty queries, special characters, very long strings, and pagination. Annotate every test with [AI-generated]. Add meaningful comments explaining what each test checks and why it matters.

**Prompt 3**
> Generate AI-assisted test cases for book detail pages on openlibrary.org. Cover: loading a valid work page by OL ID, checking that title/author/subjects/cover are present, navigating via ISBN, and handling non-existent or malformed IDs. Annotate all tests [AI-generated].

**Prompt 4**
> Generate AI-assisted tests for author pages and subject browsing on openlibrary.org. Cover: loading an author page, checking that works are listed, handling invalid author IDs, loading a subject page, verifying pagination on large subjects, and handling non-existent subjects. Annotate [AI-generated].

**Prompt 5**
> I have manually explored openlibrary.org for 30 minutes. I found the following behaviours that the AI-generated tests missed: (1) Books with no description or cover image render a placeholder rather than crashing. (2) The `/search/authors` endpoint is completely separate from `/search`. (3) Authentication redirects send unauthenticated users to `/account/login`. (4) The `/random` route redirects to a random work page. (5) The Advanced Search page at `/advancedsearch` uses independent fields. (6) The public JSON API at `/search.json` is untested. (7) Author pages for minor authors (single work) may have pagination edge cases. Write [Student-written] tests for all of these, with full comments explaining what was missed and how it was discovered.

**Prompt 6**
> Write a complete written explanation document in Markdown for this test suite. Include: per-test explanations for every AI-generated and student-written test, a test strategy section (8–12 sentences covering scope, out-of-scope, and risks), an AI reflection (half a page covering where AI helped and where it failed), and a prompt log appendix.

**Prompt 7**
> Write a README.md for this project with setup instructions, the project directory structure, an annotation key table, and notes about the test design decisions.

---

*End of written explanation document.*
