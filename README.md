# PhishGuard
A Chrome extension that uses Claude to flag phishing in Gmail and get people to pause before they click.

## The Problem
Phishing emails are a widespread issue for people, universities, and companies. Phishing uses social engineering tactics that influence people through human psychology, which bypasses technical controls and allows attackers to easily manipulate their targets into giving out their sensitive information, clicking links, and installing malware. 

## The Solution
PhishGuard is a tool that directly scans emails for common phishing red flags and displays a trust score, in the form of a Google Chrome browser extension. It uses technical checks and Claude API to check for inconsistencies and common social engineering indicators and language. Hackers attempt to use panic, trust, or excitement to make their targets act without thinking. PhishGuard combats this by interrupting this loop and reminding the user to think before they click or act. The extension places a button above the email and a pop up when hovering over a link to scan the email through PhishGuard. The scan runs checks on the sender, links, and email contents to output a trust score with a justification and red flags.

Claude identifies the red flags, and PhishGuard's own code calculates the trust score. The prompt sent to Claude specifies set flags ("urgency language", "requests credentials", "requests sensitive info", "authority manipulation", "threat of loss", "artificial deadline", "fear induction", "sender mismatch", "unexpected attachment", "unusual request"). Claude decides which flags apply to the email and passes it to the code in a JSON format. The "link mismatch" flag specifically is checked through the code by comparing the actual link to the displayed link. If a mismatch is detected, this flag is also added to the list. Each flag has a set amount of points that are deducted based on the flags that apply to the email. 

## Demonstration
The screenshots below will demonstrate how the extension works:

#### Figure 1: When opening any email, PhishGuard shows a "Scan With PhishGuard" button, and a pop up on hover. Both buttons start a scan.
<img width="2854" height="1448" alt="image" src="https://github.com/user-attachments/assets/5f72147a-415d-4337-9bf8-40b1de81157d" />

#### Figure 2: A legitimate email shows a green banner with a high score and "Nothing stood out to us. Were you expecting this email?."
<img width="2352" height="1128" alt="image" src="https://github.com/user-attachments/assets/3df1fc62-d7c9-4147-9cb9-d5d7b62cc496" />

#### Figure 3: A phishing email shows a red banner, low scores, red flags, and a justification. It reminds the user to take a breath and wait 10 minutes to break the panic loop (Test email was a phishing sample I sent to myself)
<img width="1998" height="698" alt="image" src="https://github.com/user-attachments/assets/96d659c2-2165-4745-9537-cdc6058f1b61" />

#### Figure 4: An email that is suspicious gets an intermediate score with a yellow banner and flags to pay attention to
<img width="2246" height="1266" alt="image" src="https://github.com/user-attachments/assets/0e211971-afd6-4fcd-8eb6-839c4ec8de52" />


## Limitations and Future Improvements
One major limitation is privacy. Some emails may contain sensitive information about the user, and sending that information to Claude can violate this. Currently, the extension is being tested on non-sensitive emails, and regex is being used to filter out common information, such as addresses, phone numbers, card details, and SSNs. In addition, instead of automatically scanning every email, the user is able to decide which emails they want to scan, and the popup reminds the user not to scan the email if it contains private information. The extension also does not store any email information. I am looking into more ways to protect user privacy before it is launched to the public. 

The next step for this extension is adding a sidebar with a points breakdown, information about links and attachments, and recommendations on how to proceed with the email. In addition, I would like to add sender and domain intelligence. For example, when a user gets an email from a known malicious sender or domain, the email automatically scores low points. On the other hand, if the email is from an established and trusted company, it gains points. I would also like to make this work for other email providers, and add a personal safe senders list.

## Setup
1. Download this repo and unzip it.
2. Go to `chrome://extensions`, turn on Developer mode, click **Load unpacked**, and select the folder.
3. On the PhishGuard card, click **service worker** and run this with your own Claude API key:
   `chrome.storage.local.set({ apiKey: "YOUR_KEY" })`
4. Refresh Gmail and open an email.
