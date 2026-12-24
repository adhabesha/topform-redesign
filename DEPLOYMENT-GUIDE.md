# Topform website: going live on your company server

This guide assumes you know nothing about servers. Follow the parts in order. Every command can be copied and pasted.

**The whole job in one picture**

1. On your own Windows PC you run **one command**. It uploads the update to GitHub, downloads everything from GitHub (code, your saved text, your pictures), checks it, and builds **one package**.
2. You copy that package to the company server.
3. On the server you run **one installer** that asks you only two questions (website address, admin password).
4. You open the website's admin, type in your email settings, and you are live.

---

## Part 0. What you need before you start

| You need | Why | Who gives it |
|---|---|---|
| A **server** (a computer that stays on all the time) with Windows Server or Linux (Ubuntu/Debian) | The website runs there | IT department |
| **Administrator** access to that server (Windows: administrator login; Linux: a user that can use `sudo`) | To install | IT department |
| A way to copy a file to the server (Remote Desktop, a shared folder, or `scp`) | To move the package | IT department |
| For a public website: a **domain name** (for example www.yourcompany.com) and permission to change its DNS | So people can reach the site | Whoever manages your domain / IT |
| Internet access **from** the server (to download one small program, Caddy, for HTTPS) | Automatic HTTPS | IT department |
| Your **email account details** (see Part 6) | To receive enquiries | IT department / email provider |

**Copy this message and send it to your IT team** (it saves time):

> Hello. We are installing our company website (a single program, about 20 MB, no database). Please confirm:
> 1. Which operating system will the server run (Windows Server which version / Ubuntu which version)?
> 2. Please give me administrator access to the server, and a way to copy a file onto it.
> 3. Public website: please open **inbound ports 80 and 443** from the internet to this server (port-forward on the firewall if the server is on the internal network), and tell me the server's **public IP address**.
> 4. Please create a DNS **A record** for our website name (and `www`) pointing to that public IP. (Internal-only website: tell me the server name instead.)
> 5. The server must be able to reach the internet (outbound) to download the free "Caddy" HTTPS program, and to send email on port 587.
> 6. Email: which SMTP server, port and login should the website use to send enquiry emails to info@topformtechnologies.com?

---

## Part 1. One-time setup on your Windows PC (5 minutes)

You only do this once. You need **Git** and **Go** installed on the PC where you run the command.

1. Click Start, type **PowerShell**, press Enter.
2. Paste these two lines (press Enter after each). Say **Yes** if Windows asks permission.

```powershell
winget install --id Git.Git -e
winget install --id GoLang.Go -e
```

3. **Close PowerShell and open it again.** Then check:

```powershell
git --version
go version
```

You should see two version lines, for example `git version 2.4x` and `go version go1.2x`. If you get "not recognized", the install did not finish: close and reopen PowerShell, or ask IT to install Git and Go (Go version 1.22 or newer).

---

## Part 2. The ONE command (update + GitHub + build the deployment package)

1. Save these two files together in your **Downloads** folder: `topform-update-v22.zip` and `RUN-ME.ps1`.
2. Open PowerShell and paste this single command:

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\Downloads\RUN-ME.ps1"
```

(If your project is not in `C:\Users\<you>\topform-redesign`, add `-Project "D:\the\folder"` at the end.)

**What it does by itself, with a message for each of 5 steps**

1. Finds the update and your project folder.
2. Downloads the newest files from GitHub first (so it never overwrites newer work).
3. Puts the update into your project. It never touches your `data` folder.
4. Uploads the update to GitHub (so GitHub always matches what you deploy).
5. Builds the package: checks the program, compiles it for Windows and Linux, downloads **your saved content and pictures from GitHub** into a `data` folder, adds the installers and this guide, and zips everything.

It takes about 2 to 5 minutes. When it finishes you will see green text:

```
DONE. The deployment package is ready:
  Folder : C:\Users\<you>\topform-release
  Windows server file : C:\Users\<you>\topform-release.zip
  Linux server file   : C:\Users\<you>\topform-release.tar.gz
```

**If it stops with red text** the message tells you what to do. The common ones:

| Message | What to do |
|---|---|
| `'git' is not installed` / `'go' is not installed` | Run the install command it prints, close and reopen PowerShell, run the command again |
| `I could not find topform-update-v22.zip` | Put the zip in the same folder as RUN-ME.ps1 |
| `Your project folder has unsaved changes` | Ask for help, or run `git -C "$env:USERPROFILE\topform-redesign" stash` and run again |
| A login window or `Authentication failed` when uploading | Sign in to GitHub in the window that opens (the same account you always use), then run again |
| `The program check failed` or `Building ... failed` with Go error lines | Stop. Copy all the red/white error lines and send them to me. Nothing was deployed |

---

## Part 3. Copy the package to the server

Use the file that matches the server: **`topform-release.zip` for Windows**, **`topform-release.tar.gz` for Linux**.

**Windows server, using Remote Desktop**

1. Click Start on your PC, type **Remote Desktop Connection**, open it.
2. Click **Show Options**, then the **Local Resources** tab, then **More...**, tick **Drives** (or your C: drive), OK.
3. Type the server name or IP in **Computer**, click Connect, sign in with the administrator account.
4. On the server open File Explorer, go to **This PC**. Your PC's drives appear (for example `C on YOURPC`). Copy `topform-release.zip` from `Users\<you>` to the server's `C:\`.
   (Alternatively select the file on your PC, press Ctrl+C, click inside the server window and press Ctrl+V.)
5. On the server, right-click `topform-release.zip`, choose **Extract All...**, extract to `C:\topform-release`.

**Linux server, using PowerShell on your PC**

```powershell
scp "$env:USERPROFILE\topform-release.tar.gz" YOURUSER@SERVER-ADDRESS:/tmp/
ssh YOURUSER@SERVER-ADDRESS
```

Then on the server:

```bash
mkdir -p ~/topform-release && tar -xzf /tmp/topform-release.tar.gz -C ~/topform-release && cd ~/topform-release
```

---

## Part 4A. Install on a Windows server

1. On the server click Start, type **PowerShell**, **right-click** it and choose **Run as administrator**.
2. Paste these lines:

```powershell
cd C:\topform-release
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
.\install-windows.ps1
```

3. Answer the two questions:
   * **Domain name**: type your website address, for example `www.yourcompany.com`. For several names type them with a space between. **Press Enter with nothing typed** if the site is only for your internal network.
   * **Admin password**: choose a long password (10+ characters). Write it in your password manager. You type it twice.
4. Wait about 30 seconds. At the end you should see green text: **"The website is running (health check answered 'ok')."**

What the installer did for you: created `C:\topform`, copied the program and your content, saved your settings in `C:\topform\config.env` (readable only by administrators), made the site start automatically whenever the server restarts (and restart itself if it ever stops), scheduled a **daily backup at 3 am** (kept 30 days), opened the firewall ports, and, if you gave a domain, downloaded Caddy and set up automatic HTTPS.

Test on the server: open a browser and go to `http://localhost/` (internal site) or, for a domain with HTTPS, follow Part 5 first.

## Part 4B. Install on a Linux server

```bash
cd ~/topform-release
sudo bash install-linux.sh
```

Answer the two questions exactly as in 4A (domain name or Enter; admin password twice). At the end you should see **"The website is running."** The installer created `/opt/topform`, a service that starts on boot and restarts if it stops, a nightly backup at 3 am, and (with a domain) Caddy with automatic HTTPS.

---

## Part 5. Make the website reachable by its name (public sites)

This part is done with IT. If your site is internal only, skip it and open `http://SERVER-NAME/`.

1. **DNS**: the domain must point to the server's public IP (the A record from the IT message in Part 0). DNS changes can take from a few minutes to a few hours.
2. **Ports 80 and 443** must be open from the internet to the server. HTTPS certificates are issued automatically by Caddy the first time the site is opened, and this **only works if the domain already points to the server and port 80 is reachable**.
3. Test from your phone using mobile data (not the office Wi-Fi): open `https://www.yourcompany.com`. You should see the website with a padlock.

If the certificate is not issued yet, wait 5 minutes and try again. If it still fails, see Part 9.

---

## Part 6. First login, email setup and the checks

Open `https://YOURDOMAIN/admin` (or `http://SERVER-NAME/admin`) and log in with the **admin password** you chose.

### 6.1 Set up email (so every enquiry reaches your inbox)

Click the **Email & enquiries** tab and fill in:

| Field | What to type |
|---|---|
| Choose your email provider | Pick Gmail, Zoho, Microsoft 365 or Other. It fills the server fields |
| Mail server, Port, Connection security | See the table below |
| Login user name | Usually the full email address of the sending mailbox |
| Password | The mailbox password, or an App Password (Gmail) |
| Send emails from | An address of that mailbox, for example `website@yourcompany.com` |
| Send enquiries to | Where you want to receive them, for example `info@topformtechnologies.com`. Several addresses can be separated with commas |

| Provider | Server | Port | Security | Notes |
|---|---|---|---|---|
| Gmail / Google Workspace | smtp.gmail.com | 587 | STARTTLS | Turn on 2-Step Verification, then create an **App Password** (Google Account, Security, App passwords) and use that as the password. A normal password does not work |
| Zoho Mail | smtp.zoho.com (your Zoho region may differ: smtp.zoho.eu, smtp.zoho.in; business plans may use smtppro.zoho.com) | 587 | STARTTLS | Use the address shown in Zoho Mail, Settings, Mail Accounts |
| Microsoft 365 | smtp.office365.com | 587 | STARTTLS | Microsoft switches **off** password-based SMTP sending by default at the end of 2026. Ask IT to enable *Authenticated SMTP* for the mailbox, or to create an SMTP relay connector. If IT cannot, use Gmail/Zoho or another provider |
| Your own / company mail server | Ask IT | Ask IT | Ask IT | Port 25 is often blocked; prefer 587 |

Then:

1. Click **Send a test email**. You should see a green tick message, and the email arrives within a minute (check the spam folder once). If you see a red message, read it: it says what is wrong (wrong password, wrong server, blocked port).
2. Tick **Send an email for every new enquiry**.
3. Click **Save email settings**.

Your email password is stored privately on the server. It is never shown on the website and never copied to GitHub.

### 6.2 Check the contact details

Open the **Contact us** tab. Confirm the **WhatsApp number** (the glowing Contact us button's "Free consultancy" opens WhatsApp with it), both phone numbers, both email addresses and the office address. Click Save.

### 6.3 Send a real test enquiry

Open `/contact` on the website, fill the form, send it. Then:

* An email arrives at your inbox (if email is on).
* The enquiry appears in **admin, Email & enquiries, Enquiries received** with the line "Email: emailed". Even if email ever fails, the enquiry is kept there. There is a **Download as spreadsheet (CSV)** button.

---

## Part 7. Final checklist before you announce the site

* [ ] The home address opens the new design (padlock visible for public sites)
* [ ] Services menu, a service page, `/services`, `/contact` all open on desktop **and on your phone**
* [ ] The glowing **Contact us** button opens three choices: Book a free demo, Free consultancy (opens WhatsApp), Get a free quote
* [ ] A test enquiry arrived by email and shows in the admin inbox
* [ ] You can log in to `/admin`, change a word, Save, and see it on the website after a refresh (Ctrl+F5)
* [ ] `/healthz` answers `ok`
* [ ] You know where the backups are (Part 8)

---

## Part 8. Everyday operations

**Edit the website:** log in at `/admin`, change text and pictures, press Save. No command needed.

**Release an update later:** repeat Part 2 (the one command), copy the new package, and run the installer again on the server (4A or 4B). It recognises the existing installation and **replaces only the program**. Your settings, content, pictures, email settings and enquiries stay as they are.

**Backups:** every night at 3 am the whole `data` folder is zipped. Windows: `C:\topform\backups\`. Linux: `/opt/topform/backups/`. The data folder holds your content, pictures, email settings and enquiries. *Copy the backups to another computer or a cloud drive regularly.*

**Restore a backup (Windows):**

```powershell
Stop-ScheduledTask -TaskName TopformSite
Expand-Archive -Path "C:\topform\backups\topform-data-2026-12-14.zip" -DestinationPath "C:\topform\data" -Force
Start-ScheduledTask -TaskName TopformSite
```

**Restore a backup (Linux):**

```bash
sudo systemctl stop topform
sudo tar -xzf /opt/topform/backups/topform-data-2026-12-14.tgz -C /opt/topform
sudo chown -R topform:topform /opt/topform/data
sudo systemctl start topform
```

**Restart the website**

* Windows (as administrator): `Stop-ScheduledTask -TaskName TopformSite; Start-ScheduledTask -TaskName TopformSite`
* Linux: `sudo systemctl restart topform`

**See the log (to find problems)**

* Windows: `Get-Content C:\topform\logs\app.log -Tail 50`
* Linux: `journalctl -u topform -n 50 --no-pager`

**Change the admin password:** open `C:\topform\config.env` (Windows, in Notepad run as administrator) or `/opt/topform/config.env` (Linux, `sudo nano /opt/topform/config.env`), change the line `ADMIN_PASSWORD=...`, save, then restart the website (above).

**Go back to the old home page design** (if ever needed): in `config.env` change `HOME_PAGE=home-9.html` to `HOME_PAGE=index.html` and restart.

---

## Part 9. Troubleshooting

| Problem | Likely cause | What to do |
|---|---|---|
| Installer: "app.exe was not found" | You ran it from the wrong folder | `cd C:\topform-release` first |
| Installer says health check did not answer; log mentions "address already in use" | Another program (for example IIS) uses port 80 | Stop IIS (`iisreset /stop` and disable the *World Wide Web Publishing* service) or ask IT; then run the installer again |
| Site works on `http://SERVER/` but the domain does not | DNS not pointing to the server yet | Wait, or check with IT (Part 5) |
| Domain opens but no padlock / certificate error | Port 80 or 443 blocked, or DNS wrong | Ask IT to open both ports to the server; wait 5 minutes; check `C:\topform\caddy` log or `journalctl -u caddy` |
| Admin login says wrong password | Typo, or `config.env` was edited | Fix `ADMIN_PASSWORD` in `config.env` and restart |
| Test email: "login was refused" | Wrong user or password. Gmail needs an App Password. Microsoft 365 may have SMTP password login switched off | See the provider table in Part 6.1 |
| Test email: "could not connect" | Server cannot reach the mail server: wrong host/port, or the firewall blocks outbound port 587 | Ask IT to allow outbound 587 (or 465) from the server |
| Test email works but enquiries are not emailed | The "Send an email for every new enquiry" box is not ticked, or you did not click Save | Tick it, Save. The admin inbox shows the reason in "Email: ..." on each enquiry |
| Pictures you uploaded disappeared after moving to the new server | The old content was not in GitHub when the package was built | Part 2 uses what is in GitHub. Re-upload the pictures in the admin |
| "Too many messages from your connection" | Spam protection: 6 messages per 10 minutes per visitor | Wait 10 minutes |

---

## Part 10. Undo (go back to the previous version)

* **Windows:** stop the site, restore the previous program, start it:

```powershell
Stop-ScheduledTask -TaskName TopformSite
Copy-Item C:\topform\app.previous.exe C:\topform\app.exe -Force
Start-ScheduledTask -TaskName TopformSite
```

* **Linux:**

```bash
sudo systemctl stop topform
sudo cp /opt/topform/app.previous /opt/topform/app
sudo systemctl start topform
```

Your content and settings are never touched by a program update, so you do not need to restore them for this.

**Remove the website completely (Windows):** run as administrator: `Unregister-ScheduledTask TopformSite,TopformCaddy,TopformBackup -Confirm:$false` and delete `C:\topform`.

---

## Part 11. Security notes

* Always choose a long admin password and keep it in a password manager.
* The admin must only be used over **HTTPS** on a public site (Part 5).
* `config.env`, `data\settings.json` (email login) and `data\enquiries.jsonl` are private. Never email them or commit them to GitHub (they are already excluded from GitHub).
* Keep the server's Windows/Linux updates on. Release a fresh package from time to time (Part 8).
* Enquiries contain customers' personal details. Download and delete what you no longer need, according to your company policy.
