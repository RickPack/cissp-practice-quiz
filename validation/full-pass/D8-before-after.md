# D8: before and after

The 21 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. No key in this domain looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D8-0006: Software assurance maturity models (LIGHT FIX)

Why: the question lists the same five functions that are the answer to D8-0085, so it gives that one away.

Reader note: The correct option omits the OWASP name, and BSIMM is a similar measuring model, though it is not among the options.

**After.** Which open framework helps an organization measure how well it builds security into the way it develops applications, and then plan the next improvements?

- A. Common Vulnerability Scoring System  
  _CVSS scores the severity of individual vulnerabilities. It does not assess program maturity._
- B. STRIDE Threat Classification Model  
  _STRIDE categorizes threats during threat modeling._
- C. IT Infrastructure Library (ITIL)  
  _ITIL is a framework for running IT services. It does not measure how applications are developed._
- **D. Software Assurance Maturity Model**

Explanation: The Software Assurance Maturity Model (SAMM), from OWASP, groups security practices and describes levels of maturity for each one. An organization scores where it is today, chooses a target, and plans the steps between the two.

<details><summary>Before</summary>

Which of the following is an open framework that helps organizations assess and improve their software security practices across business functions such as governance, design, implementation, verification, and operations?

- A. Common Vulnerability Scoring System (CVSS)
- B. STRIDE threat classification
- C. Information Technology Infrastructure Library (ITIL)
- **D. Software Assurance Maturity Model (SAMM)**

</details>

### D8-0009: Password storage with adaptive hashing (LIGHT FIX)

Why: imprecise: a shared secret value is a pepper, not a salt.

**After.** A web application stores user passwords as unsalted SHA-256 hashes. After a database breach, attackers crack most of the passwords within hours. Which change would BEST protect passwords in the future?

- A. Switch to SHA-512, which produces a longer hash  
  _SHA-512 is still a fast, general-purpose hash, so guessing stays cheap. Without a salt, precomputed tables also work._
- B. Encrypt the passwords with AES and a key in the app  
  _Encryption is reversible. An attacker who takes the key from the app along with the database gets the passwords._
- **C. Use a slow, salted hash such as Argon2id or bcrypt**
- D. Add one shared salt to each SHA-256 password hash  
  _With one shared salt, identical passwords still give identical hashes, and one guess can be checked against the whole table. SHA-256 is also too fast._

Explanation: Adaptive, salted password hashing functions such as Argon2id, bcrypt, scrypt, or PBKDF2 make each guess expensive, and unique salts defeat precomputed tables.

<details><summary>Before</summary>

A web application stores user passwords as unsalted SHA-256 hashes. After a database breach, attackers crack most of the passwords within hours. Which change would BEST protect passwords in the future?

- A. Switch to unsalted SHA-512 hashes
- B. Encrypt the passwords with AES using a key stored in the application configuration
- **C. Use a slow, salted password hash such as Argon2id or bcrypt**
- D. Add one global secret salt to every SHA-256 password hash

</details>

### D8-0030: Secure error messages (REWRITE)

Why: throwaways: show the stack trace, the failed query, or file paths.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** What should a web application show a user when an unexpected error occurs?

- A. An error page with the name of the failed component  
  _The name of a component tells an attacker which known flaws to look for._
- B. A short message with the type of database error  
  _The type of database error can guide an attacker who is testing for injection, one request at a time._
- C. A detailed message, but after the user signs in  
  _Attackers can have accounts too, and signed-in users do not need to see how the application works inside._
- **D. A general message and a reference number**

Explanation: Error details help attackers learn how an application is built. The user gets a general message and a reference number. The details go to a log on the server under the same number, so support staff and developers can find out what happened.

<details><summary>Before</summary>

What should a web application show users when an unexpected error occurs?

- A. The full stack trace so that users can include it in their support tickets
- B. The database query that failed, so users can see exactly what went wrong
- C. The server's file path and software versions to help with troubleshooting
- **D. A generic message, with details logged on the server**

</details>

### D8-0034: Security in agile sprints (REWRITE)

Why: throwaways: a larger late review, or no security review at all.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: C is a partly defensible distractor because a per-sprint review before merge also shortens feedback, but it remains a late gate rather than built-in security.

**After.** A team has moved from six-month projects to two-week sprints. The security team still does one review before each quarterly release, and it keeps finding flaws in code that is weeks old. What change BEST fits security into the new process?

- A. Do the same full review at the end of each sprint, before the code is merged  
  _A full review takes days that a two-week sprint does not have, and it still comes after the code is written._
- B. Hold a separate security sprint before each release to fix the findings  
  _This makes time for fixes, but the flaws are still found weeks after the code was written._
- C. Give the developers a secure coding course, and keep the release review  
  _Training helps, but the remaining flaws would still come to light at the release review._
- **D. Add security tasks to the backlog and checks to the definition of done**

Explanation: With security tasks in the backlog, the work is planned and sized like any other. With checks in the definition of done, a story is not finished until its security tests pass. Flaws then come up while the code is fresh. The security team can still review high-risk changes in depth.

<details><summary>Before</summary>

A team has moved from six-month projects to two-week sprints, but the security team still does one review at the end of each release. What change BEST fits security into the new process?

- A. Keep the single end-of-release review and simply make the review team larger
- B. Stop security reviews entirely, since agile teams deliver too quickly for them
- C. Hold a two-day security review at the end of every sprint that blocks all merges
- **D. Add security stories to the backlog and security criteria to the definition of done**

</details>

### D8-0043: Broken function-level authorization (LIGHT FIX)

Why: unclear: does not say that the user is signed in, so missing authentication is not ruled out.

**After.** An ordinary user who is signed in discovers that calling the API endpoint /admin/deleteUser directly succeeds, even though the admin menu is hidden in the app. What weakness is this?

- **A. Broken function-level authorization**
- B. Broken object-level authorization  
  _Object-level flaws expose other users' records. Here an ordinary user can call an admin function._
- C. Missing authentication on the endpoint  
  _The user is signed in, so authentication works. The missing check is whether their role may use the function._
- D. Misconfiguration of the API gateway  
  _The gap is in the application's authorization, not gateway configuration._

Explanation: The server does not check whether the caller's role permits the administrative function. Hiding the menu in the client is not access control.

<details><summary>Before</summary>

An ordinary user discovers that calling the API endpoint /admin/deleteUser directly succeeds, even though the admin menu is hidden in the app. What weakness is this?

- **A. Broken function-level authorization**
- B. Broken object-level authorization on user records
- C. Missing authentication on the admin endpoint
- D. Security misconfiguration of the API gateway

</details>

### D8-0044: Canary releases (REWRITE)

Why: throwaways: release to everyone late on a Friday, or let each developer deploy at will.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

Reader note: C (tested rollback) is a strong complementary control, but it exposes all customers first, so D is still better at limiting harm.

**After.** A major release changes the checkout of a large online store. It has passed the full regression suite. What is the BEST way to limit the harm if a defect shows up only with real customers?

- A. Release to everyone in the quietest hours, with the team on call  
  _Fewer customers are shopping at first, but a defect found later still reaches the whole customer base._
- **B. Release to a small share of customers, and widen it if metrics hold**
- C. Release to employees for a week, and then to customers at once  
  _Employees find some defects, but they are not a good sample of real customers, and the whole customer base still gets the release at once._
- D. Release to everyone with a tested plan to go back to the old version  
  _A way back is needed, but everyone has the defect until the team notices it and switches back._

Explanation: A staged, or canary, release exposes a small group first. If errors rise or completed orders fall, the team stops and rolls back before most customers see the defect. It works together with a tested rollback plan and with monitoring that compares the new version with the old one.

<details><summary>Before</summary>

What is the BEST way to reduce the risk of a major release to a large customer-facing application?

- A. Release to every user at once, late on a Friday, so that traffic is low over the weekend
- **B. A staged rollout to a small share of users, with monitoring and a tested rollback**
- C. Run the full regression suite twice, then release to everyone at once
- D. Let each developer deploy their own changes whenever they finish them

</details>

### D8-0050: Using vetted cryptographic libraries (REWRITE)

Why: throwaways: keep the custom algorithm secret, or encrypt twice with homemade code.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A developer encrypts customer data with AES, but wrote custom code for the mode, the nonces, and the integrity check. The application's tests pass. What should the security team require?

- A. A review of the custom code by a second developer  
  _A second reader helps with ordinary bugs. Flaws in cryptography are subtle, and most developers are not trained to see them._
- B. A penetration test of the application before release  
  _A penetration test has limited time and rarely examines cryptographic code closely. A clean result would not show that it is sound._
- C. A longer AES key and a new nonce for each message  
  _A new nonce for each message is right, but the mode and the integrity check would still be homemade._
- **D. A vetted library that handles those details itself**

Explanation: AES is sound, but most failures come from how it is used, such as a repeated nonce or a missing integrity check. Tests pass anyway, because the data still encrypts and decrypts. A vetted library offers authenticated encryption, such as AES-GCM, through a simple interface that leaves fewer chances for mistakes.

<details><summary>Before</summary>

A developer wrote a custom encryption algorithm for customer data because standard libraries "seemed too complex." What should the security team require?

- A. Keep the custom algorithm but keep its design secret so attackers cannot study it
- B. Have the same developer write a second algorithm to encrypt the output again
- C. Keep the custom algorithm, but increase its key size to 512 bits for extra strength
- **D. Replace it with a vetted library using a standard algorithm such as AES-GCM**

</details>

### D8-0051: Testable security requirements (REWRITE)

Why: throwaways: "very secure against all kinds of attacks" and "the latest technology".

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

Reader note: C is the only testable option, but it does not say whether failures are counted per account or per source, and lockout can enable denial of service.

**After.** Which of these security requirements is written BEST, so that a tester can verify it?

- **A. Accounts lock for 15 minutes after five failed logins in 10 minutes**
- B. Accounts lock for a reasonable time after repeated failed logins  
  _"Reasonable" and "repeated" mean different things to different people._
- C. Accounts lock as described in the current industry standards  
  _Nobody can test this until someone says which standard and which values apply._
- D. Accounts lock soon enough to stop most password guessing  
  _This states the goal, which is useful, but it gives a tester no number to check._

Explanation: A good requirement is specific and testable. This one gives the number of failures, the period, and the length of the lock, so a developer knows what to build and a tester can prove that it works. Whether these are the right values is a separate question for the risk owner.

<details><summary>Before</summary>

Which is the BEST-written security requirement?

- **A. Accounts lock for 15 minutes after five failed logins within 10 minutes**
- B. The application should be very secure against all kinds of attacks at all times
- C. Passwords must be strong enough to keep attackers out of accounts
- D. The system should use the latest security technology available

</details>

### D8-0053: Protecting source code platform accounts (LIGHT FIX)

Why: imprecise: phishing-resistant MFA does not stop the theft of session tokens.

**After.** What is the BEST way to protect developers' accounts on the company's source code hosting platform?

- A. Require long passwords and SSH keys for every account  
  _Strong passwords and SSH keys help, but there is no central identity lifecycle control or MFA enforcement for web and token access._
- B. Restrict platform access to the corporate network only  
  _Network restriction helps, but phished credentials still work once used from a compromised endpoint or VPN, and it adds no second factor._
- **C. Require SSO with MFA for all accounts on the code platform**
- D. Review the platform's user accounts once every quarter  
  _Reviews find stale accounts but do not stop credential theft._

Explanation: Source code platforms hold valuable code and feed the builds. SSO ties access to managed accounts, so it ends when a person leaves. MFA blocks most attacks that rely on a stolen password, and passkeys or security keys also resist fake login pages. Stolen session tokens need other controls, such as short sessions.

<details><summary>Before</summary>

What is the BEST way to protect developers' accounts on the company's source code hosting platform?

- A. Require long passwords and SSH keys for every account
- B. Restrict platform access to the corporate network only
- **C. Require SSO with MFA for all accounts on the code platform**
- D. Review the platform's user accounts once every quarter

</details>

### D8-0059: Capability maturity levels (LIGHT FIX)

Why: dated: the model has been replaced by CMMI, where level 2 has another name.

Reader note: The original CMM is a legacy model superseded by CMMI, though the question says 'original' and the answer is correct.

**After.** In the original Capability Maturity Model, at which level are processes documented, standardized, and followed across the whole organization?

- **A. Level 3, Defined**
- B. Level 1, Initial  
  _At this level, processes are ad hoc, and success depends on individuals._
- C. Level 2, Repeatable  
  _At this level, projects follow basic management practices, but each project may do so in its own way._
- D. Level 5, Optimizing  
  _At this level, the organization already has standard processes and works on improving them continuously._

Explanation: At the Defined level, the organization has its own standard processes, and projects adapt them instead of inventing their own. CMMI has since replaced the original model. It keeps the name Defined for level 3 but calls level 2 Managed.

<details><summary>Before</summary>

In the Capability Maturity Model, at which level are processes documented, standardized, and followed across the whole organization?

- **A. Defined (level 3)**
- B. Initial (level 1), where processes are ad hoc and depend on individuals
- C. Repeatable (level 2), where basic project management is in place
- D. Optimizing (level 5), where continuous process improvement is the focus

</details>

### D8-0060: Measuring maturity progress (REWRITE)

Why: throwaways: count tools bought, or assume progress because there was no breach.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** After a software security maturity assessment, leadership sets targets for the next year. What is the BEST way to track progress?

- A. Have the teams repeat the assessment themselves each quarter  
  _Self-scoring is quick, but without evidence the scores tend to rise faster than the practices improve._
- **B. Repeat the assessment with the same method, and check evidence**
- C. Track the number of vulnerabilities found in each release  
  _A higher number can mean better testing, and a lower one can mean less testing. Neither shows how mature the practices are._
- D. Track the share of staff who completed secure coding courses  
  _Training is one practice. Course completion does not show whether people apply what they learned._

Explanation: Using the same method makes the two results comparable. Checking evidence, such as threat models, scan results, and review records, shows whether a practice is really followed. Measures such as training and vulnerability counts can support the picture, but they do not replace the assessment.

<details><summary>Before</summary>

After a software security maturity assessment, leadership sets improvement targets. What is the BEST way to track progress?

- A. Ask each team to report its own maturity level whenever it feels ready
- **B. Reassess periodically against the targets, using evidence of each practice**
- C. Count the number of new security tools purchased since the first assessment took place
- D. Assume maturity has improved if no breaches have occurred in the meantime

</details>

### D8-0078: Signed commits (LIGHT FIX)

Why: imprecise: a signature shows who signed a commit, not who wrote it.

Reader note: A signature proves control of a signing key, not the person's identity, so 'show who signed' holds only if keys are reliably bound to people.

**After.** What is the main purpose of cryptographically signing commits in a source code repository?

- A. To link a commit to the ticket that approved it  
  _Ticket links are commit message conventions, not cryptographic proof._
- B. To make the commit history impossible to rewrite  
  _History can still be rewritten. Signatures let others detect unsigned or altered commits._
- C. To prove the code was reviewed before merging  
  _A signature shows who signed the commit. It does not show whether anyone reviewed the code._
- **D. To show who signed a commit and that it is unaltered**

Explanation: A signature shows which key signed the commit and that the content has not changed since. When each key is tied to a known developer, this helps detect commits made in someone else's name. It does not prove who wrote the code or whether it is safe.

<details><summary>Before</summary>

What is the main purpose of cryptographically signing commits in a source code repository?

- A. To link each commit to the specific change ticket that approved it
- B. To make the commit history impossible to rewrite
- C. To prove the code was reviewed before merging
- **D. To verify who authored each commit and that it is unaltered**

</details>

### D8-0085: SAMM business functions (LIGHT FIX)

Why: imprecise: these are the functions of SAMM version 2; version 1 had four.

**After.** Which set of business functions does version 2 of OWASP SAMM use to organize software assurance practices?

- A. Identify, protect, detect, respond, and recover  
  _These are the original five NIST Cybersecurity Framework functions (CSF 2.0 adds Govern), not SAMM's business functions._
- B. Prepare, detect, contain, eradicate, recover, and review  
  _These describe the phases of incident response._
- **C. Governance, design, implementation, verification, and operations**
- D. Initial, repeatable, defined, managed, and optimizing  
  _These are Capability Maturity Model levels._

Explanation: SAMM groups its security practices under five business functions that follow the software lifecycle and its governance.

<details><summary>Before</summary>

Which set of business functions does OWASP SAMM use to organize software assurance practices?

- A. Identify, protect, detect, respond, and recover
- B. Plan, do, check, and act
- **C. Governance, design, implementation, verification, and operations**
- D. Initial, repeatable, defined, managed, and optimizing

</details>

### D8-0093: Open redirects (LIGHT FIX)

Why: one reason uses a real website name as the example of an attacker.

**After.** After login, an application redirects users to whatever URL is in the "next" parameter. Attackers send links that redirect to a phishing site. What is the BEST fix?

- A. Show users a warning page before any external redirect  
  _A warning still forwards users to the attacker's site, and many click through._
- B. Encrypt the "next" parameter with a shared key in the URL  
  _Encryption does not validate the destination._
- **C. Allow redirects only to an allow-list of internal paths**
- D. Strip the http:// prefix from the next parameter  
  _Attackers can write the address in other forms, such as one that starts with two slashes. Listing the allowed paths is safer._

Explanation: Open redirects lend the trusted domain's credibility to attacker sites. Restricting redirect targets to known internal destinations removes the abuse.

<details><summary>Before</summary>

After login, an application redirects users to whatever URL is in the "next" parameter. Attackers send links that redirect to a phishing site. What is the BEST fix?

- A. Show users a warning page before any external redirect
- B. Encrypt the "next" parameter with a shared key in the URL
- **C. Allow redirects only to an allow-list of internal paths**
- D. Strip the http:// prefix from the next parameter

</details>

### D8-0094: Limiting GraphQL query complexity (LIGHT FIX)

Why: imprecise: restricting introspection does not limit the cost of a query.

**After.** A public GraphQL API allows deeply nested queries, and a single crafted query recently exhausted server resources. What is the BEST control?

- A. Rate-limit each client to 100 requests per minute  
  _A request limit counts each query as equal. Here a single query was enough to use up the server._
- B. Cache the results of repeated queries at the server  
  _Attackers send new queries that are not cached._
- C. Require clients to authenticate before they query  
  _Authentication shows who sent the query, but a signed-in client can still send one that is too expensive._
- **D. Enforce limits on the depth and cost of a query**

Explanation: The server can work out how deep and how expensive a query is before it runs, and refuse one that goes over the limit. Timeouts and request limits add protection. Turning off introspection hides the schema from outsiders, but it does not limit what a query costs.

<details><summary>Before</summary>

A public GraphQL API allows deeply nested queries, and a single crafted query recently exhausted server resources. What is the BEST control?

- A. Rate-limit each client to 100 requests per minute
- B. Cache the results of any repeated GraphQL queries at the server
- C. Require authentication for all API clients
- **D. Enforce query depth and cost limits; restrict introspection**

</details>

## The other 6

### D8-0046: Using SBOMs during a disclosure (REWRITE)

Why: throwaways: scan the internet for reports, or wait for each vendor.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: D assumes the company already generates and stores a complete SBOM, including transitive dependencies, for every build; the stem does not say so.

**After.** A critical flaw is announced in a widely used logging library. A company builds 300 applications, and many of them include the library indirectly, through other components. What would let the company find the affected ones fastest?

- A. Searching the source repositories for imports of the library  
  _A search finds direct use. It misses the library when another component brings it in._
- B. Running a network vulnerability scan of the application servers  
  _A network scan tests what it can reach from outside, and it often misses a library nested inside an application._
- C. Asking each application team to check its own build files  
  _This takes days, and the teams may not know what their components include._
- **D. Querying the SBOM of each build for the library and version**

Explanation: A software bill of materials lists the components in a build, including the indirect ones, with their versions. If each build produces one and they are stored in one place, a single query finds the affected applications in minutes. The list is only as good as the tool that made it, so critical systems deserve a second check.

<details><summary>Before</summary>

A critical flaw is announced in a widely used logging library. Leadership asks which of the company's 300 applications are affected. What makes this question fastest to answer?

- A. Emailing every development team and waiting for them to reply with their answers
- B. Scanning the internet for public reports that mention the company's products
- C. Waiting for each vendor to publish its own advisory before starting any analysis
- **D. Querying current SBOMs for the affected component and version**

</details>

### D8-0057: API keys in URLs (LIGHT FIX)

Why: inconsistent: the key mentions browser history, but this is a server-to-server connection.

**After.** A partner integration sends its API key as a query string parameter in every request URL. What is the MAIN risk?

- A. The key is sent unencrypted even when TLS is used  
  _TLS encrypts the query string in transit. The risk is where URLs get stored afterward._
- B. The key cannot be rotated without changing the API  
  _Rotation is possible either way. The risk is leakage through logs and history._
- **C. The key can end up in server logs and monitoring tools**
- D. The key is exposed to cross-site scripting in the page  
  _This is a connection between servers, with no web page involved. The risk is that URLs are recorded._

Explanation: Many systems record full URLs, such as web servers, proxies that inspect traffic, and analytics tools. Anyone who can read those records can copy the key. Sending it in a header keeps it out of most of them, and short-lived tokens limit the harm if one leaks.

<details><summary>Before</summary>

A partner integration sends its API key as a query string parameter in every request URL. What is the MAIN risk?

- A. The key is sent unencrypted even when TLS is used
- B. The key cannot be rotated without changing the API
- **C. The key can leak through logs, browser history, and proxies**
- D. The key is exposed to cross-site scripting in the page

</details>

### D8-0058: Security release criteria (REWRITE)

Why: throwaways: stop scanning, or let each developer decide.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Releases often ship with known high-severity security findings, because nobody is sure whether a finding should block a release. Each case turns into a debate on the last day. What is the BEST fix?

- A. Have the security team decide for each release which findings block it  
  _This gives the decision an owner, but the debate returns with each release, and the teams cannot plan for it._
- B. Block a release until the high and medium findings have been fixed  
  _With no way to grant an exception, an urgent release can be held up by a finding that carries little real risk._
- C. Fix the high findings in the first sprint after each release  
  _The releases would still ship with known high findings, and the work after a release often slips._
- **D. Agree in advance what blocks a release and who grants exceptions**

Explanation: Release criteria that are settled in advance end the debate. Teams know early which findings they must fix. When there is a good reason to ship anyway, a named risk owner accepts the risk in writing, for a limited time. The pipeline can then check the criteria automatically.

<details><summary>Before</summary>

Releases often ship with known high-severity security findings because no one decides whether they block the release. What is the BEST fix?

- A. Let each developer decide individually whether their own findings are serious
- B. Stop running security scans before release so that the findings do not delay it
- C. Delay every release until all findings of any severity have been fixed
- **D. Define release criteria, such as no open high findings without an approved exception**

</details>

### D8-0095: Late discovery of design flaws (REWRITE)

Why: throwaway: launch without telling the owner; the key also did not say what to do now.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: A is tempting because the flaw is serious, but the stem does not say whether contracts or regulations require tenant key separation, which would affect the recommendation.

**After.** A penetration test two weeks before launch finds a design flaw: the application encrypts the data of different customers with one shared key. A redesign would take two months. What should the security manager do?

- **A. Give the business owner the options, the risk, and a recommendation**
- B. Delay the launch until the redesign has been finished and retested  
  _This may be the outcome, but weighing the delay against the risk is the business owner's decision._
- C. Approve the launch with extra monitoring, and plan the redesign  
  _This may also be the outcome, but it accepts a risk on behalf of the person who owns it._
- D. Order a second penetration test to confirm the flaw before acting  
  _The team can confirm a design flaw from its own documents. Another test uses up time that is needed for the decision._

Explanation: The person who owns the business result also owns the risk. The security manager explains what could happen, what each option costs, and which one is best, and the decision is recorded. For later projects, threat modeling and design reviews can find a flaw like this before the code is written.

<details><summary>Before</summary>

A penetration test two weeks before launch finds an architectural flaw that requires redesign. What is the BEST response now and for future projects?

- **A. Have the owner make a documented risk decision; review designs earlier**
- B. Launch on schedule and plan the redesign for a later release
- C. Delay launch until the redesign is done, whatever the cost
- D. Add compensating controls and launch without telling the owner

</details>

### D8-0096: Using maturity assessments constructively (REWRITE)

Why: throwaways: apply more pressure, keep the scores secret, or stop measuring.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

Reader note: C is somewhat defensible because independent assessment fixes the self-reporting bias, but tying pay to the score still invites gaming.

**After.** Leadership plans to link bonuses to each team's software security maturity score, which the teams report themselves. What is the BEST advice?

- A. Keep the link, but have an independent assessor set the scores  
  _This stops inflated self-scoring, but teams would still have a reason to hide weaknesses from the assessor._
- **B. Use the scores to guide investment, and leave pay out of it**
- C. Keep the link, but reward improvement instead of the score itself  
  _This is fairer to teams that start low, but it still pays people to show a better number._
- D. Drop the team scores, and report one score for the whole company  
  _One score hides which teams need help, and that is the most useful thing the assessment shows._

Explanation: A maturity score is useful when teams are honest about their gaps. If pay depends on the score, people protect the score. Used to decide where to put training, tools, and staff, the same score gives teams a reason to point out what is missing.

<details><summary>Before</summary>

Leadership plans to use software security maturity scores to rank teams and cut bonuses for the lowest scorers. What is the BEST advice?

- A. Proceed, since pressure is the fastest way to raise scores
- **B. Use scores to guide improvement and investment, not to punish teams**
- C. Keep the scores secret from teams so they cannot game them
- D. Stop measuring maturity altogether, since teams dislike being assessed

</details>

### D8-0097: Admission control for signed images (LIGHT FIX)

Why: unclear: signed images stop untested code from running, not the direct push, so the question has to ask about running.

**After.** Developers can push container images directly to the production registry, so some images run without the pipeline's tests and scans. Which control BEST keeps untested images from running?

- A. Ask developers to run the pipeline tests locally before pushing  
  _This depends on each developer remembering, and nothing stops an image that skipped the tests._
- B. Scan the production registry each week for vulnerable images  
  _A weekly scan finds problems after the images have been running for days._
- **C. Have the cluster refuse images that the pipeline did not sign**
- D. Require two developers to approve each direct push  
  _Two people can approve a push, but the image has still not been through the tests and scans._

Explanation: The pipeline signs an image after its tests and scans pass. An admission control in the cluster checks the signature and refuses an image without one, so a direct push does no good. Removing the developers' right to push to the production registry is worth doing as well.

<details><summary>Before</summary>

Developers can push container images directly to the production registry, bypassing the pipeline's tests and scans. What is the BEST control?

- A. Ask developers to run the tests locally before pushing images
- B. Scan the production registry once a month for any vulnerable images
- **C. Deploy only pipeline-signed images, enforced by admission control**
- D. Require two developers to approve each direct push

</details>
