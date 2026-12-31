// Facts here come from each product's own code. Check them again when the product changes.
export const caseStudies = [
  {
    slug: "leadscore",
    name: "LeadScore",
    published: "2026-12-31",
    updated: "2026-12-31",
    title: "LeadScore Case Study: Lead Scoring with Machine Learning",
    description:
      "How I built LeadScore, a lead scoring app for Indian small businesses: a logistic regression model written from scratch in TypeScript that explains itself.",
    heading: "LeadScore: lead scoring that tells a small business who to message today",
    summary:
      "LeadScore takes the enquiries a small business already keeps in Excel or Google Sheets and turns them into a short daily list, with the likeliest buyers first and a WhatsApp message ready to send. The ranking is a logistic regression model I wrote from scratch in TypeScript.",
    live: "https://leadscore.nuential.com",
    source: "https://github.com/siv3sh/LeadScore_India",
    facts: [
      ["Product", "Web app for small businesses in India"],
      ["Status", "Live, with a 30-day free trial"],
      ["Model", "Logistic regression, written from scratch"],
      ["Built with", "TypeScript, React, Hono, MongoDB, Razorpay, Vercel"],
    ],
    imageAlt:
      "LeadScore home page with a sample customer card: why to contact them now, a ready WhatsApp message, and WhatsApp and Call buttons",
    imageNote: "LeadScore's home page. The people shown are made up.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Many small businesses collect enquiries from walk-ins, referrals, Instagram and Google, then keep them in a spreadsheet. A spreadsheet doesn't say who to call first, and it doesn't remind anyone to call back.",
          "The goal was not another CRM to fill in. It was one list each morning that answers a single question: who should I message today?",
        ],
      },
      {
        title: "How it works",
        steps: [
          ["Add enquiries", "From Excel, CSV or a Google Sheet. Each phone number is kept once per business, so importing the same list again updates people instead of duplicating them."],
          ["Rank them", "The model scores each open enquiry using where it came from and when it arrived. It then adjusts for its age, past purchases and the customer's own words."],
          ["Work the list", "Today shows up to 20 people. Follow-ups that are due come first, then new people by rank."],
          ["Bring people back", "Tapping WhatsApp or Call books a follow-up two days later. After three tries with no reply, the person leaves the list."],
        ],
      },
      {
        title: "Decisions that shaped the model",
        points: [
          ["Leaving out data that looked too good", "Training on order count and order value scored about 0.9 AUC in backtests, but it was a trap. Those fields are filled in after someone buys, so a new enquiry has none of them. I left them out, because a high score on past data is no use if the model can't rank a new lead."],
          ["Working from the first day", "A new business has no past results to learn from. The ranking starts from a simple belief, that referrals and walk-ins buy more often, and the business's own results outweigh it as they come in. With fewer than 10 finished enquiries, it doesn't train a model at all."],
          ["Testing on enquiries it hasn't seen", "The model is checked with cross-validation, so each past enquiry is scored by a version that never saw it. If the result is barely better than shuffling the list, the ranking is treated as a rough guide."],
          ["Giving a reason for every name", "Each person comes with a short reason, such as “6 of 14 past referral enquiries bought”. The figures are counted from that business's own results, so the owner can judge them."],
          ["Reading how customers really write", "Phrases like “need it this week” or “just checking” move people up or down the list. These are fixed rules covering English, Hindi and Malayalam."],
        ],
      },
      {
        title: "Under the hood",
        paragraphs: [
          "The model has no machine learning library behind it. Training, cross-validation and AUC are written in TypeScript, in the same codebase as the rest of the app.",
          "The browser never talks to the database directly. Every request goes through an API that only reads the signed-in business's records, and both the API and its database are set up to run in Mumbai, close to the customers. Razorpay payment notices are accepted only after their signature is checked.",
        ],
      },
    ],
    cta: "Have data that should be telling you what to do next?",
  },
  {
    slug: "tally",
    name: "Tally",
    published: "2026-12-31",
    updated: "2026-12-31",
    title: "Tally Case Study: Bank SMS to Expense Tracker",
    description:
      "How I built Tally, an expense tracker that turns SMS alerts from seven Indian banks into one clean ledger, with no bank password and no double counting.",
    heading: "Tally: an expense tracker built from the bank SMS you already get",
    summary:
      "Tally turns the payment alerts Indian banks already send by SMS into one categorised spending ledger. It never asks for a bank password. The hard part was reading seven banks' message styles and storing every payment exactly once.",
    live: "https://tally.nuential.com",
    source: "https://github.com/siv3sh/Money_track",
    facts: [
      ["Product", "Personal expense tracker for India"],
      ["Status", "Live, with a free plan"],
      ["Banks", "HDFC, ICICI, SBI, Axis, Kotak, Federal, South Indian Bank"],
      ["Built with", "Python, FastAPI, LangGraph, PostgreSQL, React, Docker"],
    ],
    imageAlt:
      "Tally home page with a sample HDFC payment SMS on the left and the matching Swiggy entry in the ledger on the right",
    imageNote: "Tally's home page. The payments shown are examples.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "UPI makes it easy to pay many times a day and hard to remember where the money went. Banks already send an alert for each payment, but the alerts sit in an inbox, and every bank words them differently.",
          "Some finance apps ask for bank access to solve this. Tally works from the messages instead, so no bank password or UPI PIN is needed.",
        ],
      },
      {
        title: "How it works",
        steps: [
          ["Capture", "The phone forwards bank alerts to a private link, using Shortcuts on iPhone or MacroDroid on Android."],
          ["Read", "A parser pulls out the amount, whether money came in or went out, the account, the merchant and the bank."],
          ["Categorise", "Rules sort each payment, and Tally remembers the user's corrections for next time."],
          ["Fill the gaps", "Bank email alerts and statement files (PDF, Excel or CSV) add anything the SMS missed."],
        ],
        example: {
          label: "Example message (made up)",
          text: "ICICI Bank Acct XX123 debited for Rs 20.00 on 24-Dec-26; TEA STALL credited. UPI:634500000001.",
          rows: [
            ["Type", "Money out"],
            ["Amount", "₹20.00"],
            ["Merchant", "TEA STALL"],
            ["Bank", "ICICI Bank"],
            ["UPI reference", "634500000001"],
          ],
        },
      },
      {
        title: "Decisions that shaped the ledger",
        points: [
          ["Two ₹20 teas are two payments", "Matching on amount and shop alone dropped the second tea of the day. Tally now compares the bank's 12-digit reference first, so two equal payments are both kept."],
          ["One payment, three messages", "The same payment can arrive by SMS, by email and again in a statement. A shared reference marks them as one payment, so it is counted once."],
          ["Rules first, AI only if switched on", "Bank alerts follow patterns, so fixed rules read them quickly and give the same answer every time. An AI fallback exists for messages the rules can't read, but it is off by default and only ever accepts messages from supported banks."],
          ["Not every bank message is a payment", "One-time passwords, offers, card statements and credit limit alerts can all mention rupees. They are recognised and kept out of the spending total."],
          ["Unsure means ask", "Statement imports run through a five-step LangGraph pipeline: extract, map columns, categorise, validate and review. Rows it isn't confident about are held for the user to check."],
        ],
      },
      {
        title: "Under the hood",
        paragraphs: [
          "The backend is Python and FastAPI on PostgreSQL, packaged with Docker, with a React app on top. Automated tests cover each bank's message formats, repeated alerts, and alerts that arrive at the same moment.",
          "Financial data needs strict separation, so tests also check that one customer can never see another's records. The text of a message is stored only when it becomes a saved payment, and delivery logs never contain it.",
        ],
      },
    ],
    cta: "Need messy messages or documents turned into clean data?",
  },
];
