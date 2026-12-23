# D2: before and after

The 21 changed questions. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.

## ASK RICK

None. Both readers matched every key, and no key looked wrong or debatable.

## 15 picked at random for review

For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?

### D2-0015: Asset ownership in cloud environments (REWRITE)

Why: throwaways: delete every unowned bucket today, or pool unknown data in one shared account.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A company's cloud account contains hundreds of storage buckets. Public access to them is already blocked. For half of the buckets, nobody knows who is responsible or what is inside. What should the security manager do FIRST?

- A. Label each bucket with a classification for its contents  
  _Wrong order: classification matters, but it is the owner's decision, and there is no owner yet._
- B. Set an expiry rule that deletes buckets nobody has used  
  _Wrong order: clean-up saves money and risk, but unused is not the same as unneeded, and no one has checked._
- **C. List what each bucket holds and name an owner for it**
- D. Limit access to the buckets to the security team for now  
  _Too blunt: public access is already blocked, and this could stop applications without settling who is accountable._

Explanation: Ownership establishes accountability. The company first has to know what exists, what it holds, and who answers for it. An owner can then decide classification, access, and retention. Labels chosen before that have nobody behind them. Expiry rules could delete records the business must keep, and cutting off access could stop applications that use the buckets.

<details><summary>Before</summary>

A company's cloud environment has hundreds of storage buckets, many with no identified owner and unknown contents. What should the security manager do FIRST?

- A. Delete every bucket that does not have an identified owner today
- B. Move all bucket data into one shared archive account
- **C. Inventory the buckets and assign an owner to each**
- D. Turn on access logging for every bucket to see usage

</details>

### D2-0023: Decommissioning leased storage (LIGHT FIX)

Why: unclear: the key does not say that the purge happens before the array is returned.

Reader note: Option C is close to a valid Clear method for some media, and the stem does not state the drive type.

**After.** A company is decommissioning a leased storage array that held regulated financial data, and the array will be returned to the leasing company. What is the BEST approach?

- A. Reformat the array's volumes before returning it  
  _Reformatting is not a recognized sanitization method and leaves the data recoverable._
- B. Return it as-is, since the lessor promises to wipe the drives  
  _A third party's promise does not transfer the organization's accountability, and it provides no verification._
- **C. Purge the drives before returning it, and certify the result**
- D. Overwrite each volume once with the array's own format tool  
  _A format or single overwrite is generally only a clear. Regulated data leaving the company's control needs purge plus a certificate._

Explanation: The media is leaving the organization's control, so it must be purged (for example by verified cryptographic erase) or the drives retained, with a documented certificate of sanitization.

<details><summary>Before</summary>

A company is decommissioning a leased storage array that held regulated financial data, and the array will be returned to the leasing company. What is the BEST approach?

- A. Reformat all of the array's volumes before returning it
- B. Return it as-is, since the lessor promises to wipe the drives
- **C. Purge the drives and get a certificate of sanitization**
- D. Overwrite each volume once with the array's own format tool

</details>

### D2-0048: Resolving ownership disputes (REWRITE)

Why: throwaways: let both units grant access as they like, or split the database in two.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** Sales and finance both claim to own a shared customer database, and they disagree about who may use it. Company policy says that each data set has one owner, but it does not say how to settle a dispute. Talks between the two have failed. What should the security manager do?

- **A. Ask an executive above both departments to name the owner**
- B. Name the department that uses the data most as the owner  
  _Wrong authority: usage is a sensible factor, but security advises on ownership and does not assign it._
- C. Propose a joint committee of both departments as the owner  
  _Breaks the policy: a committee can advise, but the policy calls for one accountable owner._
- D. Have the database administrator approve requests meanwhile  
  _Wrong role: an administrator keeps the data safe day to day, but does not decide who may use it._

Explanation: Each data set needs one accountable owner, and choosing between two departments is a business decision. It belongs with someone who has authority over both. The security manager can explain the risk and recommend an answer, but cannot impose one. A committee would blur accountability and break the one-owner rule. An administrator carries out access decisions and does not make them.

<details><summary>Before</summary>

Two business units both claim ownership of a shared customer database and disagree about who may access it. What should the security manager do?

- **A. Escalate so senior management names one accountable owner**
- B. Let each business unit grant access independently as it sees fit
- C. Have the security team decide access for both units
- D. Split the database into two separate copies

</details>

### D2-0055: Limits of degaussing (LIGHT FIX)

Why: the key is the only bare term.

**After.** On which type of media is degaussing ineffective as a sanitization method?

- A. Spinning hard drives  
  _Degaussing does work on magnetic hard drives, although it usually renders them unusable._
- B. Backup tape cartridges  
  _Magnetic tape can be degaussed._
- C. Legacy floppy disks  
  _Floppy disks are magnetic media._
- **D. Solid-state drives**

Explanation: Degaussing disrupts magnetic fields. Solid-state drives store data in flash memory cells, so degaussing does not erase them.

<details><summary>Before</summary>

On which type of media is degaussing ineffective as a sanitization method?

- A. Magnetic hard disk drives used in older servers
- B. Magnetic backup tapes stored in an off-site vault
- C. Floppy disks that were kept for legacy system recovery
- **D. Solid-state drives**

</details>

### D2-0061: Reusing data for new purposes (REWRITE)

Why: throwaway: start training right away because the company holds the recordings.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** Marketing wants to use recorded customer support calls to train an AI model. Each call opens with a notice that it is recorded for quality assurance. The AI vendor has passed a security review and signed a data processing agreement. What should happen FIRST?

- A. Remove callers' names and numbers from the recordings  
  _Wrong order: removing names lowers the risk, but voices can still identify people, and the use itself is not yet cleared._
- **B. Check whether this use fits with what callers were told**
- C. Agree on when the vendor will delete the recordings  
  _Wrong order: deletion terms are needed, but they come after deciding that the recordings may be used._
- D. Limit the training to recordings from the past year  
  _Wrong question: using less data is good practice, but recent callers were told the same thing._

Explanation: Personal data collected for one purpose cannot simply be used for another. Callers heard "quality assurance," so a privacy review must decide whether training a model is compatible, or whether new notice or consent is needed. The other steps reduce exposure and may well be required later. They matter only if the new use is allowed at all. The vendor's agreement does not settle that question.

<details><summary>Before</summary>

Marketing wants to use recordings of customer support calls to train a new AI model. The recordings were collected for quality assurance. What should happen FIRST?

- A. Start training right away, since the company already holds all of the recordings
- **B. Review whether the new use is compatible with the original purpose and notices**
- C. Anonymize the recordings first, then start training the model
- D. Ask the AI vendor to sign a data processing agreement before training

</details>

### D2-0063: Destroying optical media (LIGHT FIX)

Why: the explanation says that most DVDs are read-only, which is wrong for discs a company burned itself.

**After.** A company has hundreds of old DVDs containing confidential project files. Which method BEST destroys the data?

- A. Degaussing each disc with a high-strength degausser  
  _Optical discs are not magnetic, so degaussing has no effect._
- B. Overwriting the discs with random data using a disc burner  
  _Pressed or write-once discs cannot be overwritten, and overwriting hundreds of discs is impractical even where the media allows it._
- C. Cutting each disc in half with heavy-duty office shears  
  _Large pieces can still hold readable data. Optical media needs a rated shredder that leaves small particles._
- **D. Shredding the discs in a shredder rated for optical media**

Explanation: Discs that are written once cannot be overwritten, and optical discs are not magnetic, so degaussing has no effect. Physical destruction with an optical-media shredder is the reliable method.

<details><summary>Before</summary>

A company has hundreds of old DVDs containing confidential project files. Which method BEST destroys the data?

- A. Degaussing each disc with a high-strength degausser
- B. Overwriting the discs with random data using a disc burner
- C. Breaking each disc in half by hand
- **D. Shredding the discs in a shredder rated for optical media**

</details>

### D2-0068: Removing the need for unsafe workarounds (REWRITE)

Why: throwaway: email the files home and delete them later; also nearly the same scenario as D2-0036.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 1 of 3.

**After.** Nurses take photos of patient charts with their personal phones because the clinic's approved chart app takes minutes to load at the bedside. Policy forbids the photos, and every nurse completed training on the rule last month. What is the BEST response?

- **A. Have the app made faster, and then enforce the rule**
- B. Repeat the training, and have nurses sign the policy  
  _Wrong cause: training helps people who do not know the rule, but these nurses completed it last month._
- C. Ban personal phones from the areas that hold patients  
  _Half the problem: a ban may stop the photos, but the nurses would still lack a usable way to see charts._
- D. Allow the photos on phones that the clinic has enrolled  
  _Safer but still wrong: enrollment protects the phone, but copies of charts would build up outside the record._

Explanation: The nurses know the rule. They break it because the approved way is too slow for bedside care. Fixing the app removes the reason for the workaround, and enforcement then has a fair basis. More training repeats what they already know. A phone ban leaves them with a slow app and no alternative. Enrolled phones would be safer, but patient data would still pile up in photos outside the chart.

<details><summary>Before</summary>

Staff regularly email confidential documents to personal accounts so they can work from home. What is the BEST response?

- **A. Provide approved secure remote access and block personal forwarding**
- B. Block all personal email domains at the corporate mail gateway
- C. Require staff to delete the emails at home once they have finished
- D. Ask staff to password-protect the documents before emailing them home

</details>

### D2-0075: Choosing DRM for post-delivery control (REWRITE)

Why: throwaways: three tools that have no bearing on files already sent; also nearly the same scenario as D2-0025.

Picked from the options alone: Haiku 1 of 3, Gemini Flash 3 of 3.

**After.** A manufacturer emails price lists to 200 independent distributors, who save them on their own computers. The lists change every quarter, and distributors keep quoting from old copies. Which technology would BEST stop an old copy from being opened?

- A. DLP on the mail gateway that inspects each price list  
  _Wrong moment: DLP can stop a file from leaving, but these files are meant to leave._
- B. A CASB that controls who can download each price list  
  _Wrong moment: a CASB can control the download, but not the saved copy afterward._
- C. A file-sharing link that expires at the quarter's end  
  _Close, but not enough: the link stops new downloads, but copies already saved still open._
- **D. Digital rights management that sets a date on each file**

Explanation: The files sit on computers that the manufacturer does not control, so the protection has to travel with the file. Digital rights management does this: the file checks its usage rules when someone opens it, and it stops opening after the date set. DLP, a CASB, and an expiring link all act on the way to the distributor. None of them affects a copy that has already been saved.

<details><summary>Before</summary>

A company shares design documents with external manufacturers and needs to revoke access or set expiry dates after the files have been sent. Which technology BEST meets this need?

- A. Network DLP that blocks design files from leaving the corporate network
- B. A CASB that monitors which cloud applications employees are using
- C. Full-disk encryption on the laptops of the engineers who send the files
- **D. Digital rights management applied to the documents**

</details>

### D2-0087: Event-based retention (LIGHT FIX)

Why: the key is the only bare term.

**After.** A policy says customer records must be kept for seven years after the customer closes their account. What type of retention is this?

- A. Indefinite retention  
  _The period has a defined end._
- B. Fixed calendar retention  
  _Each record's end date depends on its own closure date._
- C. Legal hold retention  
  _A legal hold is triggered by litigation, not a standard policy._
- **D. Event-based retention**

Explanation: The retention period starts from an event, account closure, rather than from creation or a fixed calendar date.

<details><summary>Before</summary>

A policy says customer records must be kept for seven years after the customer closes their account. What type of retention is this?

- A. Indefinite retention with no end date for any customer records
- B. Fixed calendar retention that ends on the same date for all records
- C. Legal hold retention imposed because of pending litigation
- **D. Event-based retention**

</details>

### D2-0088: Sanitizing mobile devices (LIGHT FIX)

Why: unclear: the question does not say that the phones are encrypted.

**After.** Departing staff return company smartphones, which encrypt their storage by default. The phones will be reissued to new employees. How should they be sanitized?

- **A. Do a factory reset, which destroys the key, and verify it**
- B. Remove the user's accounts and apps through the MDM console  
  _Removing accounts and apps can leave data behind in storage._
- C. Overwrite the free storage space with a dedicated wiping app  
  _Wiping free space leaves the existing data in place._
- D. Re-enroll the phone in device management under the new user  
  _Re-enrollment changes management, not the previous user's data._

Explanation: These phones encrypt their storage. A factory reset destroys the encryption key, which is a cryptographic erase, and verifying it confirms that the data is gone.

<details><summary>Before</summary>

Company smartphones returned by departing staff will be reissued to new employees. How should they be sanitized?

- **A. A verified factory reset on an encrypted device, which destroys the key**
- B. Remove the user's accounts and apps through the MDM console
- C. Overwrite the free storage space with a dedicated wiping app
- D. Re-enroll the phone in device management under the new user

</details>

### D2-0089: Tokenization (LIGHT FIX)

Why: the explanation says that tokens always need a vault; some products work without one.

**After.** How does tokenization protect sensitive data such as card numbers?

- A. It encrypts the data with a key that is shared by every system in the company  
  _Tokenization does not rely on a shared encryption key across systems._
- **B. It swaps the data for a surrogate value, with the mapping kept in a vault**
- C. It hashes the data so that the original value can never be recovered  
  _Hashing is one-way. Tokenization keeps a secure mapping so authorized systems can retrieve the original._
- D. It masks all but the last four digits wherever the number is displayed  
  _Masking hides digits on display. The full number is still stored behind it._

Explanation: Tokenization swaps sensitive values for tokens that have no exploitable meaning. In the common design, the real values are kept in a tightly controlled vault. Some products can generate tokens without one.

<details><summary>Before</summary>

How does tokenization protect sensitive data such as card numbers?

- A. It encrypts the data with a key that is shared by every system in the company
- **B. It swaps the data for a surrogate value, with the mapping kept in a vault**
- C. It hashes the data so that the original value can never be recovered
- D. It masks all but the last four digits wherever the number is displayed

</details>

### D2-0094: Discovering unsupported software (REWRITE)

Why: throwaways: keep it because it is internal, or accept the risk indefinitely.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

Reader note: Option D includes isolation, a reasonable interim control, so it differs from B mainly by lacking a migration plan.

**After.** A scan finds that finance runs a reporting tool whose vendor ended support two years ago. Finance needs the tool for the monthly close, and moving to a supported product would take about four months. What should the security manager do?

- A. Remove the tool, and have finance use a spreadsheet meanwhile  
  _Trades one risk for another: removal ends the exposure, but it disrupts the close and creates untracked files._
- B. Isolate the tool, and have finance sign to accept the risk  
  _Half the answer: isolation is a good interim step, but a signature does not set an end date._
- **C. Agree on interim controls with finance, and plan a migration**
- D. Keep the tool as it is, and put a migration in the next budget  
  _Half the answer: the migration is needed, but the tool would stay exposed until then._

Explanation: Unsupported software gets no fixes, so it needs protection now and an end date. Interim controls, such as isolation and limited access, reduce the exposure for four months, and the migration removes it. Finance owns the process and has to agree on both. Signing to accept the risk leaves the tool in place with no end in sight. Untracked spreadsheets would bring new errors into the monthly close.

<details><summary>Before</summary>

Inventory scanning reveals that one department still runs a reporting tool whose vendor ended support two years ago. What should happen?

- A. Remove the tool and move the reports to a spreadsheet
- B. Keep it, since it is only used for internal reports
- **C. Assess the risk with the owner, add controls, and plan a migration**
- D. Isolate the tool and accept the risk indefinitely

</details>

### D2-0097: Returning failed drives under warranty (LIGHT FIX)

Why: unclear: the question does not say that the drive was not encrypted.

**After.** A failed disk from a database server holds sensitive data that was never encrypted. The vendor requires the drive to be returned to replace it under warranty. What is the BEST approach?

- A. Return it sealed, with a signed chain-of-custody form  
  _Custody tracking shows who held the drive, but the sensitive data still leaves the company._
- **B. Use a keep-your-drive option, or destroy it and forgo the warranty**
- C. Delete the database files with vendor tools before returning it  
  _A failed drive may not accept commands, and deletion leaves data recoverable._
- D. Return it under the vendor's NDA covering returned media  
  _An NDA is a promise. The data still leaves the company's control._

Explanation: A failed drive may still hold readable data. Keep-your-drive support contracts, or destroying the drive, keep sensitive data from leaving the company's control.

<details><summary>Before</summary>

A failed disk from a database server holds sensitive data. The vendor requires the drive to be returned to replace it under warranty. What is the BEST approach?

- A. Return it with a sealed chain-of-custody form
- **B. Use a keep-your-drive option, or destroy it and forgo the warranty**
- C. Delete the database files through the operating system before returning it
- D. Return it under the vendor's NDA covering returned media

</details>

### D2-0098: Point-to-point encryption (LIGHT FIX)

Why: the explanation leaves out that the terminal must not be able to decrypt.

Reader note: Allowlisting on the terminals would also stop much memory-scraping malware from running, so the item relies on 'protects card data at this point' to favor point-to-point encryption.

**After.** Memory-scraping malware on a retailer's point-of-sale terminals steals card numbers while they are being processed. Which control BEST protects card data at this point?

- A. Full-disk encryption on the point-of-sale terminals  
  _Disk encryption does not protect data in memory._
- B. TLS between the store and the payment processor  
  _TLS protects data in transit after it has already been in memory._
- **C. Point-to-point encryption starting in the card reader**
- D. Application allowlisting on the POS terminals  
  _Allowlisting makes malware harder to run, but if it gets past, the card data is still exposed in memory. Encrypting in the reader removes it._

Explanation: With point-to-point encryption, the card reader encrypts the data immediately, and the terminal has no key to decrypt it. The terminal's memory therefore holds no readable card numbers for the malware to steal.

<details><summary>Before</summary>

Memory-scraping malware on a retailer's point-of-sale terminals steals card numbers while they are being processed. Which control BEST protects card data at this point?

- A. Full-disk encryption on all of the point-of-sale terminals
- B. TLS between the store and the payment processor
- **C. Point-to-point encryption starting in the card reader**
- D. Application allowlisting on the POS terminals

</details>

### D2-0099: Tailoring must follow risk (REWRITE)

Why: throwaways: approve because tailoring is free, or approve half as a compromise.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** A project team wants to remove several controls from a system that processes highly sensitive data. The system follows a high baseline. The team's proposal shows the savings, but it does not show what the change would expose. The project sponsor supports it. What should the security manager do?

- A. Approve it if the sponsor signs to accept the added risk  
  _Wrong order: acceptance can be valid, but the risk has to be described before anyone accepts it._
- B. Approve it for one year, and then review the results  
  _Wrong order: reviews are useful, but the data would be exposed for a year before the question is asked._
- C. Approve the removals that save the most, and keep the rest  
  _Wrong basis: a partial change may be reasonable, but savings do not show which controls can go._
- **D. Send it back for a case based on the risk to the data**

Explanation: Tailoring a baseline is normal, but each change has to rest on risk, and cost is only one part of that. This proposal says nothing about what would be exposed, so nobody can judge it yet. A sponsor cannot meaningfully accept a risk that has not been described. A one-year trial or a partial approval still removes protection from highly sensitive data without knowing the effect.

<details><summary>Before</summary>

To save money, a project team proposes removing several high-baseline controls from a system that processes highly sensitive data, with no compensating controls. What should the security manager do?

- A. Approve the change, since tailoring allows organizations to adjust baselines freely
- B. Approve it, since the controls can be restored later
- C. Approve half of the removals as a compromise
- **D. Reject it, since tailoring must reflect risk, not just cost**

</details>

## The other 6

### D2-0020: Tuning DLP policies (REWRITE)

Why: throwaways: block on ten digits instead of nine, or block more patterns while staff are already stuck.

Picked from the options alone: Haiku 3 of 3, Gemini Flash 3 of 3.

**After.** DLP software on company laptops now blocks any file that contains a nine-digit number, to protect national ID numbers. In the first week, most of the blocked files held only part numbers, and work is delayed in every department. What should the security team do FIRST?

- A. Keep blocking, and exempt the departments that complain  
  _Too wide: exceptions suit a few special cases, but here every department is affected._
- B. Keep blocking, and train staff on what the rule covers  
  _Wrong problem: staff may understand the rule well, but it would still block their part numbers._
- C. Move the same blocking rule from laptops to the network  
  _Same flaw elsewhere: the network rule would match the same part numbers, and laptops would lose coverage._
- **D. Set the rule to alert only, and refine what it matches**

Explanation: The rule is matching the wrong files, so the rule needs work. Running it in alert-only mode lets business continue while the team studies real matches and adds context, such as nearby keywords or number checks. Blocking can return once false alarms are rare. Exemptions would remove protection from most of the company, and training cannot make a part number look different to the software.

<details><summary>Before</summary>

A company deploys endpoint DLP and immediately blocks all transfers of files containing nine-digit numbers. Help desk tickets surge because legitimate work is blocked. What should the security team do FIRST?

- A. Raise the match threshold so files need ten numbers to block
- B. Keep blocking and make every user request a separate exception
- C. Expand the rule to block additional number patterns
- **D. Switch to monitor mode and tune the rules before blocking**

</details>

### D2-0034: Collection limitation (REWRITE)

Why: throwaways: collect it because storage is cheap, or decide how to anonymize it later.

Picked from the options alone: Haiku 0 of 3, Gemini Flash 3 of 3.

**After.** A retailer's mobile app shows the nearest shop when a user asks for it. The app team now wants to record every user's precise location all day, with consent, because it may support new features later. What should the privacy lead advise?

- A. Record it daily with consent, and delete it after a year  
  _Not enough: consent and deletion are good practice, but the data still has no defined purpose._
- B. Record it all day, but leave out names and phone numbers  
  _Not enough: removing names helps, but a record of daily movements can still identify a person._
- **C. Record it while a user is searching, and at no other time**
- D. Record it as asked, but encrypt it on the phone and server  
  _Wrong control: encryption protects what is collected, but it does not reduce how much is collected._

Explanation: Collect only what a defined, current purpose requires. Finding a shop needs one location at one moment. "New features later" is not a defined purpose, so consent to it means little. Deleting the data after a year, removing names, and encrypting it lower the risk, but the app would still gather far more than it needs. A record of daily movements can also identify a person without a name.

<details><summary>Before</summary>

A mobile app team wants to collect users' precise location continuously "for future features." What should the privacy lead advise?

- A. Collect it now, since storage is inexpensive and it may help later
- B. Collect it with consent and keep it for at most a year
- **C. Collect only what current, stated purposes need**
- D. Collect it now and decide how to anonymize it later

</details>

### D2-0056: Full-disk encryption (LIGHT FIX)

Why: the key is the only bare term.

**After.** Where does full-disk encryption on a laptop protect data?

- **A. At rest on the laptop's drive**
- B. In transit over the network  
  _Network encryption such as TLS or a VPN protects data in transit._
- C. In use in the laptop's memory  
  _Once the user unlocks the laptop, data is decrypted for use._
- D. At rest in a cloud backup  
  _Files copied to a backup leave the encrypted drive, so the backup needs its own encryption._

Explanation: Full-disk encryption protects stored data when the device is powered off or hibernated, such as when a laptop is lost. While the laptop is running and unlocked, the volume is accessible and protection comes from other controls.

<details><summary>Before</summary>

Full-disk encryption on a laptop protects data in which state?

- **A. At rest**
- B. In transit across the corporate network
- C. In use while the user has the laptop unlocked
- D. In transit between the laptop and a cloud service

</details>

### D2-0058: Reclassification over time (REWRITE)

Why: throwaways: keep published specifications confidential for good, or go around the data owner.

Picked from the options alone: Haiku 2 of 3, Gemini Flash 3 of 3.

**After.** Product specifications were labeled Confidential before launch. The company has now announced the product and published the full specifications on its website. The internal files still carry the old label, and the yearly label review is eight months away. What should happen to the label?

- A. Keep it until the yearly review can confirm the change  
  _Too slow: reviews are useful, but a known change does not have to wait eight months._
- B. Have IT remove it, because the content is now public  
  _Wrong authority: IT can apply the new label, but the data owner has to decide on it._
- **C. Have the data owner lower it to match the impact today**
- D. Keep it on the internal files, and mark the web copy public  
  _Inconsistent: the internal files hold the same content, so the same label should apply to both._

Explanation: A label should reflect the harm that disclosure would cause now. The full specifications are already published, so that harm is gone, and strict handling only adds cost. The data owner makes the change, because classification is the owner's decision. The yearly review is there to catch labels that were missed. The same content should not carry two different labels.

<details><summary>Before</summary>

Product specifications were classified as confidential before launch. The product has now been announced, and the specifications are published on the company's website. What should happen to the classification?

- A. Keep them confidential permanently, since they were confidential when they were created
- B. Keep them confidential until the next annual review
- **C. Have the owner downgrade them, since disclosure would no longer cause harm**
- D. Mark them public without asking the data owner

</details>

### D2-0065: Tailoring control parameters (LIGHT FIX)

Why: the key is the only bare term.

**After.** An organization adopts a control baseline but raises the required password length from 12 to 16 characters to meet its own risk needs. What is this adjustment called?

- A. Control scoping  
  _Scoping removes controls that do not apply. This change keeps the control and adjusts its value._
- **B. Control tailoring**
- C. Control baselining  
  _Baselining sets the starting set of controls. The organization is adapting a baseline that already exists._
- D. Control inheritance  
  _Inheritance means relying on a control that another party operates, such as a cloud provider._

Explanation: Tailoring adjusts baseline controls, such as their parameters, to fit the organization's risk and environment.

<details><summary>Before</summary>

An organization adopts a control baseline but raises the required password length from 12 to 16 characters to meet its own risk needs. What is this adjustment called?

- A. Scoping, because it removes a control that does not apply to the environment
- **B. Tailoring**
- C. Baselining, because it creates a brand-new baseline from scratch
- D. Compensating, because it replaces a control that cannot be implemented

</details>

### D2-0081: Destroying paper records (LIGHT FIX)

Why: debatable: pulping is a recognized way to destroy paper; the fault is the lack of custody.

**After.** An office has boxes of old paper files containing customer account details. What is the BEST way to dispose of them?

- A. Lock them in a bin until the next office move  
  _Storing them delays disposal and leaves sensitive files sitting around._
- **B. Use cross-cut shredding or a secure shredding service**
- C. Send them to a general recycler with other office paper  
  _An ordinary recycler gives no secure custody and no proof of destruction, and the files stay readable until they are processed._
- D. Strip-cut shred them with the office shredder  
  _Strip-cut shreds can be reassembled. Cross-cut shredding or a secure service is the standard for customer data._

Explanation: Cross-cut shredding, or a vetted service that provides locked bins and proof of destruction, makes paper records unreadable.

<details><summary>Before</summary>

An office has boxes of old paper files containing customer account details. What is the BEST way to dispose of them?

- A. Lock them in a bin until the next office move
- **B. Use cross-cut shredding or a secure shredding service**
- C. Send them to a paper recycler that pulps the paper
- D. Strip-cut shred them with the office shredder

</details>
