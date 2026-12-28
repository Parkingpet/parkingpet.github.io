export const TOOL_SAMPLES = {
  base64: [
    { label: 'Plain Text', value: 'Mustafa McLinn — Hybrid Cloud & Edge TPU Architect' },
    { label: 'K8s Secret YAML Value', value: 'postgres://app_user:s3cr3t@db.internal:5432/prod' },
    { label: 'Encoded Sample', value: 'SGVsbG8gZnJvbSBQYXJraW5nUGV0IERldk9wcyBXb3JrYmVuY2gh' }
  ],
  json: [
    {
      label: 'K8s Pod Spec',
      value: '{"apiVersion":"v1","kind":"Pod","metadata":{"name":"edge-inference","labels":{"app":"coral-tpu"}},"spec":{"containers":[{"name":"tflite","image":"registry.internal/coral:int8","ports":[{"containerPort":8080}]}]}}'
    },
    {
      label: 'AWS IAM Policy',
      value: '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":["s3:GetObject","s3:ListBucket"],"Resource":["arn:aws:s3:::prod-assets/*"]}]}'
    }
  ],
  yaml: [
    {
      label: 'YAML Service Config',
      value: 'service: edge-inference\nreplicas: 3\nport: 8080\ntls_enabled: true\nregion: us-west-2'
    },
    {
      label: 'JSON → YAML Sample',
      value: '{"service":"jupyterhub","replicas":2,"gpu":{"vendor":"nvidia","precision":"bf16"},"auth":"oauth2"}'
    }
  ],
  jwt: [
    {
      label: 'Sample JWT Token',
      value: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtb29zZSIsInJvbGUiOiJpbmZyYS1hcmNoaXRlY3QiLCJpc3MiOiJwYXJraW5ncGV0LmdpdGh1Yi5pbyIsImlhdCI6MTczNTY4OTYwMCwiZXhwIjoxODkzNDU2MDAwfQ.signature_placeholder'
    }
  ],
  cron: [
    { label: 'Every 15m Workdays', value: '*/15 9-17 * * 1-5' },
    { label: 'Nightly Backup 2am', value: '0 2 * * *' },
    { label: 'Every 5 Minutes', value: '*/5 * * * *' },
    { label: 'Sunday Maintenance', value: '30 3 * * 0' }
  ],
  chmod: [
    { label: '755 (Executable)', value: '755' },
    { label: '644 (Config File)', value: '644' },
    { label: '600 (SSH Key)', value: '600' },
    { label: 'Symbolic rwxr-x---', value: 'rwxr-x---' }
  ],
  http: [
    { label: '200 OK', value: '200' },
    { label: '304 Cached', value: '304' },
    { label: '403 Forbidden', value: '403' },
    { label: '429 Rate Limit', value: '429' },
    { label: '502 Bad Gateway', value: '502' },
    { label: '504 Timeout', value: '504' }
  ],
  subnet: [
    { label: 'Office /24', value: '192.168.10.0/24' },
    { label: 'VPC /16', value: '10.24.0.0/16' },
    { label: 'Cluster /22', value: '172.16.40.0/22' },
    { label: 'Point-to-Point /30', value: '10.0.0.4/30' }
  ],
  sha256: [
    { label: 'Sample String', value: 'parkingpet.github.io:release-2026' },
    { label: 'Webhook Payload', value: '{"event":"deploy","env":"production","status":"ok"}' }
  ],
  timestamp: [
    { label: 'Unix Seconds', value: '1798451636' },
    { label: 'ISO 8601 Date', value: '2026-12-28T08:00:00Z' }
  ],
  url: [
    { label: 'Query String', value: 'https://parkingpet.github.io/?utm_source=linkedin&role=Systems Engineer & Architect' },
    { label: 'Encoded URL', value: 'https%3A%2F%2Fparkingpet.github.io%2F%3Futm_source%3Dgithub%26tag%3Ddevops%2520tools' }
  ],
  regex: [
    {
      label: 'Extract IPv4s',
      value: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b\ng\n2026-12-28 WARN sshd failed from 192.168.1.42 and 10.24.8.19 -> dropped'
    },
    {
      label: 'Find HTTP 5xx',
      value: 'HTTP\\/1\\.1" 5\\d\\d\ng\nGET /api/health HTTP/1.1" 200\nPOST /api/sync HTTP/1.1" 502\nGET /api/jobs HTTP/1.1" 504'
    },
    {
      label: 'Match Emails',
      value: '[\\w.+-]+@[\\w-]+\\.[\\w.-]+\ngi\nContact ops@teckguy.com or mustafa.mclinn@outlook.com for escalations.'
    }
  ],
  mac: [
    { label: 'Colon Format', value: 'a4:c3:f0:85:1b:2c' },
    { label: 'Cisco Dot Format', value: 'a4c3.f085.1b2c' },
    { label: 'Bare Hex', value: 'A4C3F0851B2C' }
  ],
  ip: [
    { label: 'Private LAN', value: '192.168.1.10' },
    { label: 'Cloudflare DNS', value: '1.1.1.1' },
    { label: 'VPC Gateway', value: '10.24.0.1' }
  ],
  sedawk: [
    {
      label: 'Find & Replace',
      value: 'staging\nproduction\napi.staging.internal\ndb.staging.internal\ncache.staging.internal'
    },
    {
      label: 'Extract Column 2',
      value: ',\n2\nweb-01,10.0.1.12,running\ndb-01,10.0.1.24,running\nedge-01,10.0.1.35,healthy'
    },
    {
      label: 'Count Log Lines',
      value: 'INFO boot complete\nWARN high memory on worker-03\nERROR upstream timeout\nINFO recovery succeeded'
    }
  ]
};

export const CLI_SYNTAX_DECKS = {
  docker: `# Containers & Images
docker ps -a --format "table {{.Names}}\\t{{.Status}}\\t{{.Ports}}"
docker compose up -d --build --remove-orphans
docker logs -f --tail 100 <container>
docker exec -it <container> sh
docker system prune -af --volumes`,

  kubectl: `# Kubernetes Pods, Logs & Rollouts
kubectl get pods -A -o wide
kubectl describe pod <pod> -n <namespace>
kubectl logs -f deploy/<name> -n <namespace> --tail=100
kubectl rollout status deploy/<name> -n <namespace>
kubectl rollout undo deploy/<name> -n <namespace>
kubectl top pods -A --sort-by=memory`,

  terraform: `# Terraform / OpenTofu Workflow
terraform init -upgrade
terraform fmt -recursive && terraform validate
terraform plan -out=tfplan
terraform apply tfplan
terraform state list
# OpenTofu drop-in equivalent:
tofu init && tofu plan && tofu apply`,

  aws: `# AWS CLI v2 Essentials
aws sts get-caller-identity
aws s3 ls s3://<bucket> --recursive --human-readable --summarize
aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,State.Name,PrivateIpAddress]" --output table
aws logs tail /aws/lambda/<fn> --follow
aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"`,

  gcpAzure: `# Google Cloud (gcloud) & Azure (az)
gcloud config set project <PROJECT_ID>
gcloud compute instances list
gcloud run services list --platform managed
az account show --output table
az vm list -d --output table
az aks get-credentials --resource-group <RG> --name <CLUSTER>`,

  git: `# Git Daily & Recovery Syntax
git status -sb
git log --oneline --graph --decorate -n 20
git switch -c feat/my-change
git fetch --all --prune
git rebase -i HEAD~3
git reflog -n 15`,

  linux: `# Linux, Systemd & Disk Triage
systemctl status <service> --no-pager
journalctl -u <service> -n 100 -f
ss -tulnp                          # Listening sockets
df -hT && du -sh /* 2>/dev/null    # Disk usage
lsblk -f                           # Block devices & filesystems
ps aux --sort=-%mem | head -n 15`,

  network: `# Networking, DNS & HTTP Debugging
curl -sS -o /dev/null -w "HTTP %{http_code} | DNS %{time_namelookup}s | TLS %{time_appconnect}s | Total %{time_total}s\\n" https://example.com
dig +short A example.com @1.1.1.1
dig +trace example.com
mtr -rwzc 20 example.com
tcpdump -i any -nn port 443 -c 50`,

  ansible: `# Ansible Ad-Hoc & Playbooks
ansible all -i inventory.ini -m ping
ansible webservers -i inventory.ini -m shell -a "uptime && df -h /"
ansible-playbook -i inventory.ini site.yml --check --diff
ansible-vault encrypt secrets.yml
ansible-galaxy collection install community.general`,

  pythonUv: `# Python (uv) & JupyterHub / Coral Edge TPU
uv venv && uv pip install -r requirements.txt
uv run --with jupyterlab jupyter lab --no-browser --port=8888
python3 -m pip list --outdated
# Verify Edge TPU runtime (Linux)
lsusb | grep -i "Global Unichip\\|Google"`
};

export const INFRA_SYNTAX_DECKS = {
  ports: `# Common Infrastructure Ports
22    SSH / SFTP          | 53    DNS (TCP/UDP)
80    HTTP                | 443   HTTPS / TLS
3306  MySQL / MariaDB     | 5432  PostgreSQL
6379  Redis               | 6443  Kubernetes API
8080  HTTP Alt / Proxy    | 9090  Prometheus
3000  Grafana             | 27017 MongoDB
3389  RDP                 | 51820 WireGuard`,

  cidr: `# RFC 1918 & Special CIDR Blocks
10.0.0.0/8       (16,777,214 hosts)  Private Class A
172.16.0.0/12    (1,048,574 hosts)   Private Class B
192.168.0.0/16   (65,534 hosts)      Private Class C
100.64.0.0/10    (4,194,302 hosts)   CGNAT / Tailscale
127.0.0.0/8      Loopback            169.254.0.0/16 Link-Local`,

  ssl: `# OpenSSL Certificate & TLS Inspection
# Self-signed RSA 4096 cert (365 days)
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=localhost"
# Inspect remote certificate & expiry
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -dates -subject -issuer`,

  sshTunnels: `# SSH Port Forwarding & ProxyJump
# Local forward (access remote DB locally on 5432)
ssh -N -L 5432:db.internal:5432 user@bastion.example.com
# Remote reverse tunnel
ssh -N -R 8080:localhost:3000 user@public-host
# Jump through bastion transparently
ssh -J user@bastion.example.com user@private-node`,

  firewall: `# UFW & nftables Quick Syntax
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp comment 'SSH'
sudo ufw allow 443/tcp comment 'HTTPS'
sudo ufw status numbered
sudo nft list ruleset`,

  nginxProxy: `# Nginx Reverse Proxy Block (TLS + WebSocket)
server {
  listen 443 ssl http2;
  server_name app.example.com;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}`
};

export const MSADMIN_SYNTAX_DECKS = {
  adcommands: `# Active Directory (PowerShell)
Get-ADUser -Filter * -Properties LastLogonDate,Enabled | Select Name,SamAccountName,Enabled,LastLogonDate
Search-ADAccount -LockedOut | Select Name,SamAccountName
Unlock-ADAccount -Identity <username>
Get-ADGroupMember -Identity "Domain Admins" | Select Name,SamAccountName`,

  graph: `# Microsoft Graph PowerShell (M365 Automation)
Connect-MgGraph -Scopes "User.Read.All","Directory.Read.All","Organization.Read.All"
Get-MgUser -All | Select DisplayName,UserPrincipalName,AccountEnabled
Get-MgSubscribedSku | Select SkuPartNumber,ConsumedUnits
Get-MgAuditLogSignIn -Top 20 | Select CreatedDateTime,UserPrincipalName,Status`,

  exchange: `# Exchange Online Administration
Connect-ExchangeOnline -UserPrincipalName admin@domain.com
Get-EXOMailbox -ResultSize Unlimited | Select DisplayName,PrimarySmtpAddress
Get-MessageTrace -StartDate (Get-Date).AddDays(-2) -EndDate (Get-Date) -RecipientAddress user@domain.com
Set-Mailbox -Identity user@domain.com -ForwardingSmtpAddress dest@domain.com -DeliverToMailboxAndForward $true`,

  entraIntune: `# Entra ID & Intune Diagnostics
dsregcmd /status                   # Azure AD / Hybrid Join status
gpupdate /force && gpresult /r     # Refresh & verify Group Policy
Get-MpComputerStatus               # Defender health & signatures
Get-BitLockerVolume                # BitLocker encryption state`,

  powershell: `# Windows Server & Network Diagnostics
Test-NetConnection -ComputerName host.domain.com -Port 443
Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }
Get-WinEvent -LogName System -MaxEvents 25 | Format-Table TimeCreated,LevelDisplayName,Message -AutoSize
ipconfig /flushdns && Resolve-DnsName example.com -Server 1.1.1.1`
};
