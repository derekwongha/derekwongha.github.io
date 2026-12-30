export const quoteMetrics = [
  ['11–15 sec', 'from her message reaching the system to the alert going out, over seven runs in testing'],
  ['3 of 3', 'new messages read correctly, with the right answers written down first. Too few to call an accuracy score'],
  ['0', 'prices set by AI. They come from the owner\'s price list, or from the owner'],
  ['1 tap', 'to send, after he has read exactly what she will receive'],
]

// [what happens, how it is handled, who does it]
export const quoteJourney = [
  ['She asks in her own words', '"How much to change 2 toilet bowls? Also change 1 mirror and fix kitchen tap." AI turns this into a list: what, how many, and what she wants done. Anything she didn\'t say is marked unknown.', 'AI'],
  ['The list is checked', 'Code checks that the words AI picked out are really in her message, then looks for the exact job on the price list. If there is no exact match, the price stays blank.', 'Code'],
  ['He gets an alert on his phone', 'He opens a private page with one card for each item. His usual prices are already there, and he fills in the rest.', 'Owner'],
  ['He misses one', 'The page won\'t go on until every item has an answer: a price, free, see it first, or not doing.', 'Code'],
  ['She adds another job while he\'s pricing', 'The old quote isn\'t sent. Her new job is added, and the prices he typed are kept.', 'Code'],
  ['He reads the message and sends it', 'What he approves is exactly what she receives on WhatsApp.', 'Owner'],
  ['She replies "OK"', 'The quote is marked as agreed. He gets the total and a reminder to contact her to fix a date.', 'Code'],
]

export const quoteFindings = [
  {
    title: '1. "Fix" doesn\'t always mean repair',
    text: 'In Singapore, "can fix my tap?" could mean repair it, replace it or install a new one, and the prices are very different. AI could easily have guessed. Now it leaves "fix" as it is, and the owner must choose before he can send.',
  },
  {
    title: '2. AI gave an answer that made no sense',
    text: 'When something was "spoil", AI once listed "spoil" as the job to be done. Now it can only choose from a fixed list of actions, including "unknown". What is wrong and what she wants done are kept apart.',
  },
  {
    title: '3. "Can come on Saturday?" got no reply',
    text: 'The quote answered her prices but ignored her question. As a customer, I would have been annoyed. I added a box where the owner can write back in his own words. AI doesn\'t answer for him.',
  },
]

export const quoteTested = [
  'The whole journey on a real phone, from her WhatsApp message to "she agreed"',
  'An item with no answer stops the quote',
  'A new message while he\'s pricing stops the send, and his prices are kept',
  '"3-4 lights" is quoted both ways, so she doesn\'t have to answer another question',
  'A price she mentions is shown to the owner, and never treated as his price',
  'The same message arriving twice is ignored',
  'A change after approval becomes a new version, with approved prices kept',
  'The private link doesn\'t open another customer\'s quote',
  'An alert to the owner when a workflow fails',
]

export const quoteLimits = [
  'A demo with an invented business and made-up customers. No real business has used it.',
  'It runs on my laptop, with a WhatsApp test number that can only send to my own phone.',
  'AI has been tried on only a few messages, so I can\'t say how accurate it is. The owner always sees her original words next to the list.',
  'If she bargains, the owner is told the price she mentioned, but he has to change the prices himself. A discount button would be my next step.',
  'If WhatsApp refuses a quote or doesn\'t answer, the page tells him. I tested that with stand-in replies, not a real failure.',
  'She doesn\'t get an instant first reply. She hears back when the owner sends the quote.',
  'Photos and voice messages aren\'t read. The owner is told to look in WhatsApp.',
  'After she agrees, any new message starts a separate quote.',
  'The owner\'s page uses a private link that expires, not a login. Records are in one Google Sheet. A real business would need more than that.',
]
