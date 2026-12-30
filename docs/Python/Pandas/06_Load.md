---
sidebar_position: 6
sidebar_label: "Load"
description: Write a pandas DataFrame to CSV with to_csv() or export JSON with to_json(). Compare the records, columns, index, split and table formats.
---

# Save a Pandas DataFrame as CSV or JSON

Use `to_csv()` and `to_json()` to write a pandas DataFrame to a file. The JSON orientation determines how rows and columns appear in the output.

## Create sample DataFrame

```python
import pandas as pd

columns = ["Name", "Age", "Height"]
data = [
    ["Ted", 24, 177],
    ["Judy", 27, 183],
]

df = pd.DataFrame(data=data, columns=columns)
```

![Untitled](Load/Untitled.png)

## Save as CSV

Save the two rows to `test_pandas.csv`. Keep the column names so pandas can read them back. Use `index=False` to leave out the row numbers.

```python
df.to_csv("test_pandas.csv", index=False, header=True)
```

Open the file in a text editor. The first line contains the column names. The next two lines contain the data.

```csv
Name,Age,Height
Ted,24,177
Judy,27,183
```

In [Read CSV](07_Read.md#read-csv), check that you get **2 rows and 3 columns** back.

If you see garbled text when you open a CSV in Excel on Windows, try adding `encoding="utf-8-sig"` to `to_csv()`.

### Optional exercise without a header

Use a different file name so you can still use `test_pandas.csv` in the next lesson.

```python
df.to_csv("test_pandas_no_header.csv", index=False, header=False)
```

This file starts with `Ted,24,177`. When you [read it back](07_Read.md#read-a-csv-without-a-header), supply the column names yourself.

## Save as JSON

- default
    
    ```python
    df.to_json('./test_pandas_default.json')
    ```
    
    ```json
    {"Name":{"0":"Ted","1":"Judy"},"Age":{"0":24,"1":27},"Height":{"0":177,"1":183}}
    ```
    

- columns
    
    ```python
    df.to_json('./test_pandas_columns.json', orient="columns")
    ```
    
    ```json
    {"Name":{"0":"Ted","1":"Judy"},"Age":{"0":24,"1":27},"Height":{"0":177,"1":183}}
    ```
    

- records
    
    ```python
    df.to_json('./test_pandas_records.json', orient="records")
    ```
    
    ```json
    [{"Name":"Ted","Age":24,"Height":177},{"Name":"Judy","Age":27,"Height":183}]
    ```
    

- index
    
    ```python
    df.to_json('./test_pandas_index.json', orient="index")
    ```
    
    ```json
    {"0":{"Name":"Ted","Age":24,"Height":177},"1":{"Name":"Judy","Age":27,"Height":183}}
    ```
    

- split
    
    ```python
    df.to_json('./test_pandas_split.json', orient="split")
    ```
    
    ```json
    {"columns":["Name","Age","Height"],"index":[0,1],"data":[["Ted",24,177],["Judy",27,183]]}
    ```
    

- table
    
    ```python
    df.to_json('./test_pandas_table.json', orient="table")
    ```
    
    ```json
    {"schema":{"fields":[{"name":"index","type":"integer"},{"name":"Name","type":"string"},{"name":"Age","type":"integer"},{"name":"Height","type":"integer"}],"primaryKey":["index"],"pandas_version":"1.4.0"},"data":[{"index":0,"Name":"Ted","Age":24,"Height":177},{"index":1,"Name":"Judy","Age":27,"Height":183}]}
    ```
