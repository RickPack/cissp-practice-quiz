# D3: before and after

The 22 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. Both readers matched every key, and no key looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D3-0032: Key escrow and recovery (REWRITE)

Why: throwaways: managers know each password, one password for each laptop, or backups in the employee's own cloud.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company's laptops use full-disk encryption, and each employee chooses a passphrase. An employee left without warning, and nobody can unlock the laptop that holds a project's files. The company wants to be sure that this cannot happen with any laptop. Which practice would MOST reliably achieve that?

- A. Having staff keep the passphrase in a password manager app  
  _Still personal: a password manager is good practice, but the entry leaves with the employee._
- B. Having staff copy their project files to a server each week  
  _Relies on habit: copies on a server are wise, but a missed week leaves the files locked away._
- **C. Storing recovery keys centrally, released by two people**
- D. Collecting the passphrase during each exit interview  
  _Fails in this case: the employee left without warning, so there was no interview._

Explanation: Key escrow keeps a recovery key that does not depend on the user. The company can unlock any laptop, and requiring two people to release a key limits misuse. A password manager is useful, but the entry still belongs to the person who left. Weekly copies help, but they rely on habit and can miss recent work. An exit interview does not happen when someone leaves without warning.

<details><summary>Before</summary>

A company encrypts employee laptops with full-disk encryption. An employee leaves unexpectedly, and the laptop holds critical project files. Which practice would MOST reliably have preserved access to the data?

- A. Requiring managers to know each team member's password
- B. Backing up each laptop nightly to the employee's own cloud account
- **C. Escrowing recovery keys centrally under dual control**
- D. Using the same encryption password on every laptop

</details>

### D3-0058: Trusted timestamping (LIGHT FIX)

Why: debatable: one timestamp may not hold for ten years unless it is renewed.

**After.** A company must be able to prove, ten years from now, that a signed contract existed in its current form on today's date, even after the signing certificate has expired. What should it add?

- A. A SHA-256 hash of the contract stored alongside it  
  _A hash proves the contract has not changed, but not when it existed._
- B. Re-signing the contract each year with a new certificate  
  _Re-signing shows that the contract existed at each re-signing, not on the original date._
- C. Storage of the contract in a well-protected database  
  _A database does not provide independent proof of time._
- **D. A trusted timestamp on the signature, renewed when needed**

Explanation: A trusted timestamp from a timestamping authority proves that the signature, and therefore the document, existed at a specific time while the certificate was valid. The timestamp's own certificate also ages, so long-term archives add a fresh timestamp before the old one expires.

<details><summary>Before</summary>

A company must be able to prove, ten years from now, that a signed contract existed in its current form on today's date, even after the signing certificate has expired. What should it add?

- A. A SHA-256 hash of the contract stored alongside it
- B. Re-signing the contract each year with a new certificate
- C. Storage of the contract in a well-protected database
- **D. A trusted timestamp on the signature**

</details>

### D3-0067: State machine model (LIGHT FIX)

Why: the key is the only bare term.

**After.** Which model concept holds that a system starts in a secure state and that every transition must also leave it in a secure state?

- **A. State machine model**
- B. Take-Grant model  
  _Take-Grant models how rights can be passed between subjects._
- C. Brewer-Nash model  
  _Brewer-Nash prevents access that would create a conflict of interest._
- D. Lattice-based model  
  _Lattice models define access by bounded levels, not by state transitions._

Explanation: The state machine model defines security by the system's states: if it starts secure and every transition preserves security, it can never enter an insecure state.

<details><summary>Before</summary>

Which model concept holds that a system starts in a secure state and that every transition must also leave it in a secure state?

- **A. State machine model**
- B. Take-Grant model for transferring rights between subjects
- C. Brewer-Nash model for preventing conflicts of interest
- D. Lattice-based model that uses upper and lower bounds of access

</details>

### D3-0069: Community cloud (LIGHT FIX)

Why: the key is the only bare term.

**After.** Several regional hospitals share a cloud environment built for their common regulatory needs. Which deployment model is this?

- A. Public cloud  
  _A public cloud is open to the general public._
- B. Private cloud  
  _A private cloud serves one organization._
- **C. Community cloud**
- D. Hybrid cloud  
  _A hybrid cloud links two or more different models, such as private and public._

Explanation: A community cloud is shared by organizations with common concerns, such as regulatory requirements, and may be managed by them or a third party.

<details><summary>Before</summary>

Several regional hospitals share a cloud environment built for their common regulatory needs. Which deployment model is this?

- A. Public cloud open to any customer
- B. Private cloud for a single organization
- **C. Community cloud**
- D. Hybrid cloud linking on-premises and public resources

</details>

### D3-0073: Registration authority (LIGHT FIX)

Why: option styles differ; a protocol name is offered as an entity.

**After.** In a PKI, which entity verifies the identity of certificate requesters before the certificate authority issues a certificate?

- A. Validation authority  
  _A validation authority, such as an OCSP responder, reports whether certificates are still valid._
- B. CRL distribution point  
  _A CRL distribution point publishes revoked certificates._
- **C. Registration authority**
- D. Key recovery agent  
  _A key recovery agent restores lost or escrowed keys._

Explanation: The registration authority checks the requester's identity and passes approved requests to the CA, which signs the certificate.

<details><summary>Before</summary>

In a PKI, which entity verifies the identity of certificate requesters before the certificate authority issues a certificate?

- A. Online Certificate Status Protocol responder
- B. Certificate revocation list distribution point
- **C. Registration authority**
- D. Key escrow agent

</details>

### D3-0074: Mantraps (REWRITE)

Why: throwaways: a sign, or a camera that is reviewed the next day; also uses the dated term 'mantrap' (accuracy backlog).

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Staff at a data center often hold the entrance door for people they do not recognize. Extra training has not changed this, and it happens at all hours. Which physical control BEST prevents it?

- A. A guard who checks badges at the entrance during the day  
  _Part of the time: a guard can stop people, but the problem also happens at night._
- B. A camera with software that alerts on a second person  
  _Detects, does not prevent: the alert is useful, but the second person is already inside._
- C. A door reader that asks for both a badge and a fingerprint  
  _Wrong gap: two factors verify the first person, but the door still opens wide enough for two._
- **D. A vestibule (mantrap) that admits one person at a time**

Explanation: An access control vestibule, also called a mantrap, has two interlocked doors. The second door opens only after the first has closed and one person has been verified, so nobody can follow a colleague through. It works day and night and does not depend on staff to challenge strangers. A stronger reader checks the person who uses it, but not the one who walks in behind.

<details><summary>Before</summary>

Staff at a data center often let unknown people follow them through the entrance door. Which physical control BEST prevents this?

- A. A sign reminding employees to challenge anyone they do not recognize
- B. A camera that records the entrance for review the next day
- C. A second badge reader placed further down the same hallway
- **D. A mantrap or turnstile that admits one person per badge**

</details>

### D3-0076: Economy of mechanism (REWRITE)

Why: throwaways: pick the design that attackers will not understand, or run both side by side.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Two designs for a new authentication service meet the requirements and cost the same. One is a custom protocol with many options, written by respected experts. The other is a small public standard with few options. Which choice and reason BEST follow secure design principles?

- A. The custom design, because experts wrote it for this use  
  _Trusts the author: expert work is valuable, but a large custom design is still harder to check._
- **B. The standard, because there is less in it to go wrong**
- C. The custom design, because its options allow for growth  
  _Adds complexity: room to grow is attractive, but unused options are extra places for flaws._
- D. The standard, because more vendors sell products for it  
  _Right choice, wrong reason: a wide market is convenient, but it says little about security._

Explanation: Economy of mechanism favors small, simple designs. Less code and fewer options leave fewer places for flaws and mistakes, and a small design is easier to review. Experts can also make errors in a complex protocol, and each unused option is something to configure and attack. A wide choice of vendors is a commercial advantage, but it is not what makes the design secure.

<details><summary>Before</summary>

Two designs for a new authentication service meet the requirements. One uses a large custom protocol with many options; the other uses a small, well-understood standard. Which should the architect choose?

- A. The custom protocol, since attackers will not understand how it works
- **B. The simpler standard, since less complexity means fewer flaws and easier review**
- C. The custom protocol, since more options give administrators more flexibility
- D. Both, running side by side, so users can choose whichever they prefer

</details>

### D3-0079: Common Criteria security target (LIGHT FIX)

Why: the key is the only bare term.

**After.** Under Common Criteria, which vendor document states the security claims for one specific product that will be evaluated?

- **A. Security target**
- B. Protection profile  
  _A protection profile defines requirements for a product category, not one product._
- C. Assurance package  
  _An assurance package, such as an EAL, sets how rigorous the evaluation is. The security target names the one it uses._
- D. Evaluation report  
  _The evaluation report is written by the laboratory, not the vendor, and it gives the results._

Explanation: The security target describes the specific product (the target of evaluation) and its security functions and claims, often by conforming to a protection profile.

<details><summary>Before</summary>

Under Common Criteria, which vendor document states the security claims for one specific product that will be evaluated?

- **A. Security target**
- B. Protection profile written for a whole category of products
- C. Evaluation assurance level assigned after testing is complete
- D. Authorization to operate issued by the customer's senior official

</details>

### D3-0082: Data residency in cloud (REWRITE)

Why: throwaways: the cheapest region, or backups abroad when the law forbids it.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A law says that citizen records, including backups, must stay in the country. A cloud provider has a region there, but by default it copies backups to a region abroad. What is the BEST approach?

- A. Use the in-country region, and encrypt the copies abroad  
  _Wrong requirement: encryption protects the content, but the copies would still be abroad._
- B. Use the in-country region, and log access to the copies  
  _Wrong requirement: logs show who opened the copies, but the copies would still be abroad._
- C. Use a cheaper region abroad, and hold the keys at home  
  _Wrong requirement: local keys add control, but the records themselves would leave the country._
- **D. Use the in-country region, and rule out copies elsewhere**

Explanation: The law is about where the records are, and it covers backups. The company has to choose the in-country region, turn off copying to other regions, and have the contract commit the provider to that. The contract should also cover support access from abroad. Encryption and local keys protect the content, and logs show who opened it, but the records would still sit outside the country.

<details><summary>Before</summary>

A law requires that certain citizen records stay within the country. The company is moving the records to a public cloud provider. What is the BEST approach?

- A. Rely on the provider's statement that data stays in-country
- B. Encrypt the records and then store them in whichever cloud region is the cheapest
- C. Store the records in-country but replicate backups abroad
- **D. Use an in-country region and secure contract terms that keep the data there**

</details>

### D3-0089: Securing wiring closets (REWRITE)

Why: throwaways: ask staff to keep the doors closed, or put up a sign.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** In a shared office building, a company's wiring closets are unlocked. Building maintenance staff need to enter them several times a month to reach electrical panels. What is the BEST improvement?

- A. Install cameras that record each person who goes in  
  _Detects, does not prevent: footage helps an investigation, but the doors stay open._
- B. Disable the unused network ports inside the closets  
  _One path closed: this is good practice, but someone inside can still tap or unplug live cables._
- **C. Fit badge locks that log entry, and inspect regularly**
- D. Have maintenance staff sign a confidentiality agreement  
  _Wrong people: an agreement binds maintenance staff, but it does not stop a stranger from walking in._

Explanation: Wiring closets hold equipment that someone could tap, unplug, or replace. Badge locks keep strangers out and still let approved maintenance staff in, and the log shows who entered and when. Regular inspection finds devices that should not be there. Cameras record an intruder without stopping one. Disabled ports and signed agreements help, but the closets would still be open to anyone.

<details><summary>Before</summary>

In a multi-tenant office building, the company's wiring closets are unlocked and shared with building maintenance. What is the BEST improvement?

- A. Ask building maintenance staff to keep the closet doors closed
- B. Post a sign on each closet door saying authorized personnel only
- **C. Lock the closets with logged access control and inspect them**
- D. Install cameras that record everyone entering the closets

</details>

### D3-0097: Fault injection attacks (LIGHT FIX)

Why: the key is the only bare term.

**After.** An attacker briefly drops the supply voltage to a smart card at the exact moment it checks a PIN, causing the card to skip the check. What type of attack is this?

- A. Timing analysis attack  
  _Timing analysis measures how long operations take. It does not disturb the card._
- B. Chosen-plaintext attack  
  _Chosen-plaintext attacks analyze encryptions of chosen inputs._
- **C. Fault injection attack**
- D. PIN dictionary attack  
  _A dictionary attack guesses PINs rather than disturbing hardware._

Explanation: Fault injection deliberately disturbs hardware, for example with voltage or clock glitches, so it makes errors such as skipping a security check. Tamper detection and redundant checks are countermeasures.

<details><summary>Before</summary>

An attacker briefly drops the supply voltage to a smart card at the exact moment it checks a PIN, causing the card to skip the check. What type of attack is this?

- A. Birthday attack against the card's hashing algorithm
- B. Chosen-plaintext attack against the card's encryption keys
- **C. Fault injection attack**
- D. Dictionary attack against the user's PIN

</details>

### D3-0105: Salting password hashes (LIGHT FIX)

Why: unclear: two options do not fit the question "What should be added?".

**After.** A review of a password database shows that users with the same password have identical stored hashes. Which change BEST fixes this?

- A. Switch the password hashing from SHA-1 to SHA-256  
  _A stronger unsalted hash still gives identical hashes for identical passwords and is fast to attack._
- B. Add one secret value to the passwords before hashing them  
  _A shared secret value, called a pepper, can help, but identical passwords would still give identical hashes._
- **C. Add a unique random salt to each password, and hash slowly**
- D. Encrypt the password table at rest with AES-256  
  _Encryption at rest does not help once the table is read by the application or stolen with its key, and identical hashes remain._

Explanation: A unique salt makes identical passwords produce different hashes and defeats precomputed tables. A slow, adaptive algorithm also makes guessing expensive.

<details><summary>Before</summary>

A review of a password database shows that users with the same password have identical stored hashes. What should be added?

- A. Switch from SHA-1 to SHA-256 for the password hashes
- B. The same fixed value appended to every password before hashing
- **C. A unique random salt for each password, with a slow hashing algorithm**
- D. Encrypt the whole password table with AES-256 at rest

</details>

### D3-0116: Client-side session state (REWRITE)

Why: throwaways: encode the cookie, or repeat the role in a hidden field.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A web application keeps the user's role in a cookie that is marked Secure and HttpOnly. A tester edits the cookie in the browser from "user" to "admin" and gains administrator access. What is the BEST fix?

- A. Shorten the lifetime of the cookie to a few minutes  
  _Wrong threat: a short lifetime limits a stolen cookie, but an edited one works at once._
- **B. Look up the role on the server for each request**
- C. Limit the cookie to the site with a SameSite setting  
  _Wrong threat: SameSite limits requests from other sites, but the tester is using the site itself._
- D. Require a second factor before the cookie is issued  
  _Wrong threat: a second factor proves who the user is, but the user can still edit the role._

Explanation: Users can change anything that is stored in their own browser. The server has to make the decision from data that it controls, so it should look up the role itself. Signing the cookie and checking the signature would also reveal the change. A short lifetime, SameSite, and a second factor protect against theft and misuse by others, but here the user is the one who edits the cookie.

<details><summary>Before</summary>

A web application stores the user's role in an unsigned cookie. A tester changes the value from "user" to "admin" and gains administrator access. What is the BEST fix?

- A. Base64-encode the cookie value so the role is harder to read
- **B. Keep authorization on the server, or sign and verify client-side state**
- C. Add a hidden form field that repeats the user's role on each request
- D. Mark the role cookie as HttpOnly and Secure so that scripts cannot read it

</details>

### D3-0120: Limiting wildcard certificates (LIGHT FIX)

Why: wrong (accuracy backlog): sensitive services with their own certificates can still be impersonated while the wildcard key sits on weak hosts.

**After.** A company uses one wildcard certificate for *.example.com on 60 servers, including low-security test hosts. What is the BEST improvement?

- A. Keep the wildcard certificate but rotate its key every 90 days  
  _Rotation shortens exposure, but one compromised test host still exposes every service._
- **B. Retire the wildcard, and give each service its own certificate**
- C. Store the wildcard key in a vault each team can pull from  
  _A vault controls distribution but still puts the same key on low-security hosts._
- D. Monitor certificate transparency logs for misissued certificates  
  _CT monitoring catches misissuance, not theft of the shared key from a weak host._

Explanation: The same private key sits on 60 servers. Someone who takes it from a weak test host can pose as any name that the wildcard covers. Giving only the sensitive services their own certificates would not fix this, because the wildcard would still match their names. With separate certificates, a stolen key affects one service.

<details><summary>Before</summary>

A company uses one wildcard certificate for *.example.com on 60 servers, including low-security test hosts. What is the BEST improvement?

- A. Keep the wildcard certificate but rotate its key every 90 days
- **B. Limit wildcards and give sensitive services their own certificates**
- C. Store the wildcard key in a vault each team can pull from
- D. Monitor certificate transparency logs for any misissued certificates

</details>

### D3-0128: Adding an API tier (REWRITE)

Why: throwaways: hide the credentials better, or push an app update with each new password.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A mobile app connects directly to a company's database over the internet. The connection uses TLS, and each copy of the app contains the same database account. What is the BEST architectural change?

- A. Have the app fetch the password from a vault at startup  
  _Moves the secret, briefly: a vault is good for servers, but the password still ends up on the phone._
- **B. Place an API between them that authorizes each user**
- C. Have the database accept known devices and no others  
  _Narrower, still direct: device checks help, but a known phone could still send any query the account allows._
- D. Give each customer a separate account on the database  
  _Better tracking, same exposure: separate accounts help, but the database still faces the internet._

Explanation: Anything inside an app can be extracted by the person who holds the phone. With an API in between, the app carries no database account, each request is checked for that user, and the database is no longer reachable from the internet. A vault still delivers the password to the phone. Separate accounts and known devices narrow the exposure, but clients would still talk to the database directly.

<details><summary>Before</summary>

A mobile app connects directly to the company's database over the internet, using database credentials embedded in the app. What is the BEST architectural change?

- A. Obfuscate the app so the embedded credentials are harder to extract
- **B. Add an API tier with per-user authorization and no database credentials in the app**
- C. Change the database password every month and push an app update each time
- D. Require TLS for the app's direct connection to the database

</details>

## The other 7

### D3-0008: Certificate revocation after key compromise (REWRITE)

Why: throwaways: wait 30 days, or keep using the exposed certificate.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** The private key for a company's public web server certificate sat in a code repository that was open to the internet for two hours. The repository is private again, and the key has been deleted from it. The available logs show no downloads. What should the security team do FIRST?

- A. Search other logs for use of the key before changing it  
  _Wrong order: the search is worth doing, but someone with a copy could impersonate the site in the meantime._
- B. Renew the certificate early, and keep the same key pair  
  _Same weakness: the certificate would be new, but the exposed key would still be behind it._
- C. Move the key into a hardware module, and keep using it  
  _Too late for this key: hardware protects a key from now on, but it cannot recall a copy made earlier._
- **D. Get a new key pair and certificate, and revoke the old**

Explanation: A private key that has been public must be treated as compromised. Quiet logs do not prove that nobody copied it. A new key pair with a new certificate takes the exposed key out of use, and revoking the old certificate tells clients to stop trusting it. Renewing with the same key pair, or moving that key somewhere safer, leaves any stolen copy working. Investigation can continue after that.

<details><summary>Before</summary>

An e-commerce company learns that the private key for its public web server certificate was included in a code repository that was briefly public. There is no evidence yet of misuse. What should the security team do FIRST?

- A. Monitor web traffic for 30 days to confirm whether the key was misused
- B. Remove the key from the repository history and continue using the same certificate
- C. Notify all customers that their payment data may have been compromised
- **D. Revoke the certificate and replace it with one using a newly generated key pair**

</details>

### D3-0030: Birthday attack (LIGHT FIX)

Why: the explanation should say that the square root is an estimate.

**After.** A system uses a 64-bit hash to detect duplicate records. Roughly how many random records must be hashed before there is about a 50% chance that two share the same hash?

- **A. About 2^32**
- B. About 2^64  
  _2^64 is the total number of possible hash values, far more than needed for a collision._
- C. About 2^63  
  _2^63 is roughly the average effort to find a match for one specific hash, not any collision._
- D. About 2^16  
  _2^16 is far too few to make a collision likely in a 64-bit space._

Explanation: By the birthday paradox, a collision becomes likely after roughly the square root of the number of possible values: sqrt(2^64) = 2^32. This is an estimate. The exact 50% point is about 1.2 times that number.

<details><summary>Before</summary>

A system uses a 64-bit hash to detect duplicate records. Roughly how many random records must be hashed before there is about a 50% chance that two share the same hash?

- **A. About 2^32**
- B. About 2^64
- C. About 2^63
- D. About 2^16

</details>

### D3-0053: UEFI Secure Boot (LIGHT FIX)

Why: unclear: Secure Boot stops the changed bootloader from running, not from being changed.

**After.** Malware on a laptop has changed the bootloader so that the malware runs before the operating system. Which technology would BEST have stopped the changed bootloader from running?

- A. Antivirus that scans files after the OS loads  
  _The malware runs before the antivirus starts._
- B. Full-disk encryption without boot verification  
  _Encryption protects data at rest but does not verify boot code._
- **C. UEFI Secure Boot verifying signed boot components**
- D. A BIOS setup password set by the administrator  
  _A setup password protects firmware settings, not the bootloader on disk._

Explanation: Secure Boot checks the digital signature of each boot component before running it, so a changed bootloader will not run.

<details><summary>Before</summary>

Malware on a laptop has modified the bootloader so that it loads before the operating system. Which technology would BEST have prevented this?

- A. Antivirus that scans files after the OS loads
- B. Full-disk encryption without any boot verification
- **C. UEFI Secure Boot verifying signed boot components**
- D. A BIOS setup password

</details>

### D3-0064: Site selection hazards (REWRITE)

Why: throwaways: three options cite facts that the question never gives, one of them the commute.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company needs a data center that will keep running through severe storms. Site 1 is newer and costs less, but it stands in a floodplain and draws its power from one substation. Site 2 is an older building on high ground, with feeds from two substations. Which is the STRONGEST argument for Site 2?

- A. Its extra cost can be offset by lower insurance premiums  
  _Wrong goal: savings help the budget, but the requirement is to keep running._
- **B. It avoids the main hazard and a single point of failure**
- C. Its position on high ground makes intruders easy to see  
  _Wrong threat: good sight lines help security, but the stated concern is storms._
- D. Its two power feeds remove the need for backup generators  
  _Goes too far: two feeds are better than one, but a storm can take out both._

Explanation: The company needs to keep running through storms, so flood risk and power matter most. High ground avoids the flood, and two substations mean that one failure does not cut the power. Lower premiums may be real, but they pay for damage and do not prevent an outage. Two feeds do not replace generators, because a severe storm can bring down the wider grid.

<details><summary>Before</summary>

A company is choosing between two data center sites. Site 1 is cheaper but lies in a floodplain under an airport flight path. Site 2 costs more but has low natural hazard exposure and diverse utility feeds. Which factor MOST favors Site 2?

- A. Site 2's newer building and modern cooling plant
- **B. Lower hazard exposure and redundant utility feeds**
- C. Site 2's shorter daily commute for the operations staff
- D. Site 2's larger floor space for future growth

</details>

### D3-0070: Hardening IoT devices (LIGHT FIX)

Why: unclear: the question does not say that the sensors allow these settings to be changed.

**After.** A company installs 200 smart building sensors. Scans show that they all accept the manufacturer's default administrator password over Telnet. Both settings can be updated on each sensor from the management console. What should be done FIRST?

- A. Scan the sensors weekly and alert on any open Telnet port  
  _Scanning finds the problem again each week but leaves the default password and Telnet in place._
- B. Block Telnet at the core firewall and leave the sensors as they are  
  _A core firewall rule helps, but anyone on the same segment can still log in with the default password._
- C. Move the sensors to the guest Wi-Fi network so they are separate from users  
  _Guest Wi-Fi is not a secure segment and leaves the defaults in place._
- **D. Change the default credentials and disable Telnet on every sensor**

Explanation: Default credentials on an exposed management service are an easy way in. Changing them and disabling unneeded, insecure services closes the obvious path.

<details><summary>Before</summary>

A company installs 200 smart building sensors. Scans show they all accept the manufacturer's default administrator password over Telnet. What should be done FIRST?

- A. Scan the sensors weekly and alert on any open Telnet port
- B. Block Telnet at the core firewall and leave the sensors as they are
- C. Move the sensors to the guest Wi-Fi network so they are separate from users
- **D. Change the default credentials and disable Telnet on every sensor**

</details>

### D3-0102: Prioritizing hypervisor patches (REWRITE)

Why: throwaways: patch neither, or wait for the quarterly window.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** One host runs 20 production virtual machines. On the same day, critical patches arrive for its hypervisor and for an application on one of the machines. The two flaws are equally severe and equally easy to exploit. There is time for one patch tonight. Which should be installed FIRST?

- A. The application's, because users connect to it directly  
  _Already counted: direct contact can make a flaw easier to exploit, but the two are equally easy here._
- B. The application's, because its outage affects fewer users  
  _Easier, not safer: a small outage is convenient, but it leaves 20 machines exposed for longer._
- C. The hypervisor's, because its patches take longer to test  
  _Right patch, wrong reason: testing time affects the schedule, but it does not show which risk is greater._
- **D. The hypervisor's, because the flaw exposes 20 systems**

Explanation: The two flaws are equally severe and equally easy to exploit, so the number of systems at risk decides. The hypervisor controls each machine on the host, and an attacker who breaks it could reach all 20. The application's flaw puts one machine at risk. A smaller outage and direct contact with users are fair points in general, but they do not outweigh that difference here.

<details><summary>Before</summary>

A host runs several production VMs. Critical patches of comparable severity and exploitability are released for its hypervisor and for one application in a guest VM. Which should generally be patched FIRST?

- A. The guest application, since users interact with it directly
- B. Both together during the next scheduled quarterly maintenance window
- C. Neither, since virtualization isolates the host from every guest
- **D. The hypervisor, since compromising it affects every VM on the host**

</details>

### D3-0109: Software-defined perimeter (LIGHT FIX)

Why: the key is the only bare term.

**After.** Which approach keeps application services invisible to unauthenticated users and opens network access only after identity and device checks succeed?

- A. A stateful perimeter firewall  
  _A perimeter firewall filters by address and port. It does not check users and devices before showing a service._
- B. A web application firewall  
  _A web application firewall filters requests to services that anyone can still see._
- **C. A software-defined perimeter**
- D. A site-to-site VPN tunnel  
  _A site-to-site VPN connects whole networks, not individual verified users._

Explanation: A software-defined perimeter hides services behind a controller. Only authenticated, verified users and devices are allowed to connect, so attackers cannot even see the targets.

<details><summary>Before</summary>

Which approach keeps application services invisible to unauthenticated users and opens network access only after identity and device checks succeed?

- A. A flat network with a single strong perimeter firewall at the internet edge
- B. A web application firewall in front of every service
- **C. A software-defined perimeter**
- D. A site-to-site VPN that connects every branch to the main office network

</details>
