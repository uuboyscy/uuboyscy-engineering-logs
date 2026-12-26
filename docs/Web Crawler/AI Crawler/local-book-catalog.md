---
title: Build a Local Book Catalog Client
sidebar_position: 2
slug: /web-crawler/ai-crawler/local-book-catalog
description: View a browser request and build a Python client for a small local API.
---

**Goal:** See how a button loads data, then use Python to read the same data. You only need Python 3.9 or newer and a browser. This example runs on your computer and uses two made-up books.

## 1. Start the demo

Save [lab_server.py](/examples/ai-crawler/lab_server.py) and [lab_client.py](/examples/ai-crawler/lab_client.py) in the same folder. Open a terminal in that folder. Run:

```bash
python3 lab_server.py
```

Keep this terminal open. Visit `http://127.0.0.1:8765`. The address `127.0.0.1` means your own computer. If the port is already in use, stop the other local demo before starting this one.

## 2. See what the browser asks for

Open **Developer Tools → Network**, select **Fetch/XHR**, then click **Load books** on the demo page. Select the `books` request. The [Chrome Network guide](https://developer.chrome.com/docs/devtools/network/reference/) shows these controls.

- **Request:** `GET /api/books`. `GET` asks for data.
- **Status:** `200`. The request worked.
- **Response:** a JSON object with a `books` list. Each book has an `id` and a `title`.

This is a documented path from `lab_server.py`. No sign-in, cookies, or browser automation is needed.

## 3. Read the data in Python

In a second terminal in the same folder, run:

```bash
python3 lab_client.py
```

You should see:

```text
1: Data Pipelines 101
2: Python for Data Work
```

The client uses `urlopen` to send a request. It uses `json.load` to read the response as Python data. It then checks the fields and prints the two books. Stop the server with `Ctrl+C` when you finish.

## 4. Try the AI part

Reverse API Engineer uses browser activity as input to draft a client. Here you can try the idea with a short prompt, using only the documented request and made-up data. You can skip this step and still run the lab.

```text
Write a short Python example for my local demo.
Use only GET http://127.0.0.1:8765/api/books and the Python standard library.
The response looks like {"books": [{"id": 1, "title": "Data Pipelines 101"}]}.
Print each ID and title. Set a timeout. Do not use credentials or other URLs.
```

Check that the draft uses the right URL and fields before running it. Compare the output with the two rows above.

**Optional: compare with Reverse API Engineer.** Its [v0.19.0 guide](https://github.com/kalil0321/reverse-api-engineer/tree/v0.19.0#install) lists a manual mode that uses Playwright. If you already have the tool and a model set up, use manual mode on this local demo only. You click **Load books** yourself in a fresh test browser. Review the draft client: it should only read `/api/books`, use no credentials, and print the same two rows. Do not run a draft that does more. This optional model run was not part of the lab tests.

Next, [test what happens when the response changes](./validate-results.md).
