---
sidebar_position: 2
sidebar_label: "What is Docker"
---

# What Is Docker?

Docker packages an application and its dependencies into an image. You can start multiple isolated containers from the same image.

![Untitled](What%20is%20Docker/Untitled.png)

## About Docker

Linux containers share the kernel of their Linux host, which can be a virtual machine on a desktop. See [Docker’s explanation of containers and virtual machines](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/).

![Untitled](What%20is%20Docker/Untitled%201.png)

## Docker terminology

- Image

    A lightweight, executable software package that includes code, runtime, libraries, and environment variables, etc., can be thought of as a blueprint for quickly creating multiple containers.

- Container

    A running instance of an image with its own processes and filesystem changes.

- Repository

    A place to store Docker images, where a repository can hold multiple images, using tags to differentiate different versions of the images.

- Registry

    A place that holds repositories. DockerHub is the default registry for Docker images. A registry can be public or private, and it's possible to set up a private (self-hosted) registry locally as needed.
