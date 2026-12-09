# Recipe Book

## What

Recipe Book is a digital recipe book hosted on your home server.

## Why

Many existing recipe storage apps are limited to one device or hosted by some company that may
shut down the service at any time. I wanted an application that could run on my server and could
be looked at by everyone on my network, not just me. Initially Recipe Book was created for my final
project in the Databases course at Milwaukee School of Engineering.

## How

### Docker

A docker (or podman) container will be provided in a later release

### Development Environment

Complete the steps below after cloning the project

#### Frontend

1. Go to the `/frontend` folder in your cloned project
2. Run `npm install` to install needed dependencies
3. Run `npm run preview` to load the webpage on your device

#### Backend

1. Go to the `/backend` folder in your cloned project
2. Run `pip install -r requirements.txt`
3. Go to the `/backend/src` folder
4. Run `fastapi dev` to run the fastapi development server
