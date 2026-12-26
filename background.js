chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "ANALYZE_EMAIL") {
    analyzeEmail(message.data).then(sendResponse);
    return true;
  }
});

async function analyzeEmail(emailData) {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    return { error: "No API key found" };
  }

  const prompt = `Analyze this email for phishing and psychological manipulation tactics. Most emails are legitimate. Normal marketing, account setup, reminders and newsletters should return an empty flags list. Only use a flag if you can point to specific words in the email that clearly match its definition. Phishing often imitates these, so still flag them when the definitions clearly match.

Subject: ${emailData.subject}
Sender Name: ${emailData.senderName}
Sender: ${emailData.sender}
Body: ${emailData.body}

Return ONLY a JSON object in this exact format, no other text:
{
  "flags": [],
  "emotional_target": "",
  "manipulation_tactics": [],
  "explanation": ""
}

For "flags", use only these exact values (include all that apply):
"urgency language", "requests credentials", "requests sensitive info",
"authority manipulation", "threat of loss", "artificial deadline",
"fear induction", "sender mismatch", "unexpected attachment", "unusual request"

Use this definition of flags:
- "sender mismatch": the sender name claims a company or person that the email address does not fit
- "artificial deadline": pressures the reader to act quickly through this email to avoid a bad outcome. Not for ordinary due dates such as assignments, bills, appointments or events.
- "urgency language": uses urgency to try to provoke the recipient to act fast and without thinking, whether through panic or trust; Not for normal sales, assignments, or deadlines
- "requests credentials": attempts to have the recipient send sensitive account information; includes passwords, login codes, and sign in links, etc.Not for emails that only deliver a code or password reset the reader asked for.
- "requests sensitive info": requests the user to provide sensitive personal information; includes SSNs, card numbers, bank information, etc.
- "authority manipulation": sender presents themself as an authority figure to scare the recipient into performing an action
- "threat of loss": provokes the recipient to act based on the threat of losing something, such as account access. Not for ordinary account notices, such as storage being full or a trial ending, when the sender's address fits the company. If the address does not fit, still use this flag.
- "fear induction": provokes the recipient to act based on fear of a negative consequence occurring; Not for losing something, use threat of loss for that; Not for ordinary account notices, such as storage being full or a trial ending, when the sender's address fits the company. If the address does not fit, still use this flag.
- "unexpected attachment": the message pushes the reader to open an attached file without a clear reason for it. Not for ordinary receipts, shared notes or files the reader seems to have asked for.
- "unusual request": the sender asks the recipient to do something that a legitimate sender likely would not

For "emotional_target": one short phrase describing the emotional state this email tries to create. Return "none" if not applicable.
For "manipulation_tactics": list specific psychological techniques used. Return empty array if none.
For "explanation": 1-2 neutral factual sentences describing what this email tries to make the reader feel and do. Return "No manipulation tactics detected." if nothing suspicious.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();
    console.log("API response:", JSON.stringify(data));
    const text = data.content[0].text;
    const clean = text.replace(/```json\n?|\n?```/g, "").trim();
    const result = JSON.parse(clean);
    return { success: true, result };

  } catch (error) {
    return { error: error.message };
  }
}

async function getApiKey() {
  return new Promise((resolve) => {
    chrome.storage.local.get("apiKey", (data) => {
      resolve(data.apiKey || null);
    });
  });
}