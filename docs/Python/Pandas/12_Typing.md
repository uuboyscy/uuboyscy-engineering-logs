---
sidebar_position: 12
sidebar_label: "Typing"
---

# Specify Column Types When Reading Data with Pandas

Specify column types when importing a CSV to preserve leading zeros in IDs. Convert date strings with `pd.to_datetime()`.

## Create sample CSV

Save these four rows and the header as `dtype_sample.csv` in your working directory.

```csv
Name,Experience,Age,Department,DepartmentID,CreatedDatetime,CreatedDatetimeTZ,Remote,OnBoard,Intern
John Doe,10,35,Engineering,001,2023-04-05T14:30,2023-04-05T14:30+08:00,true,V,0
Jane Smith,,29,Marketing,002,2023-02-28T08:15,2023-02-28T08:15+08:00,false,X,0
Emily Davis,2,27,Product,003,2023-03-15T12:45,2023-03-15T12:45+08:00,True,V,0
Mark Evans,5,30,Sales,004,2023-01-13T09:00,2023-01-13T09:00+08:00,FALSE,V,1
```

## Deal with CSV file

### Try to read CSV

![Untitled](Typing/Untitled.png)

### Define dtype

![Untitled](Typing/Untitled%201.png)

![Untitled](Typing/Untitled%202.png)

![Untitled](Typing/Untitled%203.png)

The next example shows what happens if you put `datetime64[ns]` in the `dtype` argument of `read_csv()`. To avoid this error, [convert the dates after reading the file](#pdto_datetime).

![TypeError when read_csv tries to use datetime64 as a column type](Typing/Untitled%204.png)

### np.where()

![Untitled](Typing/Untitled%205.png)

![Untitled](Typing/Untitled%206.png)

### pd.to_datetime()

[pandas 3.0](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html) removed the `date_parser` argument from `read_csv()`. Read the file first, then convert the dates with `pd.to_datetime()`.

Read `DepartmentID` as text so `001` keeps both zeros. Use `as_unit("ns")` to store both date columns in nanoseconds. Only `CreatedDatetimeTZ` includes the time zone offset `+08:00`.

```python
import pandas as pd

columns_dtypes = {
    "DepartmentID": str,
    "Experience": float,
    "Age": int,
    "Remote": bool,
    "Intern": bool,
}
df = pd.read_csv("dtype_sample.csv", dtype=columns_dtypes)

for column in ["CreatedDatetime", "CreatedDatetimeTZ"]:
    dates = pd.to_datetime(df[column], format="ISO8601", errors="coerce")
    df[column] = dates.dt.as_unit("ns")

print(df.shape)
print(df.loc[0, "DepartmentID"])
print(df.loc[0, "CreatedDatetime"])
print(df.loc[0, "CreatedDatetimeTZ"])
print(df["CreatedDatetime"].dtype)
print(df["CreatedDatetimeTZ"].dtype)
```

The output is the same in pandas 2.2.3 and 3.0.5.

```text
(4, 10)
001
2023-04-05 14:30:00
2023-04-05 14:30:00+08:00
datetime64[ns]
datetime64[ns, UTC+08:00]
```

Try changing the first `CreatedDatetime` value to `oops` and run the code again. With `errors="coerce"`, you should see `NaT` (a missing date) for that value. The time with `+08:00` stays the same.

#### Datetime format

Here are a few ways to write a date and time. For the last example, you can use `format="%Y/%m/%d %H:%M:%S"`.

```
2023-04-05T14:30
2023-04-05T14:30+08:00
2023-04-05 14:30:00
2023/04/05 14:30:00
```

## Try reading Excel

- Create an Excel file with datetime columns
- Read with pandas dtype
    
    ```python
    dtype = {
        "CreatedDatetime": "datetime64[ns]",
    }
    ```
