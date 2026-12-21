export const enquiryMetrics = [
  ['~4 s', 'from form submission to WhatsApp reply accepted (measured)'],
  ['5 in 18 s', 'enquiries at once: five runs, none missed, none twice'],
  ['6', 'problems found by breaking it on purpose, each fixed and re-tested'],
  ['9 / 9', 'planned tests passed, plus every error handler'],
]

export const enquiryStack = [
  ['Automation', 'Make (instant webhook trigger, filters, error handlers: Resume and Skip)'],
  ['Data and capture', 'Google Forms · Google Sheets as the owner\'s record · Google Apps Script (form trigger and watchdog)'],
  ['Messages', 'Gmail for customer and owner emails · WhatsApp through the 360dialog sandbox API'],
]

export const enquiryBreaks = [
  {
    title: '1. Replies could take up to 15 minutes',
    found: 'The first version checked the Sheet for new rows every 15 minutes. A customer could wait that long for any reply, and the checks alone would have used about 2,880 of the Free plan\'s 1,000 monthly credits.',
    fix: 'An Apps Script form trigger sends each new enquiry to a Make webhook, so the scenario starts the moment the form is sent. The webhook address is kept in script settings, not in the code.',
    proof: 'Measured: about 4 seconds from submit to WhatsApp accepted; about 6 seconds for the whole run.',
    image: '02-make-scenario.png',
    caption: 'The finished scenario: email first, WhatsApp only if a number was given, every outcome written back to the Sheet, and error handlers on the steps that can fail.',
    alt: 'Make scenario canvas showing a webhook trigger, email modules, Google Sheets update modules, WhatsApp HTTP modules and Resume and Skip error handlers',
  },
  {
    title: '2. At most 4 enquiries an hour',
    found: 'The polling version read one row per check, so a busy evening would have queued for hours.',
    fix: 'With the instant trigger, every enquiry starts its own run.',
    proof: 'Five enquiries sent within 18 seconds with the scenario live: five runs, ten emails, three WhatsApp messages, no duplicates.',
    image: '03-five-at-once.png',
    caption: 'Make\'s run history, 20 Dec 2026: five instant runs between 22:05:56 and 22:06:14, all successful.',
    alt: 'Make run history with five successful instant runs within 18 seconds',
  },
  {
    title: '3. A name with quotes stopped the WhatsApp message',
    found: 'A customer named Mei "May" Ling broke the WhatsApp request: the quotes made the message body invalid. Both emails went out, but no WhatsApp, and the Sheet looked like a normal email-only enquiry.',
    fix: 'The script now sends a second copy of the name with quotes made safe, used only in the WhatsApp messages.',
    proof: 'Same name re-submitted: row 8 (before) shows email only; row 9 (after) shows WhatsApp and email.',
    image: '04-quotes-before-after.png',
    caption: 'Before and after with the same name. Phone numbers are masked.',
    alt: 'Two Google Sheet rows for Mei May Ling, the first with auto-reply Sent (email), the second with Sent (WhatsApp + email)',
  },
  {
    title: '4. What if the WhatsApp message fails?',
    found: 'In Make, an instant-trigger scenario is switched off at its first unhandled error, which would stop every later enquiry.',
    fix: 'Error handlers on each step that can fail. If WhatsApp fails, the run continues, the email still counts, and the Sheet records "Sent (email), WhatsApp failed" so the owner can see it.',
    proof: 'Tested by breaking the WhatsApp address on purpose and restoring it: the run ended without error and the failure was recorded. The handlers on the owner alerts and the backup message were tested the same way.',
    image: '01-owner-record.png',
    caption: 'The owner\'s record after filming: one enquiry answered by WhatsApp and email, one where WhatsApp failed. Both still wait for a personal reply.',
    alt: 'Google Sheet with two enquiries, auto-reply Sent (WhatsApp + email) and Sent (email), WhatsApp failed, owner follow-up Waiting',
  },
  {
    title: '5. What if Make itself stops?',
    found: 'An error handler cannot help if the automation never starts, for example when it has been switched off. Customers would hear nothing, and nobody would know.',
    fix: 'A watchdog in Google, separate from Make, checks the Sheet every 10 minutes. Any enquiry over 30 minutes old with no automatic reply is emailed to the owner once.',
    proof: 'Make switched off, enquiry sent at 21:06: the owner was emailed at 21:44, after 38 minutes.',
    image: '05-watchdog-email.png',
    caption: 'The watchdog email, 20 Dec 2026. The phone number is masked.',
    alt: 'Email titled ACTION NEEDED: 1 enquiry with no automatic reply, listing Kumar waiting 38 minutes',
  },
  {
    title: '6. Date sorting read 05/12 as 12 May',
    found: 'My AI assistant suggested sorting the daily list by date. Make read the Singapore date format as month first, so a customer who had waited 15 days showed 222 days.',
    fix: 'Sorting removed. Form entries are already oldest first, and the wait is calculated from the date read as day/month/year.',
    proof: 'Caught because I chose test dates with a day from 1 to 12. Same customer after the fix: 15 days.',
    image: '06a-sorting-before.png',
    image2: '06b-sorting-after.png',
    caption: 'Daily list before (222 days) and after (15 days), test runs four minutes apart on 20 Dec 2026.',
    alt: 'Daily list email showing Farah waiting 222 days',
    alt2: 'Daily list email showing Farah waiting 15 days',
  },
]
