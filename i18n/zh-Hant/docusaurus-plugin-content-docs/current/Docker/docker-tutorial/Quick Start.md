---
sidebar_position: 4
sidebar_label: "快速開始"
---

# Docker 快速開始

安裝 Docker 並確認版本，再用指令下載映像檔（image）並啟動第一個容器（container）。

## 安裝與檢查

### 安裝 Docker

[https://docs.docker.com/engine/install/](https://docs.docker.com/engine/install/)

### 確認版本

```bash
docker --version
```

![Docker 版本](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled.png)

### 查看本機映像檔

```bash
docker images
```

![本機映像檔清單](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%201.png)

如果本機還沒有映像檔，`docker images` 只會顯示欄位名稱。

## 快速開始

### 下載映像檔

- 開啟 [Docker Hub](https://hub.docker.com/)。

- 搜尋 `python`，找到標籤 `3.12-slim-bullseye`。

    ![Docker Hub 上的 Python 映像檔標籤](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%202.png)

- 下載映像檔。

    ```bash
    docker pull python:3.12-slim-bullseye
    ```

- 再次列出本機映像檔。

    ```bash
    docker images
    ```

    ![下載後的 Python 映像檔](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%203.png)

    清單中會多出一筆 `python` 映像檔，標籤是 `3.12-slim-bullseye`。


### 操作容器

- 查看執行中的容器。

    ```bash
    docker ps
    ```

    ![啟動前的容器清單](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%204.png)

    如果沒有容器在執行，`docker ps` 只會顯示欄位名稱。

- 啟動容器。

    ```bash
    docker run -it -d --name docker-tutorial python:3.12-slim-bullseye /bin/bash
    ```

    ![啟動 docker-tutorial 容器](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%205.png)

- 再次查看執行中的容器。

    ```bash
    docker ps
    ```

    ![執行中的 docker-tutorial 容器](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%206.png)

- 進入容器。

    ```bash
    docker exec -it docker-tutorial /bin/bash
    ```

    ![容器內的 Bash 提示字元](@site/docs/Docker/docker-tutorial/Quick%20Start/Untitled%207.png)

    終端機的提示字元會改變，表示你已進入容器的 Bash 環境。
