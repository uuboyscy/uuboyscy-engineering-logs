---
sidebar_position: 7
sidebar_label: "Read"
description: Use pandas.read_csv() and pandas.read_json() to read files into a DataFrame for analysis in Python.
---

# Read CSV and JSON Files with Pandas

Use pandas.read_csv() for delimited text and pandas.read_json() for JSON data. Both functions can load records into a DataFrame.

## Read CSV

If you followed [Save as CSV](06_Load.md#save-as-csv), use the same `test_pandas.csv`. If you start here, save these three lines as `test_pandas.csv` in your working directory.

```csv
Name,Age,Height
Ted,24,177
Judy,27,183
```

Run this code in the same directory. By default, `read_csv()` uses the first line as the column names.

```python
import pandas as pd

df = pd.read_csv("test_pandas.csv")
print(df.shape)
print(df.to_string(index=False))
```

You should get **2 rows and 3 columns**. Both Ted and Judy are in the table.

```text
(2, 3)
Name  Age  Height
 Ted   24     177
Judy   27     183
```

### Read a CSV without a header

For this optional exercise, use `test_pandas_no_header.csv` from the [previous lesson](06_Load.md#optional-exercise-without-a-header) or save these two lines in a separate file with that name.

```csv
Ted,24,177
Judy,27,183
```

The first line is now Ted's data. Use `header=None` to keep that row and `names` to set the column names.

```python
import pandas as pd

df = pd.read_csv(
    "test_pandas_no_header.csv",
    header=None,
    names=["Name", "Age", "Height"],
)
print(df.shape)
print(df.to_string(index=False))
```

You should see the same table. If you only see Judy, check whether pandas used Ted's data as the header.

## Read JSON

![Untitled](Read/Untitled%201.png)

![Untitled](Read/Untitled%202.png)
