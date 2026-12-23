# D6: before and after

The 19 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. D5-0104 (birthright access), asked about in D5, now has the fix Rick approved on 2026-12-23. It is one of the changed questions below.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D5-0104: Birthright access (LIGHT FIX)

Why: debatable key, asked about in D5; Rick approved the suggested fix on 2026-12-23.

Reader note: This is an identity and access management (Domain 5) topic, so it looks out of place in a Domain 6 set, although the answer is clear.

**After.** What is "birthright" access in role-based identity management?

- A. Access an employee keeps for life, even after transfers  
  _Birthright access follows the role and changes when the role changes._
- B. Access copied from the person who held the job before  
  _Copying also passes on any extra access the last person had collected. Birthright access comes from a defined standard set._
- **C. Baseline access that new employees in a role receive automatically**
- D. Access approved individually by each new hire's manager  
  _Birthright access is granted automatically by role, without individual approval._

Explanation: Birthright access is the standard set of entitlements that people receive automatically when they join, based on their role or group. Some companies also define a company-wide set, such as email and the intranet, that goes to all employees. Anything beyond the standard set has to be requested and approved.

<details><summary>Before</summary>

What is "birthright" access in role-based identity management?

- A. Access an employee keeps for life, even after transfers
- B. Access granted to everyone in the company regardless of role
- **C. Baseline access every new employee in a role receives automatically**
- D. Access approved individually by each new hire's manager

</details>

### D6-0016: SOC 2 Type II (LIGHT FIX)

Why: debatable: a SOC 3 report can also cover a year of operation, so the question has to ask for the tests and results.

**After.** A customer's security team wants to read an auditor's tests and results showing that a SaaS vendor's security controls operated effectively over the past year. Which report should the vendor provide?

- A. SOC 1 Type II report  
  _SOC 1 covers controls that matter to customers' financial reporting, not security in general._
- B. SOC 2 Type I report  
  _Type I gives an opinion on how controls were designed on one date, not on how they operated over a period._
- **C. SOC 2 Type II report**
- D. SOC 3 summary report  
  _A SOC 3 report can cover the same period, but it leaves out the detailed tests and results._

Explanation: A SOC 2 report covers security and, if chosen, other Trust Services Criteria. Type II tests whether controls operated effectively over a period, often 6 to 12 months, and it lists the tests and their results.

<details><summary>Before</summary>

A customer asks a SaaS vendor for evidence that its security controls operated effectively over the past year. Which report should the vendor provide?

- A. SOC 1 Type I
- B. SOC 2 Type I
- **C. SOC 2 Type II**
- D. SOC 3

</details>

### D6-0039: Writing actionable findings (LIGHT FIX)

Why: debatable: the client, not the tester, normally sets the owner and due date.

**After.** A penetration test report will go to business system owners who are not technical. What is the BEST way to write each finding?

- **A. State the impact, the affected asset, and a clear fix**
- B. Include the raw tool output, so that owners see the evidence  
  _Raw output is evidence for technical staff. Most business owners cannot tell from it what is at stake._
- C. Give the CVSS score, so that owners can rank the findings  
  _A score helps with sorting, but it does not explain the impact on the business or how to fix the flaw._
- D. Describe the exploit steps, so that owners can repeat the test  
  _Exploit steps help the technical team confirm a fix. They do not tell a business owner why it matters._

Explanation: Owners act on findings they understand. Plain wording about the impact, the asset, and the fix lets an owner decide what to do. The client then assigns someone to do the work and sets a due date. Technical evidence can go in an appendix.

<details><summary>Before</summary>

A penetration test report will go to business system owners who are not technical. What is the BEST way to write each finding?

- **A. Business impact, affected asset, and a clear fix with an owner and due date**
- B. Include the full raw tool output so owners can see exactly what the testers observed
- C. List only the CVSS score so that owners can sort the findings on their own
- D. Use the tester's technical shorthand to keep the report as short as possible

</details>

### D6-0042: Impossible travel (LIGHT FIX)

Why: incomplete: phone roaming can make one sign-in look far away, so the question has to rule out mobile networks.

**After.** A user's account signs in from a home broadband address in Chicago and, twenty minutes later, from one in Singapore. Neither address belongs to a VPN or a mobile carrier. What does this MOST likely indicate?

- A. A clock synchronization fault between the sign-in servers  
  _Clock errors can distort the timing, but the servers would have to disagree by most of a day to explain this trip._
- B. A phone that switched from one mobile carrier to another  
  _Roaming can make a phone appear to be in another country, but neither address belongs to a mobile carrier._
- C. An employee who travels often to meet with customers  
  _Even a frequent traveler cannot get from Chicago to Singapore in twenty minutes._
- **D. A compromised credential that calls for an investigation**

Explanation: Nobody can travel that far in twenty minutes. VPNs, proxies, and mobile roaming often cause false alarms of this kind, so an analyst checks for them first. With those ruled out, the likely explanation is that someone else has the user's credentials or session.

<details><summary>Before</summary>

A user's account signs in from Chicago and, twenty minutes later, from Singapore. Neither sign-in used a known VPN. What does this MOST likely indicate?

- A. A clock synchronization issue between the organization's authentication servers
- B. A roaming mobile device that switched between two different cellular carriers
- C. Normal behavior for employees who travel frequently for customer meetings
- **D. Probable credential compromise that should be investigated**

</details>

### D6-0052: Bridge letters (LIGHT FIX)

Why: debatable: a bridge letter normally covers about three months, not seven.

Reader note: A bridge letter is an unaudited statement by the vendor's management, not auditor assurance, which the question does not make clear.

**After.** A vendor's latest SOC 2 Type II report covers a period that ended two months ago. The next report is not due for several months. What should the customer request to cover the gap?

- A. A SOC 1 Type II report that covers the same service  
  _SOC 1 covers controls that matter to financial reporting, so it does not extend the assurance about security._
- **B. A bridge letter that covers the time since the report**
- C. A SOC 3 report that covers the same period  
  _A SOC 3 report for the same period ends on the same date, so the gap remains._
- D. A security questionnaire filled in by the vendor  
  _A questionnaire describes controls in general. It does not say whether the audited controls have changed since the report._

Explanation: A bridge (gap) letter is the vendor's statement about whether the audited controls have changed since the report period ended. The auditor does not check it, so customers usually accept it for a short gap, often up to about three months. A longer gap calls for a new report or other evidence.

<details><summary>Before</summary>

A vendor's most recent SOC 2 Type II report covers a period that ended seven months ago. What should the customer request to cover the gap?

- A. A new SOC 1 Type I report prepared quickly by the vendor's own internal audit team
- **B. A bridge letter from the vendor covering the period since the report ended**
- C. The vendor's SOC 3 report for the same period
- D. A completed security questionnaire from the vendor

</details>

### D6-0054: Abuse cases from threat models (REWRITE)

Why: throwaways: page load time, adding ten items to a cart, or checking the catalog price.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A threat model notes that a shopper could change the price field in the checkout request. The web page already checks the price with JavaScript before it sends the request. Which test BEST reflects this threat?

- A. Type a negative price on the page and expect an error message  
  _This tests the script in the browser. An attacker skips the page and edits the request itself._
- B. Check out normally and expect the total to match the catalog  
  _This confirms normal behavior. The threat is a request that was changed on purpose._
- C. Replay an old checkout request and expect the server to refuse it  
  _This tests for replayed orders, which is a different threat. The price in the old request is unchanged._
- **D. Edit the price in transit and expect the server to refuse it**

Explanation: The threat is an altered request, so the test has to send one. Checks in the browser help honest shoppers, but anyone can change a request with a proxy tool. The expected result is that the server looks up the price itself and refuses the order or corrects the total.

<details><summary>Before</summary>

A threat model notes that a shopper could tamper with the price field in the checkout request. Which test case BEST reflects this threat?

- A. Confirm that the checkout page loads within two seconds on a typical mobile network
- B. Confirm that a shopper can add ten different items to the cart and pay for all of them
- C. Confirm that prices on the product page match the prices listed in the catalog
- **D. Submit a checkout request with an altered price and expect the server to reject it**

</details>

### D6-0056: Authorization for testing hosted systems (REWRITE)

Why: throwaways: keep the traffic low so that the provider does not notice, or a phone call on the morning of the test.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A company plans a penetration test of its application, which runs on virtual machines at a public cloud provider. The provider's published policy lets customers test their own machines without asking. The plan also includes a denial-of-service test and a payment API that another company runs. What should happen before testing begins?

- A. Start as planned, because the policy already covers the company's own machines  
  _The policy covers the virtual machines. It may still restrict denial-of-service tests, and it does not cover another company's API._
- **B. Check the policy on denial-of-service tests, and get the API owner's consent**
- C. Get the provider's written consent for the whole plan, including the payment API  
  _The provider can consent for its own platform. It cannot consent for the company that runs the API._
- D. Take the payment API out, and run the denial-of-service test under the policy  
  _This solves the API problem, but many providers restrict denial-of-service tests even on a customer's own machines._

Explanation: Each target needs permission from whoever has the authority to give it. The provider's policy gives permission for some tests on the company's machines, so its limits have to be read. The API belongs to someone else, so its owner has to agree in writing. Testing without that permission can break contracts and the law.

<details><summary>Before</summary>

A company wants to penetration test its application, which runs on a cloud provider's infrastructure. Before testing begins, what is MOST important?

- A. Ask the testers to keep their traffic volume low so the cloud provider does not notice
- **B. Confirm the provider's testing policy and get written authorization for the scope**
- C. Tell the cloud provider's support team by phone on the morning the test starts
- D. Have the testers sign a nondisclosure agreement and then start immediately

</details>

### D6-0058: Metric gaming (REWRITE)

Why: throwaways: celebrate, stop measuring, or send every exception to the CEO.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: C is partly defensible because an accepted risk leaves the flaw in place, but properly accepted risks are not normally kept as open tickets; A is still better.

**After.** Mean time to remediate vulnerabilities fell from 40 days to 12 in one quarter. Most of the change came from tickets that teams closed as "risk accepted," and nobody has checked whether those decisions were justified. What is the BEST response?

- A. Count the accepted risks as open tickets until the flaw itself is fixed  
  _This stops the gaming, but it also reports properly approved exceptions as failures._
- B. Require a director to approve each accepted risk from now on  
  _Better approval helps with later tickets. The metric would still mix fixes with accepted risks, and the past closures would stay unchecked._
- C. Track the number of critical flaws still open instead of the time  
  _Tickets closed as accepted would drop out of this count as well, so it can be gamed in the same way._
- **D. Report fixes and accepted risks separately, and sample the closures**

Explanation: The number improved because of how tickets were closed, not because flaws were fixed. Separate figures show how fast teams really fix things and how much risk they are accepting. A sample of closures shows whether the acceptances had a good reason and the right approval, and the unjustified ones are reopened.

<details><summary>Before</summary>

Mean time to remediate vulnerabilities improved sharply after teams began closing tickets as "risk accepted." What is the BEST response?

- A. Celebrate the improvement and set an even tighter remediation target next year
- B. Stop tracking mean time to remediate because teams can manipulate the measure
- C. Require that every accepted risk be approved by the CEO regardless of its severity
- **D. Track remediations and exceptions separately and audit the closure reasons**

</details>

### D6-0063: Reconnaissance phase (LIGHT FIX)

Why: unclear: planning and authorization come before reconnaissance, so the question has to say that they are done.

**After.** The scope of a penetration test is agreed, and the authorization is signed. Which phase usually comes next?

- **A. Reconnaissance of the target**
- B. Exploitation of weak points  
  _Testers first need to find the targets and their weaknesses._
- C. Privilege escalation on hosts  
  _Escalation needs a foothold, which testers do not have yet._
- D. Reporting to the leadership  
  _The final report comes at the end, although urgent findings are reported right away._

Explanation: After planning and authorization, testers gather information about the target, such as its addresses, services, and staff. What they learn guides the scanning, exploitation, and later phases.

<details><summary>Before</summary>

Which phase of a penetration test usually comes first?

- **A. Reconnaissance**
- B. Exploitation of the vulnerabilities that the testers discovered
- C. Privilege escalation on systems that were already compromised
- D. Writing the final report and briefing the client's leadership team

</details>

### D6-0069: Executive summaries (REWRITE)

Why: throwaways: raw scanner output, exploit code, or a list of tools.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Executives will probably read only the first page of a security assessment report. What should that page focus on?

- A. How the testers gained access, step by step, for the main findings  
  _Technical staff need these steps to fix the flaws. Executives need to know what the flaws mean for the business._
- B. How the scope and the methods were chosen, and which tools were used  
  _This shows that the work was sound, and it belongs in the body of the report. It does not say what was found._
- **C. How serious the overall risk is, and which decisions it calls for**
- D. How many findings there are at each severity, compared with last year  
  _Counts are a useful detail, but they do not say what the findings mean for the business or what to do next._

Explanation: Executives decide on priorities, money, and people. The summary should tell them in plain language how much risk the business faces, which findings drive it, and what they need to decide. The detail that supports it goes in the body and the appendices.

<details><summary>Before</summary>

What should the executive summary of a security assessment report focus on?

- A. Raw scanner output for every host that was tested
- B. The exact exploit code the testers used on each finding
- **C. Overall risk, key findings, and business impact in plain language**
- D. A list of every tool and version the testers ran

</details>

### D6-0078: Validating the detection chain (REWRITE)

Why: throwaways: fix nothing, or call every detection a false positive.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 0 of 3.

**After.** In a breach and attack simulation, the endpoint agent detected each simulated technique, and its own console lists the detections. The SIEM holds no events from the agent, and the SOC received no alerts. What should be fixed FIRST?

- A. The SIEM rules that turn the agent's events into alerts  
  _Rules cannot act on events that never arrive. They may need work once the events do._
- B. The SOC alert queue, so that analysts see new alerts sooner  
  _There were no alerts in the queue to see. The break comes earlier._
- C. The agent's settings, so that it also blocks what it detects  
  _Blocking is worth considering, but the SOC still would not know that an attack had happened._
- **D. The forwarding of events from the agent to the SIEM**

Explanation: Follow the chain from the start. The agent detected the techniques and its console recorded them, but the SIEM received nothing, so the break lies between those two. After the fix, run the simulation again. The rules and the alert queue come later in the chain, and this run did not test them.

<details><summary>Before</summary>

Breach and attack simulation shows that the endpoint agent detected every simulated technique, yet the SOC received no alerts. What should be fixed?

- A. Nothing, since the endpoint agent detected every technique successfully
- B. The endpoint agent, since its detections must have been false positives
- C. The simulation tool, since it should have raised alerts on its own console
- **D. The path from agent to SIEM and SOC so detections become alerts**

</details>

### D6-0080: Reporting RTO gaps from restore tests (REWRITE)

Why: throwaways: record a pass, raise the RTO to match, or stop testing.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A restore test of the order system recovered all of the data but took three days. The RTO is eight hours, and the business confirmed that figure last month. What should happen next?

- A. Record a partial pass, and time the restore again in next year's exercise  
  _The data came back, but recovery took nine times longer than allowed. A year is a long time to leave that gap open._
- **B. Report the gap to the system owner, and plan a faster restore method**
- C. Ask the business to approve a three-day RTO that matches the result  
  _The business has just confirmed that it needs eight hours. The RTO follows that need, not the test result._
- D. Back up the system more often, and then run the restore test again  
  _More frequent backups reduce how much data is lost, which is the RPO. They do not make the restore faster._

Explanation: The RTO is a business requirement, so missing it is a failed test even though the data came back. The owner carries the risk and needs to know. Replication or a standby system can shorten recovery, and another timed test shows whether it worked. If that costs too much, the business can choose to accept a longer RTO.

<details><summary>Before</summary>

A restore test of a critical system succeeded, but took three days against an RTO of eight hours. What should happen next?

- A. Record the test as a pass, since the data was fully restored
- **B. Report the gap to the owner and change the recovery strategy to meet the RTO**
- C. Raise the RTO to three days so that it matches the test result
- D. Stop testing this system, since the result will not change

</details>

### D6-0097: What restore tests prove (REWRITE)

Why: throwaways: the license is valid, the job ran on time, or there is free space.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** What does a restore test prove that a successful backup job log does not?

- A. That the job copied the files it was told to copy  
  _The job log already reports which files were copied. It does not show whether they are usable._
- B. That the backup finished within its nightly window  
  _The job log already shows when the backup started and finished._
- **C. That a working system can be rebuilt from the copy**
- D. That a second copy was sent to the offsite location  
  _A transfer log shows this. A restore from the local copy says nothing about the offsite one._

Explanation: A job log shows that a backup ran. It cannot show that the copy is complete, consistent, and usable, or that the steps for rebuilding the system work. Restoring the system and checking it is the way to find out before a real outage does.

<details><summary>Before</summary>

What does a restore test prove that a successful backup job log does not?

- A. That the backup software license is still valid for the year
- B. That the backup job ran at the scheduled time last night
- **C. That the data can actually be recovered and used**
- D. That the backup storage has enough free space left

</details>

### D6-0099: SSAE 18 (LIGHT FIX)

Why: imprecise: later statements have updated SSAE 18, and ISAE 3402 is the counterpart of SOC 1 only.

Reader note: SSAE 18 is the usual exam answer, but later standards (SSAE 20 and 21) have amended it, with SSAE 21 effective for reports dated from June 2022, so 'usually named' is doing the work.

**After.** Which standard is usually named as the basis for SOC reports issued in the United States?

- **A. SSAE No. 18**
- B. ISO/IEC 27001  
  _ISO/IEC 27001 sets requirements for an information security program and has its own certification._
- C. PCI DSS 4.0  
  _PCI DSS sets requirements for protecting payment card data and has its own assessments._
- D. NIST 800-53  
  _NIST SP 800-53 is a catalog of security and privacy controls, not a standard for auditors' reports._

Explanation: SOC reports follow the attestation standards of the AICPA. SSAE 18 is the statement usually named, and later ones, such as SSAE 21, have updated parts of it. Outside the United States, ISAE 3402 is the counterpart for SOC 1 reports.

<details><summary>Before</summary>

Under which attestation standard are SOC reports issued in the United States?

- **A. SSAE 18**
- B. ISO/IEC 27001
- C. PCI DSS
- D. NIST SP 800-53

</details>

### D6-0118: Prioritizing simulation gaps (REWRITE)

Why: throwaways: promise 100% whatever the cost, or report whichever number looks better.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A breach and attack simulation shows that 60% of the tested techniques are prevented, 25% are detected but not prevented, and 15% are missed. The board wants to know what the team will improve first. What is the BEST answer?

- A. The techniques that are cheapest to block, to raise the 60% quickly  
  _This improves the number quickly, but a cheap block may stop a technique that no likely attacker uses._
- B. The techniques that are detected, so that they are prevented instead  
  _These already raise an alert, so the team can respond. The missed techniques give an attacker a path that nobody sees._
- C. The missed techniques, in the order that MITRE ATT&CK lists them  
  _This is the right group, but the order of the ATT&CK matrix is not a ranking of risk._
- **D. The missed techniques seen in relevant threats, to block or detect**

Explanation: A missed technique is one that nobody would notice, so that group comes first. Within it, threat intelligence shows which techniques the company's likely attackers use. Some cannot be blocked without disrupting work, and for those a reliable alert is a good result. Preventing 100% of techniques is not a realistic goal.

<details><summary>Before</summary>

Breach and attack simulation shows that 60% of tested techniques are prevented. The board asks the team to reach 100%. What is the BEST response?

- A. Commit to 100% prevention within one quarter, whatever the cost
- B. Buy more prevention tools until the 100% target is reached
- C. Report the detection rate instead, since it looks higher
- **D. Prioritize gaps by real-world threat relevance, using prevention and detection**

</details>

## The other 4

### D6-0038: SOC 3 reports (REWRITE)

Why: one wrong answer rules itself out ("restricted to customers under a nondisclosure agreement"), and it repeats D6-0002.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 1 of 3.

**After.** A vendor publishes a SOC 3 report on its website. What does this report leave out that a SOC 2 Type II report on the same service would include?

- A. The service auditor's opinion  
  _A SOC 3 report includes the auditor's opinion. That is its main value to the public._
- B. The trust services categories covered  
  _A SOC 3 report names the categories that were examined, such as security or availability._
- C. The vendor's written assertion  
  _A SOC 3 report includes the vendor's assertion about its controls, just as a SOC 2 report does._
- **D. The auditor's tests and their results**

Explanation: A SOC 3 report is a short, general-use report based on the same Trust Services Criteria as SOC 2. It gives the opinion but not the detailed tests and results, so it can be shared publicly. A customer who needs that detail asks for the SOC 2 Type II report, usually under a nondisclosure agreement.

<details><summary>Before</summary>

Which SOC report is intended for general public distribution, for example on a provider's website?

- A. SOC 1 Type II covering controls over financial reporting
- B. SOC 2 Type II restricted to customers under a nondisclosure agreement
- C. SOC 1 Type I covering the design of controls at one point in time
- **D. SOC 3**

</details>

### D6-0082: Using a SOC 2 Type I report (LIGHT FIX)

Why: debatable: a Type II report can cover a few months, so the wait does not have to be until next year.

**After.** A new cloud vendor can provide only a SOC 2 Type I report, because its service launched three months ago. It would hold moderately sensitive data. What is the BEST approach?

- A. Accept it as evidence that the controls operate effectively  
  _Type I gives an opinion on design at one date. It does not test how the controls operate over time._
- B. Turn the vendor down until it can provide a Type II report  
  _This may suit highly sensitive data. Here, other evidence can cover the gap until the Type II report arrives._
- C. Ask the vendor to provide a SOC 1 Type II report instead  
  _SOC 1 covers controls that matter to financial reporting, so it does not answer questions about security._
- **D. Accept it as evidence of design, and agree on a Type II date**

Explanation: A Type I report says that controls were suitably designed on one date. That is useful for a new service, but it does not show that they work over time. Until a Type II report is ready, the customer can ask for other evidence, such as test summaries, and put the date in the contract.

<details><summary>Before</summary>

A new cloud vendor can provide only a SOC 2 Type I report because it has operated for less than a year. What is the BEST approach?

- A. Treat the Type I report as proof that the controls operated effectively all year
- B. Reject the vendor outright, because only Type II reports are acceptable
- C. Ask the vendor for a SOC 1 Type II report instead
- **D. Accept it as evidence of design only, and require a Type II report next year**

</details>

### D6-0113: Unqualified audit opinions (LIGHT FIX)

Why: imprecise: an unqualified opinion is given in all material respects.

Reader note: A is a loose paraphrase: an unqualified opinion means the description is fairly presented and controls were suitably designed (and, for Type II, operated effectively) in all material respects, and exceptions can still exist.

**After.** In a SOC report, what does an unqualified opinion from the service auditor mean?

- A. The auditor's tests found no exceptions in the sampled controls  
  _An unqualified opinion can still list exceptions, as long as they were not serious enough to change the conclusion._
- B. The auditor could not gather enough evidence to form an opinion  
  _This describes a disclaimer of opinion._
- **C. The auditor found no material problem in the description or controls**
- D. The auditor examined the design of the controls but not their operation  
  _This describes a Type I report. An unqualified opinion can appear in a Type I or a Type II report._

Explanation: An unqualified, or clean, opinion means that the auditor found no material problem. The system description is fair, and the controls are suitably designed. In a Type II report, it also means that they operated effectively over the period. Customers should still read the exceptions, because some may matter to them.

<details><summary>Before</summary>

In a SOC report, what does an unqualified opinion from the service auditor mean?

- A. The auditor's report lists no exceptions in testing at all
- B. The auditor found so many exceptions that no opinion could be given
- **C. Controls were fairly described and well designed, and for Type II, effective**
- D. The report covers only control design at a single point in time

</details>

### D6-0116: Scaling log review (REWRITE)

Why: throwaways: email all ten million events, drop nearly every source, or read 100 at random.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company collects 10 million log events per day, and two analysts read as many as they can by hand. A regulator requires the company to keep several of the sources. What is the BEST approach?

- A. Drop low-severity events before they are stored, and read the ones that remain  
  _Low-severity events can reveal an attack when they are put together, and some of them may be records the regulator requires._
- **B. Let correlation rules raise alerts, and focus manual review on high risk**
- C. Hire more analysts, and give each one a fixed share of the sources to read  
  _More people help a little, but nobody can read millions of events by hand. Splitting the sources also hides attacks that cross them._
- D. Store the events, and search them when users or partners report an incident  
  _Stored logs help an investigation, but waiting for a report means that attacks run unnoticed until someone else sees them._

Explanation: Correlation rules can check each event and link related ones across sources, which people cannot do at this volume. Analysts add the most where judgment matters, such as alerts, privileged activity, and unusual patterns. The rules need regular tuning, so that false alarms do not become the new flood.

<details><summary>Before</summary>

A company collects 10 million log events per day, and two analysts are supposed to review them manually. What is the BEST approach?

- A. Send all events to the analysts in daily summary emails
- **B. Automate correlation and alerting, and focus manual review on high-risk events**
- C. Stop collecting logs from all but the three most important systems
- D. Review a random sample of 100 events each day and ignore the rest

</details>
