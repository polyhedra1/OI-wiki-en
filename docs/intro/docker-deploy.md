This page introduces how to deploy the **OI Wiki** environment using Docker.

???+ warning "Warning"
    The following steps must be executed under the `root` user or a user in the `docker` group.

## Pull the **OI Wiki** Image

```bash
# Run one of the following commands on the host
# Docker Hub mirror (official image registry)
docker pull 24oi/oi-wiki
# DaoCloud Hub mirror (domestic image registry)
docker pull daocloud.io/sirius/oi-wiki
# Tencent Hub mirror (domestic image registry)
docker pull ccr.ccs.tencentyun.com/oi-wiki/oi-wiki
```

## Build the Image Yourself

```bash
# Run the following command on the host
# Clone the Git repository
git clone https://github.com/OI-wiki/OI-wiki.git
cd OI-wiki/
# Build the image
docker build -t [name][:tag] . --build-arg [variable1]=[value1] [variable2]=[value2]...
```

-   (Mandatory) Set `[name]` to specify the image name, and (optional) set `[tag]` to specify the image tag (if set, the runtime image name will consist of both parts).
-   Environment variables can be set using the `--build-arg` parameter.

Available environment variables:

-   `WIKI_REPO` can be set to use a mirror site for the Wiki repository (defaults to GitHub if not set).
-   `PYPI_MIRROR` can be set to use a mirror site for the PyPI repository (defaults to the official PyPI if not set).
    -   For users in mainland China, it is recommended to use the TUNA mirror site `https://pypi.tuna.tsinghua.edu.cn/simple/`.
-   `LISTEN_IP` can be set to change the listening IP (defaults to `0.0.0.0`, which listens to accesses from all IPs).
-   `LISTEN_PORT` can be set to change the listening port (defaults to `8000`).

Example:

```bash
docker build -t OI_Wiki . --build-arg WIKI_REPO=https://hub.fastgit.xyz/OI-wiki/OI-wiki.git PYPI_MIRROR=https://pypi.tuna.tsinghua.edu.cn/simple/
# Build an image named OI_Wiki (default tag), using FastGit service to speed up cloning and TUNA mirror site.
```

## Run the Container

```bash
# Run the following command on the host
docker run -d -it [image]
```

-   (Mandatory) Set `[image]` to specify the image. For example, `24oi/oi-wiki` when pulled from Docker Hub; `daocloud.io/sirius/oi-wiki` when pulled from DaoCloud Hub.
-   (Mandatory) Set `-p [port]:8000` to map the container port to the host port (omitting this statement means no ports are exposed by default. Replace `[port]` with your desired host port when setting it). Once set, you can access **OI Wiki** on the host using `http://127.0.0.1:[port]`.
-   Set `--name [name]` to assign a name to the container. (Default is empty. Replace `[name]` with a custom container name. If you want to check the container ID, type `docker ps`).

## Use the Container

???+ note "Note"
    The examples are based on deployment under Ubuntu latest.

Enter the container:

```bash
# Run the following command on the host
docker exec -it [name] /bin/bash
```

If you omit `-d` when running the container above, you will directly enter the container's bash shell, and exiting it will stop the container. Adding `-d` runs it in the background, requiring you to stop it manually. The method above for entering the container applies when `-d` is used.

Special usage:

```bash
# Run the following commands in the container
# Update the git repository
wiki-upd

# Use our custom theme
wiki-theme

# Build mkdocs, static pages will be generated in the site folder
wiki-bld

# Build mkdocs and render MathJax, static pages will be generated in the site folder
wiki-bld-math

# Run a server, access http://127.0.0.1:8000 in the container or http://127.0.0.1:[port] on the host to view the result
wiki-svr

# Fix Markdown
wiki-o
```

Exit the container:

```bash
# Run the following commands in the container
# Exit
exit
```

## Stop the Container

```bash
# Run the following command on the host
docker stop [name]
```

## Start the Container

```bash
# Run the following command on the host
docker start [name]
```

## Restart the Container

```bash
# Run the following command on the host
docker restart [name]
```

## Delete the Container

```bash
# Run the following command on the host
# Please stop the container before deleting
docker rm [name]
```

## Update the Image

Simply `pull` it again. Usually, it won't be updated frequently.

## Delete the Image

```bash
# Run the following command on the host
# Please delete the containers built with the oi-wiki image before deleting
docker rmi [image]
```

## Questions

If you have any questions, feel free to submit an [issue](https://github.com/OI-wiki/OI-wiki/issues/new/choose)!
