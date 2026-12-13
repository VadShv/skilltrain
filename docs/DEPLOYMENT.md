# SkillTrainer Clone — Deployment Guide

## Architecture

```
Browser → HTTPS:3360 → Fastify (TLS) → SPA + API + WebSocket
                         ↓
                    Reference Data (111 JSON files)
```

## Components

| Component | Status | Port | Protocol |
|-----------|--------|------|----------|
| HTTP/HTTPS Server | ✅ Operational | 3360 | TCP (TLS) |
| WebSocket (Pusher/Reverb) | ✅ Operational | 3360 | WS/WSS |
| STUN Server | ⚠️ Non-fatal error | 3478 | UDP |
| TURN Server | ❌ Not installed | 3478 | UDP |
| STT/TTS (ai-agent) | ❌ Not implemented | — | — |

## VM Details

- **Host:** 176.108.250.112
- **SSH:** `ssh -i /tmp/kilo/deploy/vm_key user1@176.108.250.112`
- **Node:** v22.23.2 (via nvm at `/home/user1/.nvm/versions/node/v22.23.2/bin/node`)
- **Server dir:** `~/skilltrain/`
- **Start script:** `~/start-skilltrain.sh`
- **Log file:** `~/skilltrain-server.log`
- **TLS cert:** `~/skilltrain-tls.crt`, `~/skilltrain-tls.key`
- **Auto-restart:** crontab `@reboot`

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `ST_PORT` | 3360 | Server port |
| `ST_HOST` | 0.0.0.0 | Bind address |
| `ST_PUBLIC_URL` | http://localhost:3360 | Public URL |
| `ST_TLS_CERT` | (empty) | Path to TLS certificate |
| `ST_TLS_KEY` | (empty) | Path to TLS key |
| `ST_JWT_SECRET` | (dev default) | JWT signing secret |
| `ST_DEMO_PASSWORD` | Germany2026! | Demo password |

## Accounts

| Role | Email | Password |
|------|-------|----------|
| Manager+Player | ddobrianskaia@astralinux.ru | Germany2026! |
| Player | vserzhantov@astralinux.ru | Germany2026! |

## Deployment Steps

### 1. Initial Setup (already done)

```bash
# On VM:
git clone https://github.com/VadShv/skilltrain.git ~/skilltrain
cd ~/skilltrain/server && npm install
```

### 2. TLS Certificate

```bash
openssl req -x509 -newkey rsa:2048 -nodes -keyout ~/skilltrain-tls.key \
  -out ~/skilltrain-tls.crt -days 365 -subj "/CN=176.108.250.112"
```

### 3. Start Script

```bash
cat > ~/start-skilltrain.sh << 'EOF'
#!/bin/bash
export PATH=/home/user1/.nvm/versions/node/v22.23.2/bin:$PATH
export ST_TLS_CERT=~/skilltrain-tls.crt
export ST_TLS_KEY=~/skilltrain-tls.key
export ST_PUBLIC_URL=https://176.108.250.112:3360
pkill -f "node.*main.ts" 2>/dev/null; sleep 1
cd ~/skilltrain/server
nohup node --experimental-strip-types src/main.ts > ~/skilltrain-server.log 2>&1 &
EOF
chmod +x ~/start-skilltrain.sh
```

### 4. Auto-restart on Boot

```bash
(crontab -l 2>/dev/null; echo "@reboot bash ~/start-skilltrain.sh") | crontab -
```

### 5. Update Deployment

```bash
# From local machine:
cd /home/astra/skilltrain
tar -czf /tmp/kilo/deploy/update.tar.gz server/src/ web/assets/main-*.js
scp -i /tmp/kilo/deploy/vm_key /tmp/kilo/deploy/update.tar.gz user1@176.108.250.112:~/
ssh -i /tmp/kilo/deploy/vm_key user1@176.108.250.112 \
  'cd ~/skilltrain && tar -xzf ~/update.tar.gz && bash ~/start-skilltrain.sh'
```

## Verification

```bash
# HTTPS
curl -sk https://176.108.250.112:3360/ -o /dev/null -w "%{http_code}\n"  # → 200

# Login API
curl -sk -X POST https://176.108.250.112:3360/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"vserzhantov@astralinux.ru","password":"Germany2026!"}' \
  -o /dev/null -w "%{http_code}\n"  # → 201

# WebSocket (wss)
# Connect to: wss://176.108.250.112:3360/app/v2lnf5ejsssucl8ohi8o?protocol=7&client=js&version=8.4.0
```

## Known Limitations

1. **Self-signed TLS** — Browser shows certificate warning. Use valid cert for production.
2. **STUN server** — Non-fatal error on startup. ICE servers configured but STUN not running.
3. **TURN server** — Not installed. WebRTC media may not traverse NAT.
4. **STT/TTS** — Voice training API endpoints exist but return stub responses.
5. **Admin endpoints** — Manager role gets 403 on admin-only endpoints (administration/*, external-launch/*, recruiting/*, subscription/plans).
6. **Reference data** — 111 real API responses captured. Uncaptured endpoints return empty/default responses.
