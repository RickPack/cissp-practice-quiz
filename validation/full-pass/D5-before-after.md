# D5: before and after

The 16 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

**D5-0104: Birthright access.** Not changed. The question asks what "birthright" access is in role-based identity management.

- **Keyed answer (C):** Baseline access every new employee in a role receives automatically
- **Also defensible (B):** Access granted to everyone in the company regardless of role

Why it is debatable: many sources use "birthright access" for what every employee gets, such as email and the intranet, whatever their role. One strong reader called it a tie; Gemini Flash did not.

Suggested fix: keep C as the key, replace B with "Access copied from the person who held the job before", and say in the explanation that some companies also define a company-wide set.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D5-0016: OpenID Connect ID token (LIGHT FIX)

Why: imprecise: how the user authenticated is optional in an ID token.

**After.** In OpenID Connect, which token tells the client application who the user is?

- **A. The identity (ID) token**
- B. The refresh token  
  _A refresh token is used to obtain new tokens._
- C. The access token  
  _An access token authorizes API calls. It is meant for the resource server, not for identifying the user to the client._
- D. The authorization code  
  _The authorization code is exchanged for tokens and carries no identity claims itself._

Explanation: The ID token is a signed token (a JWT) containing claims about the authenticated user and the sign-in. It can also say how the user authenticated, but that claim is optional.

<details><summary>Before</summary>

In OpenID Connect, which token tells the client application who the user is and how they authenticated?

- **A. The ID token**
- B. The refresh token
- C. The access token
- D. The authorization code

</details>

### D5-0018: Need to know (LIGHT FIX)

Why: debatable: least privilege is also broken, so the reason has to rest on the remedy.

Reader note: Least privilege is also violated by the excess data access, so the principle alone does not separate B from D; only the remedy does.

**After.** A database administrator's role correctly grants tuning and backup functions, but it also lets the account read every record in an HR database containing salaries. Which principle is violated, and what should be done?

- A. Separation of duties; hire a second administrator to share the work  
  _Adding a second administrator does not limit what either one can read._
- B. Least privilege; remove the administrator role from the account  
  _Least privilege is also broken, but removing the whole role would stop the tuning and backup work. The excess is access to the data itself._
- **C. Need to know; remove data access but keep admin functions**
- D. Defense in depth; encrypt the salary column at rest  
  _Transparent encryption at rest is invisible to an administrator querying the database. Encryption with keys the administrator does not hold would help, but this option does not say so._

Explanation: Need to know limits access to the information required for a person's duties. Administrators can manage the database without reading its contents, for example through data masking, encryption with keys they do not hold, or separate administrative roles.

<details><summary>Before</summary>

A database administrator's role correctly grants tuning and backup functions, but it also lets the account read every record in an HR database containing salaries. Which principle is violated, and what should be done?

- A. Separation of duties; hire a second administrator to share the work
- B. Least privilege; remove the administrator role from the account
- **C. Need to know; remove data access but keep admin functions**
- D. Defense in depth; encrypt the salary column at rest

</details>

### D5-0031: Identity assurance levels (LIGHT FIX)

Why: "supervised remote" is older wording.

**After.** A bank will issue credentials that let customers move large sums remotely. What level of identity proofing is MOST appropriate at enrollment?

- A. A selfie matched to a photo the customer uploads  
  _A selfie against an uploaded photo is weak evidence. Strong evidence is verified against trusted sources._
- B. Knowledge-based questions drawn from public credit records  
  _Answers to knowledge-based questions are often discoverable or exposed in breaches._
- C. A text message code sent to the customer's phone  
  _A phone code proves control of a number, not who the person is._
- **D. Verified strong evidence, in person or by live video**

Explanation: High-risk transactions call for high-assurance proofing: strong identity evidence that is validated and compared with the person, either face to face or in a live remote session with a trained agent.

<details><summary>Before</summary>

A bank will issue credentials that let customers move large sums remotely. What level of identity proofing is MOST appropriate at enrollment?

- A. A selfie matched to a photo the customer uploads
- B. Knowledge-based questions generated from public credit bureau records
- C. A text message code sent to the customer's phone
- **D. Verified strong evidence, in person or via supervised remote**

</details>

### D5-0036: Timely deprovisioning of leavers (REWRITE)

Why: throwaways: wait for the end of the pay period, or for the equipment to come back.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** An employee who manages customer records will be dismissed for cause at a 3 p.m. meeting. The employee does not know this yet. When should their access be revoked?

- A. That morning, so that it is finished well ahead  
  _Losing access hours early warns the employee, who is still in the building and has time to react._
- B. After the meeting, once the laptop is returned  
  _Even a short delay lets an upset person copy or delete records. Returning a laptop does not close accounts._
- **C. As the meeting starts, coordinated with HR**
- D. At the end of the day, when the shift is over  
  _This leaves hours of access after the employee has learned the news._

Explanation: Access should end as the employee learns the news. Any earlier, and the employee notices and has time to react. Any later, and an upset person has a chance to copy or delete records. HR and IT agree on the moment in advance, and they include badges, remote access, and sessions that are already open.

<details><summary>Before</summary>

An employee is being terminated for cause this afternoon. When should the employee's access be revoked?

- A. At the end of the employee's final pay period
- B. Right after the termination meeting has ended
- **C. At or just before the moment the employee is notified**
- D. After the employee returns their laptop, badge, and other company equipment

</details>

### D5-0038: Idle and absolute session timeouts (REWRITE)

Why: throwaways: a thirty-day session, or a remember-me cookie, for a high-risk console.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** An administrative web console controls payments. The security team wants to close sessions that people walk away from, and to limit how long a stolen session stays useful even if an attacker keeps it active. Which settings fit BEST?

- **A. A 10-minute idle timeout and an 8-hour session limit**
- B. A 10-minute idle timeout and no session limit  
  _This closes abandoned sessions, but an attacker who keeps the session active is never timed out._
- C. An 8-hour session limit and no idle timeout  
  _The limit caps every session, but an abandoned console could stay open for hours._
- D. A 10-minute idle timeout and a 30-day session limit  
  _Thirty days gives an attacker who keeps the session active a very long time to use it._

Explanation: The two limits do different jobs. The idle timeout closes a console that someone leaves open. The session limit ends every session after a set time, so a stolen one stops working even if an attacker keeps it busy. Either one alone leaves a gap, and a 30-day limit is far too long for a console that controls payments.

<details><summary>Before</summary>

Which session control is BEST for a high-risk administrative web console?

- **A. A short idle timeout plus an absolute session limit that forces reauthentication**
- B. A single sign-on session that stays valid for thirty days on trusted devices
- C. A remember-me cookie so administrators do not have to log in again each day
- D. An idle timeout of eight hours so long-running tasks are never interrupted

</details>

### D5-0045: Secure session token storage (REWRITE)

Why: throwaways: a hidden form field, Base64, or the token in the web address.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A web app keeps its session token in browser localStorage. A tester used a cross-site scripting (XSS) flaw to read the token and then used it on another computer. While the flaw is being fixed, which change BEST keeps scripts from reading the token?

- A. Move it to a cookie marked Secure and SameSite  
  _These attributes limit when the cookie is sent. Page scripts can still read it._
- B. Move it to sessionStorage, which ends with the tab  
  _sessionStorage is cleared sooner, but scripts on the page can read it just like localStorage._
- C. Keep it in localStorage, but expire it in five minutes  
  _A short life limits how long a stolen token works, but scripts can still read it._
- **D. Move it to a cookie marked Secure and HttpOnly**

Explanation: HttpOnly tells the browser to hide the cookie from page scripts, so an XSS flaw cannot read the token. Secure keeps the cookie on HTTPS, and SameSite, which is also worth setting, limits cross-site requests. HttpOnly is not a full fix. A script can still send requests from the victim's browser, so the flaw itself must be fixed.

<details><summary>Before</summary>

A web app stores its session token in browser localStorage. A penetration test showed that a cross-site scripting flaw let the tester read and steal the token. Besides fixing the XSS, what change BEST protects the token?

- A. Store the token in a hidden form field on every page of the application
- B. Encode the token in Base64 before saving it in localStorage
- C. Include the token in the URL query string of each request instead
- **D. Store the token in a cookie marked HttpOnly, Secure, and SameSite**

</details>

### D5-0059: Combining RBAC with attributes (REWRITE)

Why: throwaways: one role for everyone, or even more roles.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company's role-based model has grown to more than 3,000 roles, because each mix of job, region, and data sensitivity became its own role. The company wants far fewer roles without widening anyone's access. What is the BEST approach?

- A. Merge the roles that differ by region, and review them yearly  
  _Merging gives people access to regions they do not work in. A yearly review finds that late._
- **B. Keep one role per job, and check the rest as attributes**
- C. Keep the roles, and assign them automatically from HR data  
  _This saves work in assigning roles, but there are still more than 3,000 of them._
- D. Group the roles in a hierarchy, with shared parent roles  
  _A hierarchy removes repeated permissions, but each mix still needs its own role._

Explanation: Roles suit things that stay stable, such as a job. Region and data sensitivity can be checked as attributes at the moment of access. That cuts the number of roles and keeps access as narrow as before. Automatic assignment and role hierarchies are both useful, but neither one removes the need for a role for each mix.

<details><summary>Before</summary>

A company's role-based model has grown to more than 3,000 roles because each combination of department, region, and data sensitivity became its own role. What is the BEST way forward?

- A. Collapse all roles into a single employee role and rely on audits
- **B. Keep coarse job roles and add attribute-based policies for context conditions**
- C. Let data owners grant access directly to users at their discretion
- D. Create more roles so each new combination is covered precisely

</details>

### D5-0063: Passkey account recovery (REWRITE)

Why: throwaways: security questions, or a password for 30 days.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company has moved all staff to phishing-resistant passkeys and removed passwords. A user loses their only device. Which recovery method BEST keeps the same level of protection?

- A. A link sent to personal email, then a new passkey  
  _Whoever controls the mailbox can open the link, and personal email is outside the company's control._
- **B. An ID check in person or by video, then a new passkey**
- C. A manager's approval by chat, then a new passkey  
  _An attacker who has taken over a chat account, or who imitates the user well, can get this approval._
- D. A call to the phone number on file, then a new passkey  
  _Attackers can move a phone number to their own SIM card, and the lost device may be that phone._

Explanation: Recovery is often the weakest way into an account, so it should be as strong as the original enrollment. Checking an ID against the person does that. A link, a chat message, or a call proves control of a mailbox, an account, or a number, and attackers can take over each of them. Registering a second passkey in advance avoids most of these cases.

<details><summary>Before</summary>

A company is moving all staff to phishing-resistant passkeys. What is the BEST recovery method when a user loses their only device?

- A. Fall back to a password and a one-time code sent by SMS
- **B. Require a second registered authenticator or strong identity re-proofing**
- C. Let the help desk reset the account after the user answers security questions
- D. Allow the user to log in with a password for 30 days while they wait for a device

</details>

### D5-0077: Modern password policy (REWRITE)

Why: throwaways: change passwords more often, add more rules, or allow reuse.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company requires eight-character passwords with a mix of character types, changed every 60 days. Staff write them on notes or add a number to the old one. Passwords are the only sign-in factor. Which new requirement is BEST?

- A. Eight characters with a mix of types, changed each year  
  _Fewer changes help, but short passwords with mixing rules still lead to patterns that are easy to guess._
- B. Fifteen characters with a mix of types, changed each quarter  
  _The length helps, but mixing rules and forced changes are what drive people to notes and small edits._
- C. Eight characters, checked against breached passwords  
  _The check helps, but eight characters is short when no second factor backs up the password._
- **D. Fifteen characters, checked against breached passwords**

Explanation: Current guidance favors length and a check against known breached passwords. A long phrase is easier to remember than a short mix of symbols, and it is harder to guess. Forced changes push people toward notes, so change a password when there is a sign of compromise. Eight characters can be enough alongside a second factor, but here the password stands alone.

<details><summary>Before</summary>

The company forces password changes every 60 days with complex composition rules, and users write their passwords on notes. What is the BEST policy change?

- A. Shorten the change interval to 30 days so that written passwords expire sooner
- B. Add more composition rules so that passwords become even harder to guess
- C. Allow users to reuse their previous passwords so they are easier to remember
- **D. Favor longer passphrases, block breached passwords, and change only on compromise**

</details>

### D5-0088: Emergency path for JIT approvals (REWRITE)

Why: throwaways: standing rights for every engineer, or self-approval with no alert or review.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** At 3 a.m., an on-call engineer needs elevated rights to fix an outage, but the approver for just-in-time access does not answer. The company wants fixes to start within minutes, even when nobody can be reached, and it wants to know about any misuse. What should the design add?

- A. A second approver, paged if the first does not answer  
  _A backup approver is sensible, but that person can also miss a page._
- B. Automatic approval for requests made outside office hours  
  _This is fast, but nobody looks at the requests, so an attacker can simply wait for the evening._
- **C. Emergency self-approval that alerts security and is reviewed**
- D. A shared administrator password kept in a sealed envelope  
  _A shared password does not show who used it, and it has to be changed after each use._

Explanation: An emergency path lets the engineer start at once, and the rights still expire. The alert and the review afterward make misuse visible, which keeps the path honest. A second approver is worth adding, but the design cannot depend on someone answering. Approving every request at night removes the check when it is needed most.

<details><summary>Before</summary>

A production outage occurs at 3 a.m., and the only person who can approve just-in-time elevation is unreachable. What should the access design include?

- A. Standing administrator rights for every on-call engineer to avoid this situation
- B. A second approver on call for every outage window
- **C. A defined emergency path with alerts and mandatory after-the-fact review**
- D. Let engineers self-approve with no alert or review

</details>

### D5-0090: Correlating physical and logical access (LIGHT FIX)

Why: unclear: a remote session could explain the sign-in; one reason refers to "the stem".

**After.** Someone signs in with a user's account at the keyboard of a workstation inside the headquarters building. The badge system shows that the user has not entered the building that day, and HR records say they are on leave. What does this MOST likely indicate?

- **A. Someone else is using the user's credentials**
- B. The badge reader clock is slightly wrong  
  _A small clock error does not explain a full day with no entry._
- C. The user simply forgot to badge in when arriving  
  _Forgetting to badge is possible but unlikely for someone on leave._
- D. The workstation is running a scheduled task  
  _A scheduled task does not sign in at the keyboard._

Explanation: When physical and logical records conflict, especially for someone on leave, credential misuse is the likely explanation and should be investigated.

<details><summary>Before</summary>

A user's account signs in to a workstation inside the headquarters building, but the badge system shows the user has not entered the building that day and HR records say they are on leave. What does this MOST likely indicate?

- **A. Someone else is using the user's credentials**
- B. The badge reader clock is slightly wrong
- C. The user simply forgot to badge in when arriving
- D. The workstation is running a scheduled task

</details>

### D5-0094: Provisioning rehires (LIGHT FIX)

Why: unclear (accuracy backlog): does not say whether a returning person should reuse the old account.

**After.** A former employee is rehired into a different department. The company gives each person one user ID for life, so the help desk reactivates the old account, and all of its previous permissions come back with it. What should the process do about access?

- **A. Provision access based on the new role and remove the old entitlements**
- B. Keep the old permissions, since the employee already had them approved before  
  _Old approvals do not carry over to a new job._
- C. Restore the old access and review it at the next quarterly cycle  
  _Restoring first leaves old entitlements active for months._
- D. Copy the current access of a peer who works in the new department  
  _Copying a peer carries over that person's extra rights. Access should follow the new role._

Explanation: Previous approvals relate to a job the person no longer holds. Access should be provisioned for the new role, with old entitlements removed, to prevent privilege creep. Reusing the account is fine here, because the ID has always belonged to the same person, so the audit trail stays clear.

<details><summary>Before</summary>

A former employee is rehired into a different department. The help desk reactivates their old account with all of its previous permissions. What should the process do instead?

- **A. Provision access based on the new role and remove the old entitlements**
- B. Keep the old permissions, since the employee already had them approved before
- C. Restore the old access and review it at the next quarterly cycle
- D. Copy the access of a peer in the new department

</details>

### D5-0096: Kerberos delegation (REWRITE)

Why: throwaways: extend ticket lifetimes, fall back to NTLM, or turn off Kerberos.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A web server uses unconstrained Kerberos delegation to query one database as the signed-in user. An attacker who takes over the server could act as those users on other systems. The database must still see which user made each query. What is the BEST fix?

- A. Block delegation of administrator accounts to the server  
  _This protects administrators and is worth doing, but the attacker could still act as any other user._
- B. Query the database with the server's own service account  
  _This ends the delegation, but the database would see one account instead of each user._
- **C. Allow the server to delegate to the database service alone**
- D. Shorten the lifetime of the tickets that reach the server  
  _Shorter tickets give the attacker less time, but new ones arrive whenever users sign in._

Explanation: With unconstrained delegation, the server holds the ticket-granting tickets of users who connect to it, and an attacker could use them to reach other services. Constrained delegation still passes the user's identity, but to the named service and nowhere else. Protecting administrator accounts is a good extra step. A service account would suit a database that does not need to know the user.

<details><summary>Before</summary>

A web server is configured for unconstrained Kerberos delegation. What is the MAIN risk, and what is the BEST fix?

- A. Tickets expire too quickly; extend ticket lifetimes on the domain controllers
- B. The web server cannot authenticate users; enable NTLM as a fallback
- **C. If compromised, it can impersonate users to any service; use constrained delegation**
- D. Users see extra login prompts; disable Kerberos for the web server

</details>

### D5-0107: Tap-to-log-in on shared workstations (REWRITE)

Why: throwaways: a longer timeout, or four-digit passwords; the key was also a single factor that a lent badge defeats.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Factory workers share workstations and wear gloves, so typing a password is slow and sessions are left open. Badges are sometimes lent to coworkers. The company needs to tie each action to one person. What is the BEST solution?

- A. Badge tap to sign in, with locking after two minutes  
  _The tap is quick, but a lent badge signs in whoever is holding it._
- **B. Badge tap and face check, with locking after two minutes**
- C. Badge tap and face check, with no automatic locking  
  _The sign-in is strong, but the next person can work in a session that was left open._
- D. Shift password for each line, with locking after two minutes  
  _A shared password ties actions to a line, not to a person, and it still has to be typed._

Explanation: The badge is fast with gloves on, and the face check ties it to its owner, so a lent badge is not enough. Automatic locking closes a session that a worker forgets. A tap alone may suit low-risk stations, but here badges change hands. Without locking, the next person works under the last person's name.

<details><summary>Before</summary>

Factory workers share workstations and often leave sessions open because typing passwords with gloves is slow. What is the BEST solution?

- A. Lengthen the idle timeout so that workers sign in less often
- **B. Badge-tap sign-in and fast user switching, with automatic locking**
- C. Allow short four-digit passwords on factory workstations
- D. Give each line one shared account with automatic locking

</details>

### D5-0115: Break-the-glass access in health care (REWRITE)

Why: throwaways: make the patient wait for business hours, or give every doctor every record.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** An emergency room doctor needs a patient's records at once, but the patient is not assigned to them in the system. The hospital wants no delay in care, and it wants to notice misuse. What is the BEST design?

- A. Give emergency doctors access to all records, and log it  
  _This is fast, but it goes far beyond need to know, and misuse is hard to spot among ordinary use._
- **B. Let the doctor override with a reason, and review each use**
- C. Let the doctor call a supervisor, who approves by phone  
  _A call can go unanswered, and in an emergency even a short wait can harm the patient._
- D. Let the doctor override with one click, and keep a log  
  _The doctor gets in at once, but a log shows misuse only when someone reads it._

Explanation: Break-the-glass access puts care first and checks afterward. The doctor gets in at once, gives a reason, and knows that someone will look at it. Open access to all records is as fast, but unusual use gets lost in ordinary use. A phone approval can fail when seconds matter. A log is needed, but someone has to review it.

<details><summary>Before</summary>

An emergency room doctor needs a patient's records immediately, but the patient is not assigned to them in the system. What is the BEST design?

- A. Deny access until an administrator reassigns the patient during business hours
- **B. Allow an emergency override that requires a reason and is logged and reviewed**
- C. Give every doctor permanent access to all patient records in the hospital
- D. Let the doctor ask a ward nurse to read the records aloud

</details>

## The other 1

### D5-0015: TACACS+ versus RADIUS (LIGHT FIX)

Why: incomplete: the built-in encryption of TACACS+ is weak by current standards.

Reader note: TACACS+ encrypts (strictly, obfuscates) only the packet body and leaves the header in clear, so 'entire payload' is accurate only if it means the body.

**After.** A network team wants an AAA protocol for administering routers and switches that encrypts the entire payload and handles authentication, authorization, and accounting separately. Which protocol fits?

- A. RADIUS  
  _RADIUS encrypts only the password and combines authentication and authorization._
- B. Diameter  
  _Diameter followed RADIUS and is used mainly in carrier networks, not for administering routers and switches. It relies on TLS or IPsec for encryption._
- C. Kerberos  
  _Kerberos provides ticket-based authentication but not per-command device authorization._
- **D. TACACS+**

Explanation: TACACS+ runs over TCP, encrypts the entire packet body, and separates the AAA functions, which allows per-command authorization for device administration. Its built-in encryption is weak by current standards, so keep it on a protected network or run it over TLS.

<details><summary>Before</summary>

A network team wants an AAA protocol for administering routers and switches that encrypts the entire payload and handles authentication, authorization, and accounting separately. Which protocol fits?

- A. RADIUS
- B. LDAP
- C. Kerberos
- **D. TACACS+**

</details>
