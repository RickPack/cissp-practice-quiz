# D7: before and after

The 18 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. No key in this domain looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D7-0001: Disaster recovery test types (LIGHT FIX)

Why: debatable: sources differ on whether a parallel test handles real transactions.

Reader note: Tests nearly the same concept as question 2 (parallel test), so the two are redundant in one set.

**After.** Which disaster recovery test brings up the alternate site and runs workloads there while the primary site continues normal operations?

- **A. Parallel testing**
- B. Interruption testing  
  _A full-interruption test shuts down the primary site and moves operations to the alternate site._
- C. Tabletop exercise  
  _A tabletop exercise is a facilitated discussion of a scenario. No systems are activated._
- D. Checklist review  
  _A checklist review distributes the plan for people to review. Nothing is activated._

Explanation: A parallel test brings the recovery site up and runs processing there while the primary site carries on, so the results can be compared without disrupting production. Some organizations use copies of real transactions, and others use test data.

<details><summary>Before</summary>

Which disaster recovery test activates the alternate site and processes real transactions there while the primary site continues normal operations?

- **A. Parallel test**
- B. Full-interruption test
- C. Tabletop exercise
- D. Checklist review

</details>

### D7-0019: Configuration drift (LIGHT FIX)

Why: debatable: restoring the baseline automatically could undo a proper urgent fix.

Reader note: Auto-reverting changes with no ticket could undo a legitimate urgent fix made before its ticket is filed; the question does not mention an emergency or retroactive ticket process.

**After.** Monthly audits keep finding servers whose settings no longer match the approved baseline. Administrators must be able to make urgent fixes, and most of them file change tickets, but some settings are changed without one. Which control BEST addresses this?

- A. Remove administrators' rights to change server settings  
  _Administrators still need to make proper changes, including urgent ones._
- **B. Automated drift detection that reverts changes with no ticket**
- C. Require peer review of each change ticket before approval  
  _Review improves the tickets, but the changes that cause the drift never had a ticket._
- D. Run the configuration audits weekly instead of monthly  
  _More frequent audits find drift sooner but still do not correct it._

Explanation: Automated tools compare each server with its approved settings all the time. A change that matches a ticket stays. A change without one raises an alert and is rolled back. An urgent fix needs at least a quick ticket, so that the tool leaves it in place and someone reviews it afterward.

<details><summary>Before</summary>

Monthly audits keep finding servers whose settings no longer match the approved baseline. Administrators must keep the ability to fix outages, and they already file change tickets, but ad hoc changes still happen on the servers. Which control BEST addresses this?

- A. Remove administrators' rights to change server settings
- **B. Automated drift detection that restores the baseline**
- C. Require peer review of each change ticket before approval
- D. Run the configuration audits weekly instead of monthly

</details>

### D7-0042: Life safety first (REWRITE)

Why: throwaways: finish the migration, fight the fire, or take a backup while the alarm sounds.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A fire alarm sounds in the data center. An engineer is partway through a critical database migration, and two contractors are working in the next row. What should the engineer do?

- A. Pause the migration, lock the console, and then leave  
  _These steps feel quick, but they delay getting out. A migration can be repeated or restored later._
- B. Check the rows for smoke, and leave if there is some  
  _Looking for the fire means walking toward it. The alarm is reason enough to leave._
- C. Call the control room to ask whether it is a drill  
  _The call costs time, and people are expected to leave during a drill as well._
- **D. Leave at once, and warn the contractors nearby**

Explanation: People come before data and equipment. The engineer leaves by the nearest safe exit, warns the people on the way, and reports to the assembly point so that everyone can be accounted for. Systems can be recovered from backups. People cannot.

<details><summary>Before</summary>

A fire alarm sounds in the data center while an engineer is partway through a critical database migration. What should the engineer do?

- A. Finish the migration first, since stopping halfway could corrupt the database
- B. Stay and try to put out the fire with the nearest extinguisher before leaving
- C. Take a final backup of the database to removable media and then leave
- **D. Evacuate immediately**

</details>

### D7-0043: Lawfully obtained evidence (LIGHT FIX)

Why: debatable: rules on excluding evidence vary, so the lack of authorization has to be the point.

Reader note: C is a weak distractor because emails can be hearsay, though exceptions often apply; the unauthorized access is clearly the main problem.

**After.** During an internal investigation, an analyst logs in to a suspect's personal cloud email with a password found on a sticky note and copies messages. What is the MAIN problem with this evidence?

- **A. It was taken without permission, which may be unlawful**
- B. It is hearsay, since emails are written outside of court  
  _Emails can usually be admitted through exceptions such as party admissions or business records. The bigger problem is the unlawful access._
- C. It was copied without a write blocker on the drive  
  _A write blocker protects a drive while it is imaged. It has no role in reading a cloud mailbox._
- D. It must be reviewed first by the email provider  
  _Evidence does not depend on a review by the provider. The problem is how the analyst got in._

Explanation: Finding a password does not give anyone the right to use it. Logging in to a personal account without permission may break the law, a court may exclude the messages, and the company and the analyst may be liable. Rules differ by country, so an investigator involves counsel and uses a lawful request instead.

<details><summary>Before</summary>

During an internal investigation, an analyst logs in to a suspect's personal cloud email with a password found on a sticky note and copies messages. What is the MAIN problem with this evidence?

- **A. It may be inadmissible because it was not obtained lawfully**
- B. It is hearsay, since emails are written outside of court
- C. It lacks a write blocker, which makes all of it unusable
- D. It must be reviewed first by the email provider

</details>

### D7-0045: Monitoring privileged activity (REWRITE)

Why: throwaways: a paper log kept by the people being watched, or a check once a year.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Database administrators can turn off auditing on the production database, and they also run the server it sits on. Their actions must stay visible even if one of them tries to hide something. Which control fits BEST?

- A. Write the audit log to a protected folder on the database server  
  _The administrators run the server, so they can change the folder's protection or the log itself._
- B. Copy the audit log to a central store at the end of each day  
  _Someone could edit the log or turn auditing off during the day, before the copy is made._
- **C. Stream the audit log to a store they cannot change, and alert on gaps**
- D. Give the right to change the audit settings to one senior administrator  
  _This leaves one person who can hide their own actions, and nobody would be alerted._

Explanation: A log is trustworthy when the people it records cannot change it. Sending each event off the server as it happens leaves nothing to edit later. The administrators can still turn auditing off, so an alert on a gap or a changed setting tells someone else at once.

<details><summary>Before</summary>

Database administrators can turn off auditing on the production database. Which control BEST ensures their actions remain visible?

- A. Ask the database administrators to keep a paper log of every change
- B. Review the database audit settings once a year during external audit
- **C. Stream audit logs to a SIEM they cannot change, and alert on audit changes**
- D. Store the audit log in a table in the same database for easy querying

</details>

### D7-0055: Disaster declaration authority (REWRITE)

Why: throwaways: fail over for every brief outage, or let the vendor decide.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** A major outage hits the primary data center. The recovery site is ready, the steps are documented, and the teams are trained, but managers argue for two hours about whether to fail over. What was MOST likely missing from the disaster recovery plan?

- **A. Who can declare a disaster, and on what criteria**
- B. How to reach the recovery team after a disaster  
  _A contact list matters, but the people were already there. They could not agree on a decision._
- C. Which systems to recover first, and in what order  
  _The recovery order matters once the failover starts. Here nobody had the authority to start it._
- D. How long each of the recovery steps should take  
  _Step times help with planning, but they do not say who makes the decision._

Explanation: A plan names the person who can declare a disaster, a deputy, and the criteria to use, such as an outage expected to last longer than the business can accept. With that settled in advance, the decision takes minutes, and nobody has to negotiate it during the outage.

<details><summary>Before</summary>

A major outage hits the primary data center, and teams argue for two hours about whether to fail over. What should the disaster recovery plan have specified?

- **A. Who has authority to declare a disaster**
- B. That failover should happen automatically for every outage, however brief
- C. That the most senior engineer on shift must personally make every recovery decision
- D. That the recovery site vendor decides whether the organization should fail over

</details>

### D7-0056: Parallel testing (LIGHT FIX)

Why: debatable: sources differ on whether a parallel test handles real transactions.

**After.** A bank wants to show that its recovery site can carry the workload, without taking the primary site offline. Which test type fits?

- A. A tabletop walk-through  
  _A tabletop is a discussion of the plan. No systems run at the recovery site._
- **B. A parallel test run**
- C. A full-interruption test  
  _A full interruption takes the primary site offline, which the bank wants to avoid._
- D. A checklist review  
  _A checklist review confirms what the plan says. It does not run any systems._

Explanation: In a parallel test, the recovery site comes up and runs the workload while production carries on as usual. The bank can compare the results of the two sites. It does not prove that the final switch from one site to the other works, which takes a full-interruption test.

<details><summary>Before</summary>

A bank wants to prove that its recovery site can process real transactions, without taking the primary site offline. Which test type fits?

- A. A tabletop walk-through of the plan with the recovery team in a conference room
- **B. A parallel test**
- C. A full-interruption test that shuts down the primary data center
- D. A checklist review of the plan's contact lists and procedures

</details>

### D7-0059: Cloud forensic acquisition (LIGHT FIX)

Why: incomplete: isolating the machine is often the first step, so the question has to say that it is done.

**After.** A cloud virtual machine shows signs of compromise, and the responder has already isolated it from the network. The operations team wants to terminate it and launch a clean one. What should the responder do FIRST?

- **A. Capture memory and snapshot the disk before termination**
- B. Terminate it now, and rely on the cloud audit logs  
  _Audit logs show calls to the cloud provider, not what ran inside the machine. Terminating it destroys that evidence._
- C. Reboot it to clear the malware, then copy the disk  
  _A reboot erases what was running in memory, and it changes files on the disk._
- D. Snapshot the disk, then terminate it and start clean  
  _The snapshot saves the disk, but whatever was running in memory is lost._

Explanation: Terminating a cloud machine usually destroys its memory and often its disk. Malware may exist only in memory, so both are captured while the machine still runs. It is already isolated, so taking the time to do this adds little risk. Then the team can terminate it and launch a clean one.

<details><summary>Before</summary>

A cloud virtual machine shows signs of compromise, and the operations team wants to terminate it and launch a clean one. What should the responder do FIRST?

- **A. Snapshot the disk and capture memory before termination**
- B. Terminate the instance at once to stop the attacker and then review billing logs
- C. Reboot the instance to clear the attacker's processes before collecting anything
- D. Detach the network interface, then terminate the instance

</details>

### D7-0070: Incident triage (REWRITE)

Why: throwaways: arrival order, ease of fixing, or who reported it.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Two incidents are reported at about the same time: a defaced public web page that reporters are asking about, and ransomware moving across the file servers. One team is available. Which should it handle first, and why?

- A. The web page, because the public can see it  
  _Public attention is one kind of impact, but the page is a small, stable problem. The ransomware is destroying more data each minute._
- B. The web page, because it is quicker to fix  
  _Fixing the easy one first gives the ransomware more time to encrypt files._
- C. The ransomware, because it is harder to fix  
  _The order depends on impact and urgency. How hard the fix is does not decide it._
- **D. The ransomware, because the damage is growing**

Explanation: Triage ranks incidents by impact and urgency. Ransomware that is still moving gets worse with each minute, so containing it comes first. The web page matters too, and the communications team can answer the reporters while the technical team works.

<details><summary>Before</summary>

Two incidents are reported at the same time: a defaced internal wiki page and ransomware spreading on file servers. How should the team decide which to handle first?

- A. Handle them in the order the reports arrived
- B. Handle the one that is easier to fix first
- C. Handle the one reported by the most senior manager first
- **D. Handle the one with the greater impact and urgency**

</details>

### D7-0074: Security guards (LIGHT FIX)

Why: debatable: many sources call guards the stronger deterrent, which is wrong answer C.

**After.** What advantage do security guards have over automated physical controls such as cameras and locks?

- A. They keep a continuous record of everyone who enters  
  _Continuous recording is a camera's strength. Guards bring judgment._
- B. They are harder to bypass than electronic locks  
  _Guards can be distracted or deceived. Their advantage is judgment, not being unbeatable._
- C. They perform the same way throughout a long shift  
  _Consistency is a strength of automated controls. Guards get tired and distracted._
- **D. They can use judgment to respond to unexpected situations**

Explanation: Guards can assess unusual situations, make decisions, and respond in ways fixed systems cannot. Their main drawbacks are cost and susceptibility to error or manipulation.

<details><summary>Before</summary>

What advantage do security guards have over automated physical controls such as cameras and locks?

- A. They keep a continuous record of everyone who enters
- B. They are harder to bypass than electronic locks
- C. They deter intruders more than visible cameras do
- **D. They can use judgment to respond to unexpected situations**

</details>

### D7-0093: Tuning IPS before blocking (REWRITE)

Why: throwaways: remove the IPS, or let users find the false positives.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: C is a reasonable practice, but lab sample traffic may not reveal false positives on real payroll traffic; the question also does not say how long the alert-only period lasts, which matters for the 'long gaps' constraint.

**After.** A new inline IPS blocked payroll traffic and caused an outage. The vendor releases new rules each week. The company wants to avoid another outage without leaving long gaps in protection. What is the BEST way to handle new rules?

- A. Turn on blocking at once for rules the vendor rates as high confidence  
  _The vendor's rating comes from other networks. A rule can still match this company's payroll traffic._
- B. Test new rules in a lab with sample traffic, then turn on blocking  
  _A lab test helps, but sample traffic often leaves out in-house applications such as payroll._
- **C. Run new rules in alert mode on live traffic, tune, then turn on blocking**
- D. Run new rules in alert mode, and turn on blocking after an attack is seen  
  _This waits for an attack before it protects anything, which leaves the gap the company wants to avoid._

Explanation: Alert mode on live traffic shows what a rule would have blocked, without blocking it. The team fixes false positives and then turns on blocking for the rules that proved accurate. A short, fixed trial period keeps the gap small. A rule for a flaw under active attack may go to blocking sooner, with a quick way to undo it.

<details><summary>Before</summary>

A newly deployed inline IPS blocked legitimate payroll traffic, causing a costly outage. What is the BEST way to deploy IPS rules going forward?

- A. Remove the IPS permanently and rely on the network firewall alone
- B. Enable every rule in blocking mode and fix any false positives when users complain
- **C. Run new rules in detect-only mode, tune them, then enable blocking selectively**
- D. Place the IPS out of band so that it can never affect production traffic

</details>

### D7-0104: Verifying patch installation (LIGHT FIX)

Why: debatable: nothing rules out an outdated scanner signature.

Reader note: The answer assumes the patch needs a reboot, which is implied only by the 60-day uptime; B is directly ruled out by the stem's 'current signatures' and D by the change record.

**After.** A critical patch was installed on a server last week, and the change record confirms that it was the correct server. A scan run yesterday, with current signatures, still reports the flaw. The server has been running without interruption for 60 days. What is the MOST likely cause?

- A. The server's firewall is blocking the scanner  
  _A blocked scanner usually reports nothing at all, not a specific unpatched flaw._
- **B. The server has not been rebooted to complete the patch**
- C. The patch was installed on a different server  
  _The change record confirms the correct server was patched._
- D. The scan used an outdated vulnerability signature set  
  _The scan used current signatures. Old signatures also tend to miss new flaws, not report fixed ones._

Explanation: Many patches replace files on disk, but the old code stays in memory until the service or the server restarts. Sixty days without a restart means that the vulnerable version is probably still running. Checking a patch includes confirming the restart and scanning again.

<details><summary>Before</summary>

A critical patch was installed on this server last week, and the change record confirms it was the correct server. A scan run yesterday still reports the flaw. What is the MOST likely cause?

- A. The server's firewall is blocking the scanner
- **B. The server has not been rebooted to complete the patch**
- C. The patch was installed on a different server
- D. The scan used an outdated vulnerability signature set

</details>

### D7-0107: Means, opportunity, and motive (REWRITE)

Why: throwaways: media, metadata, and mitigation are only words that start with M.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 0 of 3.

**After.** Files were deleted from a server. Investigators learn that one suspect was refused a promotion the week before. When they weigh means, opportunity, and motive, what does this fact support?

- **A. Motive, the reason to act**
- B. Means, the ability to act  
  _Means would be the skill or access needed, such as an administrator password._
- C. Opportunity, the chance to act  
  _Opportunity would be the chance to do it, such as being logged in when the files were deleted._
- D. Proof, the evidence of the act  
  _A grievance suggests a reason. It does not show that this person deleted the files._

Explanation: Motive is why someone would act, means is whether they could, and opportunity is whether they had the chance. Looking at all three helps investigators narrow a list of suspects. It does not prove who did it. That takes evidence such as logs and forensic findings.

<details><summary>Before</summary>

When building a case against a suspected insider, investigators often examine means, opportunity, and what else?

- **A. Motive**
- B. Media
- C. Metadata
- D. Mitigation

</details>

### D7-0113: Reusing media across classification levels (LIGHT FIX)

Why: imprecise: many programs require destruction, and the explanation refers to a quick format that is not in the question.

Reader note: Under actual US DoD/NSA rules, media that held Secret data often cannot be downgraded to Unclassified by purging and must be destroyed (especially SSDs), so 'reuse after an approved purge' is debatable outside generic NIST 800-88 guidance.

**After.** A drive from a system processing Secret data is needed in an Unclassified lab. What is the correct handling?

- A. Overwrite it once with zeros, then reuse it in the lab  
  _A single overwrite protects against simple recovery tools. It is not approved for moving media from Secret to Unclassified._
- B. Encrypt the drive and then move it into the lab  
  _Encryption does not remove the Secret data already on the drive._
- **C. Reuse it after an approved purge, or else destroy it**
- D. Reuse it after a supervisor signs off on the transfer  
  _A signature does not remove classified data._

Explanation: Moving media to a lower classification takes a method that the classification rules approve for that type of media, with a record that it was done. Many programs do not accept a purge for Secret media, especially for solid-state drives, and require physical destruction. If in doubt, destroy the drive and use a new one in the lab.

<details><summary>Before</summary>

A drive from a system processing Secret data is needed in an Unclassified lab. What is the correct handling?

- A. Overwrite it once with zeros, then reuse it in the lab
- B. Encrypt the drive and then move it into the lab
- **C. Only reuse it after an approved purge, or destroy it**
- D. Reuse it after a supervisor signs off on the transfer

</details>

### D7-0118: Recovery sequencing (REWRITE)

Why: throwaways: most users first, largest first, or whenever each team is ready.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** After a data center loss, teams restore the order system first, because the business impact analysis ranks it highest. It does not start, because authentication and DNS are still down. What should the disaster recovery plan have specified?

- A. A shorter recovery time objective for the order system  
  _A shorter target does not help. The system cannot start without the services it needs._
- B. A second recovery team to work on the other systems  
  _More people help, but without an order they would not know that authentication and DNS come first._
- C. A recovery order that follows the business ranking  
  _The teams did follow the business ranking. It does not show what each system needs in order to start._
- **D. A recovery order that follows technical dependencies**

Explanation: Most applications need core services such as networking, DNS, and authentication, so those come back first even though no customer asks for them. After that, the business ranking decides which applications follow. A plan should map these dependencies, and a recovery test should confirm that the map is right.

<details><summary>Before</summary>

After a data center loss, teams begin restoring business applications first, but none work because authentication and DNS are still down. What should the DR plan have specified?

- A. Restoring the systems with the most users first
- B. Letting each team restore its systems whenever it is ready
- C. Restoring the largest systems first, since they take longest
- **D. A recovery order based on dependencies, starting with core services**

</details>

## The other 3

### D7-0060: Standard changes (REWRITE)

Why: throwaways: keep no records, or hold fewer CAB meetings to clear a backlog.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** The change advisory board (CAB) is three weeks behind. A third of its queue is monthly certificate renewals, which follow the same tested steps each time and have not failed in two years. What is the BEST improvement?

- A. Let one CAB member approve the renewals by email between meetings  
  _This is quicker, but a person still has to approve work whose risk is already known._
- **B. Make renewals a pre-approved standard change, and record each one**
- C. Submit each month's renewals to the CAB as a single combined change  
  _The CAB gets fewer requests, but it still reviews the same routine work each month._
- D. Handle the renewals as emergency changes, and review them afterward  
  _The emergency process is for urgent fixes. Using it for planned work weakens it and adds reviews afterward._

Explanation: A low-risk change that follows a tested procedure can be approved once, as a standard change. Teams then do it without waiting, and each renewal is still recorded. The CAB gets time for changes that need judgment. If a renewal ever fails, the approval for that type of change is reviewed.

<details><summary>Before</summary>

The change advisory board is backlogged, partly because teams must submit routine monthly certificate renewals for full review. What is the BEST improvement?

- A. Stop requiring change records for certificate renewals and let teams proceed freely
- **B. Classify them as pre-approved standard changes with a tested procedure**
- C. Add more members to the CAB so it can review more changes in each meeting
- D. Hold CAB meetings only once a quarter to reduce the administrative overhead

</details>

### D7-0086: Enforcing change control through pipelines (REWRITE)

Why: throwaways: tickets after the fact, a monthly meeting, or no access for developers at all.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: B adds separation of duties and is partly defensible, but it does not itself enforce the approved record.

**After.** Developers deploy to production through a shared pipeline. Several outages came from changes that nobody had reviewed, although the rules call for an approved change record. What is the BEST control?

- A. Have the pipeline email the CAB when a change has no approved record  
  _The email reports the change, but by then it is already in production._
- B. Have the developers confirm each quarter that they know the rules  
  _The developers probably know the rules. A reminder still depends on people following them under pressure._
- C. Have the operations team run the deployments for the developers  
  _This changes who deploys. Operations could still deploy a change that nobody reviewed._
- **D. Have the pipeline stop a deployment that has no approved record**

Explanation: A check inside the pipeline applies the rule to each deployment, so a change without an approved record does not reach production. It is also quick, because nobody has to look the record up by hand. Urgent fixes need a path as well, usually an emergency approval that the pipeline accepts and that is reviewed afterward.

<details><summary>Before</summary>

Developers can deploy straight to production without a change ticket, and several outages were traced to unreviewed changes. What is the BEST control?

- A. Ask developers to open change tickets after each deployment is finished
- B. Hold a monthly meeting to discuss the changes that caused problems
- C. Remove all developers' access to every environment, including their development ones
- **D. Require an approved change record before the pipeline deploys to production**

</details>

### D7-0094: Local admin rights and third-party patching (REWRITE)

Why: throwaways: weekly emails to users, or block software that the business needs.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: B is a plausible partial fix, but it leaves local admin rights and unknown software in place, so C is still best.

**After.** Users have local administrator rights and install their own software. The patch team cannot keep it up to date, because nobody knows what is installed. Many of the applications are needed for work. What is the BEST long-term fix?

- A. Keep the rights, and add an agent that patches common applications  
  _The agent helps with common applications, but users can still install others that it does not know about._
- B. Remove the rights, and have the help desk install software by hand  
  _Removing the rights is sound, but software installed by hand still has to be tracked and patched by hand._
- C. Keep the rights, and block installers that are not on an approved list  
  _Local administrators can often get around such a block, and the approved applications would still need patching._
- **D. Remove the rights, and offer approved software from a central catalog**

Explanation: Without administrator rights, users cannot add software that nobody knows about, and malware they run has less power. A central catalog gives them the applications they need, keeps an inventory, and sends out updates. The company also needs a quick way to request something new, or people will look for workarounds.

<details><summary>Before</summary>

Users have local administrator rights and install their own software, so the patch team cannot keep third-party applications up to date. What is the BEST long-term fix?

- A. Scan user laptops weekly and email users the list of outdated applications
- B. Allow users to keep installing software but ask them to enable auto-update
- C. Block all third-party applications, including those the business relies on
- **D. Remove local admin rights and deploy approved software centrally**

</details>
