# PhishGuard
## The Problem
Phishing emails are a widespread issue for people, universities, and companies. Phishing uses social engineering tactics that influence people through human psychology, bypassing technical controls, allowing attackers to easily manipulate their targets into giving out their sensitive information, clicking links, and installing malware. 

## The Solution
PhishGuard is a tool that directly scans emails for common phishing red flags and displays a trust score, in the form of a Google Chrome browser extension. It uses technical checks and Claude API to check for inconsistencies and common social engineering indicators and language. Hackers attempt to use panic, trust, or excitement to make their targets act without thinking. PhishGuard combats this by interrupting this loop and reminding the user to think before they click or act. The extension places a button above the email and a pop up when hovering over a link to scan the email through PhishGuard. The scan runs checks on the sender, links, and email contents to output a trust score with a justification and red flags. Because when users start asking questions, it's over for the hackers.

## Demonstration
The screenshots below will demonstrate how the extension works:

#### Figure 1: When opening any email, PhishGuard shows a "Scan With PhishGuard" button, and a pop up on hover. Both buttons start a scan.
<img width="2358" height="1204" alt="image" src="https://github.com/user-attachments/assets/69a542a4-e063-4c25-976f-3a490063b561" />

#### Figure 2: A legitimate email shows a green banner with a high score and "Nothing suspicious detected."
<img width="2356" height="1110" alt="image" src="https://github.com/user-attachments/assets/8063040b-d2e3-4579-b7d3-4b0cb2fd0976" />

#### Figure 3: A phishing email shows a red banner, low scores, red flags, and a justification. It reminds the user to take a breath and wait 10 minutes to break the panic loop
<img width="2374" height="852" alt="image" src="https://github.com/user-attachments/assets/44197654-e6eb-4c9c-a001-968e00c34778" />

#### Figure 4: An email that is suspicious gets an intermediate score with a yellow banner and flags to pay attention to
<img width="2246" height="1266" alt="image" src="https://github.com/user-attachments/assets/0e211971-afd6-4fcd-8eb6-839c4ec8de52" />


## Limitations and Future Improvements
One major limitation is privacy. Some emails may contain sensitive information about the user, and sending that information to Claude can violate this. Currently, the extensions are being tested on non-sensitive emails, and regex is being used to filter out common information, such as addresses, phone numbers, card details, and SSNs. In addition, instead of automatically scanning every email, the user is able to decide which emails they want to scan, and the popup reminds the user not to scan the email if it contains private information. The extension also does not store any user information. I am looking into more ways to protect user privacy before it is launched to the public. 

The next step for this extension is adding a sidebar with a points breakdown, information about links and attachments, and recommendations on how to proceed with the email. In addition, I would like to add sender and domain intelligence. For example, when a user gets an email from a known malicious sender or domain, the email automatically scores low points. On the other hand, if the email is from an established and trusted company, it gains points. I would also like to make this work for other email providers

## AI Implications
I used AI extensively thoughout this project, specifically Claude and Claude API. I used the API to scan emails for signs of social engineering language, flags, and point justification.  
