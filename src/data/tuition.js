export const tuitionMetrics = [
  ['Seconds', 'from a parent\'s first WhatsApp message to a menu she can use'],
  ['~1 min', 'from her enquiry form to a booking link on WhatsApp'],
  ['8 places', 'per trial class, counted down as parents book'],
  ['10', 'automations built and live in the demo account'],
]

// [parent's step, what happens at the centre, who does it]
export const tuitionJourney = [
  ['She messages at night to ask about a class', 'A WhatsApp menu answers: book a trial, fees and timetable, or ask our staff. Her card appears on the centre\'s board.', 'System'],
  ['She asks something the menu can\'t answer', 'The question goes to staff. If nobody replies in time, they get an alert.', 'Person'],
  ['She fills in one short form', 'About a minute later she gets a link to book a class. Her card now shows her child\'s level.', 'System'],
  ['She picks a class and books it', 'She gets a confirmation. Her card moves to Trial booked.', 'System'],
  ['The day before class, and 2 hours before', 'A reminder goes out. If staff move the class, the reminders move with it.', 'System'],
  ['Her child comes for the trial', 'Staff mark who came. The card moves to Trial attended.', 'Person'],
  ['The day after', 'She gets a thank-you message asking how her child found the class.', 'System'],
  ['She decides', 'Staff are reminded to call her. The system does the reminding; the staff do the talking.', 'Person'],
]

export const tuitionFindings = [
  {
    title: '1. The second tap got no answer',
    text: 'I tapped "Fees & timetable" and got a reply. Then I tapped "Book a trial" on the same menu, and nothing happened. The board looked perfectly fine, so staff would never have known. Now every button works, whichever one she taps first.',
  },
  {
    title: '2. A typed question could sit unnoticed',
    text: 'The menu can\'t answer everything, and a question typed in her own words had nobody watching it. I added a reply clock on each chat, an alert to staff when it runs out, and ready-made replies they can send from a phone.',
  },
  {
    title: '3. "Your meeting has been scheduled"',
    text: 'That\'s what a parent saw after booking a trial class for her child. It sounded like an office appointment. I replaced it with a page that says "Your trial class is booked" and tells her when to arrive and what to bring.',
  },
]

export const tuitionTested = [
  'WhatsApp menu, fees reply and booking link, from a real phone',
  'Booking, confirmation and the place count going down',
  'The reminder sent the day before class',
  'Moving a class to another date, and cancelling one',
  'Marking attendance from the phone app',
  'Day-after message and call reminder',
  'Overdue question: alert, staff reply, clock cleared',
  'A new date offered when a child misses the trial',
  'Review request after enrolling',
  'New-term invitation, sent only to parents who agreed to updates',
]

export const tuitionLimits = [
  'A demo with an invented centre and made-up families. No real centre has used it, and I haven\'t yet interviewed a centre owner.',
  'One trial class is set up (Primary 4 Maths). A real centre needs a calendar for each class.',
  'An alert for booking links that can\'t be delivered is built, but not tested.',
  'Not tested: a full class, and what happens when a parent replies STOP.',
  'If staff move a class, the reminders change but no new confirmation goes out. Staff would tell her in the chat.',
  'A second child in the same family doesn\'t get a card automatically. Staff would add one by hand.',
  'WhatsApp limits how many marketing messages a person receives, so some new-term invitations may not arrive.',
  'Fees, payments, make-up lessons and progress reports are not included.',
]
