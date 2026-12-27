---
sidebar_position: 12
sidebar_label: "Typing"
---

# Specify Column Types When Reading Data with Pandas

Specify column types when importing a CSV to preserve leading zeros in IDs. Convert date strings with pandas.to_datetime().

## Create sample CSV

dtype_sample.csv

```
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

![Untitled](Typing/Untitled%204.png)

### np.where()

![Untitled](Typing/Untitled%205.png)

![Untitled](Typing/Untitled%206.png)

### pd.to_datetime()

![Untitled](Typing/Untitled%207.png)

#### Datetime format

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