---
sidebar_position: 15
sidebar_label: "groupby.cumcount (partition by row)"
---

# Number Rows Within Groups with Pandas cumcount()

GroupBy.cumcount() numbers rows from zero within each group in their current order. Sort the rows first to assign numbers by sales amount.

```python
data = {
    "date": ["2023-04-01", "2023-04-01", "2023-04-01", "2023-04-02", "2023-04-02", "2023-04-03", "2023-04-03"],
    "product": ["Apple", "Banana", "Apple", "Banana", "Banana", "Apple", "Banana"],
    "sales": [100, 200, 150, 100, 150, 200, 180]
}

df = pd.DataFrame(data)
```

![Untitled](Cumcount/Untitled.png)

![Untitled](Cumcount/Untitled%201.png)

- Question:
    
    Show the highest price of each product on each date. All fields should be kept in the result table.