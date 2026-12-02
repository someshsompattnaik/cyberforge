# ⚡ CyberForge — Open-Source Security & SOC Analyst Workbench

[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=flat)](LICENSE)

> **CyberForge** is a 100% free, client-side cybersecurity operations and penetration testing workbench. It equips SOC analysts, cloud architects, penetration testers, and network engineers with instantaneous, deterministic calculation and generation tools—with **zero API subscriptions**, **zero server backends**, and **zero tracking**.

---

## 🚀 Key Modules & Capabilities

### 1. 🛡️ SecOps & SIEM Deck
* **SIEM Query & Sigma Forge:** Cross-platform query translator converting detection scenarios across Splunk (SPL), Elasticsearch (KQL), Microsoft Sentinel (KQL), Wireshark Display Filters, and Sigma Rules (YAML) with MITRE ATT&CK alignment.
* **IOC Extractor & Defanger:** Automatically extracts, parses, deduplicates, and defangs malicious IPs, URLs, domains, emails, and MD5/SHA256 hashes from raw logs.
* **Snort & Suricata Rule Crafter:** Interactive signature builder for Snort 2.x/3.x and Suricata with header protocols, directions, bidirectional flags, content matching, and rule classification.
* **CVE Intelligence & CVSS v3.1 Calculator:** Real-time CVSS v3.1 vector calculator with CISA KEV (Known Exploited Vulnerabilities) indicators and FIRST EPSS probability scoring.

### 2. ⚡ Offensive & Penetration Testing Forge
* **Reverse Shell Studio:** Interactive reverse shell generator supporting Bash, Netcat, Python, PowerShell, Socat, Perl, Ruby, PHP, and NodeJS with dynamic port steppers (`+1`), multi-format encoders (Raw, URL, Linux Base64, PowerShell UTF-16LE), and multi-handler listeners (`nc`, `rlwrap`, `pwncat-cs`, `socat`, `msfconsole`).
* **Offensive Command Crafter:** Syntax generator for MSFVenom payloads, Hydra login brute-forcing across 6 protocols, and web directory fuzzers (FFUF, Gobuster, Feroxbuster).
* **Crypto, Hash & JWT Workbench:** Instant hash format identifier (MD5, SHA1, SHA256, NTLM, bcrypt, Argon2), multi-format encoders/decoders (Base64, Hex, URL, ROT13), and JWT token inspector (detects expiration timestamps and flags `alg: "none"` vulnerabilities).

### 3. ☁️ Cloud Security & DevSecOps
* **AWS IAM Policy Forge:** Visual least-privilege policy generator for S3, DynamoDB, Secrets Manager, and EC2 with automatic HTTPS TLS enforcement (`aws:SecureTransport`).
* **Dockerfile Security Hardener & Linter:** Audits container anti-patterns against CIS Docker Benchmarks (non-root USER, untagged images, missing HEALTHCHECK) and generates hardened multi-stage distroless templates.
* **Kubernetes Pod Hardener:** Generates hardened Pod/Deployment YAML complying with Kubernetes Pod Security Standards (Restricted Profile).

### 4. 🌐 Networking & Hardware Infrastructure
* **IPv4 Subnet & CIDR Visualizer:** Interactive CIDR slider (`/8` to `/32`) computing network addresses, wildcard masks, broadcasts, usable ranges, and 32-bit binary bit-level boundary breakdowns.
* **Cisco IOS Config Generator:** Cisco switch/router CLI generator with 802.1Q trunks, BPDU guard, sticky MAC port security, SSH v2 2048-bit RSA lockdown, and OSPF Area 0 routing.

### 5. 🖥️ SysAdmin & Hardening
* **Active Directory PowerShell Forge:** Generates production PowerShell scripts for user lifecycle management, stale account audits, and legacy protocol lockdown (disabling LLMNR, NetBIOS over TCP/IP, and WPAD to stop Responder NTLM relaying).
* **Linux CIS Hardening Deck:** Copy-paste hardening one-liners for SSH root lockdown, UFW firewall default-deny policies, SUID binary privilege audits, and sysctl network stack protections.

---

## 🛠️ Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) v18 or later

### Installation & Run Locally
```bash
# Clone or navigate to the directory
cd cyberforge

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build
```bash
npm run build
```

---

## 🌐 Free Deployment (Vercel / Netlify / GitHub Pages)

### Vercel
1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Framework Preset: **Vite**.
4. Click **Deploy** ($0 cost forever).

---

## 📄 License
MIT License. Built for security analysts, engineers, and researchers.
