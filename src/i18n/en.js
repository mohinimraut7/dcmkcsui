export default {
  app: {
    government: 'Government of Maharashtra', office: "District Collector's Office", fullName: 'District Committee Management & Knowledge Continuity System',
    command: 'District Command & Knowledge Continuity System', centre: 'DISTRICT ADMINISTRATIVE COMMAND CENTRE',
    oneDistrict: 'One District.', onePlatform: 'One Platform.', tagline: 'Complete Administrative Knowledge Continuity.',
  },
  common: {
    close: 'Close', reload: 'Reload', cancel: 'Cancel', done: 'Done', saving: 'Saving...', loading: 'Loading...', previous: 'Previous', next: 'Next', pages: 'Pages', pageOf: 'Page {page} of {pages}',
    viewAll: 'View all', language: 'Language', english: 'English', marathi: 'Marathi', choose: 'Choose', notSet: 'Not set', name: 'Name', position: 'Position', department: 'Department',
    chooseFile: 'Choose file', noFile: 'No file chosen', required: 'Please fill in this field.', wrongFormat: 'Please check this value.',
    phone: 'Mobile number', pdfHint: 'PDF only, up to 20 MB', typeName: 'Type at least 2 letters of the name', nobodyFound: 'Nobody found', nothingFound: 'Nothing found',
  },
  nav: {
    main: 'Main menu', open: 'Open menu', account: 'My account', search: 'Search committees, meetings, decisions, documents...', dashboard: 'Dashboard', committees: 'Committees', meetings: 'Meetings',
    decisions: 'Decisions & ATRs', documents: 'Documents', handover: 'Officer Handover', departments: 'Department Portal', reports: 'Reports & Analytics', admin: 'Administration',
  },
  login: {
    title: 'Login to DCMKCS', role: 'Select Role', userId: 'User ID', password: 'Password', show: 'Show password', hide: 'Hide password', login: 'Login', wait: 'Please wait...', logout: 'Logout',
    changePassword: 'Change password', current: 'Current password', next: 'New password', nextHint: 'At least 8 characters', passwordChanged: 'Password changed',
  },
  role: { collector: 'Collector', member: 'Committee Member', superadmin: 'Superadmin' },
  dash: {
    pulse: 'District Pulse', overview: 'Administrative overview', committees: 'Total Committees', newThisQuarter: '+{n} this quarter', pending: 'Pending Actions', overdue: 'Overdue ATRs',
    upcoming: 'Upcoming Meetings', next7: 'Next 7 days', performance: 'Committee Performance', performanceNote: 'ATR closure rate (top 5)', noPerformance: 'Rates appear once a committee has three or more actions.',
    noMeetings: 'No meetings are scheduled.', recent: 'Recent Activities', noActivity: 'No activity yet.',
  },
  flow: {
    title: 'Decision & ATR Flow', note: 'From discussion to on-ground implementation', quarter: 'Quarter', quarterName: 'Q{n} FY {year}', held: 'Meeting Held', decisions: 'Decisions Recorded', assigned: 'Actions Assigned',
    submitted: 'ATR Submitted', verified: 'Verified', closed: 'Closed',
  },
  action: {
    title: 'Action Centre', overdue: '{n} ATRs overdue', review: '{n} actions awaiting verification', drafts: '{n} meetings require agenda', overdueButton: 'Take Action', reviewButton: 'Review', draftsButton: 'Prepare',
  },
  committee: {
    title: 'District Committees Directory', note: 'Statutory, Supreme Court mandated and administrative committees chaired by the Collector', one: 'Committee', all: 'All committees', add: 'Add committee', edit: 'Edit committee',
    save: 'Save committee', saved: 'Committee saved', empty: 'No committees found.', search: 'Search committees, members, departments...', allCategories: 'All categories', chair: 'Chairperson', secretary: 'Secretary',
    compliance: 'compliance', noTasks: 'No actions yet', closed: 'compliance, {done} of {total} actions completed', details: 'Details & ATR', name: 'Committee name', purpose: 'Purpose', category: 'Category', cadence: 'Meeting frequency',
  },
  category: {
    constitutional: 'Constitutional', statutory: 'Statutory', supreme_court: 'Supreme Court Mandate', centrally_sponsored: 'Centrally Sponsored', administrative: 'Administrative', inquiry_sit: 'Inquiry (SIT)', state_appointed: 'State Appointed',
  },
  cadence: {
    monthly: 'Monthly', bi_monthly: 'Bi-monthly', quarterly: 'Quarterly', half_yearly: 'Half-yearly', yearly: 'Yearly', need_based: 'Need based', monthly_need: 'Monthly / Need based',
  },
  member: {
    title: 'Members ({n})', add: 'Add member', added: 'Member added', new: 'New person', existing: 'Already in the system', type: 'Member type', makeSecretary: 'Secretary of this committee', phoneHint: '10 digits. Used for WhatsApp reminders.',
    remove: 'Remove', confirm: 'Yes, remove', removed: 'Member removed',
  },
  memberType: { officer: 'Officer', ngo: 'NGO member', public_representative: 'Public representative', expert: 'Expert', other: 'Other' },
  meeting: {
    title: 'Meeting Cycles & Schedules', note: 'Pre-meeting notices, agenda circulation and ATR follow-up', one: 'Meeting', add: 'Schedule meeting', edit: 'Edit meeting', create: 'Create meeting', save: 'Save changes', saved: 'Meeting saved',
    name: 'Meeting title', number: 'Meeting No.', date: 'Date', dateTime: 'Date and time', venue: 'Venue', agendaPdf: 'Agenda PDF', finalAgenda: 'Final agenda', finalPdf: 'Final agenda PDF, if it has changed', replaceHint: 'Choose a file only to replace the current agenda',
    next: 'Next meeting:', last: 'Last convened:', none: 'None yet', notFixed: 'Not fixed yet', circulate: 'Circulate Agenda & Notices', viewAgenda: 'View agenda', openLast: 'Open last meeting', open: 'Open meeting', search: 'Search by title or number...',
    empty: 'No meetings found.', send: 'Send agenda to members', sent: 'Agenda sent to the committee members', publish: 'Publish final agenda', publishNote: 'Members are notified, and you can then share the agenda on WhatsApp.',
    publishedToast: 'Final agenda published', whatsapp: 'Share on WhatsApp', agendaLink: 'Agenda', complete: 'Complete meeting', completed: 'Meeting completed. Members can now read the MOM.',
  },
  meetingView: { cycles: 'By committee', upcoming: 'Upcoming', draft: 'Agenda not sent', to_record: 'To be recorded', completed: 'Completed', all: 'All' },
  meetingStatus: { draft: 'Agenda not sent', agenda_sent: 'Agenda sent', published: 'Final agenda published', completed: 'Meeting completed' },
  meetingStep: { draft: 'Meeting created', agenda_sent: 'Agenda sent', published: 'Final agenda published', completed: 'Meeting completed' },
  section: { agenda: 'Agenda & tasks', previous: 'Previous meeting update', attendance: 'Attendance', resolutions: 'Resolutions', mom: 'Minutes (MOM)', summary: 'AI summary' },
  previous: { none: 'This committee has no earlier completed meeting.', from: 'Work given in:', done: '{done} of {total} tasks completed', noTasks: 'No tasks were given in that meeting.' },
  attendance: { count: '{present} of {total} present', present: 'Present', absent: 'Absent', save: 'Save attendance', saved: 'Attendance saved' },
  resolution: {
    add: 'Add resolution', added: 'Resolution added', title: 'Resolution', detail: 'Details', decision: 'Decision', approved: 'Approved', rejected: 'Rejected', empty: 'No resolutions recorded.', remove: 'Remove', removed: 'Resolution removed', tasks: 'Tasks assigned: {n}',
  },
  mom: { text: 'Minutes of the meeting', hint: 'Write the minutes here, or attach the signed PDF below.', file: 'Signed MOM (PDF)', save: 'Save MOM', saved: 'MOM saved' },
  report: { title: 'Meeting report', empty: 'The signed paper report has not been uploaded.', file: 'Scanned report (PDF)', save: 'Upload report', saved: 'Report uploaded' },
  summary: { empty: 'No summary yet.', create: 'Create AI summary', again: 'Create again', working: 'Reading the documents...', ready: 'Summary is ready', check: 'Written by AI. Check it against the original record before use.' },
  task: {
    title: 'Decisions & Action Taken Reports (ATR)', note: 'Tracking resolution of committee decisions across implementing departments', forMeeting: 'Tasks of this meeting', add: 'Assign task', assigned: 'Task assigned', work: 'Work to be done', to: 'Assigned to',
    toHint: '"Whole committee" gives each member a separate task.', wholeCommittee: 'Whole committee', deadline: 'Deadline', status: 'Status', idTitle: 'ID & Title', actionNote: 'Action Note', noUpdate: 'No update yet', open: 'Open', empty: 'No tasks found.',
    noneYet: 'No tasks yet. Tasks assigned before the agenda is sent reach members together with it.', search: 'Search by ID or title...', allStatus: 'All statuses', allDepartments: 'All departments',
  },
  taskStatus: { open: 'All pending', awaiting_approval: 'Awaiting Approval', delayed: 'Delayed', in_progress: 'In Progress', completed: 'Completed' },
  update: { add: 'Report progress', text: 'What work has been done?', file: 'Proof or report (PDF)', done: 'The work is complete. Send it to the Collector for approval.', send: 'Send update', sent: 'Update sent', history: 'Updates' },
  review: {
    title: 'Verify this report', closeTitle: 'Verified', verify: 'Verify', return: 'Send back', reason: 'What is still missing?', returned: 'Sent back', close: 'Close action', saved: 'Decision saved',
  },
  doc: {
    title: 'Minutes & Statutory Documents', note: 'Archived committee proceedings, Government Resolutions (GRs) and signed minutes', add: 'Upload document', saved: 'Document uploaded', empty: 'No documents found.', search: 'Search by file name...', allTypes: 'All types',
    type: 'Document type', file: 'PDF file', preview: 'Preview', download: 'Download',
  },
  docType: { agenda: 'Agenda', minutes: 'Minutes', report: 'Meeting report', gr: 'Government Resolution', action_plan: 'Action plan', other: 'Other' },
  reports: {
    title: 'Reports & Analytics', note: 'Standard statutory compliance reports and department ATR matrix', performance: 'Committee Performance', performanceNote: 'Closure rate of every committee', atr: 'ATR Analysis', atrNote: 'Actions by current status',
    trends: 'Meeting Trends', trendsNote: 'Meetings held in the last 12 months', compliance: 'Statutory Compliance', complianceNote: 'Closure rate by committee category', rate: 'Closure rate', total: 'Total actions', held: 'Meetings held', month: 'Month', export: 'Download for Excel (CSV)',
  },
  departments: { note: 'Pending work and ATR status of each department', open: 'Pending', officers: 'Officers', rate: '{rate}% of actions completed', empty: 'No departments yet.' },
  handover: {
    note: 'Moves committee seats and pending tasks to the officer who takes charge', from: 'Outgoing officer', to: 'Incoming officer', text: 'Handover note', textHint: 'Pending matters, important files and what the next officer must know.', save: 'Complete handover', saved: 'Handover completed',
    committees: 'Committees ({n})', tasks: 'Pending tasks ({n})', moved: 'Moved', movedCount: '{c} committees, {n} tasks', history: 'Past handovers', empty: 'No handovers yet.',
  },
  ai: {
    button: 'AI Summary', reading: 'Reading the document...', openTab: 'Open in new tab', preparing: 'Preparing the document...', failed: 'The document could not be opened.',
    error: 'The summary could not be prepared for this file.', noText: 'No readable text was found in this PDF.', local: 'From the document text', llm: 'AI service',
    subjects: 'Subjects in this document: {n}', more: 'and {n} more', about: '{pages}-page document. Topics: {topics}.', amounts: 'Amounts', dates: 'Dates',
    partly: 'Only the first {read} of {pages} pages were read.', disclaimer: 'Prepared automatically from the document. Check the original before deciding.',
    topic: { roads: 'Roads and transport', water: 'Water and sanitation', health: 'Health and nutrition', education: 'Education', disaster: 'Disaster management', agriculture: 'Agriculture', land: 'Land and revenue', women: 'Women and children', tribal: 'Tribal welfare', law: 'Law and safety', finance: 'Funds', general: 'General' },
  },
  admin: {
    note: 'Logins of officers and committee members', add: 'Add user', added: 'User added', role: 'Role', allRoles: 'All roles', search: 'Search by name, user ID, department...', active: 'Active', inactive: 'Disabled', enable: 'Enable', disable: 'Disable', reset: 'Reset password',
    resetDone: 'New password created', saved: 'Saved', newPassword: 'New password', userIdHint: 'Leave empty to create it from the name', credentialsNote: 'Give these login details to the person. The password is shown only now.',
  },
  popup: { title: 'You have a meeting today', open: 'Open meeting' },
  footer: { quick: 'Quick Links', modules: 'Modules', map: 'Open in Google Maps' },
  notif: {
    title: 'Notifications', readAll: 'Mark all as read', empty: 'No notifications.', agenda_sent: 'Agenda received: {title}, {startsAt}', agenda_published: 'Final agenda published: {title}, {startsAt}', meeting_changed: 'Meeting details changed: {title}, {startsAt}',
    meeting_week: 'Meeting within a week: {title}, {startsAt}', update_tasks: 'Upload the update of your tasks from the previous meeting before {startsAt}: {committee}', meeting_today: 'Meeting today: {title}, {startsAt}', mom_ready: 'MOM is available: {title}',
    added_to_committee: 'You were added to {committee}', task_assigned: 'New task: {title}', task_updated: 'Progress reported on {code}: {title}', atr_submitted: 'ATR submitted for {code}: {title}', task_verify: 'Verified: {title}', task_return: 'Sent back: {title}. {note}',
    task_close: 'Closed: {title}', handover: 'Handover received: {committees} committees, {tasks} tasks',
  },
  activity: {
    committee_created: 'New committee formed: {name}', composition_updated: 'Committee composition updated: {name}', meeting_created: 'Meeting scheduled: {title}', agenda_sent: 'Agenda sent: {title}', agenda_published: 'Final agenda published: {title}',
    minutes_uploaded: 'Meeting minutes uploaded: {title}', report_uploaded: 'Meeting report uploaded: {title}', task_assigned: 'Action assigned: {title}', task_updated: 'Progress reported: {title}', atr_submitted: 'ATR submitted: {title}', task_verify: 'ATR verified: {title}',
    task_return: 'ATR sent back: {title}', task_close: 'Action closed: {title}', document_uploaded: 'Document uploaded: {title}', handover: 'Handover completed to {name}',
  },
  error: {
    PAGE: 'This page could not be shown. Reload it to try again.',
    NETWORK: 'The server cannot be reached. Check the connection and try again.', SERVER_ERROR: 'The server had a problem. Try again in a moment.', WRONG_LOGIN: 'The role, user ID or password is not correct.', LOGIN_REQUIRED: 'Your session has ended. Log in again.', TOO_MANY_TRIES: 'Too many tries. Wait 15 minutes and try again.',
    WRONG_PASSWORD: 'The current password is not correct.', NOT_ALLOWED: 'Your login does not have permission for this.', NOT_FOUND: 'This record was not found.', INVALID_ID: 'This record was not found.', ALREADY_EXISTS: 'This number or ID is already used. Enter a different one.', PDF_ONLY: 'Choose a PDF file.', LIMIT_FILE_SIZE: 'The file is larger than 20 MB.', FILE_MISSING: 'The file is not on the server.',
    AGENDA_REQUIRED: 'Attach the agenda PDF.', NO_MEMBERS: 'Add members to the committee before sending the agenda.', ALREADY_SENT: 'The agenda has already been sent.', SEND_AGENDA_FIRST: 'Send the agenda to the members first.', MEETING_NOT_STARTED: 'This opens when the meeting time starts.', MEETING_COMPLETED: 'This meeting is completed and can no longer be changed.',
    ATTENDANCE_REQUIRED: 'Save the attendance before completing the meeting.', MOM_REQUIRED: 'Save the MOM before completing the meeting.', COMPLETE_MEETING_FIRST: 'Complete the meeting first.', RESOLUTION_HAS_TASK: 'A task is linked to this resolution, so it cannot be removed.', RESOLUTION_NOT_APPROVED: 'Tasks can be given only on approved resolutions.', NOT_A_MEMBER: 'Choose a member of this committee.',
    ALREADY_MEMBER: 'This person is already a member.', CHAIR_STAYS: 'The chairperson cannot be removed.', TASK_FINISHED: 'This task is already completed.', WRONG_STEP: 'The task has moved to another step. Refresh the page.', NOTE_REQUIRED: 'Write what is missing.', CANNOT_DISABLE_SELF: 'You cannot disable your own login.',
    INVALID_NAME: 'Enter the name.', INVALID_POSITION: 'Enter the position.', INVALID_PHONE: 'Enter a 10-digit mobile number.', INVALID_USERID: 'Use 3 to 40 small letters, numbers, dots or dashes in the user ID.', INVALID_TITLE: 'Enter the title.', INVALID_NUMBER: 'Enter the meeting number.', INVALID_STARTSAT: 'Choose the date and time.', INVALID_COMMITTEE: 'Choose a committee.', INVALID_NEXT: 'The new password must have at least 8 characters.', INVALID_TO: 'Choose two different officers.', INVALID_INPUT: 'Check the details and try again.',
    AI_NOT_CONFIGURED: 'AI is not switched on yet. Add the AI key in the server settings (ANTHROPIC_API_KEY).', AI_FAILED: 'AI could not prepare an answer. Try again in a moment.',
  },
};
