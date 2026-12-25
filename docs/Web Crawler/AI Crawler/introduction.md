---
title: AI Crawler Basics
sidebar_position: 1
slug: /web-crawler/ai-crawler
description: Learn how browser requests, JSON, and AI-assisted client code fit together.
---

A browser can ask a server for data without loading a new page. For example, a book catalog can load a list when you click **Load books**. The browser sends a request. The server sends back data, often as **JSON**. The page then shows the result.

In this section, **AI Crawler** means using AI to help write data collection code. You still choose what to collect, check that you have permission, and test the result.

## Where Reverse API Engineer fits

[Reverse API Engineer](https://github.com/kalil0321/reverse-api-engineer) is the tool shown in the linked [Facebook Reel](https://www.facebook.com/reel/1671598874510652). According to the project, it can use browser network activity as input and ask a model to draft a client. A **client** is a program that sends requests and reads responses. The tool does not create an official API for the website.

A **HAR** (HTTP Archive) is a file that records browser requests and responses. Some Reverse API Engineer modes can save one; not every mode saves a HAR. The [v0.19.0 release](https://github.com/kalil0321/reverse-api-engineer/releases/tag/v0.19.0) also describes a local option for client generation from a saved capture. The source is [MIT-licensed](https://github.com/kalil0321/reverse-api-engineer/blob/v0.19.0/LICENSE). This does not make model use free. A model may need an account, a subscription, an API key, or a local runtime.

## Choose the simplest option first

- If the site has an official API, start with its docs or SDK.
- If the data is already in the HTML and collection is allowed, a small HTML parser may be enough.
- For a site **you own or have permission to test**, inspect one request to understand what the page does. AI can help turn a known request and example response into a draft. Review the code before running it.

Do not copy real cookies, access tokens, or personal data into an AI prompt. Browser access is not permission to collect data. If a site blocks access, stop and use its approved access method.

## Start here

1. [Build a local book catalog client](./local-book-catalog.md). See one request and read its response in Python.
2. [Check the response before you use it](./validate-results.md). Test the expected fields and catch bad data.

The lab uses synthetic data and the Python standard library. It shows the same request → client idea without needing an account, an AI key, or a live target. It does not run Reverse API Engineer itself.
