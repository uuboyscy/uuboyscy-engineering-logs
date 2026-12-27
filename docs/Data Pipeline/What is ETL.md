---
title: What is ETL? Extract, Transform and Load with a Sales Example
sidebar_label: What is ETL?
description: Follow three orders from a CSV file to a daily sales table. Learn how ETL extracts records, excludes cancelled orders, calculates totals and loads the result.
---

# What is ETL?

**ETL stands for Extract, Transform and Load.** A pipeline reads records from a source, applies rules such as filtering or aggregation, then writes the result to a destination such as a data warehouse.

## How do three orders become one sales figure?

Suppose a shop defines daily sales as the total value of paid orders for that day. Each row in its CSV represents one order and all amounts are in New Taiwan dollars.

| Order | Date | Status | Amount (NT$) |
| --- | --- | --- | ---: |
| A01 | 2026-05-01 | Paid | 300 |
| A02 | 2026-05-01 | Cancelled | 200 |
| A03 | 2026-05-01 | Paid | 150 |

1. **Extract** the three rows from the CSV. Other sources include databases, application logs, APIs and spreadsheets.
2. **Transform** the records by keeping paid orders and grouping by date. The two paid orders add up to **NT$450**. Summing all three would overstate sales by NT$200.
3. **Load** one row into a reporting table such as `daily_sales`. The row contains the date `2026-05-01` and the total `450`.

If you rerun the pipeline, replace the result for that date or update it by key. Appending a second row for the same date could double the total in a dashboard.

## How does ETL differ from ELT?

The difference is when the sales total is calculated. With **ETL**, the pipeline prepares the daily total before loading it into the warehouse. With **ELT**, it loads the three raw orders first, then uses SQL or dbt in the warehouse to calculate the total. Both approaches can produce the same NT$450 report.

The source can also be structured (database rows), semi-structured (JSON events) or unstructured (free-text order notes). Check for duplicate order IDs, missing amounts and inconsistent date formats before calculating sales.

## Where does ETL fit in a data pipeline?

A data pipeline can also schedule jobs, check data quality and deliver a BI report. In this example the report reads the table produced by ETL.

```mermaid
graph LR
    A[Orders CSV] -->|Extract| B[Order records]
    B -->|Transform| C[Daily totals]
    C -->|Load| D[Reporting table]
    D --> E[Sales dashboard]
```

## Which tools handle each step?

- **Extract** records with Python database connectors such as PyMySQL or an HTTP client such as Requests.
- **Transform** small datasets with pandas, distribute large batch jobs with Spark or process streams of events with Flink.
- **Load** a prepared file into a warehouse. Try [loading a CSV into BigQuery](../GCP/05_BigQuery/01_Create_Dataset_and_Load_Data.md).
- **Schedule and monitor** the steps with Airflow or Prefect. A single batch script can also run as a [Cloud Run Job](../GCP/09_Cloud_Run/03_Run_Cloud_Run_Jobs.md).

For more on the order of operations, see [Google Cloud’s comparison of ETL and ELT](https://cloud.google.com/learn/what-is-etl).
