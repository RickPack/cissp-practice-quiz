# D1b: before and after

The 23 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. Both readers matched every key, and no key looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D1-0107: Risk appetite limits (REWRITE)

Why: throwaways: the manager accepts the risk alone, or approves now and reviews next year.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A project team wants to launch with a compliance gap that is rated high. Under the board's risk appetite, project sponsors may accept only low regulatory risks. The sponsor is ready to sign, and compensating controls would bring the gap down to medium. What should the security manager do?

- **A. Take the decision to an executive with the authority for it**
- B. Have the sponsor sign a policy exception with a closing date  
  _Wrong authority: a dated exception is good practice, but the sponsor may accept only low risks._
- C. Add the compensating controls, and then have the sponsor sign  
  _Not enough: the controls help, but a medium risk is still above what the sponsor may accept._
- D. Hold the launch back until the team has closed the gap fully  
  _Wrong authority: delay is a real choice, but weighing it against the risk is the executive's decision._

Explanation: The sponsor can accept only low risks. This one is high today and would still be medium with the extra controls, so either way the decision belongs to someone more senior. Compensating controls and a dated exception are useful parts of the proposal, but they do not give the sponsor the authority. Holding the launch may turn out to be right, yet that choice is also for the executive.

<details><summary>Before</summary>

The board has set a low appetite for regulatory risk. A project team proposes accepting a high compliance risk to meet a launch date. What should the security manager do?

- **A. Escalate the decision, since it exceeds the board's stated appetite**
- B. Accept the risk on the team's behalf so that the launch date can still be met
- C. Approve the launch and schedule a compliance review for next year
- D. Ask the team to add compensating controls and proceed

</details>

### D1-0113: Negligence from unaddressed known risk (REWRITE)

Why: throwaways: "none" and "only the vendor".

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A vendor advisory warned of a critical flaw in a company's VPN appliance and supplied a fix. The security team read the advisory, rated it critical, and logged it. Nine months later the fix had not been applied, and attackers used the flaw to steal customer data. What is the STRONGEST basis for a claim against the company?

- A. Poor due diligence, because it had not learned of the flaw  
  _Wrong failure: the team had read the advisory and rated it, so the company did know of the flaw._
- B. Vicarious liability, because the vendor's product was at fault  
  _Wrong relationship: this usually makes an employer answer for its staff, not a customer for its vendor._
- **C. Negligence, because it knew of the flaw and did not act on it**
- D. Strict liability, because the stolen data was about customers  
  _Wrong standard: strict liability needs no fault, but data breach claims usually ask whether reasonable care was taken._

Explanation: Due diligence is finding out about a risk, and the team did that when it read and rated the advisory. Due care is acting reasonably on what is known. Leaving a critical flaw open for nine months with a fix in hand falls short of that, which supports a negligence claim. Such claims usually turn on whether reasonable care was taken, not on the loss alone.

<details><summary>Before</summary>

A vendor advisory warned of a critical flaw in a company's VPN appliance. The company logged the advisory but did not patch or mitigate for nine months, and attackers then used the flaw to steal customer data. What is the company's MAIN legal exposure?

- A. None, since the company performed due diligence by logging the advisory
- B. Only the vendor is liable, because the flaw was in the vendor's product
- **C. Negligence, because it knew the risk and failed to exercise due care**
- D. Strict liability for any data breach, regardless of care

</details>

### D1-0114: Handling data subject access requests (REWRITE)

Why: throwaways: send every table, or refuse because the data is spread out.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company receives an email asking for all the personal data it holds about one of its customers. The message came from an address that is not on file. The data sits in twelve systems, all listed in a current data inventory, and the legal deadline is 30 days away. What should the privacy team do FIRST?

- A. Ask for more time, because the data is in twelve systems  
  _Not needed yet: extensions exist for complex requests, but the inventory shows where the data is and there is time._
- B. Tell the sender what is held and when to expect the copy  
  _Wrong order: a prompt reply is good service, but this one confirms facts about the customer to an unverified sender._
- C. Collect the data and remove details about other people  
  _Wrong order: other people's details must come out before release, but first the team must know who is asking._
- **D. Check the sender's identity, and then locate the data**

Explanation: The address is not on file, so the sender could be an impostor. Checking identity comes before anything is collected or confirmed. The inventory then shows where to look, and 30 days leaves time to do it. Removing details about other people is a necessary step, but it comes later. Even a list of what is held would tell a stranger something about the customer.

<details><summary>Before</summary>

A customer submits a request to see all personal data the company holds about them. The data is spread across twelve systems. What should the privacy team do FIRST?

- A. Export every table from all twelve systems and send them to the customer
- B. Reply that the data is too spread out to collect in a reasonable time
- C. Send only the data from the main customer database and close the request
- **D. Verify the requester's identity, then use the data inventory to locate the data**

</details>

### D1-0116: Revisiting accepted risks (REWRITE)

Why: throwaways: "nothing", or patch without telling anyone.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Two years ago, senior management accepted the risk of a legacy server that can no longer be patched. The server was reachable only from inside the company. The acceptance runs for three years. Last month the server was opened to the internet for a new partner. What should the risk manager do FIRST?

- A. Review the risk when the acceptance is due for renewal  
  _Relies on the date: scheduled reviews are sound, but a major change calls for a review now._
- **B. Reassess the risk, because the facts behind it changed**
- C. Ask management to extend the acceptance to the partner  
  _Wrong order: management may agree in the end, but it would be signing without a current picture of the risk._
- D. Plan the replacement of the server with a supported one  
  _Wrong order: replacement may be the best treatment, but the size of the risk decides how soon and at what cost._

Explanation: Management accepted the risk of an internal server. Opening it to the internet makes an attack far more likely, so the old decision no longer covers the situation, even though its end date is a year away. A fresh assessment tells management what it is now being asked to accept. Extending the acceptance or replacing the server may follow, but both depend on that result.

<details><summary>Before</summary>

Two years ago, leadership formally accepted the risk of an unpatched internal legacy server. The server has since been exposed to the internet for a new partner service. What should happen?

- A. Nothing, since the risk was formally accepted and signed off by leadership
- **B. Reassess the risk, since the original acceptance no longer reflects the exposure**
- C. Patch the server immediately without informing the partner or leadership
- D. Extend the acceptance, since the server's software has not changed

</details>

### D1-0122: Authenticity (LIGHT FIX)

Why: bare terms mixed with padded ones.

**After.** An email that appears to come from the CEO was actually sent by an attacker from a look-alike domain. Which security property does this attack MOST directly target?

- A. The availability of the email service  
  _Nothing was made unavailable._
- B. The integrity of stored email  
  _No stored email was altered. The attacker sent a new message under a false identity._
- C. The confidentiality of the mailbox  
  _The CEO's mailbox was not opened._
- **D. The authenticity of the message**

Explanation: Authenticity is assurance that a message or party is genuine. Impersonating the CEO undermines trust in who really sent the message.

<details><summary>Before</summary>

An email that appears to come from the CEO was actually sent by an attacker from a look-alike domain. Which security property does this attack MOST directly target?

- A. Availability
- B. Integrity of the company's email server software
- C. Confidentiality of the CEO's mailbox contents
- **D. Authenticity**

</details>

### D1-0123: COBIT (LIGHT FIX)

Why: the key is the only bare term.

**After.** Which framework is designed mainly for the governance and management of enterprise IT, aligning IT with business goals?

- **A. COBIT**
- B. TOGAF  
  _TOGAF is a framework for enterprise architecture._
- C. CVSS  
  _CVSS scores the severity of vulnerabilities._
- D. ITIL  
  _ITIL guides the running of IT services. It is not mainly a governance framework._

Explanation: COBIT is a framework for governing and managing enterprise IT, linking IT processes and controls to business objectives.

<details><summary>Before</summary>

Which framework is designed mainly for the governance and management of enterprise IT, aligning IT with business goals?

- **A. COBIT**
- B. The OWASP Top 10 list of web application risks
- C. The Common Vulnerability Scoring System
- D. The STRIDE threat classification model

</details>

### D1-0127: License overuse (LIGHT FIX)

Why: unclear: the question does not say that the license counts installations.

**After.** A company bought design software under a license that allows installation on 50 computers. It has installed the software on 80. What is the issue?

- **A. A license violation that needs a true-up or removal of extra installs**
- B. A copyright transfer, since the company paid for the software  
  _Buying a license does not transfer copyright._
- C. A patent infringement claim by the software vendor against the company  
  _Exceeding the licensed installs breaches the license terms and copyright, not patent law._
- D. No violation, unless over 50 installs are in use at once  
  _That would fit a license based on simultaneous use. This one counts installations._

Explanation: The license allows installation on 50 computers. Installing the software on 80 exceeds it, which exposes the company to penalties until it buys more licenses or removes the extra installs.

<details><summary>Before</summary>

A company bought a 50-seat license for design software but has installed it on 80 computers. What is the issue?

- **A. A license violation that needs a true-up or removal of extra installs**
- B. A copyright transfer, since the company paid for the software
- C. A patent infringement claim by the software vendor against the company
- D. A violation only if the extra installs are used at once

</details>

### D1-0128: Approving security policy (LIGHT FIX)

Why: the key is the shortest option.

**After.** Who should approve the organization's information security policy?

- A. The IT director  
  _The IT director carries out much of the policy, but does not have the authority to approve it for the whole organization._
- **B. Senior management**
- C. The company's CISO  
  _The CISO usually drafts and maintains the policy, but senior management approves it, giving it organizational authority._
- D. The legal department  
  _Legal reviews the policy for compliance, but approval rests with senior management._

Explanation: Policy sets direction and carries management's authority, so senior management must approve it and support its enforcement.

<details><summary>Before</summary>

Who should approve the organization's information security policy?

- A. The IT director who will implement most of its controls
- **B. Senior management**
- C. The CISO, who writes and maintains it
- D. The legal department, which reviews its wording

</details>

### D1-0131: Asset valuation factors (LIGHT FIX)

Why: asks for one factor, but the key lists two.

**After.** When valuing an information asset for risk analysis, which pair of factors BEST reflects what it is worth?

- **A. The cost to replace it and its value to competitors**
- B. The price that was paid for it and the date of purchase  
  _The purchase price can miss the cost to recreate the asset and what it is worth to others._
- C. The number of its users and how often they log in to it  
  _Usage may hint at importance, but it does not measure the asset's value._
- D. The cost and the upkeep of the controls that protect it  
  _Control cost is weighed against the asset's value. It is not part of that value._

Explanation: Asset value includes replacement cost, the revenue it supports, its value to competitors, and liability if it is exposed.

<details><summary>Before</summary>

When valuing an information asset for risk analysis, which factor should be included?

- **A. The cost to replace it and its value to competitors**
- B. The purchase price recorded in the asset register only
- C. The number of users who log in to it each day
- D. The cost of the security controls that protect it

</details>

### D1-0133: Giving credit for others' work (REWRITE)

Why: throwaways: claim the colleague's work, or credit them only if asked.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 0 of 3.

Reader note: joint credit also names the colleague; the keyed answer wins because it says who did most of the work.

**After.** A security analyst is invited to present research at a conference. A junior colleague did most of the work. The colleague does not want to speak, but is happy for the analyst to present it. What should the analyst do?

- A. Present it, and thank the whole team at the end of the talk  
  _Too vague: thanking a team is polite, but it does not tell anyone who did most of the work._
- B. Decline, and suggest that the colleague be invited to speak  
  _Ignores a stated wish: offering the slot is generous, but the colleague does not want to speak._
- **C. Present it, and name the colleague as its main contributor**
- D. Present it as joint work, with both names on every slide  
  _Not accurate: shared credit sounds fair, but it presents the analyst as an equal contributor._

Explanation: Honesty means giving an accurate account of who did the work. The colleague did most of it, so the audience should hear that. General thanks to a team hides the colleague's part, and equal billing overstates the analyst's. Asking the organizers to invite the colleague sounds generous, but the colleague has already chosen not to speak and is content for the talk to go ahead.

<details><summary>Before</summary>

A security analyst is invited to present research at a conference. Most of the research was done by a junior colleague. What should the analyst do?

- A. Present it as their own work, since the colleague is junior and reports to them
- B. Decline the invitation so that no one has to decide who deserves credit
- **C. Credit the colleague clearly, and invite them to co-present if possible**
- D. Mention the colleague only if someone in the audience asks who did the research

</details>

### D1-0136: Vendor due diligence before outsourcing (LIGHT FIX)

Why: the key is the only bare term.

**After.** Before outsourcing payroll processing, a company reviews the provider's SOC 2 report, security policies, and breach history. What does this review represent?

- A. A form of due care  
  _Due care is acting on known risks. This review is still gathering information._
- **B. A form of due diligence**
- C. A form of risk acceptance  
  _Acceptance is a decision made after the review, not the review itself._
- D. A form of risk transfer  
  _Transfer shifts the cost of a loss to another party, for example through insurance. This review shifts nothing._

Explanation: Due diligence is investigating and understanding risk before committing. Reviewing the provider's controls and history is exactly that.

<details><summary>Before</summary>

Before outsourcing payroll processing, a company reviews the provider's SOC 2 report, security policies, and breach history. What does this review represent?

- A. Due care, because it fixes the provider's weaknesses before signing
- **B. Due diligence**
- C. Risk acceptance, because the company is taking on the provider's risk
- D. Separation of duties between the company and the provider

</details>

### D1-0138: Updating privacy notices for new uses (REWRITE)

Why: throwaways: two options start first and deal with the notice later or not at all.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** A retailer wants to use purchase history for personalized advertising. Its privacy notice says that the history is used to fill orders and handle returns. The privacy law that applies requires a customer's consent before data is used for a new purpose. What should the retailer do before it starts?

- A. Update the notice and give customers a way to opt out  
  _Wrong form of choice: some laws accept an opt-out, but this one requires customers to agree first._
- B. Replace customer names with codes in the history it uses  
  _Not enough: codes reduce exposure, but ads aimed at a person still use that person's data._
- C. Complete a privacy impact assessment and file the result  
  _Supports but does not permit: the assessment is good practice, but it cannot stand in for consent._
- **D. Update the notice and ask customers to agree to the ads**

Explanation: Advertising is a new purpose, and the current notice covers only orders and returns. This law asks for consent first, so customers must be told and must agree before the data is used. An opt-out treats silence as agreement, which some laws allow but this one does not. Codes and an impact assessment lower the risk to customers, but neither one supplies their consent.

<details><summary>Before</summary>

A retailer decides to use purchase history for personalized advertising, which its privacy notice does not mention. What should it do before starting?

- A. Start the advertising and update the notice at the end of the year
- B. Start the advertising, since customers already agreed to the original notice
- C. Run the advertising only for customers who have not opted out
- **D. Update the notice and obtain any consent the new purpose requires**

</details>

### D1-0145: PASTA methodology (LIGHT FIX)

Why: the key is the only one with a spelled-out name.

**After.** Which threat modeling methodology is a seven-stage, risk-centric process that starts from business objectives?

- A. STRIDE  
  _STRIDE sorts threats into six categories. It is not a seven-stage process._
- B. DREAD  
  _DREAD scores threats on five rating factors._
- **C. PASTA**
- D. CVSS  
  _CVSS scores the severity of individual vulnerabilities._

Explanation: PASTA, the Process for Attack Simulation and Threat Analysis, works through seven stages, from defining business objectives to analyzing risk and impact, so threats are tied to business risk.

<details><summary>Before</summary>

Which threat modeling methodology is a seven-stage, risk-centric process that starts from business objectives?

- A. STRIDE, which classifies threats into six categories
- B. DREAD, which scores threats on five rating factors
- **C. PASTA (Process for Attack Simulation and Threat Analysis)**
- D. CVSS, which scores the severity of individual vulnerabilities

</details>

### D1-0146: Attack trees (LIGHT FIX)

Why: the key is the only bare term.

**After.** Which threat modeling technique places an adversary's goal at the top and breaks it down into alternative ways to achieve it?

- A. A kill chain  
  _A kill chain lists the stages of an intrusion in order. It does not branch into alternatives._
- B. A risk matrix  
  _A risk matrix rates risks by likelihood and impact._
- C. A misuse case  
  _A misuse case describes one way that someone could abuse a function._
- **D. An attack tree**

Explanation: An attack tree shows a goal at the root and the different paths to reach it as branches, which helps find the cheapest or likeliest attack paths.

<details><summary>Before</summary>

Which threat modeling technique places an attacker's goal at the root and breaks it into alternative ways to achieve it?

- A. A data flow diagram showing processes, stores, and flows
- B. A risk register ranked by annualized loss expectancy
- C. A business impact analysis of critical processes
- **D. An attack tree**

</details>

### D1-0149: Encouraging incident reporting (REWRITE)

Why: throwaways: discipline staff, or demand a detailed report each time.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** In simulations, most employees recognize phishing emails, but few report them. In a survey, employees say that they do not know where to send a report and that nobody ever answers. What is the BEST way to increase reporting?

- A. Run simulations more often and share each team's results  
  _Wrong problem: simulations build recognition, but most employees can already recognize the emails._
- B. Name a contact in every department to receive the reports  
  _Half the problem: a contact shows where to report, but nothing here says that anyone will answer._
- **C. Add a report button to the mail program and reply to each**
- D. Teach the reporting steps in the yearly training course  
  _Half the problem: a lesson explains where to report, but employees would still hear nothing back._

Explanation: Employees already recognize phishing, so more practice at spotting it does not address the problem. They gave two reasons for staying silent: they do not know where to report, and they hear nothing back. A button removes the first obstacle, and a reply removes the second. A department contact or a training lesson would explain where to report, but would leave people without an answer.

<details><summary>Before</summary>

Few employees report suspicious emails, although simulations show many recognize them. What is the BEST way to increase reporting?

- A. Discipline employees who fail to report a simulated phishing email
- B. Require employees to write a detailed report for every suspicious email
- **C. Provide a one-click report button and thank people who report**
- D. Send reporting instructions by email once a year

</details>

## The other 8

### D1-0103: Characteristics of policies (LIGHT FIX)

Why: the key is the only bare term.

**After.** Which type of document is high-level, technology-neutral, and approved by senior management?

- **A. Security policy**
- B. Security standard  
  _Standards are specific, and they often name technologies or settings._
- C. Security procedure  
  _Procedures give detailed, step-by-step instructions for one task._
- D. Security guideline  
  _Guidelines are optional recommendations._

Explanation: Policies state management's intent and direction at a high level. Standards, procedures, and guidelines add the specific detail beneath them.

<details><summary>Before</summary>

Which type of document is high-level, technology-neutral, and approved by senior management?

- **A. Policy**
- B. Standard specifying approved encryption algorithms
- C. Procedure describing how to reset a user's password
- D. Guideline recommending good practices for home Wi-Fi

</details>

### D1-0121: Former employer's confidential information (REWRITE)

Why: throwaway: share the reports because the old job has ended.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A security manager has joined a competitor of their former employer. The new boss asks what the former employer learned from its security incidents, which were never disclosed outside the company. What should the manager do?

- A. Ask the new employer to sign a confidentiality agreement  
  _Wrong party: such an agreement protects shared secrets, but only the former employer can agree to share these._
- B. Share the lessons with the former employer's name removed  
  _Not enough: removing names often helps, but the new boss knows which company the lessons came from._
- **C. Decline, and point to published reports on similar attacks**
- D. Share what they remember, but no reports or other records  
  _Wrong test: leaving the records behind is right, but what the manager remembers is confidential too._

Explanation: The duty to protect a former employer's confidential information continues after the job ends. It covers what the manager remembers as well as documents. Removing the name does not help much, because the new boss knows where the manager worked. Only the former employer can release the information. Published reports let the manager help the new team without breaking that duty.

<details><summary>Before</summary>

A security manager joins a competitor. Their new boss asks them to share the former employer's internal incident reports "to learn from their mistakes." What should the manager do?

- A. Share the reports, since the information is useful and the old job has ended
- B. Share only the reports that do not name the former employer's customers
- **C. Decline, since the reports remain confidential after leaving**
- D. Share summaries from memory instead of the actual documents

</details>

### D1-0126: Valid consent (LIGHT FIX)

Why: two options are throwaways.

Reader note: GDPR says "unambiguous" where the keyed answer says "clear".

**After.** Under GDPR-style privacy laws, which condition must valid consent meet?

- A. It must be renewed by each person at the start of a year  
  _No fixed yearly renewal is required. New consent is needed when the purpose changes._
- B. It must be recorded on a form that a regulator approved  
  _The organization must be able to show that consent was given, but regulators do not usually approve the form._
- C. It must be signed on paper so that it can be proven later  
  _Proof is required, but a signature on paper is not. A clear online action can count._
- **D. It must be freely given, specific, informed, and clear**

Explanation: Valid consent is a clear, affirmative choice based on understandable information about a specific purpose, and people must be able to withdraw it.

<details><summary>Before</summary>

Under common privacy laws, which condition must valid consent meet?

- A. It must be collected once and then cover all future uses
- B. It must be assumed whenever a user does not actively object
- C. It must be signed in writing on paper to be valid
- **D. It must be freely given, specific, informed, and clear**

</details>

### D1-0129: Business continuity versus disaster recovery (LIGHT FIX)

Why: option styles differ.

**After.** How does a business continuity plan differ from a disaster recovery (DR) plan?

- A. Continuity covers the IT systems; DR covers the business as a whole  
  _The scopes are the other way around._
- B. Continuity covers natural disasters; DR covers cyberattacks  
  _Both plans cover any cause of disruption. They differ in scope, business functions versus IT._
- **C. Continuity keeps key business functions running; DR restores IT**
- D. Continuity is short-term; DR covers the full return to normal  
  _Both include near- and long-term actions. The difference is business processes versus IT systems._

Explanation: Business continuity focuses on keeping essential business processes running during a disruption. Disaster recovery is the part focused on restoring IT systems and data.

<details><summary>Before</summary>

How does a business continuity plan differ from a disaster recovery plan?

- A. Business continuity covers only IT systems, while disaster recovery covers the whole business
- B. Continuity covers natural disasters; DR covers cyberattacks
- **C. Continuity keeps key business functions running; DR restores IT**
- D. Continuity is short-term; DR covers the full return to normal

</details>

### D1-0139: Work for hire (LIGHT FIX)

Why: work for hire is United States law and no country is named.

**After.** In the United States, an employee writes software as part of their regular job duties. Who normally owns the copyright?

- **A. The employer, because it is a work made for hire**
- B. The employee, because they wrote the code  
  _Authorship does not give ownership when the work is made for hire._
- C. The employee and the employer, as joint authors  
  _Work written within the job belongs to the employer alone, unless a contract says otherwise._
- D. The client that the software was written for  
  _A client owns code only if a contract assigns it. By default the employer owns it as work made for hire._

Explanation: Under United States law, work that an employee creates within the scope of the job is generally a work made for hire, so the employer owns the copyright. Employment agreements usually confirm this. Other countries have their own rules.

<details><summary>Before</summary>

An employee writes software as part of their regular job duties. Who normally owns the copyright?

- **A. The employer, as work made for hire**
- B. The employee, since they personally wrote the code
- C. The employee and employer jointly, as co-authors
- D. The client the software was written for

</details>

### D1-0150: Accountability for outsourced functions (LIGHT FIX)

Why: one option says "alone".

**After.** A company outsources its IT operations to a managed service provider. Who remains accountable for protecting the company's data?

- A. The provider that runs the systems each day  
  _The provider is responsible for its duties under contract, but accountability stays with the company._
- B. The provider and the company, in equal parts  
  _A contract can share responsibility for tasks, but accountability for the company's data stays with its leadership._
- C. The CISO who oversees the provider's work  
  _The CISO manages the program, but ultimate accountability rests with senior management._
- **D. The company's own executive leadership team**

Explanation: A company can outsource tasks and responsibilities, but not accountability. Senior management must still oversee the provider and the risk.

<details><summary>Before</summary>

A company outsources its IT operations to a managed service provider. Who remains accountable for protecting the company's data?

- A. The provider, since it now runs the systems day to day
- B. The provider and the company equally, by contract
- C. The company's CISO alone
- **D. The company's own senior management**

</details>

### D1-0151: Raising safety concerns (REWRITE)

Why: throwaways: stay silent, or ask a customer to report the flaw.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** A security engineer finds a flaw in the company's new medical device that could harm patients. The product manager agrees that it is serious, but decides to ship without a fix or a warning. Senior executives have not been told, and no device has shipped yet. What should the engineer do FIRST?

- **A. Escalate the flaw in writing to the company's leadership**
- B. Report the flaw in writing to the medical device regulator  
  _Wrong order: the regulator is the next step if executives do not act, or the first if patients are already at risk._
- C. Record a written objection in the product's release file  
  _Too passive: a written record is useful, but it does not reach anyone who can overrule the decision._
- D. Warn the hospitals that have ordered the new device  
  _Wrong order and channel: hospitals must know if devices ship, but the company can still prevent that._

Explanation: Protecting the public comes first, and the company can still stop the harm because nothing has shipped. Senior executives can overrule the product manager, so they should hear about the flaw in writing. If they do not act, or if patients were already at risk, reporting to the regulator would be the right step. An objection in a file may be read too late to help anyone.

<details><summary>Before</summary>

A security engineer finds that the company's medical device has a flaw that could harm patients. Management decides to ship without fixing it or telling customers. What should the engineer do?

- **A. Escalate in writing internally, then report to regulators if unresolved**
- B. Stay silent, since management has made and documented its decision
- C. Report the flaw to regulators right away, before escalating
- D. Ask a customer to report the flaw so the company must act

</details>

### D1-0154: Independence of internal investigators (REWRITE)

Why: throwaway: the subject leads the investigation of themselves.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** An internal investigation concerns possible misconduct by a company's head of IT operations. That person and the CISO both report to the CIO, who approved the work in question. Who should lead the investigation?

- A. The CIO, who has authority over the whole IT department  
  _Conflict of interest: the CIO has the authority, but also approved the work in question._
- B. An internal audit lead who left IT operations last year  
  _Conflict of interest: internal audit is often the right place, but this auditor recently worked in the subject's department._
- C. The CISO, who already has the forensic tools and skills  
  _Not independent: the skills are useful, but the CISO reports to the CIO, who approved the work._
- **D. An outside firm engaged by the company's general counsel**

Explanation: The lead must be independent of the person under investigation. The CIO approved the work and may be part of the story. The CISO answers to the CIO, so awkward findings would be hard to report. Internal audit is often a good choice, but this auditor recently worked in the subject's department. The outside firm has none of these ties, and the CISO's team can still supply evidence.

<details><summary>Before</summary>

An internal investigation concerns possible misconduct by the head of IT operations. Who should lead it?

- A. The head of IT operations, who knows the systems best
- B. A senior engineer who reports to the head of IT operations
- C. The CISO, who reports to the same CIO as the head of IT
- **D. An independent party, such as internal audit or an outside firm**

</details>
