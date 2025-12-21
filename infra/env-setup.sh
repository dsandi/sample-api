#!/bin/bash

# 1. Resolve Podman Socket for Docker Compose
export DOCKER_HOST="unix://$(podman machine inspect --format '{{.ConnectionInfo.PodmanSocket.Path}}')"

# 2. Register tsx for node-pg-migrate and other TS tools
export NODE_OPTIONS='--import tsx'

# 3. Execute the command passed to the script
exec "$@"