#!/usr/bin/env bash
set -euo pipefail

# =====================================================================
#  SSV Schluchsee — prepare the VPS for the GitHub Actions "Deploy"
#  workflow (run as root). Safe to run again: it only creates what is
#  missing, reinstalls ssv-deploy from the checkout and replaces the
#  deploy key when a new one is given.
#
#  Run:  bash /opt/ssv/deploy/setup-deploy-user.sh ['ssh-ed25519 AAAA… github-actions-deploy']
#  Without an argument it asks for the public key (empty = keep the current one).
# =====================================================================

APP_DIR="${APP_DIR:-/opt/ssv}"
BACKUP_DIR="${BACKUP_DIR:-/opt/ssv-backups}"

[ "$(id -u)" -eq 0 ] || { echo "Error: run as root."; exit 1; }
[ -d "$APP_DIR/.git" ] || { echo "Error: $APP_DIR is not a checkout of the repository."; exit 1; }
command -v docker >/dev/null || { echo "Error: Docker is not installed."; exit 1; }

echo "==> Deploy user"
id deploy >/dev/null 2>&1 || useradd --create-home --shell /bin/bash deploy
usermod -aG docker deploy
chown -R deploy:deploy "$APP_DIR"
install -d -o deploy -g deploy -m 700 "$BACKUP_DIR"

echo "==> Install ssv-deploy"
# Installed outside the repository so a checkout can never change the script while it runs.
install -o root -g root -m 755 "$APP_DIR/deploy/deploy.sh" /usr/local/bin/ssv-deploy

echo "==> Deploy key"
install -d -o deploy -g deploy -m 700 /home/deploy/.ssh
DEPLOY_PUBKEY="${1:-}"
if [ -z "$DEPLOY_PUBKEY" ]; then
    echo "Paste the PUBLIC key of the GitHub Actions deploy key (ssh-ed25519 …), or leave empty to keep the current one:"
    read -r DEPLOY_PUBKEY
fi
if [ -n "$DEPLOY_PUBKEY" ]; then
    [[ "$DEPLOY_PUBKEY" =~ ^ssh-ed25519\ [A-Za-z0-9+/=]+(\ .*)?$ ]] || { echo "Error: that is not an ssh-ed25519 public key."; exit 1; }
    # restrict: no shell, PTY or forwarding; the key can only run ssv-deploy.
    echo "restrict,command=\"/usr/local/bin/ssv-deploy\" $DEPLOY_PUBKEY" > /home/deploy/.ssh/authorized_keys
    chown deploy:deploy /home/deploy/.ssh/authorized_keys
    chmod 600 /home/deploy/.ssh/authorized_keys
    echo "Deploy key installed."
elif [ -f /home/deploy/.ssh/authorized_keys ]; then
    echo "Keeping the existing deploy key."
else
    echo "No deploy key installed yet; run this script again with the public key."
fi

echo
echo "GitHub secret VPS_KNOWN_HOSTS: run 'ssh-keyscan -t ed25519 <this server>' on your own machine"
echo "and check that its fingerprint matches this one before saving it:"
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
