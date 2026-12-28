---
sidebar_position: 20
sidebar_label: "read_sql"
---

# Load SQL Results into Pandas with read_sql()

Create a MySQL connection with SQLAlchemy and PyMySQL, then use pandas.read_sql() to load query results into a DataFrame.

## Create connection

```python
from urllib.parse import quote_plus

import pandas as pd
from sqlalchemy import create_engine

username = quote_plus("root")
password = quote_plus("your_password")
server = "127.0.0.1:3306"
db_name = "testdb"

conn = create_engine(
    f"mysql+pymysql://{username}:{password}@{server}/{db_name}",
).connect()
```

## Load DataFrame via SQL

![Untitled](read_sql/Untitled.png)