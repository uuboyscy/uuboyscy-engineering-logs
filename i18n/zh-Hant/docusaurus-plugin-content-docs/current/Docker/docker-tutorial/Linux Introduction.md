---
sidebar_position: 5
sidebar_label: "Linux 簡介"
---

# Linux 發行版與檔案系統

認識 Linux 核心與發行版的關係，了解根目錄下的常用目錄，並學會用 `ls -l` 查看檔案權限。

## 認識 Linux

### 發展歷史

[Linux 歷史](https://zh.wikipedia.org/zh-tw/Linux%E5%8E%86%E5%8F%B2)

### 發行版

[Linux 發行版列表](https://zh.wikipedia.org/zh-tw/Linux%E5%8F%91%E8%A1%8C%E7%89%88%E5%88%97%E8%A1%A8)

## Linux 檔案系統

### 目錄結構

#### 樹狀結構與根目錄（/）

Linux 的檔案系統呈樹狀結構。根目錄 `/` 位於最上層，所有檔案和目錄都在它底下。

#### 系統目錄

| 目錄 | 用途 |
| --- | --- |
| `/bin` | 基本指令，如 `ls` 和 `cp`。 |
| `/etc` | 系統設定檔。 |
| `/home` | 一般使用者的家目錄，通常以使用者名稱命名。 |
| `/usr` | 應用程式及相關檔案。 |
| `/var` | 經常變動的資料，如日誌和郵件佇列。 |
| `/tmp` | 暫存檔，重新開機時可能會清除。 |
| `/lib` | 共用函式庫和核心模組。 |
| `/boot` | 開機需要的檔案，如核心與開機載入程式。 |
| `/dev` | 代表各種裝置的檔案。 |
| `/proc` | 提供系統與行程資訊的虛擬檔案系統。例如，`/proc/cpuinfo` 提供 CPU 資訊。 |

#### 家目錄（~）

家目錄是使用者存放個人檔案和設定的工作空間。一般使用者的家目錄通常是 `/home/username`，root 使用者的家目錄通常是 `/root`。

- 在終端機輸入 `cd ~` 或 `cd` 就能回到自己的家目錄。
- 其他使用者需要有相應的權限才能存取這個目錄。
- 修改 `.bashrc` 或 `.profile` 可以調整 Shell 環境。Vim 和 Git 的個人設定則分別存放在 `.vimrc` 和 `.gitconfig`。

系統管理員可以建立或刪除家目錄、調整權限和擁有者、備份或還原資料，也能設定磁碟配額，限制每位使用者能使用的空間。

### 檔案權限

```bash
root@89f59def9dc6:/# ls -lhrt
total 60K
drwxr-xr-x   2 root root 4.0K Jan 28 21:20 home
drwxr-xr-x   2 root root 4.0K Jan 28 21:20 boot
drwxr-xr-x   1 root root 4.0K Feb 11 00:00 var
drwxr-xr-x   1 root root 4.0K Feb 11 00:00 usr
drwxr-xr-x   2 root root 4.0K Feb 11 00:00 srv
drwxr-xr-x   2 root root 4.0K Feb 11 00:00 sbin
drwxr-xr-x   3 root root 4.0K Feb 11 00:00 run
drwxr-xr-x   2 root root 4.0K Feb 11 00:00 opt
drwxr-xr-x   2 root root 4.0K Feb 11 00:00 mnt
drwxr-xr-x   2 root root 4.0K Feb 11 00:00 media
drwxr-xr-x   1 root root 4.0K Feb 13 09:34 lib
drwxr-xr-x   1 root root 4.0K Feb 13 09:34 bin
drwxrwxrwt   1 root root 4.0K Feb 13 09:34 tmp
drwxr-xr-x   1 root root 4.0K Feb 28 08:24 etc
drwx------   1 root root 4.0K Feb 29 01:10 root
dr-xr-xr-x  12 root root    0 Mar  7 13:47 sys
dr-xr-xr-x 270 root root    0 Mar  7 13:47 proc
drwxr-xr-x   5 root root  360 Mar  7 13:47 dev
```

#### 權限與數值

- `r` 讀取（4）
- `w` 寫入（2）
- `x` 執行（1）

#### 擁有者、群組與其他使用者

| 符號表示法 | 八進位表示法 | 權限 |
| --- | --- | --- |
| `----------` | 0000 | 所有人都沒有權限 |
| `-rwx------` | 0700 | 只有擁有者可以讀取、寫入和執行 |
| `-rwxrwx---` | 0770 | 擁有者和群組成員可以讀取、寫入和執行 |
| `-rwxrwxrwx` | 0777 | 所有人都可以讀取、寫入和執行 |
| `---x--x--x` | 0111 | 所有人都只能執行 |
| `--w--w--w-` | 0222 | 所有人都只能寫入 |
| `--wx-wx-wx` | 0333 | 所有人都可以寫入和執行 |
| `-r--r--r--` | 0444 | 所有人都只能讀取 |
| `-r-xr-xr-x` | 0555 | 所有人都可以讀取和執行 |
| `-rw-rw-rw-` | 0666 | 所有人都可以讀取和寫入 |
| `-rwxr-----` | 0740 | 擁有者可以讀取、寫入和執行，群組成員只能讀取，其他人沒有權限 |

![ls -l 輸出欄位說明](@site/docs/Docker/docker-tutorial/Linux%20Introduction/Untitled.png)

1. 檔案類型。`d` 代表目錄，`-` 代表一般檔案。
2. 擁有者權限。
3. 群組權限。
4. 其他使用者權限。
5. 硬連結數量。
6. 擁有者。
7. 所屬群組。
8. 檔案大小。
9. 最後修改時間。
10. 檔案或目錄名稱。
