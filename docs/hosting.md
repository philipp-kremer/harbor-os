# Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN

Ziel: Harbor OS läuft dauerhaft auf einem Rechner zu Hause. Erreichbar ist es nur über einen VPN-Tunnel, den du auf dem Laptop und dem Handy nutzt. Ins offene Internet ist nichts offen, außer dem VPN-Port selbst. Diese Anleitung gilt für Issue #55 und hängt mit #21 (Passphrase) und #58 (Apple Health) zusammen.

Die Anleitung ist für Debian oder Ubuntu (LTS) geschrieben. Befehle mit `sudo` brauchen einen Benutzer mit Sudo-Rechten.

## Überblick

```
Handy / Laptop ──WireGuard (UDP, Port 51820)──► Router ──► Server (Heimnetz)
                                                           ├─ Harbor OS (nur 10.8.0.1 oder 127.0.0.1)
                                                           ├─ Postgres (nur 127.0.0.1)
                                                           └─ SSH (nur über das VPN)
```

- Nach außen offen ist genau ein Port: der WireGuard-Port. Ohne gültigen Schlüssel antwortet der Server nicht.
- Harbor OS und Postgres hören nur auf Adressen im VPN oder auf localhost.
- SSH ist nur über das VPN erreichbar, nur mit Schlüssel.

## Schritt 1: Hardware und Betriebssystem

Du hast einen Rechner und einen WireGuard-fähigen Router. Der Rechner braucht:

- mindestens 4 GB Arbeitsspeicher und 64 GB Festplatte
- eine kabelgebundene Netzwerkverbindung
- Ubuntu Server LTS oder Debian stable als Betriebssystem, ohne grafische Oberfläche

Nach der Installation: Setz eine feste Heimnetz-Adresse für den Server im Router (DHCP-Reservierung). Sonst ändert sich die Adresse, und der VPN-Zugang zeigt ins Leere.

```bash
sudo apt update && sudo apt full-upgrade -y
sudo apt install -y unattended-upgrades ufw wireguard postgresql-16 git curl
```

Automatische Sicherheitsupdates einschalten:

```bash
sudo dpkg-reconfigure -plow unattended-upgrades
```

## Schritt 2: Benutzer und SSH

Lege einen eigenen Benutzer an. Der Benutzer `root` bleibt gesperrt.

```bash
sudo adduser harbor
sudo usermod -aG sudo harbor
```

SSH-Schlüssel auf dem Laptop erzeugen und auf den Server kopieren:

```bash
ssh-keygen -t ed25519 -C "harbor-laptop"
ssh-copy-id harbor@<heim-ip-des-servers>
```

Dann in `/etc/ssh/sshd_config` setzen:

```
PasswordAuthentication no
PermitRootLogin no
KbdInteractiveAuthentication no
```

```bash
sudo systemctl restart ssh
```

Wichtig: Teste die Anmeldung mit dem Schlüssel, bevor du die Sitzung schließt. Sonst sperrst du dich aus.

## Schritt 3: Firewall

Nur SSH aus dem VPN und der WireGuard-Port sind offen. Alles andere ist gesperrt.

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow in on wg0 to any port 22 proto tcp
sudo ufw allow 51820/udp
sudo ufw enable
sudo ufw status verbose
```

Der Port 51820 ist der Standard von WireGuard. Du kannst einen anderen wählen, dann passt du beide Stellen an.

## Schritt 4: WireGuard

Auf dem Server ein Schlüsselpaar erzeugen:

```bash
sudo mkdir -p /etc/wireguard && cd /etc/wireguard
umask 077
wg genkey | sudo tee server.key | wg pubkey | sudo tee server.pub
```

Konfiguration `/etc/wireguard/wg0.conf` (Platzhalter ersetzen, keine echten Schlüssel ins Repo):

```ini
[Interface]
Address = 10.8.0.1/24
ListenPort = 51820
PrivateKey = <Inhalt von server.key>

# Ein Block je Gerät. Jedes Gerät hat einen eigenen Schlüssel.
[Peer]
# laptop
PublicKey = <öffentlicher Schlüssel des Laptops>
AllowedIPs = 10.8.0.2/32

[Peer]
# handy
PublicKey = <öffentlicher Schlüssel des Handys>
AllowedIPs = 10.8.0.3/32
```

Dann starten:

```bash
sudo chmod 600 /etc/wireguard/wg0.conf
sudo systemctl enable --now wg-quick@wg0
sudo wg show
```

Auf dem Handy und dem Laptop: WireGuard-App installieren, einen Tunnel mit der Adresse `10.8.0.3/32` (Handy) oder `10.8.0.2/32` (Laptop) anlegen. Als Endpunkt die öffentliche Adresse deines Anschlusses und Port 51820 eintragen. Der Server-Schlüssel ist der Inhalt von `server.pub`.

Im Router: Port-Weiterleitung für UDP 51820 auf den Server. Bei vielen Routern findest du WireGuard als VPN-Server unter den VPN-Einstellungen. Der Router kann den Tunnel auch selbst übernehmen. Dann richtest du das dort ein, und der Server braucht nur die Verbindung zum Router.

Ein Gerät sperren: den Peer-Block aus `wg0.conf` löschen und danach `sudo bash -c 'wg syncconf wg0 <(wg-quick strip wg0)'` ausführen.

## Schritt 5: Postgres

Postgres hört nur auf localhost:

```bash
sudo -u postgres psql -c "CREATE ROLE harbor LOGIN PASSWORD '<langes-zufaelliges-passwort>';"
sudo -u postgres psql -c "CREATE DATABASE harbor OWNER harbor;"
```

Das Passwort gehört in eine Datei, die nur `harbor` lesen kann, zum Beispiel `/home/harbor/.harbor.env` mit Modus 600. Es kommt nie ins Repo.

Die Adresse in Postgres bleibt auf localhost (Standard). Prüfen:

```bash
sudo ss -tlnp | grep 5432
```

Es darf nur `127.0.0.1:5432` oder `[::1]:5432` erscheinen.

## Schritt 6: Harbor OS

Als Benutzer `harbor`:

```bash
cd ~ && git clone https://github.com/philipp-kremer/harbor-os
cd harbor-os
npm ci
npm test
set -a; source ~/.harbor.env; set +a   # Umgebung für die Migration laden
npm run db:migrate
npm run build
```

Die Umgebung kommt aus `/home/harbor/.harbor.env`, nicht aus dem Repo:

```bash
DATABASE_URL=postgres://harbor:<passwort>@127.0.0.1:5432/harbor
```

Die Passphrase kommt nicht in diese Datei. Sonst liegen Daten und Schlüssel zusammen im selben Backup. Lege sie in eine eigene Datei, Modus 600, mindestens 12 Zeichen:

```bash
install -m 600 /dev/null ~/.harbor-passphrase.env
echo 'HARBOR_PASSPHRASE=<mindestens-12-zeichen>' >> ~/.harbor-passphrase.env
```

Die Migration braucht sie nicht, lade sie deshalb nicht in die Shell.

Start nur auf dem VPN-Interface, nie auf allen Adressen:

```bash
npx next start -H 10.8.0.1 -p 3000
```

Hinweis: Die Passphrase-Abfrage beim Serverstart kommt mit #21 und ist noch nicht gebaut. Bis dahin liest die App `HARBOR_PASSPHRASE` aus der Umgebung. Die eigene Datei muss Modus 600 haben und darf nie ins Repo. Mit #21 entfällt sie ganz.

Dauerhaft als Dienst laufen lassen, Datei `/etc/systemd/system/harbor.service`:

```ini
[Unit]
Description=Harbor OS
After=network-online.target postgresql.service wg-quick@wg0.service
Wants=network-online.target

[Service]
User=harbor
WorkingDirectory=/home/harbor/harbor-os
EnvironmentFile=/home/harbor/.harbor.env
EnvironmentFile=/home/harbor/.harbor-passphrase.env
ExecStart=/usr/bin/npx next start -H 10.8.0.1 -p 3000
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now harbor
```

Die Oberfläche öffnest du vom Laptop oder Handy im VPN unter `http://10.8.0.1:3000`. Eine HTTPS-Verschlüsselung im VPN ist nicht nötig, der Tunnel selbst ist verschlüsselt. Ein Browser-Zertifikat würde nur eine Warnung zeigen.

## Schritt 7: Backup

Ein Backup nur auf dem Server bringt nichts, wenn der Server ausfällt. Die Sicherung geht auf ein zweites Medium, verschlüsselt.

```bash
sudo apt install -y age
sudo -u postgres pg_dump harbor | age -r <dein-oeffentlicher-age-schluessel> > /media/backup/harbor-$(date +%F).sql.age
```

Der Schlüssel zum Entschlüsseln liegt nur bei dir, nicht auf dem Server. Ohne ihn ist das Backup wertlos für jeden anderen.

Wiederherstellung einmal testen, bevor du dich darauf verlässt:

```bash
age -d -i ~/harbor-key.txt harbor-2026-11-03.sql.age | sudo -u postgres psql harbor_test
```

Ein Backup, das nie getestet wurde, zählt nicht.

## Schritt 8: Prüfen

Vor dem Abschluss von #55 prüfst du das selbst:

1. **Von außen, ohne VPN** (z. B. Handy im Mobilfunk, WLAN ausgeschaltet): Ein Port-Scan auf die öffentliche Adresse darf nur UDP 51820 zeigen. Ein Scan-Tool wie `nmap` oder eine Online-Prüfung hilft. Die Harbor-Oberfläche und SSH müssen unerreichbar sein.
2. **Mit VPN:** `http://10.8.0.1:3000` lädt. SSH mit Schlüssel klappt.
3. **Auf dem Server:** `sudo ss -tlnp` zeigt Harbor nur auf `10.8.0.1:3000`, Postgres nur auf `127.0.0.1:5432`.
4. **Neustart:** Server neu starten, danach läuft WireGuard, Postgres und Harbor von allein.
5. **Backup:** einmal erstellen und wiederherstellen.

Wenn etwas in Schritt 1 offen ist, bleibt #55 offen. Das ist der Teil, den nur du testen kannst.

## Was noch fehlt

- Passphrase-Abfrage beim Start (#21)
- Die Anbindung der Oberfläche an die Datenbank (siehe Issues #1 bis #5)
- Empfänger für Apple Health auf dem Server (#58)

## Notizen für das Repo

- Keine echten IP-Adressen, Schlüssel oder Passwörter in diesem Dokument oder im Repo.
- Die Platzhalter sind absichtlich in spitzen Klammern.
