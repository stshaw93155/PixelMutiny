Website Security Issues + One-Liner Fixes
Injection attacks
Issue	Fix
SQL Injection	Use parameterized queries/prepared statements or an ORM, never string-concatenate SQL
NoSQL Injection	Validate input types and strip $ operators; use schema validation (Zod/Mongoose)
Command Injection	Never pass user input to shell; use safe APIs with argument arrays
LDAP/XPath/XML Injection	Escape and validate input with allow-lists
Template Injection (SSTI)	Never render user input as a template; use sandboxed engines
Header/CRLF Injection	Strip \r\n from any value placed in headers
Log Injection	Sanitize newlines/control chars before logging
Client-side attacks
Issue	Fix
XSS (Stored/Reflected/DOM)	Escape output, avoid innerHTML, sanitize with DOMPurify, add a strict CSP
CSRF	Use anti-CSRF tokens + SameSite=Lax/Strict cookies
Clickjacking	Set X-Frame-Options: DENY or CSP frame-ancestors 'none'
Open Redirect	Only redirect to allow-listed URLs/paths
Tabnabbing	Add rel="noopener noreferrer" on target="_blank" links
Malicious third-party scripts	Use Subresource Integrity (SRI) and limit external scripts
Magecart/skimming	Strict CSP + monitor script changes on payment pages
Prototype Pollution	Freeze/validate objects, block __proto__/constructor keys, update libs
Authentication & sessions
Issue	Fix
Brute force / credential stuffing	Rate-limit logins, add lockout/CAPTCHA, enable MFA
Weak passwords	Enforce length (12+), check against breached lists, hash with bcrypt/argon2
Session hijacking	HttpOnly; Secure; SameSite cookies + HTTPS everywhere
Session fixation	Regenerate session ID after login
Insecure password reset	Single-use, short-expiry random tokens; don't reveal if email exists
JWT flaws (none alg, weak secret)	Pin the algorithm, use strong secrets/keys, short expiry + refresh rotation
Insecure "remember me"	Use random revocable tokens, never store credentials
User enumeration	Return identical generic errors for login/reset/signup
Access control
Issue	Fix
Broken Access Control	Enforce authorization server-side on every request, deny by default
IDOR	Check object ownership on every lookup; use unguessable IDs
Privilege escalation	Role-based checks server-side, never trust client role fields
Mass assignment	Allow-list accepted fields in request bodies
Path Traversal / LFI	Normalize paths, allow-list filenames, never use raw user paths
Forced browsing / exposed admin	Put admin behind auth + IP restriction + MFA
Server-side & request attacks
Issue	Fix
SSRF	Allow-list outbound hosts, block internal IP ranges and metadata endpoints
XXE	Disable external entities/DTDs in the XML parser
Insecure Deserialization	Don't deserialize untrusted data; use JSON with schema validation
RCE	Patch everything, avoid eval, run with least privilege in containers
HTTP Request Smuggling	Keep proxy/server updated, normalize HTTP parsing, use HTTP/2 end-to-end
Host Header Attack	Validate Host against an allow-list
Race conditions	Use DB transactions, locks, and idempotency keys
CORS misconfiguration	Allow-list specific origins, never * with credentials
File upload
Issue	Fix
Malicious file upload	Validate type by content (not extension), rename files, store outside webroot, scan with AV
Zip bomb / huge files	Set size limits and decompress limits
Stored files executing	Serve uploads from a separate domain/bucket with no-execute
Denial of service
Issue	Fix
DDoS (volumetric/L7)	Put it behind Cloudflare/CDN/WAF with rate limiting
Slowloris	Set short connection/header timeouts on the server/reverse proxy
ReDoS (regex)	Avoid nested quantifiers, use safe regex engines, set timeouts
API abuse / scraping	Rate-limit per IP/user/token, require API keys
Resource exhaustion	Cap request size, pagination limits, query depth/complexity (GraphQL)
Bot traffic / spam	CAPTCHA (Turnstile/hCaptcha) + bot protection
Transport & network
Issue	Fix
No HTTPS / MITM	Force HTTPS, redirect HTTP, enable HSTS
Weak TLS config	TLS 1.2+ only, disable old ciphers, test on SSL Labs
Expired certs	Auto-renew with Let's Encrypt/certbot
DNS hijacking/spoofing	Enable DNSSEC, registrar lock, 2FA on DNS account
Subdomain takeover	Remove dangling DNS records pointing to deleted services
Exposed ports/services	Firewall everything, only open 80/443 (SSH via key + restricted IP)
Data & configuration
Issue	Fix
Sensitive data exposure	Encrypt at rest + in transit, collect only what you need
Hardcoded secrets/API keys	Use env vars/secret manager, rotate leaked keys, scan with gitleaks
Exposed .env, .git, backups	Block dotfiles/backups in server config, keep them out of webroot
Verbose error messages	Show generic errors to users, log details server-side
Directory listing	Disable autoindex on the server
Default credentials	Change all defaults on first setup
Debug mode in production	Turn off debug/dev tools in prod
Missing security headers	Add CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
Insecure cookies	Set Secure, HttpOnly, SameSite
Cloud misconfig (open S3 buckets)	Block public access by default, least-privilege IAM
Insecure database exposure	DB on private network only, strong creds, no public port
Supply chain & dependencies
Issue	Fix
Vulnerable dependencies	Run npm audit/Dependabot/Snyk and update regularly
Malicious packages / typosquatting	Lock versions, verify package names, review new deps
Compromised CI/CD	Least-privilege tokens, protect secrets, require reviews on deploys
Outdated CMS/plugins (WordPress etc.)	Auto-update and remove unused plugins/themes
API-specific
Issue	Fix
Broken object-level auth	Verify ownership per object on every endpoint
Excessive data exposure	Return only needed fields (use DTOs/serializers)
GraphQL introspection/deep queries	Disable introspection in prod, limit depth/complexity
Unauthenticated endpoints	Require auth by default, allow-list public routes
Webhook spoofing	Verify signatures (HMAC) on incoming webhooks
Social engineering & human
Issue	Fix
Phishing / fake lookalike sites	Set up SPF, DKIM, DMARC; register lookalike domains; train staff
Admin account takeover	Mandatory MFA + unique passwords + password manager
Insider threat / over-permissioned users	Least privilege + audit logs
Email spoofing	Enforce DMARC p=reject