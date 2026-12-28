---
sidebar_position: 9
sidebar_label: "Category"
---

# Group and Sort Data with Pandas

Use groupby() to count rows or sum values for each group, then sort the results with sort_values(). Compare the operations with SQL GROUP BY.

## Load DataFrame

![Untitled](Category/Untitled.png)

## groupby()

`SELECT portno, COUNT(1) FROM table GROUP BY portno`

![Untitled](Category/Untitled%201.png)

`SELECT portno, SUM(security_rank), … FROM table GROUP BY portno`

![Untitled](Category/Untitled%202.png)

`SELECT portno, SUM(nbr_shares) FROM table GROUP BY portno`

![Untitled](Category/Untitled%203.png)

![Untitled](Category/Untitled%204.png)

![Untitled](Category/Untitled%205.png)

![Untitled](Category/Untitled%206.png)

![Untitled](Category/Untitled%207.png)

![Untitled](Category/Untitled%208.png)

## sort_values()

![Untitled](Category/Untitled%209.png)