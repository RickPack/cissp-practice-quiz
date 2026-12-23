# Pilot rewrite: before and after

The 40 questions, for review. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

## D1-0152: Conflicting legal obligations

Picked from the options alone in 2 of 3 fast-model runs.

**After.** A regulator in one country asks a company for customer data stored in a second country, where a statute forbids the transfer. The request is genuine, and the records have been found. What should the security manager do NEXT?

- A. Verify the scope of the request and send the records encrypted  
  _Technical fix ahead of authority: a well-protected transfer may still be illegal._
- **B. Ask counsel how to respond, given the duties under both laws**
- C. Notify the affected customers and give them time to object  
  _Wrong sequence: notice may follow, but only after counsel decides what can be disclosed._
- D. Have the data owner approve a disclosure limited in scope  
  _Wrong role: a data owner's approval cannot override a law that forbids the transfer._

Explanation: The facts are gathered, so the next step belongs to whoever can resolve a conflict between two laws. That is counsel, before any action is taken. Checking scope and encrypting solve transport, not legality. Telling customers may follow, if it is allowed at all. A data owner can approve business use but cannot waive a statute.

<details><summary>Before</summary>

A foreign authority requests customer data held in a country whose law forbids transferring it. What should the company do?

- A. Transfer the data immediately, since the request came from a government
- **B. Escalate to legal counsel to weigh both legal obligations**
- C. Refuse, since local law always overrides foreign requests
- D. Transfer only data about the authority's own citizens

</details>

## D1-0072: Erasure requests and legal retention

Picked from the options alone in 1 of 3 fast-model runs.

**After.** A former customer asks a company to erase their personal data. The company has verified the request. Tax law requires it to keep the invoices for six more years. How should the privacy team respond?

- A. Confirm the person's identity and agree on the scope in writing  
  _Right action, wrong sequence: the request has already been verified._
- **B. Erase what tax law does not cover and restrict what remains**
- C. Suspend use of the full record until the tax period has ended  
  _Wrong scope: the tax duty covers the invoices, not the full record._
- D. Explain that tax law prevents erasure for the next six years  
  _Overstates the exception: most of the data can still be erased now._

Explanation: The request is already verified, so the team now meets each legal duty as far as the other allows: erase what no law requires, limit the invoices to tax use, and tell the person why. Confirming identity repeats a finished step. Suspending the full record keeps more than the law asks. Refusing outright treats a duty about invoices as if it covered everything.

<details><summary>Before</summary>

A customer asks a company to delete all personal data about them. The company must keep some of that data to meet tax law. What should the company do?

- A. Delete every record immediately, including those needed for tax law
- **B. Erase what law allows, restrict the rest, and explain why**
- C. Refuse the entire request because some data must be kept
- D. Anonymize all of the data, including the tax records

</details>

## D1-0081: Testing without owner authorization

Picked from the options alone in 0 of 3 fast-model runs.

**After.** A salesperson at a small retailer asks a friend, who is a security professional, to check the retailer's website for weaknesses. What should the professional do FIRST?

- A. Agree with the friend in writing on the scope and test dates  
  _Wrong role: the scope is in writing, but a salesperson cannot authorize the test._
- B. Study the site through public sources and report what is seen  
  _Technical care ahead of authorization: even passive reconnaissance and reporting weaknesses to an unauthorized employee start an unapproved engagement._
- **C. Ask who at the retailer has the authority to approve a test**
- D. Sign a nondisclosure agreement that covers the test results  
  _Right action, wrong sequence: confidentiality terms matter once the test is authorized._

Explanation: This is the authorization stage, before any testing. Only someone with authority over the site can permit a test, and a salesperson does not have it. A written scope is good practice, but this one would be agreed with the wrong person. Public sources are open to anyone, but reporting weaknesses to an unauthorized employee starts work nobody approved. A nondisclosure agreement protects findings but grants no permission.

<details><summary>Before</summary>

A friend asks a security professional to "just take a quick look" for weaknesses in the website of the company where the friend works. The friend has no authority over the site. What should the professional do?

- A. Run a light, non-intrusive scan, since the friend works at the company and is trying to help
- B. Test the site only outside business hours so that no customers are affected by any scanning
- **C. Decline unless the site owner gives written authorization**
- D. Test the site, but share the results only with the friend and not with the company itself

</details>

## D1-0104: Privileged users giving notice

Picked from the options alone in 3 of 3 fast-model runs.

**After.** A senior network administrator gives two weeks' notice to join a competitor. Management requires the administrator to transition critical, undocumented production systems to colleagues before leaving. What is the BEST approach for the notice period?

- A. Disable the accounts today and pay out the notice period  
  _Violates a management directive: cutting access today is a common choice for someone joining a competitor, but these systems are undocumented and management requires their transition first._
- **B. Restrict the accounts to least-privilege access and log their use**
- C. Keep the accounts as they are and record the sessions  
  _Detective in place of preventive: full privileges remain for two weeks._
- D. Hold the exit interview now and restate the NDA terms  
  _Governance step that leaves the exposure: a reminder does not limit what the accounts can do._

Explanation: During a notice period the manager balances insider risk against continuity, and management has ruled that the transition must happen. Restricting the accounts to what that work needs, and logging their use, lowers the risk while it goes on. Disabling the accounts suits a hostile exit but would break management's requirement. Recording sessions shows misuse after it happens. Restating the terms is worthwhile but leaves full privileges in place.

<details><summary>Before</summary>

A senior network administrator resigns with two weeks' notice to join a competitor, and the company needs the administrator's handover to keep production running. What is the BEST approach during the notice period?

- A. Leave all access in place so the administrator can finish every open project
- **B. Reduce privileged access to what handover needs and increase monitoring**
- C. Escort the administrator out immediately and cancel the notice period
- D. Ask the administrator to promise not to take any company data

</details>

## D1-0101: Involving law enforcement

Picked from the options alone in 0 of 3 fast-model runs.

**After.** Attackers who copied a customer database demand payment and threaten to publish it in 72 hours. Containment is complete and evidence is preserved. The response plan does not cover extortion. What should the incident manager do NEXT?

- A. Report the extortion to the police and share the evidence  
  _Wrong role: the step may be right, but the incident manager cannot decide it alone._
- B. Notify the affected customers and the regulator of the theft  
  _Right action, wrong sequence: a legal deadline may already be running, but counsel first confirms who must be told, by when, and how._
- **C. Take the decision on police to counsel and the executives**
- D. Have senior management approve a reply to buy more time  
  _Action before strategy: a reply opens negotiations before anyone has decided to negotiate._

Explanation: With no plan for extortion, the next step is to put the decision with those who hold the authority. Involving the police has legal and business consequences, so counsel and the executives decide. Reporting directly may prove right, but it is not the incident manager's call. Notices follow once counsel confirms who must be told. Replying to the attackers assumes a strategy nobody has chosen.

<details><summary>Before</summary>

After customer data is stolen, the company receives an extortion demand threatening to publish the data. What should the security team do?

- A. Pay quickly and quietly, since involving outsiders will only increase the damage
- B. Contact the attackers directly to negotiate a lower price before telling anyone
- **C. Escalate to legal counsel and senior management to decide on involving law enforcement**
- D. Restore from backups, since the data is still on hand

</details>

## D2-0070: Merging classification schemes

Picked from the options alone in 2 of 3 fast-model runs.

**After.** Two merged companies label data differently: one uses four classification levels, the other three. Some levels share a name but not a meaning. What should the combined security team do FIRST?

- A. Adopt the stricter company's levels and retrain the other's staff  
  _Skips the assessment: matching names may hide different levels of harm._
- B. Deploy a labeling tool that translates between the two schemes  
  _Technical fix too early: the tool needs the mapping that has not been worked out._
- **C. Compare the levels by the harm that disclosure would cause**
- D. Have senior management approve a combined classification policy  
  _Right action, wrong sequence: management approves the combined scheme after the levels are mapped._

Explanation: Before anyone can merge the schemes, the team has to assess what each level means. Comparing by impact gives a common measure; owners and management can then approve one scheme. Adopting one company's labels assumes that equal names mean equal harm. A tool can translate only after the mapping exists. Approval comes after there is a scheme to approve.

<details><summary>Before</summary>

After a merger, one company uses four classification levels and the other uses three. What is the BEST way to combine them?

- A. Keep both schemes in use permanently so that neither company has to change its labels
- B. Relabel everything with the stricter company's names without comparing definitions
- **C. Map levels by their impact definitions, agree on one scheme, and have owners approve**
- D. Classify all data at the highest level until a new scheme can be designed in some years

</details>

## D2-0006: Legal hold and spoliation

Picked from the options alone in 1 of 3 fast-model runs.

**After.** Counsel tells IT that a lawsuit is pending and that related email must be preserved. A retention job deletes email older than 90 days, and it runs again tonight. What should the security manager do FIRST?

- A. Export the named employees' mailboxes for counsel to search  
  _Right action, wrong sequence: collection follows preservation, and unnamed mailboxes would still be purged._
- B. Ask counsel to define the date range and the people in scope  
  _Right action, wrong sequence: scope can be narrowed after the deletion has stopped._
- C. Update the retention policy to add an exception for litigation  
  _Misplaced governance: a policy change helps next time but does not protect tonight's evidence._
- **D. Stop the automated purge until counsel has set the scope**

Explanation: A legal hold overrides normal retention, and the job runs tonight, so preserving evidence comes before everything else. Pausing deletion stops the loss while the scope is still broad. Exporting mailboxes is collection, a later step that may miss people not yet named. Defining the scope helps counsel but does not stop tonight's run. A policy update is worthwhile but far too slow.

<details><summary>Before</summary>

A legal team instructs IT to preserve all email relating to a pending lawsuit. The organization's retention policy automatically deletes email after 90 days. What should the security manager do FIRST?

- A. Back up all email now and keep the deletion policy running
- B. Tell all employees not to delete any email about the case
- C. Ask the legal team to narrow the request before taking any other action
- **D. Suspend automated deletion for the relevant data under a legal hold**

</details>

## D2-0038: Retention exceptions

Picked from the options alone in 3 of 3 fast-model runs.

**After.** The retention schedule requires marketing leads to be deleted after two years, and it allows documented exceptions. Marketing created the leads and is accountable for them. A sales director wants to keep them longer for a campaign. What should the security manager do?

- A. Assess the privacy risk and document a one-year exception  
  _Wrong role: assessing risk is useful, but the security manager cannot grant the exception._
- B. Ask the director to record the reason and set an end date  
  _Supports the request without deciding it: a recorded reason is not an approval._
- **C. Refer the request to the data owner and record the decision**
- D. Remove the personal details and keep the leads as trends  
  _Technical fix ahead of authority: it alters the data before the owner has decided._

Explanation: The security manager runs the process but does not own the data. An exception needs the data owner's decision, with counsel checking privacy law. A risk assessment informs that decision but does not let the security manager make it. The director's reason and end date belong in the request, but the director cannot approve it. Removing details changes the data before anyone has decided.

<details><summary>Before</summary>

The retention schedule says marketing lead data must be deleted after two years. A sales director asks to keep it indefinitely. What should the security manager do?

- A. Keep the data indefinitely, since the sales director has stated a business reason
- B. Extend retention to five years as a compromise
- **C. Route it to the data owner and legal as an exception request**
- D. Anonymize the leads and keep them indefinitely

</details>

## D2-0085: Delegating owner approvals

Picked from the options alone in 0 of 3 fast-model runs.

**After.** The owner of a customer database is away for a month, and access requests are piling up. Each one needs a business judgment that the custodian is not allowed to make. Which measure would BEST have prevented the delay?

- A. An emergency access procedure with a review after each use  
  _Wrong scope: emergency access skips the judgment that each request needs._
- **B. A deputy named in writing to decide during an absence**
- C. A role-based model with access rules agreed on in advance  
  _Fits routine access only: these requests cannot be settled by a preset rule._
- D. A path that sends requests to the CISO when they are late  
  _Misplaced governance: seniority does not make the CISO accountable for this data._

Explanation: Judging access is the data owner's duty, and an owner can delegate it in advance while staying accountable. A deputy keeps the judgment with the business. An emergency procedure is for emergencies and grants access before anyone has judged it. Preset rules handle routine cases, but these need judgment. The CISO is senior but does not own the data.

<details><summary>Before</summary>

The data owner for the customer database is on a month-long leave, and urgent access requests are piling up. What should have been in place?

- A. Allow the database custodian to approve any requests that seem reasonable
- **B. A documented delegate authorized to approve requests while the owner is away**
- C. Escalate each request to the CISO for approval
- D. Deny every request until the owner returns, regardless of business impact

</details>

## D2-0004: Data owner accountability

Picked from the options alone in 0 of 3 fast-model runs.

**After.** A hospital's analytics team wants to copy patient records into a cloud data warehouse. Patient services creates the records and is accountable for them. The database administrator asks who decides which fields may be copied and who may see them. Who should decide?

- A. The database administrator  
  _Wrong role: a custodian controls the system and carries out the owner's decision._
- **B. The head of patient services**
- C. The hospital privacy officer  
  _Advisor, not owner: the privacy officer says what the law allows but does not own the records._
- D. The chief security officer  
  _Wrong scope: security decides how data is protected, not how the business may use it._

Explanation: Deciding how data may be used belongs to the data owner: the business leader accountable for it, here the head of patient services. The administrator is the custodian and carries out the decision. The privacy officer advises on what the law allows. The security officer sets protection requirements. Each has a real part, but none is accountable for the records themselves.

<details><summary>Before</summary>

A hospital's analytics team wants to copy patient records into a new cloud data warehouse. The database administrator asks who should approve which fields may be copied and who may access them. Who should make this decision?

- A. The database administrator, as the data custodian with technical control
- **B. The data owner, the business leader accountable for patient records**
- C. The cloud provider, because it operates the storage infrastructure
- D. The CISO, because that role sets the security policy

</details>

## D3-0114: Cloud exit strategy

Picked from the options alone in 3 of 3 fast-model runs.

**After.** A company runs its core operations on one SaaS product, and the vendor's finances are weakening. Leadership asks how the company would keep operating if the vendor closed. What is the BEST recommendation?

- A. Add exit terms and a longer notice period to the contract  
  _Governance without capability: a closed vendor cannot honor its exit terms._
- B. Hold the vendor's source code in escrow with an agent  
  _Point fix: code in escrow is far from a running service that staff can use._
- C. Review the vendor's finances and SOC 2 report quarterly  
  _Detective step: reviews may show trouble coming but leave the company with nowhere to go._
- **D. Test moving the data and the work to another service**

Explanation: Leadership asked about continuity, so the answer must keep the business running after the vendor is gone. A tested move of data and work does that. Exit terms bind a vendor that may no longer exist to honor them. Source code alone brings no servers, staff, or running service. Regular reviews give warning, not a way out.

<details><summary>Before</summary>

A company depends entirely on one SaaS provider for its core operations and has no plan if the provider fails or raises prices sharply. What is the BEST action?

- A. Sign a longer contract so that the provider cannot walk away from the relationship
- B. Buy insurance that covers losses from a provider outage
- C. Review the provider's SOC 2 report and financials every year
- **D. Build an exit plan with tested data export, portable formats, and exit terms**

</details>

## D3-0009: Patching operational technology safely

Picked from the options alone in 3 of 3 fast-model runs.
**Reviewer note:** Patching the standby controllers first is attractive, but it skips validation.

**After.** A vendor releases a patch for a remotely exploitable flaw in the controllers that dose chemicals at a water plant. The plant runs around the clock on active and standby controllers and has a small test bench. What is the BEST course of action?

- **A. Close remote access now, and patch in a planned outage after validation**
- B. Patch the standby controllers, switch over, and patch the others  
  _Protects uptime ahead of safety: the patch reaches live dosing before it has been tested._
- C. Alert on remote connections, and patch at the yearly shutdown  
  _Detective in place of preventive: the flaw stays reachable until the shutdown._
- D. Have the vendor patch remotely while plant operators stand by  
  _Fast but unsafe: it skips testing and relies on the exposed remote path._

Explanation: Where equipment affects public safety, life safety leads. Closing remote access cuts the exposure now, and bench tests keep an unproven patch away from chemical dosing. Patching standby units and switching over avoids downtime, but it runs untested code on the live process. Alerts for a year only detect an attack that could already be harming people. A remote install uses the very path that is at risk.

<details><summary>Before</summary>

A water utility's programmable logic controllers (PLCs) control chemical dosing. The vendor has released a patch for a remotely exploitable vulnerability in them. What is the BEST course of action?

- **A. Restrict remote access, test the patch in a lab, then deploy in a planned window**
- B. Apply the patch to every PLC immediately, since the vulnerability can be exploited remotely
- C. Block the vulnerable port at the firewall and defer patching indefinitely
- D. Ask the vendor to push the patch to all PLCs remotely tonight

</details>

## D3-0126: Securing message queues

Picked from the options alone in 0 of 3 fast-model runs.

**After.** Microservices exchange messages through a shared queue over mutual TLS. An attacker who took over the email service published fake payment approvals, and they were processed. What is the BEST fix?

- A. Move the email service to a separate network segment  
  _Wrong layer: the service still has to reach the queue, so it can still publish approvals._
- B. Check the format of each message before processing it  
  _Point fix: a forged approval with the right format passes the check._
- C. Reissue the certificates that the services use for TLS  
  _Solves authentication, not authorization: a compromised service would hold a new certificate too._
- **D. Limit the message types that each service may send**

Explanation: This is a design decision about authorization. The email service was properly authenticated, but nothing limited what it could say. Tying each service to the message types it owns fixes the root cause. A separate segment still needs a path to the queue. The fake approvals were well formed, so a format check passes them. New certificates prove identity, which was never the gap.

<details><summary>Before</summary>

Microservices share a message queue, and any service can publish any message type. An attacker who compromised a low-value service published fake payment approvals. What is the BEST fix?

- A. Segment the low-value service onto its own isolated network zone
- B. Require mutual TLS between every service and the message broker
- C. Validate the schema of every message before consumers process it
- **D. Authorize publishers per message type and verify message authenticity**

</details>

## D3-0123: Low-profile facilities

Picked from the options alone in 0 of 3 fast-model runs.

**After.** An architect's plan for a new data center includes a lit sign with the company's name and the words "Data Center". What should the security team recommend?

- **A. Keep the exterior plain, with nothing that shows its use**
- B. Add cameras and fencing that cover the approach to the sign  
  _Right control, wrong problem: it guards the site but still advertises what is there._
- C. Move the sign behind the perimeter fence, next to the gate  
  _Point fix: a lit sign can be read from outside the fence._
- D. Add a notice that the site is monitored and patrolled  
  _Deterrent that adds to the exposure: it tells people there is something to protect._

Explanation: At the design stage, the cheapest control is to avoid drawing attention. A plain building gives an attacker no reason to choose it. Cameras and fencing are sound controls, but they protect a site that has already been advertised. Moving the sign still announces the purpose. A warning notice may deter some people while confirming that something valuable is inside.

<details><summary>Before</summary>

An architect proposes a large illuminated sign with the company's name and "Data Center" on its new facility. What should the security team recommend?

- **A. A low-profile building with no signage identifying its purpose**
- B. A small sign with only the street number and company logo
- C. A sign that reads only "Authorized personnel only"
- D. A sign naming a fictitious tenant company

</details>

## D3-0025: Secure defaults

Picked from the options alone in 0 of 3 fast-model runs.

**After.** A vendor is about to ship a network appliance that customers will install themselves. Which choice BEST reflects the principle of secure defaults?

- A. Ship it with signed firmware and encrypted updates  
  _Right control, wrong principle: it protects the software, not the starting configuration._
- B. Ship it with a hardening guide for the installer  
  _Shifts the work: the product is insecure until the customer acts on the guide._
- C. Ship it with a complex admin password on each model  
  _Strong but shared: one leaked password opens each unit of that model._
- **D. Ship it with unused services off and forced password setup**

Explanation: The product should be safe if the customer changes nothing. Leaving extra services off, and making each customer set a password, does that. Signed firmware and encrypted updates protect integrity, which is a different goal from how the product is configured on arrival. A hardening guide depends on the customer following it. A password shared by a model, however complex, fails once it leaks.

<details><summary>Before</summary>

A vendor is preparing to ship a new network appliance. Which design choice BEST reflects the principle of secure defaults?

- A. Enable every feature so customers can choose which ones to turn off
- B. Ship with a unique default password printed on the device label
- C. Enable remote management by default, over HTTPS only
- **D. Disable unneeded services and force a new admin password at setup**

</details>

## D4-0058: Planning segmentation from traffic flows

Picked from the options alone in 0 of 3 fast-model runs.

**After.** Ransomware spread across a flat network and has since been contained. Leadership funds a segmentation project. Nobody has a current picture of how the systems depend on each other. What should happen FIRST?

- A. Isolate the most critical systems from the rest of the network  
  _Right action, wrong sequence: isolation may cut links that the critical systems rely on._
- B. Define the segments and a policy that denies traffic by default  
  _Right action, wrong sequence: default deny needs the list of permitted traffic first._
- C. Assign an owner to each segment and set up change approval  
  _Governance too early: there are no segments to own until the flows are known._
- **D. Record which systems communicate and the reason for each flow**

Explanation: The project is at the assessment stage. Until the team knows which systems depend on each other, any boundary is a guess that will either break production or leave gaps. Isolating critical systems is a sound early goal, but it could cut links they need. A default-deny policy needs a list of what to allow. Owners and approvals matter once there are segments to govern.

<details><summary>Before</summary>

After ransomware spread across a flat network, leadership approves a segmentation project. The network team wants to start writing firewall rules immediately. What should happen FIRST?

- A. Buy next-generation firewalls for every floor of the office building
- B. Block all traffic between subnets starting tonight
- C. Assign new VLAN numbers to every department straight away
- **D. Map required traffic flows and group systems into trust zones**

</details>

## D4-0078: NAT is not a firewall

Picked from the options alone in 0 of 3 fast-model runs.

**After.** A branch office wants to remove its firewall because its internet router already performs NAT. What is the BEST response from the security manager?

- A. Approve it, provided that the router's NAT logs are reviewed  
  _Detective in place of preventive: reading logs does not block unwanted traffic._
- B. Approve it, provided that internal addresses stay private  
  _Mistakes hiding for filtering: private addresses do not control what traffic is allowed._
- C. Refuse it, because NAT exposes internal hosts to scanning  
  _Right decision, false reason: NAT tends to hide internal hosts, not expose them._
- **D. Refuse it, because NAT does not inspect or filter by rule**

Explanation: The security manager is judging whether one control can replace another. NAT translates addresses; it does not inspect traffic or enforce rules about what is allowed, so the firewall stays. Reviewing NAT logs detects problems later but blocks nothing. Private addressing is what NAT already gives, not a filter. Refusing because NAT exposes hosts reaches the right decision for a false reason.

<details><summary>Before</summary>

A team argues that NAT on the internet router makes a separate firewall unnecessary. What is the BEST response?

- A. Agree, since NAT hides internal addresses and therefore blocks all attacks
- B. Agree, since NAT encrypts traffic that crosses the internet router
- C. Agree, since NAT drops all unsolicited inbound traffic
- **D. Disagree, since NAT translates addresses but does not enforce security policy**

</details>

## D4-0091: Retiring old TLS versions

Picked from the options alone in 1 of 3 fast-model runs.
**Reviewer note:** A documented exception is common in practice, but leaves the public servers exposed.

**After.** A company is turning off TLS 1.0 on its public web servers. Two partners that send orders daily can change nothing on their side for six months. What is the BEST approach?

- **A. Turn it off, and serve the partners from an isolated gateway for now**
- B. Leave it on under a documented exception that ends in six months  
  _Governance without risk reduction: a dated exception is common practice, but it exposes the public servers for six months to serve two partners._
- C. Turn it off, and move the partners to a secure file transfer service  
  _Not feasible: the partners cannot change how they send orders for six months._
- D. Leave it on behind a web application firewall that alerts on its use  
  _Detective in place of preventive: the weak protocol is still open to anyone._

Explanation: The manager has to reduce risk at a cost the business can bear. An isolated gateway protects the public servers now and limits the exception to two partners. A documented exception is good governance, but it leaves the public servers weak for six months. A file transfer service needs changes the partners cannot make. A firewall can watch old connections, but the weak protocol stays.

<details><summary>Before</summary>

The company plans to disable TLS 1.0 and 1.1 on its web servers, but a few partner systems support only TLS 1.0. What is the BEST approach?

- **A. Disable old versions, with an isolated partner exception and a deadline**
- B. Keep TLS 1.0 on all servers until every partner upgrades
- C. Disable TLS 1.0 and 1.1 and block those partners until they upgrade
- D. Route partner traffic over a VPN and keep TLS 1.0 on all servers

</details>

## D4-0010: Conferencing access control

Picked from the options alone in 1 of 3 fast-model runs.

**After.** A law firm holds confidential client meetings on a cloud video service. Twice, a stranger has joined by using a forwarded link. Which control would BEST prevent this?

- A. End-to-end encryption for the meetings that include a client  
  _Wrong control: encryption does not keep out someone who has joined the meeting._
- B. A new meeting link and passcode for each client session  
  _Point fix: a fresh link and passcode can be forwarded in the same message._
- C. A policy that forbids staff and clients to forward links  
  _Governance without enforcement: the rule does not stop a forwarded link from working._
- **D. Sign-in for attendees and admission by the meeting host**

Explanation: The problem is access control: the service lets in whoever holds the link. Signing in proves who is asking, and the host decides who enters. Encryption protects the stream from outsiders, but a person who joins is an insider to it. New links and passcodes can be forwarded just as easily. A policy sets expectations without stopping anyone.

<details><summary>Before</summary>

A law firm is adopting a cloud video conferencing service for confidential client meetings. Which control would BEST reduce the risk of unauthorized parties joining meetings?

- A. Publishing meeting links only in calendar invitations
- B. Changing each recurring meeting's password every month
- C. Enabling end-to-end encryption for every client meeting
- **D. Requiring signed-in attendees and a host-controlled waiting room**

</details>

## D4-0018: NAC posture assessment

Picked from the options alone in 3 of 3 fast-model runs.

**After.** Laptops with missing patches keep joining a company's internal network. The security manager wants them kept off until they are fixed, without a visit to the help desk. What should the company implement?

- A. 802.1X with certificates issued to the company's laptops  
  _Solves identity, not health: a company laptop with missing patches still gets in._
- B. Weekly scans that report missing patches to laptop owners  
  _Detective in place of preventive: the laptop is already connected when the scan runs._
- C. A patch policy that sets update deadlines for laptop users  
  _Governance without enforcement: a deadline does not keep a laptop off the network._
- **D. Posture checks on laptops at connection, with a repair zone**

Explanation: The requirement has two parts: decide at connection time, and let the laptop repair itself. Network access control with posture checks does both by sending unhealthy devices to a repair network. Certificates prove that a laptop belongs to the company, not that it is patched. Weekly scans find problems after the laptop has connected. A policy sets deadlines but blocks nothing.

<details><summary>Before</summary>

A company wants to keep laptops that lack current patches or endpoint protection off the internal network, while still letting them get fixed. What should it implement?

- A. A VPN client required for all on-site laptops
- B. 802.1X authentication of users on all switch ports
- C. Monthly vulnerability scans of all laptops
- **D. NAC with posture checks and a remediation VLAN**

</details>

## D5-0092: OAuth consent phishing

Picked from the options alone in 2 of 3 fast-model runs.

**After.** Several users approved a consent screen that gave a malicious app access to their mailboxes through OAuth. The app is still reading their mail. What is the BEST response?

- A. Reset the users' passwords and end their active sign-in sessions  
  _Unreliable containment: depending on the provider, a password reset may not remove the app's access._
- B. Require phishing-resistant MFA for the users who were affected  
  _Right control, wrong problem: MFA protects sign-in, and the app has already been approved._
- **C. Revoke the app's grants and limit what users can authorize**
- D. Block the app's domain at the proxy and warn the other users  
  _Wrong layer: the app reaches the mail service from the internet, not through the company's proxy._

Explanation: This is active containment, so stop the access first, then close the route it used. Revoking the app's grant ends its access directly, and limiting user approvals prevents a repeat. A password reset may not remove that access, because providers handle it differently. Stronger MFA protects sign-in, but the app has already been approved. The proxy sees office traffic, while the app talks to the mail service directly.

<details><summary>Before</summary>

Several users clicked "Accept" on a consent screen granting a malicious third-party app full access to their mailboxes. No passwords were stolen. What is the BEST response and prevention?

- A. Reset the users' passwords, since that revokes all application access automatically
- B. Enable MFA for the users, since the app should be blocked by MFA going forward
- **C. Revoke the grants and require admin approval for high-risk app permissions**
- D. Block the app's domain at the web proxy for all users

</details>

## D5-0058: Validating partner federation claims

Picked from the options alone in 0 of 3 fast-model runs.

**After.** A company accepts sign-ins from a partner's identity provider. One partner user arrives with a validly signed assertion that carries the role "admin". How should the company's application treat that role?

- **A. Map it to a local role that the company has set for partners**
- B. Honor it for the session and record the user's actions for audit  
  _Detective in place of preventive: the partner would still be granting admin rights._
- C. Honor it once the user has completed MFA with the partner  
  _Solves authentication, not authorization: a verified user can still have too much access._
- D. Reject it and have the partner create a new local account  
  _Out of proportion: the sign-in is valid, and only the role needs a local decision._

Explanation: The company owns the application, so it decides what each user may do there. Federation lets the partner vouch for who someone is; mapping keeps the decision about access local. Recording the user's actions only documents excess access. MFA strengthens proof of identity but says nothing about privilege. A separate local account gives up the benefit of federation without need.

<details><summary>Before</summary>

A company federates with a partner's identity provider. The partner's assertions include a role claim, and one partner user's claim says "admin." How should the company's application handle claims like this?

- **A. Validate the signature, audience, and expiry, then map partner claims to local roles**
- B. Trust the role claim exactly as sent, because the partner's identity provider is already federated
- C. Reject all partner users until the partner moves them into the company's directory
- D. Accept the claim but require MFA for partner administrators

</details>

## D5-0065: Weaknesses of knowledge-based verification

Picked from the options alone in 1 of 3 fast-model runs.

**After.** Attackers who already control some users' email are taking over accounts. They answer the recovery questions with facts from social media. What is the BEST change to the recovery process?

- A. Send a one-time recovery link to the user's email address  
  _Good control defeated by the facts: the attackers can open the link._
- B. Route requests to the help desk to confirm account details  
  _Same weakness, new channel: account details are also facts that can be learned._
- C. Add a waiting period and alert the user before recovery  
  _Detective step: the alert may land in the inbox that the attackers control._
- **D. Require approval from a device the user enrolled earlier**

Explanation: Recovery has to rest on something these attackers do not have. They can read email and look up facts, but they do not hold the enrolled device. A one-time link is common practice, but here it goes to an inbox they control. A help desk call checks more facts that can be looked up. A waiting period and alert help only if the alert reaches the user first.

<details><summary>Before</summary>

Account takeovers are rising because attackers find answers to the security questions used for recovery on social media. What is the BEST replacement?

- A. Add more security questions so attackers must answer five instead of three
- B. Let users write their own custom security questions instead of choosing from a fixed list
- C. Require users to change their security question answers once every year
- **D. Recover accounts through a verified authenticator or re-proofing of identity**

</details>

## D5-0007: Least privilege for service accounts

Picked from the options alone in 1 of 3 fast-model runs.

**After.** A scheduled job reads one database. Its service account has domain administrator rights and a six-year-old password, and the job has to keep running. What is the BEST remediation?

- A. Vault and rotate the password, and alert on use outside the database  
  _Point fix: the password is safer, but the account can still control the domain._
- B. Replace it with a managed identity that holds the same rights  
  _Modernizes the credential and keeps the excess rights, which are the main risk._
- **C. Cut it to read access on that database and rotate its password**
- D. Record a business owner for it and recertify it each quarter  
  _Governance without remediation: ownership and reviews leave the rights as they are._

Explanation: The greatest risk is what the account can do, so least privilege comes first: read access to one database, with a fresh password. The job keeps running. A vault with rotation and alerts protects the password but leaves domain-wide power behind it. A managed identity removes the password and keeps the same excess. An owner and regular reviews are good governance, but the rights stay as they are.

<details><summary>Before</summary>

A company discovers that a service account used by a scheduled integration job has domain administrator rights and a password unchanged for six years. The job only needs to read one database. What is the BEST remediation?

- A. Disable the account immediately, even though the integration job will fail
- B. Leave the rights unchanged but enable detailed logging of its activity
- **C. Scope it to read-only on that database, and vault and rotate its secret**
- D. Rotate its six-year-old password now and keep its current rights

</details>

## D5-0095: Separation of duties conflicts in reviews

Picked from the options alone in 0 of 3 fast-model runs.

**After.** An access review finds that a finance clerk can both create vendors and approve payments. The finance team has five people. What is the BEST action?

- A. Have an auditor sample the clerk's payments each month  
  _Compensating control where the real fix is available: the team is large enough to split the duties._
- **B. Give one of the rights to another person on the team**
- C. Suspend both rights until the clerk's manager responds  
  _Out of proportion: removing one right is enough, and payments would stop._
- D. Record the conflict as a risk that the manager accepts  
  _Misplaced governance: there is no reason to accept a risk that is cheap to remove._

Explanation: The review has found a separation of duties conflict. With five people on the team, one right can simply move to someone else, which removes the risk at little cost. Sampling by an auditor is the usual fallback for a team too small to split the work. Suspending both rights stops legitimate work. Accepting a risk makes sense only when fixing it costs more than it saves.

<details><summary>Before</summary>

An access review finds a finance user who can both create vendors and approve payments in the ERP system. What is the BEST action?

- A. Approve it, since the user's manager has already signed off on it
- **B. Remove one conflicting right, or add a compensating control if both are needed**
- C. Remove all of the user's ERP access until the next scheduled review
- D. Require the user to complete fraud awareness training this month

</details>

## D6-0100: Scoping assessments

Picked from the options alone in 3 of 3 fast-model runs.

**After.** Business units keep adding systems to a security assessment that has a fixed end date. The original request never said what the assessment was meant to show. What is the BEST way to set the scope?

- A. Freeze the list and move new requests to the next assessment  
  _Point fix: it controls growth, but the frozen list still serves no agreed purpose._
- **B. Settle the purpose with the sponsors and fit the list to it**
- C. Keep the systems that have the most open vulnerabilities  
  _Technical measure ahead of purpose: the count does not show which systems matter._
- D. Test each system more briefly so that the full list fits  
  _Trades depth for goodwill: shallow testing may miss what the assessment should find._

Explanation: Scope is settled at the planning stage by asking what the assessment is for, and here nobody has said. Once the sponsors agree on the purpose, the list follows from it. Freezing the list stops the growth but locks in systems chosen for no stated reason. Open vulnerabilities are one input, not a purpose. Testing more systems for less time weakens each result.

<details><summary>Before</summary>

Stakeholders keep adding systems to a planned security assessment, and the team cannot finish on time. What is the BEST way to set scope?

- A. Include every system anyone mentions, even if the deadline slips by several months
- **B. Agree scope with stakeholders based on the assessment's objectives and risk**
- C. Let the assessors pick the systems they know best
- D. Assess every system briefly instead of key ones in depth

</details>

## D6-0059: Managing SAST noise

Picked from the options alone in 3 of 3 fast-model runs.

**After.** A new static analysis tool reported 4,000 findings on its first run. Most are old or false, and developers now close its reports unread. What is the BEST way to make the tool useful again?

- **A. Baseline the backlog and show only new, reliable findings**
- B. Train the developers and name a champion in each team  
  _Solves a skills gap: trained developers would still receive reports full of noise._
- C. Fix the critical findings first and defer the others  
  _Point fix: it reduces the backlog but does not change what the next report looks like._
- D. Replace it with a tool that has fewer false positives  
  _Technology ahead of process: a new tool that nobody tunes gives a similar first run._

Explanation: The cause is noise: developers cannot see what matters. Setting the backlog aside and reporting only new, reliable findings makes each report worth reading. Training and champions help when people lack skill, but here the reports are the problem. Working through critical findings leaves the next run as noisy as the last. A different tool would also need tuning before anyone trusted it.

<details><summary>Before</summary>

A new SAST tool produced 4,000 findings on its first run, and developers have started ignoring its results. What is the BEST way to restore its value?

- **A. Tune rules, baseline existing findings, and gate builds on new high-confidence issues**
- B. Require developers to fix all 4,000 findings before any further release is allowed
- C. Turn off the SAST tool and depend on the annual penetration test instead
- D. Email the full list of findings to each developer every week until the count drops

</details>

## D6-0087: Running simulations safely in production

Picked from the options alone in 1 of 3 fast-model runs.

**After.** Leadership wants to know whether alerts work on production systems. Security proposes simulated attacks there, and operations fears an outage. What is the BEST way to proceed?

- **A. Run benign versions in production during windows agreed on in advance**
- B. Run the full set in a test environment that mirrors production  
  _Wrong scope: it is safe but does not show whether production alerts work._
- C. Review the detection rules against a list of known techniques  
  _Paper check: a rule can look right and still fail to raise an alert._
- D. Hire an outside firm to run a red team exercise in production  
  _Ignores the constraint: outside testers can cause an outage too._

Explanation: The test has to answer leadership's question without causing harm, and with agreement from the people who run production. Benign versions at agreed times do both. A test environment is safe, but its alerts are not the ones in question. Reviewing the rules shows what should happen, not what does. An outside team brings independence but does nothing about the outage that operations fears.

<details><summary>Before</summary>

The security team wants to run breach and attack simulation in production. Operations worries about outages. What is the BEST way to proceed?

- **A. Use safe, non-destructive techniques with agreed scope, coordinated with the SOC**
- B. Run all techniques at full strength during a quiet weekend
- C. Run it without telling the SOC so that detections are realistic
- D. Run it only in the test environment, since production is too risky

</details>

## D6-0110: Establishing metric baselines

Picked from the options alone in 0 of 3 fast-model runs.
**Reviewer note:** Some experts would settle ownership or leadership agreement first.

**After.** Leadership wants a goal for making employees less likely to fall for phishing. The company has never measured this. What should happen FIRST?

- A. Agree with leadership on the goal and the date to reach it  
  _Right action, wrong sequence: a goal set without a starting point is a guess._
- B. Train employees to recognize and report phishing emails  
  _Right action, wrong sequence: training before measuring hides whether it worked._
- C. Decide who will own the program and review its progress  
  _Misplaced governance: an owner is useful, but the goal still has nothing behind it._
- **D. Send a test email and record how many employees click**

Explanation: Measuring comes before improving. Without a starting point, no goal can be judged realistic and no progress can be shown. Agreeing on a goal now would mean picking a number without evidence. Training is the likely remedy, but doing it first erases the chance to measure its effect. Naming an owner is sound governance, but it does not supply the missing number.

<details><summary>Before</summary>

Leadership wants to set a target for reducing phishing click rates but has no historical data. What should happen FIRST?

- A. Set a target of zero clicks, since any click is unacceptable
- B. Copy another company's published target without adjustment
- C. Skip targets and simply report the number each quarter
- **D. Measure a baseline before setting improvement targets**

</details>

## D6-0072: Scoping social engineering tests

Picked from the options alone in 3 of 3 fast-model runs.
**Reviewer note:** Sign-off is defensible in general, but no terms exist to sign yet.

**After.** Senior management has agreed in principle to a penetration test that will include phishing emails and phone calls to employees. HR objects that staff may be punished for failing. No terms for the test have been written yet. What should the test manager do FIRST?

- A. Have senior management sign off on the planned test  
  _Right action, wrong sequence: management has agreed in principle, and its formal sign-off should cover terms that have been worked out._
- **B. Settle how results will be used with HR and counsel**
- C. Brief HR and the managers so that they can support staff  
  _Undermines the test: word may reach staff, and the concern is still unanswered._
- D. Limit the test to emails and leave out the phone calls  
  _Point fix: staff could still be punished for clicking on an email._

Explanation: Planning comes before formal approval, and a test of people involves HR and counsel. Settling how results are used answers HR's concern and gives management clear terms to approve. A signature now would authorize a test whose limits nobody has set. Briefing managers risks warning the staff. Dropping the calls narrows the test but leaves the question of punishment open.

<details><summary>Before</summary>

A penetration test will include phishing and phone pretexting against employees. HR is worried. What is the BEST way to proceed?

- A. Run the test first and brief HR on the results afterward
- **B. Agree the scope in writing with HR and legal, including how employee data is handled**
- C. Drop social engineering from the test entirely because it involves people rather than systems
- D. Limit the test to IT staff so that HR is not involved

</details>

## D7-0061: Patching operational technology

Picked from the options alone in 1 of 3 fast-model runs.

**After.** A critical patch is out for the operator workstations in a plant that runs nonstop. The control system vendor has not yet approved the patch, and running unapproved software ends its support. What is the BEST approach?

- A. Test the patch in a lab and deploy it at the next shift handover  
  _Good step, not enough: the plant would run without vendor support after a local test._
- B. Submit an emergency change and patch one workstation at a time  
  _Authorized but unsafe: the change process does not make the patch compatible or supported._
- **C. Restrict access to them now and patch once the vendor clears it**
- D. Ask the vendor for a date and leave the workstations as they are  
  _Leaves the exposure: the flaw stays reachable while the vendor works._

Explanation: Plant safety and uptime lead, so the manager reduces exposure now without putting unapproved code on control systems. Restricting access buys time until the vendor is ready. A lab test is good practice, but it does not restore the vendor's support. An emergency change gives permission, not assurance. Asking for a date is sensible, but on its own it leaves a critical flaw exposed.

<details><summary>Before</summary>

A critical patch is released for a plant's HMI operator workstations. The control system vendor has not certified it yet, and the plant runs continuously. What is the BEST approach?

- A. Install the patch on all HMIs tonight, because critical patches can never wait
- B. Wait for vendor certification and change nothing until then
- **C. Add compensating controls now; patch after vendor certification in a window**
- D. Patch one HMI tonight as a test, then the rest next week

</details>

## D7-0127: Patching during change freezes

Picked from the options alone in 0 of 3 fast-model runs.

**After.** During a holiday change freeze, a flaw in the company's public web servers is being widely exploited. The risk has been rated critical, and a tested patch is ready. What should the operations manager do NEXT?

- **A. Seek emergency approval to deploy the patch**
- B. Assess the risk and brief the change board  
  _Right action, wrong sequence: the risk has already been rated critical._
- C. Patch one server and watch it for two days  
  _Right action without authorization: it breaks the freeze and leaves most servers exposed._
- D. Block the attack pattern until the freeze ends  
  _Point fix: patterns can be bypassed, and a tested patch would sit unused._

Explanation: The risk is known and the patch is tested, so what is missing is permission to change production. Emergency approval gives speed and a record while the freeze stays in place for other work. Assessing the risk repeats a finished step. Patching one server skips approval and leaves the others exposed. Blocking the pattern helps for hours, not weeks, when a tested patch is ready.

<details><summary>Before</summary>

A holiday change freeze is in place when a critical, actively exploited vulnerability is announced for the company's web servers. What is the BEST approach?

- **A. Use a pre-defined emergency path that allows critical patches during freezes**
- B. Wait until the freeze ends in three weeks, as the change policy strictly requires
- C. Patch secretly without any record, to avoid breaking the freeze
- D. Take the web servers offline for the entire freeze period

</details>

## D7-0018: SOAR playbooks

Picked from the options alone in 0 of 3 fast-model runs.

**After.** Analysts spend hours each day checking 300 phishing reports from employees. Most of the reports match a few known patterns. What is the BEST way to free the analysts' time?

- **A. Let a playbook close routine cases and pass on the rest**
- B. Rank the reports by risk and check the highest ones first  
  _Improves order, not effort: the same reports still need manual checks._
- C. Give employees a guide for judging emails before reporting  
  _Weakens detection: employees who misjudge an email will not report it._
- D. Move the reports to a dedicated team with response targets  
  _Moves the work: someone still checks the known patterns by hand._

Explanation: Work that is repetitive and follows known patterns suits automation, and people keep the unclear cases. Ranking by risk puts the queue in a better order, but analysts still check each report by hand. A guide may cut harmless reports, but it also asks employees to rule out real attacks. A dedicated team moves the manual work without removing it.

<details><summary>Before</summary>

A SOC receives 300 user-reported phishing emails every day, and analysts spend hours checking links and attachments by hand. What is the BEST improvement?

- **A. Automate triage with a SOAR playbook and escalate unclear cases**
- B. Auto-delete every reported email without any analysis
- C. Hire enough analysts to review every report manually
- D. Quarantine all inbound email that contains attachments

</details>

## D7-0046: Evaluating threat intelligence feeds

Picked from the options alone in 1 of 3 fast-model runs.

**After.** A new threat intelligence feed has doubled the alerts in the SIEM, and most of the new ones are false positives. The SOC can keep up for now. Nobody checked the feed before it was connected. What should the SOC manager do FIRST?

- A. Tune the SIEM rules to suppress indicators that misfire  
  _Right action, wrong sequence: tuning without an assessment may silence true alerts._
- B. Ask the provider to correct the feed under the contract  
  _Right action, wrong sequence: the provider will need evidence that the feed is at fault._
- C. Require a match from a second source before an alert fires  
  _Remedy before assessment: it may discard the alerts that only this feed can provide._
- **D. Assess how well the feed fits the company's environment**

Explanation: Assess before acting. The manager does not yet know whether the feed is poor or just a bad match for the company, and the remedy depends on that. Tuning is likely later, but done now it may hide true alerts. A request to the provider needs evidence that an assessment supplies. Requiring a second source may become a good rule, but today it is a guess.

<details><summary>Before</summary>

A new threat intelligence feed floods the SIEM with alerts, and most turn out to be false positives. What is the BEST response?

- A. Unsubscribe from all threat intelligence feeds and rely on the vendor signatures instead
- B. Hire more analysts so that every alert from the new feed can be investigated fully
- C. Keep the feed but lower the severity of every alert it produces to informational
- **D. Assess the feed's relevance, accuracy, and timeliness, and drop low-quality indicators**

</details>

## D7-0116: Post-implementation reviews

Picked from the options alone in 0 of 3 fast-model runs.
**Reviewer note:** Comparing with a baseline could be argued for as a safety net.

**After.** An audit found that a network change had removed a firewall rule that protected a database. The change had followed the normal approval process. Which process change would BEST prevent a repeat?

- A. Compare the firewall rules with a baseline after each change  
  _Detective in place of preventive: the database is exposed until the comparison runs._
- **B. Add a security reviewer to the approval of such changes**
- C. Have a second engineer check each change as it is made  
  _Wrong stage: the change was made as approved, so a second engineer would confirm it._
- D. Require a tested rollback plan before a change is approved  
  _Corrective in place of preventive: rollback helps only once someone notices the problem._

Explanation: The process worked as designed and still let the change through, so the approval stage is where the gap is. A security reviewer can see the effect on a protective rule before anything is changed. A comparison with the baseline finds the loss afterward. A second engineer confirms that the change matches the plan, and here the plan was wrong. A rollback plan speeds recovery, not prevention.

<details><summary>Before</summary>

A post-implementation review found that a network change quietly removed a firewall rule that blocked access to a database. What should the organization change in its process?

- A. Run post-implementation reviews only for failed changes
- **B. Add security review at the CAB for changes to security controls**
- C. Require two engineers to implement every network change
- D. Audit all firewall rules once a year instead of reviewing changes

</details>

## D8-0099: Reviewing vendor updates

Picked from the options alone in 0 of 3 fast-model runs.

**After.** After an update, a vendor's product began sending customer names to the vendor, which the contract forbids. The transfers continue, on a connection the product does not need to work. The business relies on the product daily. What is the BEST response?

- **A. Block the outbound data and raise the breach with the vendor**
- B. Assess the privacy impact and report it to the data owner  
  _Right action, wrong sequence: containment comes before a longer assessment._
- C. Suspend the product until the vendor removes the collection  
  _Out of proportion: the data can be blocked without stopping daily work._
- D. Ask the vendor to explain the change and to supply a fix  
  _Remedy without containment: the transfers continue until the vendor acts._

Explanation: Personal data is leaving now, so contain first and then use the contract to fix the cause, while the business keeps running. An impact assessment is needed soon, but names keep leaving while it is written. Suspending the product stops the leak at a cost the business cannot bear. Asking the vendor for a fix leaves the timing in its hands.

<details><summary>Before</summary>

A vendor's software update added telemetry that sends customer names to the vendor's servers, which the contract does not allow. What is the BEST response and prevention?

- **A. Block the telemetry, enforce the contract, and stage future updates**
- B. Accept it, since vendors decide what their products collect
- C. Stop applying any future updates from the vendor at all
- D. Uninstall the product immediately without any assessment

</details>

## D8-0084: Prototypes promoted to production

Picked from the options alone in 0 of 3 fast-model runs.
**Reviewer note:** A phased release is reasonable, but does not address the skipped requirements and design work.

**After.** A prototype built in two weeks to show an idea is so popular that the business wants it live next month. Its builders skipped requirements and design reviews. What should the development manager do?

- A. Commission a code review and penetration test and fix the findings  
  _Point fix: testing at the end finds some flaws but does not repair a weak design._
- **B. Return it to the planning stage and take it through the usual steps**
- C. Plan a phased release with monitoring and a way to roll it back  
  _Right action, wrong sequence: release planning follows design and testing._
- D. Assign an owner and add the product to the patch schedule  
  _Governance too early: operating a product well does not make up for skipped design._

Explanation: The manager's duty is due process: a product that goes live follows the same development life cycle as any other, starting from the steps that were skipped. A code review and penetration test are valuable, but they check what was built, not whether the design is sound. A phased release still exposes real users. An owner and patch schedule belong to a product that is ready to operate.

<details><summary>Before</summary>

A quick prototype built to demonstrate an idea was so popular that the business wants to put it straight into production. What should happen?

- A. Deploy it as is, since users are already happy with it
- **B. Treat it as a prototype and apply full security design and testing**
- C. Deploy it but hide it from search engines until it is reviewed
- D. Rewrite only its user interface and deploy the rest of it unchanged

</details>

## D8-0036: Incremental maturity improvement

Picked from the options alone in 0 of 3 fast-model runs.

**After.** A SAMM assessment scores a company low in most practices. The budget allows modest progress this year. What is the BEST use of this year's budget?

- A. Bring the lowest-scoring practices up to the company's average  
  _Score-driven, not risk-driven: a low score may sit in a practice that matters little here._
- **B. Improve a few practices tied to its main risks and defer others**
- C. Set a target level for each practice and begin work on each  
  _Wrong scope for the budget: work on each practice at once changes little._
- D. Match the levels that similar companies have in each practice  
  _Borrowed priorities: other companies' levels reflect their risks, not this company's._

Explanation: A limited budget goes where it reduces the most risk, and the model is built for step-by-step progress. The lowest scores are not always the most important gaps. Targets for each practice make a good long-term plan, but starting on all of them spreads this year's money too thin. Similar companies may face different risks, so their levels are a reference, not a goal.

<details><summary>Before</summary>

A SAMM assessment scores an organization low across nearly every practice. What is the BEST way to proceed?

- A. Aim for the highest maturity level in every practice within the next year
- **B. Set targets for a few high-priority practices and improve step by step**
- C. Discard the results, since low scores show that the model does not fit the company
- D. Wait until the budget allows the company to improve every practice at once

</details>

## D8-0048: Assurance without testing rights

Picked from the options alone in 2 of 3 fast-model runs.
**Reviewer note:** Holding the encryption keys is a useful extra, and may not be possible in a SaaS product.

**After.** A SaaS vendor that would hold sensitive customer data does not let customers run penetration tests and will not change that term. The business has decided that it needs the service. What is the BEST approach?

- A. Make the right to test a condition of signing the contract  
  _Not feasible: the vendor has refused, and the business needs the service._
- **B. Rely on independent reports and duties set in the contract**
- C. Have the data owner accept the risk and review it yearly  
  _Misplaced governance: risk acceptance comes after the risk has been assessed._
- D. Encrypt stored data with keys that the company controls  
  _Point fix: holding the keys is a useful extra where the product allows it, but it leaves the vendor's own security unexamined._

Explanation: Due diligence has to work within the facts: the test is refused and the service is needed. Independent reports show how the vendor performs, and contract terms make its duties enforceable. Insisting on testing ends the deal. The data owner may accept what risk remains, but only after someone has examined it. Holding the keys protects stored data but says nothing about the rest of the vendor's security.

<details><summary>Before</summary>

A SaaS vendor will not allow customers to run penetration tests against its platform. The service will hold sensitive customer data. What is the BEST approach?

- A. Test the platform anyway without informing the vendor, since the data involved is sensitive
- **B. Rely on independent attestations and contract terms for security and breach notice**
- C. Accept the service without any assurance, because SaaS providers handle security
- D. Reject all SaaS vendors that decline customer penetration tests, however critical

</details>

## D8-0062: Build-breaking thresholds

Picked from the options alone in 2 of 3 fast-model runs.

**After.** A team wants automated security findings to fail the build. In a trial, half of the builds failed because of old or minor issues. Which rule would work BEST?

- A. Fail on high-severity findings, whether they are new or old  
  _Partial fix: minor issues are filtered, but old ones would still stop builds._
- B. Warn on findings this quarter, and fail on them from next quarter  
  _Postpones the problem: the same old and minor issues fail the builds later._
- C. Fail on findings that the security team has confirmed by hand  
  _Does not scale: builds would wait for a person to review each finding._
- **D. Fail on new high-severity findings, and track the others**

Explanation: The rule has to stop serious risk at a cost the team will accept. Failing on new, serious findings keeps the problem from growing, and tracking keeps the backlog visible. Failing on old findings blocks work that did not cause them, as the trial showed. A delay moves the same failures to next quarter. Hand confirmation puts a person in the middle of an automated build.

<details><summary>Before</summary>

A team is deciding which automated security findings should fail the build. What is the BEST policy?

- A. Fail the build on every finding of any severity, including informational ones
- B. Never fail the build, and send all findings to a monthly report instead
- C. Fail the build only when the security team manually reviews it that week
- **D. Fail on new high-severity findings with fixes available; ticket the rest**

</details>
