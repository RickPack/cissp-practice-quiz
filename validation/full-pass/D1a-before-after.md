# D1a: before and after

The 51 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. Both readers matched every key, and no key looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D1-0021: Transborder data transfer mechanisms (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

Reader note: some countries require a transfer assessment alongside the approved clauses.

**After.** A subsidiary in a country with strict data export rules wants to send employee records to an analytics provider abroad. A privacy impact assessment is finished, and the provider passed a security review. The signed processing agreement does not mention sending data abroad. What should the privacy officer do FIRST?

- A. Assess how the provider would protect the records in use  
  _Already done: the provider passed a security review, and good protection is not a legal basis._
- B. Obtain each employee's written consent to the project  
  _Weak basis: employees may not feel free to refuse, so many regulators do not rely on their consent._
- **C. Add the contract clauses that the regulator has approved**
- D. Remove the names and encrypt the records before they go  
  _Technical fix ahead of legality: these steps support a transfer but do not make it lawful._

Explanation: The export needs a recognized legal basis, and the current agreement does not supply one. Clauses approved by the regulator are a common way to provide it. The provider's protection has already been reviewed. Consent is a weak basis, because employees may not feel free to refuse an employer. Removing names and encrypting lower the risk, but the records can still count as personal data under the export rules.

<details><summary>Before</summary>

A multinational company plans to transfer employee personal data from a subsidiary in a jurisdiction with strict data export rules to an analytics provider in another country, and a data processing agreement is already signed. What should the privacy officer ensure FIRST?

- A. That the data is encrypted in transit with strong TLS settings
- B. That the provider holds an ISO 27001 certificate
- **C. That a lawful cross-border transfer mechanism exists**
- D. That the provider's staff have signed confidentiality undertakings

</details>

### D1-0024: Open-source license compliance (REWRITE)

Why: only the key names the license duty.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** Developers at a startup copied code from a library under a strong copyleft license into a product that the company sells and installs at client sites. What is the PRIMARY risk?

- A. Having to pay damages for each copy that has been sold  
  _Possible, but indirect: damages follow only if the company breaks the license and is taken to court._
- **B. Having to offer customers the source code of the product**
- C. Having to patch flaws in product code that others wrote  
  _Real, but not special: any outside library has to be tracked and patched._
- D. Having to credit the library's authors in every release  
  _Real, but minor: credit is a common license term and costs the company very little._

Explanation: Strong copyleft allows sale, but it requires that a distributed work built on the code be offered under the same license, source code included. For a proprietary product, that could expose the company's main asset. Damages are possible if the company ignores the license, but the license itself charges no fee. Patching outside code is a duty with any library. Credit is usually required too, and it costs little.

<details><summary>Before</summary>

A startup's developers copied source code from a library under a strong copyleft license into the company's proprietary product, which is distributed to customers. What is the PRIMARY risk?

- A. The company may owe the library's authors royalties on every copy
- **B. The product may have to be released under the same license**
- C. The copied code may carry undisclosed security vulnerabilities
- D. The library's authors can revoke the license at any time

</details>

### D1-0041: Authorization and professional ethics (REWRITE)

Why: three options are unauthorized tests; repeats the pilot scenario in D1-0081.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** A tester has written permission from a client to test its web shop. During the work, the tester sees that the shop sends orders to a server that belongs to a partner company. What should the tester do about that server?

- A. Test it lightly, and share the results with both companies  
  _Openness is not permission: sharing the results is courteous, but the test itself was never approved._
- B. Test it under the client's permission, and note the link  
  _Wrong authority: the client cannot approve a test of a server that belongs to someone else._
- **C. Leave it alone until its owner has also given permission**
- D. Study it by passive scans, and report what they reveal  
  _Still a test: scanning another company's server needs its consent, even when the method is gentle._

Explanation: Permission covers what the person giving it owns. The client can authorize tests of its own shop, but not of a partner's server. Testing without the owner's consent is unethical and may be a crime, however careful it is. Light tests and scans are still tests, and sharing the results does not make up for missing consent. The tester should tell the client and wait.

<details><summary>Before</summary>

A friend asks a security professional to test the friend's employer's public website for vulnerabilities, without the employer's knowledge. What should the professional do?

- A. Test only the public pages that any visitor can already see
- B. Run passive automated scans only, since they are less intrusive
- **C. Decline, since testing without the owner's permission is unethical**
- D. Test it after hours so that no customers are disrupted

</details>

### D1-0044: Contractual obligations (LIGHT FIX)

Why: "contract" is echoed only in the key.

**After.** An agreement with a customer calls for a penetration test every year, and a company misses this year's test. No law or regulator requires the test. What type of obligation has it breached?

- A. Statutory  
  _A statutory obligation comes from legislation._
- **B. Contractual**
- C. Criminal  
  _A missed test clause is not a crime._
- D. Regulatory  
  _A regulatory obligation comes from rules issued by a government agency, and none applies here._

Explanation: The obligation arises from an agreement between the parties, so it is contractual. The customer's remedies come from the contract.

<details><summary>Before</summary>

A company fails to meet a clause in a customer contract that requires an annual penetration test. What type of obligation has it breached?

- A. Statutory
- **B. Contractual**
- C. Criminal
- D. Regulatory

</details>

### D1-0049: Business impact analysis purpose (LIGHT FIX)

Why: the key repeats "business" and "impact" from the question.

**After.** Which activity identifies the functions that a company can least afford to lose, and how the harm grows as an outage goes on?

- A. Continuity plan exercise  
  _An exercise tests a plan that already exists._
- B. Qualitative risk analysis  
  _Qualitative risk analysis rates how likely and how severe each risk is. It does not measure how harm grows over the length of an outage._
- **C. Business impact analysis**
- D. Vendor risk assessment  
  _A vendor risk assessment looks at a supplier's controls._

Explanation: A business impact analysis identifies critical functions, their dependencies, and how impact grows over time during a disruption. Its results set recovery priorities and objectives.

<details><summary>Before</summary>

Which activity identifies an organization's critical business functions and the impact of their disruption over time?

- A. Tabletop exercise with department heads
- B. Risk acceptance
- **C. Business impact analysis**
- D. Vendor audit

</details>

### D1-0056: Compatible purpose and lawful basis (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A support center records its calls and tells customers that this is for quality checks. The marketing team wants to use the recordings to train a sales AI model. What should the privacy officer advise FIRST?

- A. Remove names and voices from the calls, and test the result  
  _Useful safeguard, too early: it may not be needed, or may not be enough, until the purpose has been assessed._
- **B. Compare the new purpose with what the callers were told**
- C. Update the notice, and give the callers a way to opt out  
  _Partial: a notice and an opt-out may be required, but they may not be enough for recordings already made._
- D. Run a security review of the AI model and of its vendor  
  _Protects the data, not the purpose: a secure model can still be an unlawful use._

Explanation: Callers were told about one purpose, and this is another. The first step is to judge whether the two are compatible or whether the new one needs its own lawful basis, such as consent. Removing names and voices may later reduce the risk. A new notice does not by itself make reuse of old recordings lawful. A security review protects the data without justifying its use.

<details><summary>Before</summary>

A marketing team wants to reuse customer support call recordings to train a sales AI model. Customers were told the recordings were for quality assurance. What should the privacy officer advise FIRST?

- A. Proceed, since the company already holds the recordings lawfully
- **B. Assess purpose compatibility and lawful basis before reuse**
- C. Anonymize the recordings and then allow the reuse
- D. Encrypt the recordings before the model is trained

</details>

### D1-0065: Security terms in outsourcing contracts (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: the key joins two terms, which makes it stronger than the one-term options.

**After.** A managed service provider will have administrative access to a company's network. Each finalist is certified to ISO 27001, screens its staff, and accepts penalties for downtime. Which contract term matters MOST for security?

- A. A right to end the contract at once after a serious breach  
  _Depends on knowing: the company must first learn of the breach, and this term does not require notice._
- B. A named team, with new members approved in advance  
  _Useful, but narrower: it controls who gets access and says nothing about breaches or other controls._
- **C. Breach notice within a day, and inspections on request**
- D. A duty to follow the company's policy and train staff yearly  
  _A promise without proof: the duty is sensible, but this term gives no way to verify it._

Explanation: The finalists already offer certification, screening, and uptime penalties. What the company still lacks is a way to learn quickly about a breach and to check how its access is protected. A right to end the contract helps only if the company hears about the breach. A named team limits who has access, which is useful but narrower. A duty to follow policy means little if nobody can check it.

<details><summary>Before</summary>

A company is selecting a managed service provider that will have administrative access to its network. All shortlisted providers hold ISO 27001 and screen their administrators. Which contract provision is MOST important from a security perspective?

- A. A service level for uptime with financial penalties
- B. A requirement that the provider hold ISO 27001
- **C. Security duties, breach notice deadlines, and audit rights**
- D. Background checks for the provider's administrators

</details>

### D1-0067: Conflicts of interest and gifts (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A company lets staff accept gifts worth less than $50, except from bidders during a tender, and asks them to report such offers. A bidder offers a $40 lunch voucher to the manager who is scoring the bids. What should the manager do?

- **A. Turn it down, and tell the procurement team about it**
- B. Turn it down, and step back from scoring the bids  
  _Half the rule: refusing is right, but stepping back does not replace a report of the offer._
- C. Keep it, and declare it in the company's gift register  
  _Right habit, wrong case: the register suits permitted gifts, and gifts from bidders are not permitted._
- D. Keep it, and have a colleague score that bid instead  
  _Still a breach: changing the scorer lowers the conflict, but the gift remains against the rule._

Explanation: The $50 limit does not apply, because the offer comes from a bidder during a tender. The rule has two parts: refuse the gift and report the offer. Stepping back seems careful, but it is not needed after a refusal, and it leaves the offer unreported. A register entry suits permitted gifts, and this one is not. Passing the scoring to someone else still leaves a gift from a bidder.

<details><summary>Before</summary>

While evaluating a vendor's bid, a security manager is offered expensive sports tickets by the vendor. What should the manager do?

- **A. Decline or disclose them as the gift policy requires**
- B. Accept, since tickets will not affect a professional's judgment
- C. Pass the tickets to a team member who is not on the panel
- D. Accept the tickets but then award the contract to another vendor

</details>

### D1-0069: Senior management support for continuity (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company's continuity plans are complete and were tested last year. Since then, departments have stopped sending people to exercises, and updates have waited months for money. What does the program need MOST?

- A. A new impact analysis that shows departments the stakes  
  _Persuades without power: the plans are already complete, and the analysis brings no money._
- B. A schedule of exercises and updates that auditors approve  
  _Sets dates, not duties: departments that skip exercises now could skip these as well._
- **C. A senior executive who pays for it and insists on it**
- D. A continuity goal in each department's yearly targets  
  _Half the problem: goals may bring people to exercises, but the updates still have no money._

Explanation: The plans are sound, but the program has no money and no authority over departments. Only a sponsor in senior management can supply both. A new analysis may persuade some departments, but the plans are already complete. A schedule sets dates that departments can go on missing. Yearly goals would improve attendance, but the updates would still wait for money, and someone senior would have to set the goals.

<details><summary>Before</summary>

Which factor is MOST important to the success of a business continuity program?

- A. A detailed recovery plan for every IT system
- B. Buying business interruption insurance
- **C. Senior management sponsorship and approval**
- D. Annual testing by an external auditor

</details>

### D1-0070: Counterfeit hardware risk (REWRITE)

Why: the other options are trivial worries.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 2 of 3.

**After.** A reseller that the manufacturer has not approved offers new network switches at half the usual price. It promises next-day delivery and a full refund within 30 days. What is the PRIMARY supply chain risk?

- A. The switches may get no repairs or help from the maker  
  _Real, but secondary: losing support costs money, while a tampered switch can expose the network._
- B. The reseller may close before a refund can be claimed  
  _Financial risk: the loss is limited to the price of the switches._
- C. The switches may arrive with old firmware and open ports  
  _Easy to fix: old firmware and open ports are common in new equipment and are dealt with during setup._
- **D. The switches may not be what their labels say they are**

Explanation: Hardware from an unapproved source may be counterfeit or may have been changed on the way, and a switch sees much of a company's traffic. That risk is hard to detect and could affect the whole network. Loss of support, a failed refund, and old firmware are all possible, but they cost money or time and can be noticed and fixed. Buying from approved sources avoids the problem.

<details><summary>Before</summary>

A vendor offers network switches at half the market price through an unauthorized reseller. What is the PRIMARY supply chain risk?

- A. The warranty may be shorter than usual
- B. Delivery may take longer than expected
- C. The switches may not match the company's standard models
- **D. The devices may be counterfeit or tampered with**

</details>

### D1-0071: Risk-based security budgeting (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company has just moved into health care. The board asks the CISO how much to spend on security next year. What is the BEST basis for the recommendation?

- **A. The risks that its leaders are not prepared to live with**
- B. The spending of its peers, adjusted for the company's size  
  _Useful check, weak basis: peers of the same size may differ in systems and in willingness to take risk._
- C. The cost of meeting a well-known health care framework  
  _Helpful, but generic: a framework does not show which risks matter most to this company._
- D. The losses of past years, with a margin for new threats  
  _Looks backward: a margin is a guess about risks that the company has only just taken on._

Explanation: Security spending should follow risk. Comparing current risks with the leaders' appetite shows where money is needed and what remains afterward. The other figures are weaker guides. Peers may face different risks or spend badly, even at the same size. A framework lists good controls without saying which matter most here. Past losses describe the company before it entered health care.

<details><summary>Before</summary>

The board asks the CISO how much the company should spend on security next year. What is the BEST basis for the recommendation?

- **A. The risk assessment weighed against the risk appetite**
- B. The average percentage that peer companies spend
- C. Last year's budget adjusted upward for inflation
- D. The cost of the controls named in current audit findings

</details>

### D1-0075: Insurer control requirements (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

Reader note: the question does not say how the risk is handled in the two months before cover starts.

**After.** A company wants insurance to cover the large losses that ransomware could cause. The insurer will pay claims only if MFA protects all remote access. The company does not have MFA yet and needs two months to roll it out. What should the security manager recommend?

- **A. Deploy MFA, and start the policy once it is working**
- B. Start the policy now, and deploy MFA over two months  
  _Wrong order: a claim in the first two months would fail the insurer's condition._
- C. Deploy MFA, and drop the policy because the risk is lower  
  _Half the answer: MFA lowers the likelihood, but a large loss would still fall on the company._
- D. Start a policy without that term, and deploy MFA next year  
  _Delays the control: ransomware remains more likely for a year, and such a policy may be hard to find._

Explanation: MFA lowers the chance of an attack, and insurance covers what remains, so the company needs both. The order matters because a claim made before MFA is in place would not be paid. Buying the policy first means paying for cover that does not yet work. Relying on MFA alone leaves the large loss with the company. A policy without the condition delays a control that the company needs anyway.

<details><summary>Before</summary>

A cyber insurance quote to transfer ransomware risk requires MFA on all remote access, which the company lacks. What should the security manager conclude?

- **A. Implement MFA, since coverage needs it and it cuts risk**
- B. Buy the policy and add MFA at the next renewal
- C. Seek another insurer that does not require MFA
- D. Accept the risk, since MFA is costly to deploy

</details>

### D1-0082: Protecting certification exam content (REWRITE)

Why: three options break the agreement.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A colleague who is preparing for a certification exam asks for help from someone who passed it last week. Candidates agree not to disclose what is in the exam. What is the appropriate response?

- A. Name the topics that came up most often, but no questions  
  _Still disclosure: which topics came up is part of what the exam contained._
- B. Write new practice questions and answers based on real ones  
  _Still disclosure: questions modeled on real ones pass on their content in other words._
- C. Describe the questions that seemed unclear or out of date  
  _Wrong audience: concerns about a question should go to the exam provider._
- **D. Suggest the public exam outline and share study habits**

Explanation: The agreement covers what is in the exam, not only the exact wording of the questions. The public outline and personal study habits help the colleague without revealing anything. Naming the topics that came up, copying the style of real questions, and describing unclear ones all pass on content that candidates agreed to protect. Feedback about a poor question belongs with the exam provider.

<details><summary>Before</summary>

A colleague preparing for a security certification asks you to share the actual questions you remember from your exam. What is the appropriate response?

- A. Share the questions, since helping others advance in the profession is encouraged
- B. Share only the questions that you answered incorrectly on the exam
- C. Share the questions verbally but not in writing, to avoid leaving a record
- **D. Decline, and point the colleague to the official study materials instead**

</details>

### D1-0095: Reporting security to the board (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A board gives its CISO ten minutes at a meeting where it will decide how much risk the company should carry next year. What should the briefing focus on?

- **A. The events that could hurt the business most next year**
- B. The results of recent audits and the plan to close gaps  
  _Partial: audits cover what was examined, and closing gaps is a matter for management._
- C. The maturity of the program against its target and peers  
  _Context, not a basis: a maturity score does not say what a threat could cost the business._
- D. The incidents of last year and the lessons they taught  
  _Looks backward: past incidents may not show the most serious risks for next year._

Explanation: The board is deciding how much risk to carry, so it needs to know what the main threats could cost the business and which go beyond its appetite. Audit results show gaps in controls, not what they could cost. Maturity scores compare the program with a target or with companies that may accept different risks. Past incidents add useful examples, but they do not show what could happen next year.

<details><summary>Before</summary>

A CISO is asked to brief the board on security. What should the briefing focus on?

- **A. Key risks in business terms, compared with the board's risk appetite**
- B. The number of firewall rules changed and patches applied last quarter
- C. A detailed walk-through of the latest malware reverse-engineering results
- D. The technical specifications of the tools the security team plans to buy

</details>

### D1-0096: Due diligence in acquisitions (LIGHT FIX)

Why: the key is the only bare term.

**After.** Before it agrees to buy a smaller company, a buyer has its security team study the target's past breaches, controls, and open audit findings. Which concept does this work show?

- A. Due care by the buyer  
  _Due care is acting reasonably on known risks. This work gathers information before any action._
- **B. Due diligence by the buyer**
- C. Risk transfer to the buyer  
  _Risk would pass to the buyer only if the deal closes, and nothing has been agreed yet._
- D. Risk avoidance by the buyer  
  _Avoidance would mean dropping the deal because of its risk. The buyer is still finding out what the risk is._

Explanation: Due diligence is investigating and understanding risk before acting. Assessing the target before the deal is exactly that.

<details><summary>Before</summary>

Before acquiring a smaller company, the buyer's security team reviews the target's breach history, security controls, and open audit findings. Which concept does this review demonstrate?

- A. Due care, because the buyer is fixing the target's weaknesses before the deal closes
- **B. Due diligence**
- C. Risk transfer, because the target's risks move to the seller's insurer
- D. Separation of duties between the two companies' security teams

</details>

## The other 36

### D1-0004: Security governance alignment with business strategy (REWRITE)

Why: only the key gives the business decision rights.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

Reader note: briefing the unit heads is a plausible earlier step.

**After.** A retailer's new CISO finds that security projects stall. Each has funding, a project manager in IT, and a monthly report to the CIO, but the business units say the projects are not theirs. What should the CISO do FIRST?

- A. Align each project with a framework and its list of controls  
  _Structure without ownership: a framework organizes the work, but the units would still see it as IT's._
- B. Brief the unit heads on the risks that each project reduces  
  _Informs without deciding: a briefing helps the unit heads understand, but it gives them no role in the choice._
- C. Ask the CIO to rank the projects by the risk they reduce  
  _Wrong role: ranking by risk is sound, but it keeps the decision inside IT._
- **D. Form a group of unit heads to choose and sponsor projects**

Explanation: The projects have money, managers, and reports. What they lack is a business owner. A steering group gives unit heads a say in priorities and makes them sponsors, so governance sits with the business. A framework organizes the work, and a briefing informs people, but neither makes anyone accountable. Ranking by the CIO keeps the choice inside IT, which is how the problem began.

<details><summary>Before</summary>

A mid-size retailer's new CISO finds that security initiatives are routinely delayed because business units see them as IT projects with no business owner. What should the CISO do FIRST to improve alignment?

- A. Mandate that every business unit complete security awareness training within the next 30 days
- B. Purchase an integrated risk management platform to track initiative status
- C. Define security KPIs for each initiative and report them monthly to the CIO
- **D. Establish a governance steering committee with business leaders who own risk decisions**

</details>

### D1-0006: Due care versus due diligence (REWRITE)

Why: the key repeats "known, identified risk" from the question.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A clinic's risk assessment reported that its backups had never been tested. Leadership received the report and took no action. Six months later, ransomware struck, and the backups could not be restored. What did leadership MOST clearly fail to show?

- A. Due diligence in finding the risks to its backup data  
  _Already done: the assessment found the risk and reported it, so the failure came later._
- **B. Due care in handling the risks to its backup data**
- C. Separation of duties in running its backup systems  
  _Wrong control: dividing the work among administrators would not have made anyone act on the report._
- D. Risk transfer for the losses that its backups left  
  _Partial: insurance could cover some of the cost, but it would not answer the duty to act on a known risk._

Explanation: Due diligence is finding out about a risk. Due care is acting reasonably once it is known. The assessment did the first job, and leadership then left a known risk alone for six months. Separation of duties limits what one person can do, which was not the problem. Insurance might have paid for part of the loss, but choosing not to insure is not what made the backups fail.

<details><summary>Before</summary>

A healthcare clinic's risk assessment identified that backups are never tested. Six months later, leadership has not acted, and a ransomware attack reveals the backups are unusable. From a legal and governance standpoint, what did leadership MOST clearly fail to demonstrate?

- A. Due diligence in selecting the backup vendor
- **B. Due care in acting on a known, identified risk**
- C. Separation of duties among backup administrators
- D. Adequate cyber insurance coverage for ransomware

</details>

### D1-0008: Third-party assurance and SOC report scope (REWRITE)

Why: only the key closes both gaps; a bridge letter is also weak for a 14-month gap.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 0 of 3.

**After.** A SaaS provider will store a company's customer data. The provider's SOC 2 Type II report ended 14 months ago and leaves out the data center it rents. What should the company do before it signs the contract?

- A. Get a bridge letter, and add a right to audit the provider  
  _Leaves both gaps: the letter is the provider's own word, and an audit right gives no assurance before signing._
- B. Get a current report, and a questionnaire from the provider  
  _Closes one gap: the report would be current, but the data center would rest on the provider's own answers._
- C. Get a bridge letter, and a separate report on the data center  
  _Closes one gap: a bridge letter is the provider's own statement and usually covers a few months, not 14._
- **D. Get a current report, and a separate one on the data center**

Explanation: There are two gaps: the report is old, and it does not cover the data center. A current report closes the first, and a report on the data center closes the second. A bridge letter is the provider's own statement, usually for a gap of a few months, so it is weak support for 14. An audit right helps only after signing. A questionnaire is self-reported and tests nothing.

<details><summary>Before</summary>

A logistics company plans to outsource its customer support platform to a SaaS provider that will store customer personal data. The provider's SOC 2 Type II report is 14 months old and carves out the third-party data center the provider uses. What is the BEST action before signing the contract?

- A. Proceed, since a SOC 2 Type II report demonstrates the operating effectiveness of controls
- B. Accept the report and add a clause requiring next year's SOC 2 report
- C. Perform an on-site penetration test of the provider's production environment
- **D. Request a bridge letter or current report, plus assurance for the carved-out data center**

</details>

### D1-0014: Involuntary termination procedures (REWRITE)

Why: the kind answer versus three late ones.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** An accounts payable clerk who can release payments will be dismissed for misconduct at a 3 p.m. meeting with HR. The clerk does not know. When should the clerk's system access be disabled?

- A. At the end of the day, once the open payments are handed over  
  _Continuity ahead of risk: a handover matters, but colleagues can take over the open payments._
- B. After the meeting, once HR has the signed dismissal papers  
  _Paperwork ahead of protection: the signature may take time, and access stays open until then._
- C. Right after the meeting, once the manager sends the ticket  
  _Close, but late: even a short wait for a ticket leaves access open after the clerk knows._
- **D. As the meeting begins, just before the news is given**

Explanation: When a dismissal is unfriendly, access should end at or just before the moment the person is told. HR and IT agree on the time in advance. Every later choice leaves a period in which an upset employee can still release payments. A handover can be done by colleagues, and paperwork or a ticket can be prepared before the meeting.

<details><summary>Before</summary>

An employee in a company's accounts payable team is being terminated on unfriendly terms. When should the employee's system access be disabled?

- A. At the end of the employee's final week
- B. After HR finishes processing the exit paperwork
- C. Same day, once the manager files the deprovisioning ticket
- **D. At or before the moment the employee is notified**

</details>

### D1-0016: Purpose limitation principle (LIGHT FIX)

Why: "purpose" is echoed only in the key.

**After.** A shop collects email addresses in order to send receipts. Which privacy principle limits its use of those addresses for an unrelated marketing campaign?

- A. Data portability  
  _Data portability is an individual's right to receive their data and move it to another provider._
- **B. Purpose limitation**
- C. Storage limitation  
  _Storage limitation means keeping personal data no longer than necessary._
- D. Data rectification  
  _Rectification means correcting personal data that is wrong or out of date._

Explanation: Purpose limitation requires that personal data be collected for specified, explicit purposes and not processed in ways incompatible with them.

<details><summary>Before</summary>

Which privacy principle states that personal data collected for one stated purpose should not be reused for an unrelated purpose without a lawful basis?

- A. Data portability
- **B. Purpose limitation**
- C. Storage limitation
- D. Accuracy and rectification

</details>

### D1-0020: Regulatory gap analysis (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A payment processor will soon have to report breaches to regulators within 72 hours. Counsel has confirmed which breaches and countries the rule covers, and the board has been told. What should the security manager do FIRST?

- A. Run a drill that simulates a breach with a 72-hour deadline  
  _Right action, wrong sequence: a drill tests a process, and this one has not been updated for the rule._
- **B. Compare the rule with the way incidents are handled today**
- C. Ask the board to fund monitoring staff for nights and weekends  
  _Solution before analysis: more staff may be needed, but nothing yet shows that detection is the gap._
- D. Draft the notices and agree on who will review and send them  
  _Right action, wrong sequence: notices will be needed, but the comparison shows what else is missing._

Explanation: The scope of the rule is settled, so the next step is a gap analysis: set each duty beside the current process and see what is missing. That shows whether staff, notices, or something else needs work. A drill is best run once the process has been updated. A funding request needs the gaps as evidence. Notices are part of the fix, not the way to find the gaps.

<details><summary>Before</summary>

A payment processor operating in several countries learns that a new regulation, already enacted and briefed to the board by legal counsel, will require breach notification to authorities within 72 hours. What should the security manager do FIRST?

- A. Purchase a third-party breach notification service
- **B. Analyze the requirement against current incident procedures**
- C. Ask the board to approve an incident response budget increase
- D. Pre-draft notification templates for each regulator

</details>

### D1-0022: Mandatory vacation as a detective control (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A bank worries that trusted staff in its wire room could be hiding a long-running fraud together. Two people already approve each wire, and daily log reviews have found nothing. Which added control would BEST bring such a fraud to light?

- A. New background checks each year for the wire room staff  
  _Wrong target: checks may reveal past convictions or debts, but not a scheme now under way._
- B. A manager's approval for wires above a set amount  
  _Preventive, not detective: insiders who know the limit can keep each wire below it._
- C. An outside audit of a sample of wires each quarter  
  _Detective, but weaker here: staff who work together can make the records for sampled wires look right._
- **D. Two weeks of leave a year, with others doing the work**

Explanation: A fraud that needs constant attention from insiders tends to surface when someone else does their work. Mandatory leave forces that break. Background checks show a person's past record, not a scheme in progress. A higher approval level is preventive, and insiders can stay below it. An audit sample is a useful detective control, but people who work together can make the paperwork for each wire look correct.

<details><summary>Before</summary>

A bank wants to reduce the risk of long-running fraud by trusted employees in its wire transfer department. Which control is MOST effective at detecting such fraud?

- A. Stronger password requirements for wire system users
- B. Annual ethics training for the department
- C. Background checks on all new hires
- **D. Mandatory vacations with duties covered by others**

</details>

### D1-0025: Sustaining awareness program effectiveness (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 0 of 3.

**After.** After the yearly phishing course, fewer employees click on test emails. A month later, the click rate is back where it was. This has happened three years in a row, although anyone who clicks gets coaching on the spot. Which change would BEST keep the rate down?

- A. Role-based content and examples of real attacks for each team  
  _Improves the content, not the timing: a better course once a year would still fade._
- B. Monthly results for each manager, with a goal for the team  
  _Measures without teaching: goals add pressure, but staff get no reminder of what to look for._
- **C. The same course, cut into short parts and spread over the year**
- D. A graded test at the end, with a second course for low scores  
  _Measures the wrong moment: staff already do well right after the course._

Explanation: The course works, but the effect fades within a month, so the timing is the problem rather than the content. The same material in short parts renews the lesson before it is forgotten. Role-based content makes a course better, but one yearly session still fades. Results and goals tell managers about the problem without teaching anyone. A graded test shows what staff know on the day, not months later.

<details><summary>Before</summary>

After an annual security training course, phishing-simulation click rates drop for about a month and then return to their previous level. What is the BEST way to improve the program?

- A. Make the annual course longer and more detailed
- B. Require a remedial module for anyone who clicks a simulation
- **C. Move to short, frequent sessions with immediate feedback**
- D. Add a quiz at the end of the annual course to check retention

</details>

### D1-0027: Risk acceptance (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 1 of 3.

**After.** A risk has an annualized loss expectancy of $5,000 and falls within the documented risk appetite. The one control that would reduce it costs $40,000 a year. No law or contract requires it. What should the risk owner do?

- **A. Accept the risk, and set a date to look at it again**
- B. Take the risk to the board, and record its decision  
  _Wrong level: the board has already set the appetite, and this risk falls inside it._
- C. Reduce the risk by manual checks, and track the results  
  _Effort without need: the checks take staff time to reduce a risk that is already acceptable._
- D. Transfer the risk to an insurer, and note the limits  
  _Valid response, wrong case: transfer suits a risk that the organization does not want to carry._

Explanation: The risk is within appetite, and the control costs eight times the expected loss. The owner can accept it, with a record and a date to look again. The board set the appetite so that risks like this need not come to it. Manual checks and insurance are valid responses to a risk above appetite, but here they spend effort on a risk the organization is willing to carry.

<details><summary>Before</summary>

Management reviews a risk with an annualized loss expectancy of $5,000. The available automated control costs $40,000 per year, and the risk falls within the organization's documented risk appetite. What is the MOST appropriate response?

- **A. Formally accept the risk and document the decision**
- B. Implement the control anyway to eliminate the risk
- C. Ignore the risk, since the expected loss is small
- D. Mitigate partially with a cheaper manual workaround

</details>

### D1-0029: Managing vendor security risk (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A small vendor has left a known flaw in a company's payroll integration unpatched for six months, and the company rates the risk as high. The vendor's executives have ignored three escalations, the contract has no security terms, and a move to another vendor would take a year. What should the security manager do FIRST?

- A. Assess the vendor again and lower its rating in the register  
  _Repeats a finished step: the risk is already rated high, and a new rating protects nothing._
- B. Have counsel demand a patch and set a date for legal action  
  _Weak lever: the contract has no security terms, and payroll stays exposed during the dispute._
- **C. Restrict what the software can reach and watch its traffic**
- D. Ask senior management to accept the risk until the move  
  _Right action, wrong sequence: management should accept what remains after the exposure has been cut._

Explanation: The risk is known and high, and the vendor is not going to fix it soon. Compensating controls are within the company's own power and cut the exposure now. A new assessment would confirm what is already known. A legal demand has little behind it when the contract has no security terms. Management may be asked to accept what is left, but only after the risk has been reduced.

<details><summary>Before</summary>

A small software vendor that supplies a critical payroll integration has left a known vulnerability unpatched for six months and does not respond to inquiries. Earlier escalations to the vendor's executives also went unanswered, and the contract has no security clauses. What should the security manager do FIRST?

- A. Terminate the contract immediately and switch to a different vendor
- B. Escalate again to the vendor's executives and request a fix date
- **C. Assess the exposure and apply compensating controls**
- D. Add security clauses at the next contract renewal

</details>

### D1-0031: Reporting ethical violations (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** A security analyst is copied by mistake on an email. It shows that a colleague is giving a vendor's confidential prices to a competitor in return for gifts. What should the analyst do FIRST?

- **A. Hand the message to the compliance office and leave it there**
- B. Hear the colleague's side first, and then report the matter  
  _Fair in spirit, but risky: it warns the colleague, who could then delete evidence._
- C. Collect the related messages, and then report a full case  
  _Wrong role: evidence matters, but only an authorized investigator should gather a colleague's messages._
- D. Report the matter to the vendor, whose prices were leaked  
  _Wrong channel: the vendor may need to know, but the company makes that decision._

Explanation: The analyst already has enough to report, and the compliance office can investigate fairly and keep the evidence safe. Hearing the colleague first seems fair, but it gives a warning and may lead to deleted messages. A fuller case would be useful, but searching mail without authority breaks the rules and can spoil the evidence. The vendor may have to be told, and the company decides that with its counsel.

<details><summary>Before</summary>

A security analyst learns that a colleague has been sharing a vendor's confidential pricing with a competitor in exchange for gifts. What should the analyst do FIRST?

- **A. Report it through the organization's ethics channel**
- B. Confront the colleague privately and demand that it stop
- C. Gather evidence from the colleague's email before reporting
- D. Alert the vendor that its pricing has been disclosed

</details>

### D1-0033: Qualitative risk analysis (REWRITE)

Why: two options are plainly unworkable.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A risk team has two weeks to rank 40 risks for next year's budget. It has no reliable loss records, but the people who run each system are available. Which approach fits BEST?

- A. Combine industry loss figures with the value of each system  
  _False precision: losses at other companies may be far from this company's._
- B. Have the auditors rank the risks from their past findings  
  _Partial view: past findings show weaknesses in what was audited, not the likelihood and impact of all 40 risks._
- **C. Have the system owners rate each risk on an agreed scale**
- D. Model a range of losses, with figures from the insurer  
  _Needs good inputs: a model is only as sound as its figures, and the insurer's describe other companies._

Explanation: With little data, little time, and good access to people who know the systems, a qualitative rating fits best. System owners judge likelihood and impact on the same scales, which is enough to rank 40 risks. Industry and insurer figures look exact but may not reflect this company. Auditors bring an independent view, but their findings cover only what they examined.

<details><summary>Before</summary>

A risk team has no reliable historical loss data but must quickly prioritize 40 risks for next year's budget. Which approach is MOST appropriate?

- A. Quantitative analysis calculating an exact ALE for every risk
- B. Delay prioritization until loss data has been collected
- **C. Qualitative ratings of likelihood and impact by experts**
- D. Monte Carlo simulation using generic industry default values

</details>

### D1-0035: Responding to lawful data requests (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A cloud HR provider receives a government order for employee records that it stores for a customer. Its contract promises to tell customers about such orders where the law permits. The order does not say whether the customer may be told. What should the provider do FIRST?

- **A. Have counsel read the order before anyone acts on it**
- B. Tell the customer, as promised, and wait for its reply  
  _Right action, wrong sequence: the contract promises notice only where the law permits it._
- C. Send only what the order names, and log what was sent  
  _Assumes validity: a narrow reply is good practice, but the order has not yet been checked._
- D. Ask the authority to send its order to the customer  
  _Right action, wrong sequence: many providers do ask this, after counsel has reviewed the order._

Explanation: Everything else depends on whether the order is valid, what it covers, and whether it bars notice, so counsel looks at it first. Telling the customer honors the contract only if the law permits it, and that is not yet known. Sending named fields is suitably narrow, but it assumes that the order is valid. Pointing the authority to the customer is a common next step after that check.

<details><summary>Before</summary>

A cloud HR provider receives an order from a government authority requesting employee records it stores for a customer in that country. The customer contract promises to notify customers of such requests where legally permitted. What should the provider do FIRST?

- **A. Verify the request's legal validity with counsel before responding**
- B. Refuse outright, because the data legally belongs to the customer, not to the provider
- C. Immediately provide all requested records to avoid penalties
- D. Notify the customer before deciding whether to comply

</details>

### D1-0036: Privacy impact assessment timing (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A retail chain wants to study how shoppers move through its stores by using cameras. The project has funding, but nobody has decided what to record or which vendor to use. When should the privacy impact assessment (PIA) be done?

- A. During a small pilot, so that the real risks can be measured  
  _Too late to prevent harm: real data helps an assessment, but the pilot already records shoppers._
- **B. While the requirements for the system are still being written**
- C. Once a vendor is chosen, so that its design can be assessed  
  _Something to assess, but late: once the product is chosen, its design limits what can change._
- D. Before the launch, and again each time that the system changes  
  _Half right: later reviews are good practice, but the first assessment would come after the main choices._

Explanation: A PIA is most useful while its findings can still change what is collected. Here the requirements are open, so choices such as counting people without storing faces cost nothing yet. A pilot already records real shoppers. Once a vendor is chosen, much of the design is fixed. Repeating the assessment after changes is good practice, but a first one just before launch can hardly change the system.

<details><summary>Before</summary>

A retail chain wants to use in-store cameras to analyze customer foot traffic, and privacy counsel requires a privacy impact assessment (PIA). When should the PIA be performed?

- A. After deployment, once real data shows what is being collected
- **B. During design, before the system is built or purchased**
- C. Before go-live, once the vendor and cameras are selected
- D. During the pilot in two stores, using live data

</details>

### D1-0037: Third-party personnel controls (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 0 of 3.

**After.** Contractors from a staffing agency will work for a year on a product that holds customer data. Their accounts have least privilege and are logged. The agency says that its people are vetted but will not say how. What would BEST manage the remaining risk?

- A. A nondisclosure agreement with penalties for each person  
  _Useful, but a different gap: the agreement creates a duty of secrecy without showing who the person is._
- B. Regular access reviews, with quick removal when work ends  
  _Covers a risk that is already low: access is limited and logged, but the people are still unknown._
- **C. A contract that sets the background checks to be done**
- D. Security training before access, repeated every six months  
  _Wrong risk: training reduces mistakes, but it does not show whether a contractor can be trusted._

Explanation: Access is already limited and logged. The open question is who these people are. A contract term that sets the checks, matched to those for employees, turns a vague promise into a duty the company can verify. A nondisclosure agreement and training are worth having, but neither says anything about a person's history. Access reviews keep rights tidy, and those rights are already small.

<details><summary>Before</summary>

A software company hires contractors from a staffing agency to work on a product that contains sensitive customer data. Which approach BEST manages the personnel risk?

- A. Rely on the staffing agency's assurance that its contractors are trustworthy
- B. Require each contractor to sign the company's NDA on day one
- **C. Contract for equivalent screening, NDAs, and least-privilege access**
- D. Monitor contractor activity with enhanced logging

</details>

### D1-0038: Maintaining the business impact analysis (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A company wrote its continuity plan three years ago. Since then, it has moved its main applications to a cloud provider, and most staff now work from home. Management has approved and funded a full revision of the plan. What should the continuity manager do FIRST?

- A. Test the old plan in a tabletop exercise with key managers  
  _Right action, wrong sequence: an exercise is worth more after the plan reflects the new setup._
- B. Choose a recovery strategy that suits the cloud provider  
  _Right action, wrong sequence: a strategy has to serve needs that have not been reviewed yet._
- C. Secure recovery times in the contract with the provider  
  _Right action, wrong sequence: the company must first know how fast each function has to recover._
- **D. Ask each department what it could no longer work without**

Explanation: The business has changed, so the business impact analysis behind the plan is out of date. Asking departments what they depend on starts its update and shows which functions are critical now. The recovery strategy and the contract terms are then chosen to match. An exercise on the old plan would mostly confirm what is already known: it no longer fits.

<details><summary>Before</summary>

A company's business continuity plan was written three years ago. Since then, it has moved its core applications to a cloud provider and adopted remote work. What should the continuity manager do FIRST?

- A. Run a full-interruption test of the existing continuity plan right away
- B. Review the plan's call tree and contact details
- C. Run a tabletop exercise of the current plan
- **D. Update the business impact analysis for current dependencies**

</details>

### D1-0040: Escalating an investigation to criminal (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** An internal investigation into a policy breach finds signs that an employee sold customer data. The evidence is preserved, and the employee is on leave with access suspended. What should the investigation lead do NEXT?

- A. Interview the employee with counsel present in the room  
  _Right action, wrong sequence: an interview may affect a criminal case, so the referral question comes first._
- **B. Let counsel decide whether the police should be involved**
- C. Give the evidence to the police, and then inform counsel  
  _Wrong role: a referral may follow, but the investigation lead does not decide it alone._
- D. Finish the report, and then ask counsel to review it  
  _Wrong sequence: the legal question affects how the rest of the work is done, so it cannot wait for the report._

Explanation: The matter may now be a crime, and that changes who decides. Counsel weighs whether to refer it and how the inquiry should continue. An interview may still take place, but holding it now could harm a criminal case, even with counsel in the room. Going to the police first takes a decision that is not the lead's to make. Finishing the report first delays that decision.

<details><summary>Before</summary>

During an internal investigation of suspected data theft, the evidence begins to indicate that the employee may have committed a crime. What should the investigation lead do NEXT?

- A. Finish the internal investigation completely before telling anyone else
- **B. Consult legal counsel about involving law enforcement**
- C. Confront the employee to obtain a confession
- D. Terminate the employee and close the case

</details>

### D1-0052: Role-based training (LIGHT FIX)

Why: one option is padded.

**After.** Employees who handle payments receive detailed instruction on spotting invoice fraud and verifying changes to payee bank details. What is this?

- A. Security awareness  
  _Awareness is broad and aimed at all staff. It does not teach the detailed steps of one job._
- **B. Role-based training**
- C. Formal education  
  _Formal education builds deep, theory-based understanding, usually over a long period._
- D. Skills certification  
  _Certification validates an individual's knowledge. It is not a training activity._

Explanation: Role-based training teaches the specific skills a job needs. Here, payment staff learn how to recognize and verify fraudulent payment changes.

<details><summary>Before</summary>

Employees who handle payments receive detailed instruction on spotting invoice fraud and verifying changes to payee bank details. What is this?

- A. General security awareness for everyone
- **B. Role-based training**
- C. Formal education
- D. Certification

</details>

### D1-0053: Independence of the security function (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 0 of 3.

**After.** A security team reports to the head of IT operations. The team's findings are accurate, and IT staff agree with them, but the head of IT often postpones fixes to protect project dates. Which change would BEST address the cause?

- A. Set deadlines for the fixes, based on how severe each one is  
  _Leaves the conflict: the head of IT would still decide whether a deadline can slip._
- B. Present the findings every month at the IT operations meeting  
  _Wrong audience: IT staff already agree, and the decision still rests with the same person._
- **C. Move the team into the office of the chief risk officer**
- D. Have an outside firm confirm the most serious findings  
  _Solves a different problem: nobody doubts that the findings are accurate._

Explanation: The person who decides on the findings also loses time when they are fixed. That is a conflict of interest, and moving the team to a separate line of reporting removes it. Deadlines are good practice, but the same person could still extend them. More presentations reach people who already agree. An outside opinion adds weight to findings that nobody disputes.

<details><summary>Before</summary>

A company's security team reports to the head of IT operations, who routinely deprioritizes security findings about IT systems. What is the BEST structural change?

- A. Hire additional security analysts to raise more findings
- B. Have security present its findings at the IT operations staff meeting
- **C. Have security report independently of IT operations**
- D. Outsource the security team to a managed provider

</details>

### D1-0055: Export controls on encryption (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A company is about to sell a security product with strong encryption in twelve more countries. The product stores no customer data, and its cryptographic module has already been validated. What should the company check FIRST?

- **A. Trade rules on sending this kind of product abroad**
- B. Privacy laws on data that the product might collect  
  _Does not fit the product: these laws govern customer data, and this product stores none._
- C. Laws on police access to messages in each country  
  _Right action, wrong sequence: such laws may affect the design, but only if the product may be shipped there._
- D. Security certificates that public buyers will demand  
  _Commercial question: certificates may help sales, but they do not make the export legal._

Explanation: Many countries control trade in strong encryption, so export and import rules decide whether the product can be shipped at all. Breaking them can bring penalties and stopped shipments. Privacy laws matter for services that hold customer data, and this product stores none. Laws on police access and demands for certificates may affect sales or design, and they are worth checking once the export is known to be legal.

<details><summary>Before</summary>

A company plans to sell security software that includes strong encryption to customers in many countries. What should the security and legal teams verify FIRST?

- **A. Export control rules that apply to the encryption**
- B. Data residency laws in each customer's country
- C. Whether the encryption algorithms are FIPS validated
- D. Whether customers will need key escrow for lawful access

</details>

### D1-0057: Trade secret misappropriation (LIGHT FIX)

Why: "Copyright on the numbers" gives itself away.

**After.** An employee joins a competitor and takes a file of the former employer's pricing formulas. The company had marked the file confidential and limited access to it. Which form of legal protection MOST likely applies?

- A. Patent protection  
  _Pricing formulas like these are generally not patented, and no patent is mentioned._
- B. Copyright protection  
  _Copyright protects the way something is expressed, not the underlying numbers or formulas._
- **C. Trade secret protection**
- D. Trademark protection  
  _Trademarks protect brand identifiers._

Explanation: Confidential business information with economic value, protected by reasonable secrecy measures, is a trade secret. Taking it to a competitor may be misappropriation.

<details><summary>Before</summary>

An employee leaves for a competitor and takes a spreadsheet of the former employer's pricing formulas. The company had marked the file confidential and restricted access to it. Which legal protection MOST likely applies?

- A. Patent
- B. Copyright on the numbers
- **C. Trade secret**
- D. Trademark

</details>

### D1-0058: Electronic discovery (LIGHT FIX)

Why: "electronic" is echoed in the key.

**After.** In a civil lawsuit, a company must find, preserve, collect, and hand over relevant emails and files to the other party. What is this process called?

- A. Forensic imaging  
  _Forensic imaging is a technique for copying media. It can be part of e-discovery but is not the process itself._
- B. Chain of custody  
  _Chain of custody documents evidence handling._
- C. Evidence examination  
  _Examination studies items that have already been collected. It does not cover handing them over to the other party._
- **D. Electronic discovery**

Explanation: Electronic discovery is the legal process of identifying, preserving, collecting, reviewing, and producing electronically stored information in litigation.

<details><summary>Before</summary>

In a civil lawsuit, a company must identify, preserve, collect, and produce relevant electronic records for the other party. What is this process called?

- A. Forensic imaging
- B. Chain of custody
- C. Hearsay review
- **D. E-discovery**

</details>

### D1-0059: Policy structure and usability (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A 40-page security policy mixes broad principles with settings for particular systems. The settings change often, every change waits for approval by the board, and staff have stopped reading the document. What would BEST fix this?

- **A. Move the details out and keep them in separate standards**
- B. Give each department a summary that links to the full text  
  _Helps readers only: the settings would still wait for the board, and the summaries would soon be out of date._
- C. Let a committee approve the document in place of the board  
  _Speeds up approval at a cost: the settings can be delegated, but policy itself needs senior management's backing._
- D. Set a yearly review, with training for staff on the changes  
  _Does not fit the pace: the settings change often, so a yearly review would leave them out of date._

Explanation: A policy should state intent, which changes slowly and needs senior approval. Settings belong in standards, which change often and can be approved at a lower level. Splitting the two makes both easier to use. A summary helps readers, but the wait for the board remains. A committee is faster, but the policy loses senior backing. A yearly review leaves settings out of date for months.

<details><summary>Before</summary>

Employees routinely ignore a 40-page security policy that mixes principles with technical settings. What is the BEST way to improve compliance?

- **A. Keep the policy concise and move detail into standards**
- B. Expand the policy so every scenario is covered in detail
- C. Require an annual signed acknowledgment of the full policy
- D. Add quizzes about the policy to the onboarding course

</details>

### D1-0060: Cost-justified recovery strategies (REWRITE)

Why: three options skip the comparison.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 0 of 3.

**After.** An insurer loses $50,000 for each hour that its claims system is down. The maximum tolerable downtime is 24 hours, and one outage is expected every two years. A hot site restores service in 1 hour, a warm site in 9 hours, and a cold site in 5 days. The hot site's yearly price is $900,000 above the warm site's. Which site should the insurer choose?

- A. The hot site, since it prevents the most hourly losses  
  _Looks at losses without cost: the hot site saves about $200,000 a year and costs $900,000 more._
- **B. The warm site, since the hot site costs more than it saves**
- C. The hot site, since the warm site is too slow for the limit  
  _Wrong comparison: 9 hours is well within the 24-hour maximum tolerable downtime._
- D. The cold site, since an outage is expected so seldom  
  _Fails the requirement: 5 days is longer than the 24-hour limit, even if outages are rare._

Explanation: Compare the extra cost with the extra loss avoided. The hot site is 8 hours faster, which saves 8 x $50,000 = $400,000 per outage, or $200,000 a year at one outage every two years. That is far less than the extra $900,000. The warm site's 9 hours fit within the 24-hour limit. The cold site's 5 days do not, however rare the outage.

<details><summary>Before</summary>

A BIA shows the claims processing function loses $50,000 per hour when it is down. A hot site costs far more than a warm site. How should the recovery strategy be chosen?

- A. Choose the hot site, since the hourly loss is so high for this function
- **B. Weigh each option's cost against the losses it avoids**
- C. Choose the warm site, since its cost is far lower
- D. Choose whichever option the insurer will reimburse

</details>

### D1-0061: Risk-based background screening (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A company in several countries does an identity check on every new hire. It is now hiring managers who will control cash vaults and see customers' financial data. What should security propose for this role?

- A. Financial and criminal checks for each new hire, with consent  
  _Too broad: low-risk jobs do not justify these checks, and consent may not make them lawful._
- **B. Financial and criminal checks where the local law permits them**
- C. Two references and a trial period with a limit on access  
  _Too light for the role: references are chosen by the candidate and may leave out past fraud._
- D. A signed code of conduct and a yearly statement of interests  
  _Sets expectations, not screening: it relies on the person's own word._

Explanation: Screening should match the risk of the role and stay within local law. Vaults and financial data justify deeper checks for these managers. Extending the same checks to each new hire is excessive for low-risk jobs, and consent does not make them lawful everywhere. References and a trial period help, but they may miss a record of fraud. A code of conduct sets expectations without checking anyone.

<details><summary>Before</summary>

A company is hiring for a role with access to cash vaults and customer financial data. What is the BEST approach to candidate screening?

- A. Run the same full background check on every candidate
- **B. Match screening depth to the role's risk, within the law**
- C. Rely on references from the candidate's last two employers
- D. Require a credit check for every role in the company

</details>

### D1-0064: When to threat model (REWRITE)

Why: "design" is the textbook answer without the scenario.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A bank has agreed on what its new mobile app will do. The team is now deciding how the app will sign users in and exchange data with the bank's servers. When should the team build its threat model?

- A. After the first build, when the real interfaces can be tested  
  _More detail, less effect: real interfaces are easier to study, but changing them means rework._
- **B. At this stage, although no code has been written so far**
- C. Before the penetration test, so that testers know the risks  
  _Good use, late start: the model helps testers, but it should already exist by then._
- D. Before the release, and again after each major change  
  _Half right: updates after changes are good practice, but the first version would come too late._

Explanation: The team is making design decisions, and that is when a threat model has the most effect: a weak sign-in flow can be changed on paper. After the first build, the same change means rework. The model does help penetration testers, but it should exist long before they start. Updating it after major changes is right, but a first version just before release comes too late to shape the design.

<details><summary>Before</summary>

A team is building a mobile banking app. When is threat modeling MOST valuable?

- A. After release, once real attack data from production is available
- **B. During design, then again when the design changes**
- C. Before the penetration test, to scope what the testers attack
- D. During code review, as each feature is implemented

</details>

### D1-0073: Multi-jurisdiction breach notification (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 1 of 3.

**After.** A breach affects customers in four countries. The deadlines for telling regulators run from 72 hours to 60 days, and counsel has listed what each country requires. The investigation will take three weeks. Which approach is BEST?

- A. Send a complete and checked report as each deadline comes  
  _Not possible in time: the first deadline comes about three weeks before the full facts._
- B. Have counsel agree on one shared date with the regulators  
  _Relies on goodwill: each regulator is bound by its own law, and the 72 hours keep running._
- **C. Send an incomplete report in time for the first deadline**
- D. Tell customers at once, and regulators when facts are firm  
  _Misses a deadline: early notice helps customers, but the first regulator must hear within 72 hours._

Explanation: The shortest deadline falls long before the investigation ends, so the first report has to rest on the facts known by then. Many rules allow details to follow. A complete report would be better, but it cannot be ready in 72 hours. Regulators apply their own laws and are unlikely to agree on a shared date. Telling customers early may be right, but regulators cannot wait three weeks.

<details><summary>Before</summary>

A breach affects customers in several jurisdictions whose notification deadlines differ. Which approach is BEST?

- A. Wait until the investigation is fully complete, then notify everyone
- B. Notify each jurisdiction by the latest deadline among them
- **C. Map each rule and plan to meet the earliest deadline**
- D. Notify regulators first, then customers once it is fixed

</details>

### D1-0076: Prioritizing threat model findings (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

Reader note: scheduling the later fixes is sensible too, but it leaves the risk unaccepted.

**After.** A threat model for an online payment service lists 60 threats, each rated for likelihood and impact. The team has time to fix 15 before the launch, and the date cannot move. The head of retail is accountable for the service. What should the security architect recommend?

- A. Fix the 15 riskiest, and have the CISO accept the others  
  _Wrong role: the CISO advises on the risk but is not accountable for this service._
- **B. Fix the 15 riskiest, and have the head of retail accept the others**
- C. Fix the 15 riskiest, and have the team's lead accept the others  
  _Wrong role: the team's lead is responsible for the fixes, not for the business risk._
- D. Fix the 15 riskiest, and schedule the others for after the launch  
  _Leaves a gap: the others may well be fixed later, but nobody has accepted the risk until then._

Explanation: The fixes should go to the highest risks. The rest go live with the service, so the person accountable for it has to accept them: the head of retail. The CISO advises on risk but does not own this service. The team's lead owns the work, not the business risk. A schedule is worth having, but the risk is carried from launch day.

<details><summary>Before</summary>

A threat model of a new payment microservice identifies 60 threats, and the team can address only 15 before launch. What should the security architect do?

- A. Address the threats in the order they were identified
- **B. Rank by risk, fix the top ones, and record owner acceptance**
- C. Delay the launch until every one of the 60 identified threats is fixed
- D. Address the 15 threats that are the easiest to fix first

</details>

### D1-0077: SBOM requirements for vendors (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A serious flaw is found in an open-source library. A company spends weeks asking its 300 software vendors whether their products contain the library, and many answer late. What would BEST shorten this work next time?

- A. A risk rating for each vendor, so critical ones go first  
  _Better order, same work: critical vendors answer first, but all 300 must still be asked._
- B. A contract term that sets a deadline for vendors' answers  
  _Speeds up the old method: the company would still have to ask, wait, and trust each answer._
- **C. A list of parts from each vendor, kept up to date**
- D. A weekly scan of the company's servers for known flaws  
  _Partial view: a scan can miss libraries inside products and in services that vendors host._

Explanation: The delay came from not knowing what each product contains. A software bill of materials (SBOM), kept current, turns weeks of questions into a search. A risk rating puts the questions in a better order, and a deadline speeds up the replies, but 300 vendors must still be asked. Scans may miss libraries built into products or hosted by vendors.

<details><summary>Before</summary>

After a widely publicized vulnerability in an open-source library, a company spends weeks working out which of its 300 vendor products are affected. What is the BEST long-term improvement?

- A. Subscribe to a vulnerability intelligence feed covering vendors
- B. Survey every vendor by questionnaire after each incident
- **C. Require vendor SBOMs and notification terms in contracts**
- D. Run vulnerability scans across all servers every week

</details>

### D1-0078: Integrity under pressure (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: option A does not say whether the regulator is told about the control that is left out.

**After.** The CEO asks the CISO to certify to a regulator that the company's key controls all work. The filing is due today, and no extension is possible. One of them broke down last quarter, and its repair will be finished next week. What should the CISO do?

- A. Certify the ones that work, and leave the other one out  
  _Misleads by silence: the regulator would think that every key control had been covered._
- B. File late, and certify once the repair has been checked  
  _Breaks the deadline: the statement would be true next week, but the regulator would not know why it was late._
- C. Ask counsel for approval, and sign if counsel agrees  
  _Useful advice, wrong test: counsel's approval does not make a false statement true._
- **D. File on time, and state that one of them is not working**

Explanation: The certification would be false today, so the honest filing says what failed and when it will be repaired. The CISO should also report the pressure to the audit committee. Leaving the failed control out misleads the regulator by silence. Filing late breaks the deadline and hides the reason. Counsel can advise on the wording, but approval from counsel does not make a false statement true.

<details><summary>Before</summary>

The CEO pressures the CISO to certify to regulators that all controls are effective, although a critical control failed last quarter and is still unremediated. What should the CISO do?

- A. Certify as requested, since the CEO is ultimately accountable for it
- B. Delay the certification until the control is fixed
- C. Sign the certification but add a verbal caveat in the meeting
- **D. Report the true control status and escalate the pressure**

</details>

### D1-0080: Just culture in security (REWRITE)

Why: picked from the options alone in all 3 baseline runs; the key sounds the wisest.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** An employee clicked on a phishing link and reported it ten minutes later. Attackers still used the stolen password to copy customer files. The CEO wants a response that all staff will notice. What should the CISO recommend?

- A. Repeat the phishing course for the employee's department  
  _Partial: training helps, but one stolen password would still open the customer files._
- **B. Praise the employee's honesty and fix the weak sign-in step**
- C. Issue a written warning and explain the rule to all staff  
  _Discourages reporting: staff would learn that an honest report leads to punishment._
- D. Run phishing tests more often and publish team results  
  _Measures clicks, not the cause: public results can shame teams and leave the weak control in place._

Explanation: The quick report is the behavior the company wants to see again, and a stolen password should not have been enough to reach customer files. Praising one and fixing the other deals with the cause and encourages early reports. A course for the department looks like blame and leaves the sign-in weakness. A warning teaches staff to stay silent. Published results may do the same.

<details><summary>Before</summary>

After a phishing email leads to a breach, the CEO wants to publicly name the employee who clicked the link. What should the CISO recommend?

- A. Name the employee publicly to deter careless behavior
- **B. Avoid blame; strengthen controls and encourage reporting**
- C. Terminate the employee immediately to show that security is taken seriously
- D. Require the employee to repeat security training

</details>

### D1-0083: Ransomware and availability (LIGHT FIX)

Why: the key is the only bare term.

**After.** Ransomware encrypts a clinic's scheduling database. Investigators confirm that no data left the network. Which effect did the attack MOST directly have?

- **A. Loss of availability**
- B. Loss of confidentiality  
  _With no data taken, confidentiality was not the main impact._
- C. Loss of nonrepudiation  
  _Nonrepudiation concerns proof of who performed an action._
- D. Loss of authenticity  
  _Nothing indicates the software itself was not genuine._

Explanation: The data was not disclosed, but staff can no longer use it. Loss of access to systems and data is an availability impact.

<details><summary>Before</summary>

Ransomware encrypts a clinic's scheduling database. Investigators confirm that no data left the network. Which security property was MOST directly affected?

- **A. Availability**
- B. Confidentiality of the patient appointment records stored in the database
- C. Nonrepudiation of the staff members who booked the appointments
- D. Authenticity of the software that runs the clinic's scheduling system

</details>

### D1-0085: PCI DSS as a contractual obligation (LIGHT FIX)

Why: the key is the longest and one option is a throwaway.

**After.** A merchant must comply with the Payment Card Industry Data Security Standard (PCI DSS). What type of obligation is this for the merchant?

- A. A law passed by a national legislature  
  _PCI DSS is not a law passed by a legislature._
- B. A regulation issued by a public agency  
  _It is not issued by a government regulator, although some laws reference it._
- **C. A contract duty under card brand rules**
- D. A voluntary guide to good practice  
  _PCI DSS is not voluntary for a merchant that accepts cards. Noncompliance has real consequences under the contract._

Explanation: PCI DSS is an industry standard. Merchants are bound to it through their merchant agreements with acquiring banks, which pass down the card brands' rules and can impose fines or end card acceptance.

<details><summary>Before</summary>

A merchant must comply with the Payment Card Industry Data Security Standard (PCI DSS). What type of obligation is this for the merchant?

- A. A criminal statute passed by a national legislature
- B. A regulation issued by a government agency
- **C. A contractual obligation enforced through the acquirer and card brand rules**
- D. A voluntary guideline with no consequences for noncompliance

</details>

### D1-0087: Trademarks (LIGHT FIX)

Why: the key is the only bare term.

**After.** Which form of intellectual property protection mainly covers a company's brand name and logo?

- **A. Trademark protection**
- B. Patent protection  
  _Patents protect inventions, not brand names._
- C. Trade secret protection  
  _Trade secrets protect confidential business information._
- D. Copyright protection  
  _Copyright protects original works such as documents and code. A logo's artwork may qualify too, but a brand name does not._

Explanation: Trademarks protect names, logos, and other marks that identify the source of goods or services.

<details><summary>Before</summary>

Which form of intellectual property protection applies to a company's brand name and logo?

- **A. Trademark**
- B. Patent covering the company's novel inventions and manufacturing processes
- C. Trade secret covering confidential formulas known only to employees
- D. Copyright covering the company's written documentation and source code

</details>

### D1-0093: Integrity controls (LIGHT FIX)

Why: "integrity" is echoed only in the key.

**After.** Which control PRIMARILY supports integrity rather than confidentiality?

- A. Encrypting laptops so that data on lost devices cannot be read  
  _Disk encryption protects confidentiality._
- B. Classifying documents so that staff know who may view them  
  _Classification guides who may see data, supporting confidentiality._
- **C. Raising an alert when system files are changed without approval**
- D. Privacy screens that stop onlookers from reading a display  
  _Privacy screens prevent disclosure, supporting confidentiality._

Explanation: File integrity monitoring detects unauthorized changes to files, which is an integrity concern.

<details><summary>Before</summary>

Which control PRIMARILY supports integrity rather than confidentiality?

- A. Encrypting laptops so that data on lost devices cannot be read
- B. Classifying documents so that staff know who may view them
- **C. File integrity monitoring that alerts on unauthorized changes**
- D. Privacy screens that stop onlookers from reading a display

</details>

### D1-0094: Protecting integrity with dual control (REWRITE)

Why: three options do not touch the clerk.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A clerk whose job includes updating supplier records changed one supplier's bank details and diverted a payment. The change was logged correctly and was found a month later. Which control would MOST directly have prevented the loss?

- A. An alert to a manager each time bank details are changed  
  _Detective, not preventive: the alert comes after the change and depends on a quick reaction._
- B. A second sign-in step before bank details can be changed  
  _Wrong threat: it proves who the user is, and this user really was the clerk._
- C. A monthly match of payments against supplier invoices  
  _Detective, not preventive: the match would find the payment after the money had gone._
- **D. A colleague's approval before new details take effect**

Explanation: The clerk was authorized, so the control has to stop one person from completing the change alone. Approval by a colleague does that before any money moves. An alert arrives after the change, and the payment may already have gone. A second sign-in step proves that it is the clerk. A monthly match might find the loss sooner, but it cannot prevent it.

<details><summary>Before</summary>

Payment data is encrypted and access is restricted, yet an authorized clerk changed vendor bank details and diverted a payment. Which control would MOST directly have prevented this?

- A. Stronger encryption of the payment database using longer key lengths
- B. Moving the payment system to a separate network segment behind a firewall
- C. Sending the clerk to additional security awareness training on phishing
- **D. Requiring a second person to approve changes to vendor bank details**

</details>
