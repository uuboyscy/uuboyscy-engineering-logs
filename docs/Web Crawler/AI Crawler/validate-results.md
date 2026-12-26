---
title: Check the Response Before You Use It
sidebar_position: 3
slug: /web-crawler/ai-crawler/validate-results
description: Catch missing fields and bad values with small tests for a local crawler example.
---

**Goal:** Catch bad data before you save or use it. Start with the [local book catalog](./local-book-catalog.md).

## A successful request can still return bad data

A `200` status tells you that the HTTP request worked. It does not tell you that the data has the fields you need. For our example, we expect:

- `books` is a list.
- Each `id` is an integer, not `true` or `false`.
- Each `title` is text and is not blank.

These rules are the **response contract**. `parse_books` in `lab_client.py` checks them. If a rule fails, it raises a `ValueError` instead of guessing a value. The HTTP request also has a timeout, so the program does not wait forever.

## Run the tests

Save [test_lab.py](/examples/ai-crawler/test_lab.py) next to the other two files. Run this in the same folder:

```bash
python3 -B -m unittest -v
```

The tests start and stop their own local server. You do not need to run `lab_server.py` first. Look for `Ran 7 tests` and `OK`. The tests cover a normal response, a missing title, a wrong field type, a wrong response shape, and more.

Try this small change: remove `title` from the first book in `lab_server.py` and run the tests again. The request still works, but the client cannot use the row. Restore `title` and confirm that the tests pass again.

## Before you reuse an AI draft

1. Check that it calls only the endpoint you approved.
2. Keep the example response and the expected fields in a test. Re-run it after a change.
3. If the request fails or the data changes, show an error. Do not silently fill in missing data.
4. Keep real browser logs out of commits and prompts. Even a sanitized HAR can still contain private data in a URL or a response body. The [Chrome Network guide](https://developer.chrome.com/docs/devtools/network/reference/) explains the difference between sanitized and sensitive exports.

This is a starting point for a small client, not a general-purpose crawler. Keep the example local. For another source, use its approved API and follow its access rules and request limits.
