/* Site settings. The contact form needs ONE of these before launch.
   formEndpoint: the URL a form service such as Formspree gives you.
   email:        a public address; the form then opens the visitor's mail app. */
window.FOXRAFT = {
  formEndpoint: '',
  email: ''
};

/* Example jobs, shared by the home page ticket and the brief builder. */
window.FOXRAFT_JOBS = {
  invoices: {
    name: 'Process supplier invoices',
    unit: 'One invoice, read, matched and ready to approve',
    counts: 'Supplier, amounts, tax and order number all match the source document',
    not: 'A field is wrong, or a mismatch was missed',
    need: 'The inbox invoices arrive in, and your list of open orders'
  },
  support: {
    name: 'Answer support requests',
    unit: 'One customer request, resolved',
    counts: 'The customer has a correct answer and does not reopen the request within 7 days',
    not: 'It was passed to your team, or the customer came back with the same problem',
    need: 'Your help articles, past replies and refund rules'
  },
  leads: {
    name: 'Qualify new leads',
    unit: 'One qualified lead, booked in your calendar',
    counts: 'The lead fits the criteria you set and has accepted a meeting time',
    not: 'They fall outside your criteria, or never confirmed a time',
    need: 'Your ideal customer criteria and a calendar to book into'
  },
  catalogue: {
    name: 'Write product listings',
    unit: 'One product listing, ready to publish',
    counts: 'Every required field is filled, facts match the spec sheet and your style guide is followed',
    not: 'It contains a claim that is not in the source material',
    need: 'Spec sheets, product photos and a few listings you like'
  },
  research: {
    name: 'Research a market',
    unit: 'One research report that answers your question',
    counts: 'Every claim links to a source you can open, and the question you asked is answered',
    not: 'Sources are missing, or do not support what the report says',
    need: 'The question, and the decision it will help you make'
  }
};
