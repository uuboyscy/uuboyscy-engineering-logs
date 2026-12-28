---
sidebar_position: 18
sidebar_label: "PyMySQL"
---

# Connect Python to MySQL with PyMySQL

Open a MySQL connection in Python with PyMySQL and execute SQL statements to insert, select and update records.

## Preset

### Install package

```bash
pip install pymysql
```

### PyMySQL

| Python | Purpose |
| --- | --- |
| `conn = pymysql.connect(…)` | Open a MySQL connection. |
| `cursor = conn.cursor()` | Create a cursor for this connection. |
| `cursor.execute(s)` | Run SQL statement `s`. |
| `cursor.executemany(s, params)` | Run `s` for each set of parameters. |
| `cursor.fetchone()` | Fetch the next row. |
| `cursor.fetchmany(n)` | Fetch up to `n` more rows. |
| `cursor.fetchall()` | Fetch all remaining rows. |
| `cursor.close()` | Close the cursor. |
| `conn.close()` | Close the connection. |

![PyMySQL example](PyMySQL/Untitled.png)

## Sample code

### Connect to DB

[basic_python_course/part15_dbConnection/00_connectToDB.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/00_connectToDB.ipynb)

### Execute SQL

#### INSERT

[basic_python_course/part15_dbConnection/01_executeSQL_INSERT.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/01_executeSQL_INSERT.ipynb)

#### SELECT

[basic_python_course/part15_dbConnection/02_executeSQL_SELECT.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/02_executeSQL_SELECT.ipynb)

#### UPDATE

[basic_python_course/part15_dbConnection/03_executeSQL_UPDATE.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/03_executeSQL_UPDATE.ipynb)

#### DELETE

[basic_python_course/part15_dbConnection/04_executeSQL_DELETE.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/04_executeSQL_DELETE.ipynb)

#### execute_many()

[basic_python_course/part15_dbConnection/05_executeSQLSimpleExample.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/05_executeSQLSimpleExample.ipynb)

### Try … catch

[basic_python_course/part15_dbConnection/06_executeSQLSimpleExampleWithTryExcept.ipynb at master · uuboyscy/basic_python_course](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/06_executeSQLSimpleExampleWithTryExcept.ipynb)
