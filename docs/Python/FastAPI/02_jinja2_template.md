---
sidebar_position: 3
description: Use Jinja2Templates and TemplateResponse to pass data from a FastAPI route to an HTML template. Keep the page layout separate from request handling.
---

# Render Jinja2 Templates in FastAPI

Returning long HTML strings from route functions works for small tests, but it quickly becomes hard to read and maintain. Like Flask, FastAPI can use Jinja2 templates so Python routes focus on request handling while HTML stays in separate files.

If you installed `fastapi[standard]`, both `jinja2` and `python-multipart` are already included. If you installed bare `fastapi`, install them separately:

```bash
pip install jinja2 python-multipart
```

A simple template project can be organized like this:

```text
project/
|-- main.py
`-- templates/
    |-- hello_post.html
    `-- poker.html
```

## Render a template

```python
from fastapi import FastAPI, Form, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

app = FastAPI()
templates = Jinja2Templates(directory="templates")


@app.get("/hello_post2", response_class=HTMLResponse)
def hello_post2_form(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="hello_post.html",
        context={
            "username": None,
            "request_method": request.method,
        },
    )


@app.post("/hello_post2", response_class=HTMLResponse)
def hello_post2_submit(request: Request, username: str = Form("")):
    return templates.TemplateResponse(
        request=request,
        name="hello_post.html",
        context={
            "username": username,
            "request_method": request.method,
        },
    )
```

`Jinja2Templates(directory="templates")` points FastAPI to the `templates` folder. `templates.TemplateResponse(...)` looks for `hello_post.html` inside that folder and passes variables through `context`. Unlike Flask's `render_template`, FastAPI requires passing `request` explicitly into `TemplateResponse`.

## Use variables and conditionals

Create `templates/hello_post.html`:

```html
<html>
    <form action="/hello_post2" method="POST">
        <label>What is your name?</label>
        <br>
        <input type="textbox" name="username">
        <button type="submit">Submit</button>
    </form>

    {% if request_method == "POST" %}
    <div>
        Hello {{ username }} !
    </div>
    {% endif %}
</html>
```

Jinja uses `{{ ... }}` to print a value and `{% ... %}` to run template logic. In this example, the form is always displayed, but the greeting only appears after the route receives a `POST` request. Because both Flask and FastAPI use Jinja2, the HTML template itself is identical.

## Pass JSON-style data to a template

Templates are useful when a route sends structured data to the page. This route passes a small JSON-style dictionary into `poker.html`.

```python
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

app = FastAPI()
templates = Jinja2Templates(directory="templates")


@app.get("/poker", response_class=HTMLResponse)
def poker(request: Request):
    poker_data = {
        "title": "Poker Hands",
        "players": [
            {
                "name": "Alice",
                "chips": 1200,
                "cards": ["Spade_A", "Heart_10"],
                "is_dealer": True,
            },
            {
                "name": "Bob",
                "chips": 950,
                "cards": ["Club_K", "Diamond_7"],
                "is_dealer": False,
            },
            {
                "name": "Carol",
                "chips": 1500,
                "cards": ["Heart_Q", "Club_3"],
                "is_dealer": False,
            },
        ],
    }

    return templates.TemplateResponse(
        request=request,
        name="poker.html",
        context={"poker": poker_data},
    )
```

The data is written as a Python dictionary because FastAPI passes Python objects into Jinja templates. Its structure is the same kind of object you would usually see in JSON: strings, numbers, booleans, lists, and nested objects.

Create `templates/poker.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>poker</title>
</head>
<body>
    <h1>{{ poker.title }}</h1>

    {% for player in poker.players %}
    <section>
        <h2>
            {{ player.name }}
            {% if player.is_dealer %}
            <small>(Dealer)</small>
            {% endif %}
        </h2>
        <p>Chips: {{ player.chips }}</p>

        <table border="1">
            <tr>
                {% for card in player.cards %}
                <td width="100">
                    {{ card }}
                </td>
                {% endfor %}
            </tr>
        </table>
    </section>
    {% endfor %}
</body>
</html>
```

The outer loop walks through each player in `poker.players`, and the inner loop prints each card in `player.cards`. Dot syntax, such as `player.name`, reads values from each dictionary. This keeps the route simple: Python prepares the structured data, then Jinja decides how to display it.

If you already have JSON text from another source, convert it to a Python dictionary before passing it to the template:

```python
import json
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

app = FastAPI()
templates = Jinja2Templates(directory="templates")


@app.get("/poker", response_class=HTMLResponse)
def poker(request: Request):
    poker_json = """
    {
        "title": "Poker Hands",
        "players": [
            {
                "name": "Alice",
                "chips": 1200,
                "cards": ["Spade_A", "Heart_10"],
                "is_dealer": true
            },
            {
                "name": "Bob",
                "chips": 950,
                "cards": ["Club_K", "Diamond_7"],
                "is_dealer": false
            }
        ]
    }
    """
    poker_data = json.loads(poker_json)

    return templates.TemplateResponse(
        request=request,
        name="poker.html",
        context={"poker": poker_data},
    )
```

## Compare Flask vs FastAPI for Jinja2 templates

- **Flask**: `render_template("file.html", ...)` is built in, and `request` is available globally.
- **FastAPI**: Uses `Jinja2Templates(directory="templates")` (included in `fastapi[standard]`, or install `jinja2` separately for bare `fastapi`), and requires passing `request` explicitly to `templates.TemplateResponse(...)`.
- **HTML templates**: Both use Jinja2, so the template syntax (`{{ ... }}`, `{% ... %}`) is identical.
