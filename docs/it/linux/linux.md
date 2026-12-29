# Linux

## Navigation and files

Move around, list and manipulate files/folders:

```sh
pwd                     # current folder
ls -la                  # detailed list, including hidden files
cd /path/to/folder
cp -r source/ dest/     # recursive copy
mv old new              # rename / move
rm -rf folder/          # recursive delete (careful)
find . -name "*.log"    # search by name
grep -rn "TODO" src/    # recursive text search, with line numbers
```

## Permissions and ownership

Permissions read as `rwx` for owner / group / other.

```sh
chmod 755 script.sh        # rwxr-xr-x
chmod +x script.sh         # make executable
chown thomas:thomas file   # change owner and group
sudo chown -R thomas:thomas folder/
```

## Package management (Debian/Ubuntu)

```sh
sudo apt update && sudo apt upgrade -y
sudo apt install build-essential cmake git -y
apt list --installed | grep cmake
sudo apt remove <package>
```

## Processes

View, filter and stop processes:

```sh
ps aux | grep my_process
top                     # live CPU/RAM view
htop                    # improved equivalent (needs installing)
kill -9 <PID>           # force stop
```

## Network

Show the network interfaces and their addresses:
```sh
ip address
```

List the open ports and the programs using them:
```sh
sudo ss -tulpn
```

Test network connectivity:
```sh
ping -c 4 8.8.8.8
curl -I https://example.com
```

`curl -I` only shows the HTTP headers received.

Transfer a file to a remote server:
```sh
scp file.txt user@server:/remote/path/
```

Open an SSH connection:
```sh
ssh user@server
ssh user@server -p 22
```

- `user`: username on the remote server.
- `server`: DNS name or IP address of the server.
- `-p`: option to specify the SSH port.
- `22`: remote SSH port, used by default.

The port can be omitted when it is the default port `22`:
```sh
ssh alice@192.168.1.10
```

To connect on another port:
```sh
ssh alice@192.168.1.10 -p 2222
```

## Disk and space

```sh
df -h                   # disk space per partition
du -sh folder/          # size of a folder
du -sh * | sort -rh     # sort by decreasing size in the current folder
```

## systemd services

Manage services running in the background (useful for a Docker service, an API, etc.):

```sh
sudo systemctl status docker
sudo systemctl start docker
sudo systemctl enable docker   # start automatically at boot
journalctl -u docker -f        # live logs of the service
```

## Environment variables

```sh
export MY_VAR="value"           # set for the current session
echo $MY_VAR
env | grep MY_VAR
```

For a persistent variable, add it to `~/.bashrc` (or `~/.profile`), then:

```sh
source ~/.bashrc
```

## Compression / archives

```sh
tar -czvf archive.tar.gz folder/      # create a gzip archive
tar -xzvf archive.tar.gz              # extract
zip -r archive.zip folder/
unzip archive.zip
```

## Use case: reproducible C++ build environment

For a CMake project (such as A056-Garmin), pinning the build tool versions on every machine avoids the "it compiles on my machine" problem:

```sh
# Install a clean C++ build toolchain on a fresh Ubuntu VM/server
sudo apt update
sudo apt install -y build-essential cmake ninja-build git

# Clean out-of-source build
cmake -B build -S . -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
```

## WSL (Windows Subsystem for Linux)

Handy for using a real Linux environment without leaving Windows.

```powershell
wsl --list --verbose        # installed distributions + WSL version
wsl --install -d Ubuntu     # install Ubuntu
wsl --shutdown               # stop all distributions
```

From WSL, the Windows disk is accessible under `/mnt/c/...`, and Docker Desktop can use the WSL2 backend directly (see the Docker page).
