---
sidebar_position: 5
sidebar_label: "Convert Text to DataFrame"
---

# Convert Text Files to a Pandas DataFrame

Read a collection of text files, extract fields into columns and save the resulting pandas DataFrame for later analysis.

## What to do

- From text
    
    ![Untitled](Convert%20Text%20to%20DataFrame/Untitled.png)
    
- To DataFrame
    
    ![Untitled](Convert%20Text%20to%20DataFrame/Untitled%201.png)
    

## Download text files

Copy following commands and paste on terminal in devcontainer

```bash
wget -O /tmp/course-datamining.zip https://github.com/uuboyscy/course-datamining/archive/refs/heads/master.zip
unzip /tmp/course-datamining.zip -d /tmp/
cp -r /tmp/course-datamining-master/module_06_Pandas_basis/res_gossiping ./
rm -rf /tmp/course-datamining*
```

## Create DataFrame

### Read text files

![Untitled](Convert%20Text%20to%20DataFrame/Untitled%202.png)

### Prepare columns

![Untitled](Convert%20Text%20to%20DataFrame/Untitled%203.png)

### Extract data we need

![Untitled](Convert%20Text%20to%20DataFrame/Untitled%204.png)

### Create DataFrame

![Untitled](Convert%20Text%20to%20DataFrame/Untitled%205.png)

## Save and load DataFrame

![Untitled](Convert%20Text%20to%20DataFrame/Untitled%206.png)