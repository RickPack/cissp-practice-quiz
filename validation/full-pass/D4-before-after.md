# D4: before and after

The 23 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. Both readers matched every key, and no key looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D4-0012: Stateful inspection firewalls (LIGHT FIX)

Why: unclear: a stateful firewall also allows new connections that match a rule, not only return traffic.

**After.** What does a stateful firewall do that a simple packet filter does not?

- A. Inspect the full application payload of every packet for malware  
  _Full payload inspection is a feature of next-generation or application-layer firewalls, not the defining feature of stateful inspection._
- **B. Track connections and match return traffic to a known session**
- C. Block traffic based on source and destination port numbers  
  _Port-based filtering is what a simple packet filter already does._
- D. Translate private internal addresses to a single public address  
  _Address translation is NAT, not what makes a firewall stateful._

Explanation: A stateful firewall keeps a table of current connections. A new connection must match a rule, and return traffic is allowed when it belongs to a connection in the table.

<details><summary>Before</summary>

What does a stateful firewall do that a simple packet filter does not?

- A. Inspect the full application payload of every packet for malware
- **B. Track connections and allow only return traffic for established sessions**
- C. Block traffic based on source and destination port numbers
- D. Translate private internal addresses to a single public address

</details>

### D4-0026: Third-party remote access (REWRITE)

Why: throwaways: a shared domain administrator account, or remote desktop open to the internet.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A vendor patches one industrial control server about twice a year. The plant wants the vendor to reach that server alone, during approved work, and it wants to review afterward everything that was done. Which remote access method fits BEST?

- A. A site-to-site VPN with firewall rules for that server  
  _The rules limit where the vendor can go, but the tunnel stays up all year and does not record the work._
- B. A vendor VPN account that requires MFA at each sign-in  
  _MFA confirms who is connecting. It does not limit the vendor to one server or record the session._
- C. A remote support agent left running on that server  
  _The agent reaches one server, but it stays open between visits, when nobody should be connecting._
- **D. A jump host session, enabled per visit and recorded**

Explanation: A jump host gives the vendor one controlled path to one server. Staff enable it for each visit and can replay the session later. A filtered site-to-site tunnel limits reach, but it is always on. MFA confirms the person and nothing more. A support agent waits on the server between visits, which is an avoidable risk on a control system.

<details><summary>Before</summary>

A vendor needs occasional remote access to maintain a single industrial control server. What is the BEST approach?

- A. Give the vendor a permanent site-to-site VPN into the plant network
- B. Share a domain administrator account with the vendor
- C. Expose RDP on the server to the internet with a strong password
- **D. Grant time-limited access via a monitored jump host**

</details>

### D4-0033: Origin lockdown behind a CDN (LIGHT FIX)

Why: incomplete: other customers share the CDN's addresses, so the origin should also authenticate the CDN.

Reader note: Allowing only the CDN's address ranges can still be bypassed by an attacker using the same CDN, so origin authentication would also be needed.

**After.** A company's website sits behind a CDN with a web application firewall, but attackers are sending exploits directly to the origin server's public IP address, bypassing the WAF. What should the security team do FIRST?

- A. Add more signatures to the CDN's WAF rules  
  _More WAF rules do not help when attackers bypass the WAF entirely._
- B. Move the origin to a new public IP and keep it secret  
  _A new IP is found again quickly. Origin access must be restricted to the CDN._
- **C. Allow origin traffic only from the CDN's address ranges**
- D. Add host firewall rules that block known attacker IPs  
  _Blocklists chase attackers. Allowing only the CDN closes the bypass._

Explanation: Accepting traffic only from the CDN forces requests through the WAF, and it can be done quickly. Next, change the exposed address and have the origin check a client certificate or a secret header, because other customers of the same CDN share its address ranges.

<details><summary>Before</summary>

A company's website sits behind a CDN with a web application firewall, but attackers are sending exploits directly to the origin server's public IP address, bypassing the WAF. What should the security team do FIRST?

- A. Add more signatures to the CDN's WAF rules
- B. Move the origin server to a new public IP and keep it secret
- **C. Allow origin traffic only from the CDN's address ranges**
- D. Add host firewall rules that block known attacker IPs

</details>

### D4-0035: LDAP over TLS (LIGHT FIX)

Why: incomplete: StartTLS on port 389 also protects the bind.

**After.** Applications query a directory server over LDAP on port 389, and bind passwords cross the network in cleartext. Which replacement BEST protects these credentials?

- **A. LDAP over TLS (LDAPS) on port 636**
- B. LDAP with DIGEST-MD5 on port 389  
  _DIGEST-MD5 is deprecated and weak. TLS protects the whole session properly._
- C. LDAP with IP allowlist on port 389  
  _Allowlisting limits who can connect, but the passwords still cross the network in cleartext._
- D. LDAP with client-hashed passwords  
  _A client-side hash becomes the password itself, so capturing it is just as useful to an attacker._

Explanation: LDAPS wraps LDAP in TLS, so bind credentials and query results are encrypted, and the server is authenticated by its certificate. StartTLS, which upgrades a connection on port 389 to TLS, is also a sound choice when the server requires it.

<details><summary>Before</summary>

Applications query a directory server over LDAP on port 389, and bind passwords cross the network in cleartext. Which replacement BEST protects these credentials?

- **A. LDAP over TLS (LDAPS) on port 636**
- B. LDAP on port 389 with SASL DIGEST-MD5 binds
- C. LDAP on port 389 with an IP allowlist on the server
- D. LDAP with passwords hashed by the client before binding

</details>

### D4-0036: WPA3 Simultaneous Authentication of Equals (LIGHT FIX)

Why: imprecise: WPA3 still runs the four-way handshake after SAE.

**After.** What does WPA3-Personal use to stop an attacker from capturing a handshake and guessing the passphrase offline?

- A. Temporal Key Integrity Protocol  
  _TKIP was an interim fix for WEP used by the original WPA and is now deprecated._
- **B. Simultaneous Authentication of Equals**
- C. Wired Equivalent Privacy shared keys  
  _WEP is broken and far weaker than WPA2._
- D. MAC address filtering on the access point  
  _MAC filtering is easily bypassed by spoofing and is not a key exchange._

Explanation: WPA3-Personal uses Simultaneous Authentication of Equals (SAE), a password-authenticated key exchange. The four-way handshake still follows, but it uses a strong key from SAE, so a captured handshake does not help an attacker guess the passphrase offline.

<details><summary>Before</summary>

What does WPA3-Personal use in place of the WPA2 pre-shared key handshake to resist offline dictionary attacks?

- A. Temporal Key Integrity Protocol
- **B. Simultaneous Authentication of Equals**
- C. Wired Equivalent Privacy shared keys
- D. MAC address filtering on the access point

</details>

### D4-0048: Rogue access point detection (REWRITE)

Why: throwaways: hide the network name, or sign a policy each year.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** An employee plugged a consumer wireless router into an office wall jack to get better coverage. The company wants to refuse unknown devices at the jack, and to learn within minutes if a rogue access point goes on the air. Which pair of controls fits BEST?

- A. Port security on switch ports, with wireless intrusion detection  
  _Port security checks MAC addresses, and many consumer routers can copy the address of an allowed computer._
- **B. 802.1X on switch ports, with wireless intrusion detection**
- C. 802.1X on switch ports, with a wireless survey each month  
  _The jacks are covered, but a rogue access point could be on the air for weeks before the next survey._
- D. 802.1X on company Wi-Fi, with wireless intrusion detection  
  _This checks who joins the company's Wi-Fi. The wall jacks still accept any device._

Explanation: With 802.1X, a device must authenticate before the switch port gives it access, so an unknown router gets nothing. Wireless intrusion detection listens all the time and reports a new access point quickly. Port security relies on MAC addresses, which can be copied. A monthly survey is too slow, and 802.1X on Wi-Fi alone leaves the wall jacks open.

<details><summary>Before</summary>

An employee plugged a consumer wireless router into an office wall jack to get better coverage. Which combination BEST detects and prevents this in the future?

- A. Hiding the corporate SSID and rotating its passphrase monthly
- **B. Wireless intrusion detection plus 802.1X authentication on wired switch ports**
- C. Monthly walk-throughs to look for unknown wireless devices
- D. Requiring employees to sign an acceptable use policy each year

</details>

### D4-0061: NTP reflection and amplification (REWRITE)

Why: throwaways: add bandwidth, or move the service to another port; the current fix (update the software) was not mentioned.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** An organization runs a public NTP server. Attackers spoof a victim's address and send the server tiny monlist queries, and the victim receives replies hundreds of times larger. The server must keep giving the time to the public. What is the BEST fix?

- A. Limit how often one address can send monlist queries  
  _A limit slows the attack, but each query that gets through still produces a much larger reply._
- B. Answer time requests from the organization's own networks  
  _This would suit an internal time server. This one must keep serving the public._
- **C. Turn off monlist queries and keep answering time requests**
- D. Sign the server's time replies with NTP authentication  
  _Signing lets a client confirm that a reply is genuine. It does not stop large replies to spoofed queries._

Explanation: Amplification needs a small query that triggers a large reply. The monlist query does this. Ordinary time requests do not, because the reply is about the same size as the request. Turning off monlist, or updating to a version without it, removes the amplifier and keeps the public service. A limit makes the attack smaller but leaves the amplifier in place.

<details><summary>Before</summary>

An organization's public NTP server is seen sending large responses to a victim it never contacted, as part of a DDoS attack. What should the organization do?

- A. Increase the NTP server's bandwidth and processing capacity so it is not overwhelmed
- B. Rate-limit NTP responses to any single address
- **C. Disable the monlist feature and restrict who can query the server**
- D. Move the public NTP service to a nonstandard port

</details>

### D4-0075: On-path attacks (LIGHT FIX)

Why: the key stands out in form, and one wrong answer describes an odd attack.

**After.** What is the term for an attack in which the attacker secretly intercepts and possibly alters traffic between two parties who believe they are talking directly?

- **A. On-path attack**
- B. Flooding attack  
  _A flooding attack overwhelms a service so that others cannot use it._
- C. Phishing attack  
  _Phishing uses deceptive messages to trick people into acting._
- D. Replay attack  
  _A replay attack sends captured messages again later. It does not relay a live conversation._

Explanation: In an on-path attack, also called a man-in-the-middle attack, the attacker sits between the two parties, relaying and possibly changing messages without their knowledge.

<details><summary>Before</summary>

What is the term for an attack in which the attacker secretly intercepts and possibly alters traffic between two parties who believe they are talking directly?

- **A. On-path (man-in-the-middle) attack**
- B. Denial-of-service attack
- C. Brute-force attack
- D. Replay attack against a stored password file

</details>

### D4-0085: Narrow, time-limited firewall rules (REWRITE)

Why: throwaways: approve it because the vendor is the expert, or refuse all access.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A vendor troubleshooting an application asks for an any-to-any firewall rule. The work will take two weeks, and the vendor needs to reach two servers on known ports. What is the BEST response?

- A. Approve it for two weeks, and log all of the vendor's traffic  
  _The end date and the logs help, but the rule opens every system for two weeks._
- B. Approve any port to the two servers for two weeks  
  _This limits the servers but exposes services on them that the vendor does not need._
- **C. Approve the known ports to the two servers for two weeks**
- D. Approve the known ports to the two servers, with no end date  
  _The rule is narrow enough, but it would stay open after the work is finished._

Explanation: A firewall rule should allow what the work needs and nothing more. The vendor loses nothing here, because the rule covers everything they need to reach. Logging an any-to-any rule shows damage after it happens. Opening any port exposes services that the vendor will not use. A rule with no end date is easily forgotten and can stay for years.

<details><summary>Before</summary>

A vendor troubleshooting an application asks for an "any-to-any" firewall rule so they can work without interruption. What is the BEST response?

- A. Add the rule, since the vendor is the expert on the application
- B. Refuse all vendor access until the application is working again
- **C. Allow only the specific sources, destinations, and ports needed, with an expiry date**
- D. Add the rule as requested and plan to remove it at the next annual firewall rule review

</details>

### D4-0086: Disabling unused network jacks (LIGHT FIX)

Why: one reason is garbled.

**After.** An assessor plugs a laptop into a wall jack in the public lobby and gets an address on the corporate network. What is the BEST fix?

- A. Enable port security that allows one MAC address per jack  
  _An attacker can unplug a device and copy its MAC address. A MAC address is not proof of identity._
- B. Add a camera that records anyone using the lobby wall jacks  
  _A camera records a connection but does not prevent it._
- C. Put a lock on the network closet that serves the lobby's wall jacks  
  _The jack itself is in the lobby. Locking the closet does not stop someone plugging in._
- **D. Disable unused switch ports and require 802.1X on public jacks**

Explanation: Unused jacks should be disconnected or disabled at the switch, and any jack that must stay active in a public area should require port authentication.

<details><summary>Before</summary>

An assessor plugs a laptop into a wall jack in the public lobby and gets an address on the corporate network. What is the BEST fix?

- A. Enable port security that allows one MAC address per jack
- B. Add a camera that records anyone using the lobby wall jacks
- C. Put a lock on the network closet that serves the lobby's wall jacks
- **D. Disable unused switch ports and require 802.1X on public jacks**

</details>

### D4-0109: Sizing a subnet for hosts (LIGHT FIX)

Why: the options print the host counts that the question asks the reader to work out.

**After.** A network segment must support 500 hosts. What is the smallest subnet that fits?

- A. /24  
  _A /24 has only 254 usable hosts._
- B. /22  
  _A /22 fits but is larger than needed, with 1,022 usable hosts._
- **C. /23**
- D. /25  
  _A /25 has only 126 usable hosts._

Explanation: A /23 leaves 9 host bits, giving 512 addresses and 510 usable hosts, which fits 500. A /24 provides only 254.

<details><summary>Before</summary>

A network segment must support 500 hosts. What is the smallest subnet that fits?

- A. /24 (254 usable hosts)
- B. /22 (1,022 usable hosts)
- **C. /23 (510 usable hosts)**
- D. /25 (126 usable hosts)

</details>

### D4-0111: Building automation on the corporate network (LIGHT FIX)

Why: one reason refers to "the stem", which means nothing to a reader.

**After.** Building automation controllers that manage HVAC and lighting sit on the same flat network as employee laptops. What should be done FIRST?

- **A. Move them to a segment allowing only required management traffic**
- B. Change all of the controllers' default passwords to long, strong ones  
  _New passwords help, but the controllers stay reachable from every laptop on the flat network._
- C. Install an IDS to watch all of the controllers' network traffic  
  _Monitoring detects attacks but does not reduce the controllers' exposure._
- D. Put the controllers on a separate SSID for wireless use  
  _An SSID is only the name of a wireless network. It separates nothing unless it maps to its own VLAN with access rules._

Explanation: Building systems often use weak protocols and are hard to patch. Segmenting them and allowing only required traffic greatly reduces the chance that laptop malware can reach them.

<details><summary>Before</summary>

Building automation controllers that manage HVAC and lighting sit on the same flat network as employee laptops. What should be done FIRST?

- **A. Move them to a segment allowing only required management traffic**
- B. Change all of the controllers' default passwords to long, strong ones
- C. Install an IDS to watch all of the controllers' network traffic
- D. Put the controllers on a separate SSID for wireless use

</details>

### D4-0120: Exposed remote desktop (REWRITE)

Why: throwaways: move to another port, or raise the lockout threshold so that guessing is easier.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A scan shows that several servers expose Remote Desktop Protocol (RDP) directly to the internet. Administrators connect from home and while traveling, so their addresses change often. What is the BEST fix?

- A. Allow RDP from a list of the administrators' addresses  
  _A list would suit fixed addresses. These change often, so the list would block administrators or grow too wide._
- **B. Close RDP to the internet, and use a gateway with MFA**
- C. Leave RDP on the internet, with MFA and account lockout  
  _MFA helps against stolen passwords, but a flaw in the exposed service can be attacked before anyone signs in._
- D. Allow RDP from the countries where administrators work  
  _Attackers can easily use addresses in an allowed country._

Explanation: A remote desktop gateway or VPN gives administrators one hardened entry point that checks MFA before anything reaches the servers. It works from any address, which a fixed list does not. MFA on each server is worth having, but the service would still face the internet, where a flaw in it can be attacked before sign-in.

<details><summary>Before</summary>

A scan shows that several servers expose Remote Desktop Protocol directly to the internet. What is the BEST action?

- A. Change RDP to a nonstandard port and leave it exposed
- **B. Remove direct exposure and require access through a gateway with MFA**
- C. Restrict RDP to a list of known source IP addresses
- D. Increase the account lockout threshold on each server

</details>

### D4-0124: Encrypting internal traffic (REWRITE)

Why: throwaways: agree that the internal network is trusted, or encrypt one department.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** Staff in one office use the company's web applications over plain HTTP. A tester on the office network captured passwords and customer data from the traffic. What is the BEST fix?

- A. Require a VPN to reach the applications from outside  
  _A VPN protects remote access. This traffic was captured inside the office._
- **B. Use TLS on the applications, with internal CA certificates**
- C. Require MFA when staff sign in to the applications  
  _MFA makes a stolen password less useful, but the customer data would still cross the network in cleartext._
- D. Put the applications on a separate, firewalled segment  
  _This limits who can reach the servers, but staff traffic still crosses the office network in cleartext._

Explanation: The tester could read the traffic because it was not encrypted. TLS fixes that inside the office, and certificates from an internal CA let browsers confirm each server. MFA protects the accounts but not the data on the wire. A separate segment is good design, but staff traffic must still cross the office network to get there.

<details><summary>Before</summary>

Internal web applications use plain HTTP because "the internal network is trusted." What is the BEST response?

- A. Agree, since firewalls keep attackers off the internal network
- **B. Use TLS for internal traffic too, with certificates from an internal CA**
- C. Encrypt only the traffic of the finance department's applications
- D. Put the internal applications behind the VPN as well

</details>

### D4-0125: Validating segmentation (REWRITE)

Why: throwaways: count the rules, or ask the administrators.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A company segmented its network two years ago and has made hundreds of firewall rule changes since. The security team needs to show that forbidden traffic between segments is still blocked in practice. Which evidence is STRONGEST?

- A. A line-by-line review of the rules between the segments  
  _A review shows what the rules say. It can miss a second route or a forgotten device._
- B. Change tickets that show who approved each new rule  
  _Tickets show that changes were approved, not that they left the boundaries intact._
- **C. Results of test connections tried between the segments**
- D. Firewall logs of denied traffic from the past two years  
  _Logs show what the firewall stopped, not what got through or went around it._

Explanation: Trying the connections shows what the network really does. A rule review is worth doing, but it can miss a route around the firewall or a rule that behaves differently than it reads. Approved tickets show that changes were authorized, not that they were right. Logs of denied traffic cannot show traffic that took another path. Repeat the tests after major changes.

<details><summary>Before</summary>

A company segmented its network two years ago. Since then, hundreds of firewall rule changes have been made. How can it confirm the segmentation still works?

- A. Review the original segmentation design document from two years ago
- B. Ask the firewall administrators whether any risky rules were added
- **C. Test the boundaries regularly, for example by attempting prohibited connections**
- D. Count the number of firewall rules and compare it with the original count

</details>

## The other 8

### D4-0021: Securing CDN-to-origin connections (LIGHT FIX)

Why: incomplete: other customers share the CDN's addresses, so the origin should also authenticate the CDN.

**After.** A company puts its web application behind a CDN that terminates TLS at the edge. Traffic from the CDN to the origin server currently travels over plain HTTP across the internet. What is the BEST improvement?

- A. Use TLS to the origin but accept traffic from anywhere  
  _Encryption fixes the plaintext leg, but attackers can still reach the origin directly, bypassing the CDN._
- B. Encrypt only the login pages between the CDN and origin  
  _Every page can carry sensitive data. The whole CDN-to-origin path must be encrypted._
- **C. Use TLS to the origin and accept only CDN traffic there**
- D. Add stricter web application firewall rules at the CDN edge  
  _Firewall rules at the edge do nothing for plaintext traffic behind it._

Explanation: Encrypting the CDN-to-origin leg protects data across the internet. Accepting only CDN traffic at the origin stops attackers from bypassing the edge. Other customers share the CDN's addresses, so an address list works best with a check that the request is yours, such as a client certificate or a secret header.

<details><summary>Before</summary>

A company puts its web application behind a CDN that terminates TLS at the edge. Traffic from the CDN to the origin server currently travels over plain HTTP across the internet. What is the BEST improvement?

- A. Use TLS to the origin but accept traffic from anywhere
- B. Encrypt only the login pages on the link between the CDN and origin
- **C. Use TLS to the origin and accept only CDN traffic there**
- D. Add stricter WAF rules at the CDN edge

</details>

### D4-0028: Firewall rule base review (LIGHT FIX)

Why: unclear: asks for the FIRST step, but the key describes the whole cleanup.

Reader note: The correct option does not say explicitly how the any-to-any rule is handled, although it is the most serious finding in the stem.

**After.** During a firewall review, auditors find 400 rules, many undocumented, and an "allow any to any" rule near the bottom. What is the BEST way for the network security manager to fix the rule base?

- A. Delete every undocumented rule immediately to reduce the attack surface  
  _Deleting rules blindly can break business-critical traffic._
- **B. Use hit counts and owners to clean up rules under change control**
- C. Disable the allow-any rule now, outside change control  
  _The allow-any rule may be carrying business traffic. Removing it without analysis and change control can cause outages._
- D. Export the rules for the auditors and document them later  
  _Documentation alone leaves the risky rules in place._

Explanation: Use evidence such as rule hit counts and traffic logs, confirm business owners, and then remove unused and overly permissive rules, including the allow-any rule, through change management so that legitimate traffic is not broken.

<details><summary>Before</summary>

During a firewall review, auditors find 400 rules, many undocumented, and an "allow any to any" rule near the bottom. What should the network security manager do FIRST?

- A. Delete every undocumented rule immediately to reduce the attack surface
- **B. Use hit counts and owners to clean up rules under change control**
- C. Disable the allow-any rule now, outside change control
- D. Export the rules for the auditors and document them later

</details>

### D4-0043: TLS termination at the edge (REWRITE)

Why: throwaways: absolute claims, such as the CDN never sees any content, or edge termination blocks all attacks.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A website's CDN ends each visitor's TLS session at its edge servers, then opens a new TLS session to the origin server. Who can read the page content?

- **A. The visitor, the CDN provider, and the site owner**
- B. The visitor and the site owner, but not the CDN  
  _This would be true if the CDN passed the encrypted traffic through without ending the session._
- C. The visitor and the CDN, but not the site owner  
  _The second TLS session ends at the origin server, which belongs to the site owner._
- D. Anyone on the path between the CDN and the origin  
  _This would be true if the CDN used plain HTTP to reach the origin. Here that leg uses TLS._

Explanation: Each TLS session protects its own leg. The edge decrypts the visitor's traffic so that it can cache and inspect it, then encrypts it again for the origin. The CDN provider therefore handles readable data and has to be a trusted party, backed by contract terms. Someone on the network between the two sees encrypted traffic.

<details><summary>Before</summary>

A website's CDN terminates TLS at its edge servers. Which statement is TRUE?

- **A. The CDN sees decrypted traffic, so it must be trusted and bound by contract**
- B. Traffic stays encrypted end to end, so the CDN never sees any content
- C. The CDN removes the need for TLS between itself and the origin
- D. Edge termination blocks all application-layer attacks

</details>

### D4-0046: Fibre Channel over Ethernet (REWRITE)

Why: throwaways: absolute claims, such as encryption by default, or a separate cable for each server.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A storage team moves its SAN to Fibre Channel over Ethernet (FCoE). The security team plans to filter the storage traffic with its existing firewalls, as it does for iSCSI. Why will this plan fail?

- A. FCoE traffic is encrypted, so firewalls cannot read it  
  _FCoE does not encrypt traffic by default._
- B. FCoE uses changing TCP ports, so firewalls cannot match it  
  _FCoE does not use TCP at all. iSCSI does, which is why firewalls can filter it._
- C. FCoE needs low delay, so firewalls would slow it too much  
  _FCoE is sensitive to delay, but its frames never reach these firewalls in the first place._
- **D. FCoE travels below the IP layer, so firewalls never see it**

Explanation: FCoE puts Fibre Channel frames straight into Ethernet frames. There is no IP packet to route or filter, so a firewall that works for iSCSI has nothing to inspect. FCoE is sensitive to delay, but that is not why the plan fails. Protect it with a dedicated VLAN, Fibre Channel zoning, and limits on which ports can join.

<details><summary>Before</summary>

A storage team plans to move its SAN to Fibre Channel over Ethernet (FCoE). Which security consideration is MOST accurate?

- A. FCoE encrypts all storage traffic by default, so no further controls are needed
- B. FCoE is routed over IP like iSCSI, so the standard internet-facing firewalls will inspect and filter it
- C. FCoE requires each server to use a separate physical fiber cable
- **D. FCoE runs directly on Ethernet, so isolation depends on dedicated VLANs and zoning**

</details>

### D4-0065: Inspection placement and TLS (LIGHT FIX)

Why: unclear: the reason depends on forward secrecy, which the question never mentions.

**After.** A network IDS sits outside the load balancer that terminates TLS 1.3 for a web application. The IDS missed a SQL injection attack against the application. What is the BEST correction?

- A. Add more SQL injection signatures to the existing IDS  
  _New signatures still cannot match encrypted payloads._
- B. Add a second IDS sensor in the same place beside the first one  
  _A second sensor in the same place sees the same encrypted traffic._
- **C. Inspect traffic after TLS is terminated, such as with a WAF there**
- D. Give the IDS the server's private key so that it can decrypt the traffic  
  _TLS 1.3 uses a new temporary key for each session (forward secrecy), so the server's private key cannot decrypt captured traffic._

Explanation: The IDS sees only encrypted traffic, so signatures cannot match. Inspection must happen where traffic is decrypted, such as a WAF at or behind the load balancer.

<details><summary>Before</summary>

A network IDS sits outside the load balancer that terminates TLS for a web application. The IDS missed a SQL injection attack against the application. What is the BEST correction?

- A. Add more SQL injection signatures to the existing IDS
- B. Add a second IDS sensor in the same place beside the first one
- **C. Inspect traffic after TLS is terminated, such as with a WAF there**
- D. Give the IDS the server's private key so that it can decrypt the traffic

</details>

### D4-0097: BGP hijacking and RPKI (LIGHT FIX)

Why: incomplete: RPKI stops false origins, not every kind of hijack.

Reader note: RPKI origin validation stops wrong-origin announcements but not forged-origin or path-manipulation hijacks, so it is only a partial control.

**After.** An organization learns that another network briefly announced its IP prefixes, drawing its traffic away. What is the BEST long-term control?

- A. Announce more-specific prefixes each time a hijack happens  
  _More-specific announcements can win traffic back during an incident, but they react after the fact._
- B. Encrypt all of the organization's DNS records with DNSSEC  
  _DNSSEC protects DNS answers, not routing announcements._
- **C. Publish RPKI route origin authorizations and ask providers to validate**
- D. Monitor BGP announcements and alert on any hijack of the prefixes  
  _Monitoring detects hijacks, but RPKI lets other networks reject the false routes._

Explanation: RPKI lets the organization cryptographically state which networks may originate its prefixes. Providers that validate routes can reject announcements from any other network. It does not stop every hijack, such as a forged path that ends at the right network, so monitoring is still useful.

<details><summary>Before</summary>

An organization learns that another network briefly announced its IP prefixes, drawing its traffic away. What is the BEST long-term control?

- A. Announce more-specific prefixes each time a hijack happens
- B. Encrypt all of the organization's DNS records with DNSSEC
- **C. Publish RPKI route origin authorizations and ask providers to validate**
- D. Monitor BGP announcements and alert on any hijack of the prefixes

</details>

### D4-0103: Disabling Wi-Fi Protected Setup (LIGHT FIX)

Why: debatable: a move to WPA3 can also end WPS, so that option was partly right.

**After.** A penetration tester recovered a small office's Wi-Fi passphrase within hours by brute-forcing the access point's eight-digit setup PIN. Which change BEST prevents this?

- **A. Disable Wi-Fi Protected Setup (WPS) on the access point**
- B. Change the Wi-Fi passphrase to a much longer one  
  _WPS gives up the passphrase whatever its length, so a longer one does not help._
- C. Switch the access point's encryption from TKIP to AES  
  _AES is the better cipher, but the setup PIN still hands over the passphrase._
- D. Enable MAC address filtering on the access point  
  _MAC filtering is easily bypassed and does not close the WPS weakness._

Explanation: The WPS PIN design lets attackers guess it in two halves, which makes brute force quick and reveals the passphrase. Turning WPS off removes that path.

<details><summary>Before</summary>

A penetration tester recovered a small office's Wi-Fi passphrase within hours by brute-forcing the access point's eight-digit setup PIN. Which change BEST prevents this?

- **A. Disable Wi-Fi Protected Setup (WPS) on the access point**
- B. Change the Wi-Fi passphrase to a much longer one
- C. Upgrade the access point's encryption to WPA3
- D. Enable MAC address filtering on the access point

</details>

### D4-0127: Encrypting overlay traffic (REWRITE)

Why: throwaways: segment IDs that encrypt, or larger IDs that are harder to guess.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company stretches VXLAN overlays between two data centers over a leased Ethernet link. Several applications on the overlays cannot use TLS. Which measure BEST keeps the carrier from reading the traffic?

- **A. Encrypting from site to site with IPsec or MACsec**
- B. Requiring TLS in the applications that support it  
  _TLS protects the applications that can use it. Traffic from the others would stay readable._
- C. Leasing a private MPLS circuit from the same carrier  
  _A private circuit keeps customers apart, but the carrier can still read what crosses it._
- D. Giving each tenant its own VXLAN network identifier  
  _Identifiers keep tenants apart. They are labels, and they do not encrypt anything._

Explanation: VXLAN separates tenants but does not encrypt. IPsec or MACsec between the sites protects everything that crosses the carrier's network, whatever each application supports. TLS is still worth using where it works, but here it leaves gaps. MPLS circuits and VXLAN identifiers both separate traffic, and separation does not stop the carrier from reading it.

<details><summary>Before</summary>

A company stretches VXLAN overlays between two data centers over a leased WAN link from a third-party carrier. What is the BEST protection for this traffic?

- **A. Encrypt it between sites, for example with IPsec or MACsec**
- B. Rely on VXLAN's segment IDs, which already encrypt tenant traffic
- C. Use larger VXLAN segment IDs so that attackers cannot guess them
- D. Move the VXLAN endpoints behind the internet-facing firewall

</details>
