// Calendar Export Utilities for ICAMICST 2027
// Supports RFC 5545 .ics generation, direct Google Calendar, and Outlook Online links

export interface CalendarEventDetails {
  title: string;
  description: string;
  location: string;
  startDate: string; // ISO format or YYYYMMDDTHHMMSS
  endDate: string;
  allDay?: boolean;
}

export const ICAMICST_CALENDAR_EVENTS = [
  {
    uid: 'icamicst-2027-main-conference@srmtrpec.edu.in',
    title: 'ICAMICST 2027 - International Conference (SRM TRP Engineering College)',
    description:
      '2nd International Conference on Applied Mathematics, Intelligent Computing and Sustainable Technologies (ICAMICST 2027).\\n\\nOrganized by SRM TRP Engineering College, Tiruchirappalli, Tamil Nadu, India.\\nHybrid Mode (Online & In-Person Sessions).\\n\\nWebsite: https://srmtrpec.edu.in',
    location: 'SRM TRP Engineering College, NH-45 Highway, Irungalur, Tiruchirappalli 621105, Tamil Nadu, India',
    start: '20270218T090000',
    end: '20270219T180000',
    tzid: 'Asia/Kolkata',
  },
  {
    uid: 'icamicst-2027-submission-deadline@srmtrpec.edu.in',
    title: 'ICAMICST 2027: Full Manuscript Submission Deadline',
    description:
      'Final deadline for submitting full research papers to ICAMICST 2027 via Microsoft CMT portal.\\nSubmit at: https://cmt3.research.microsoft.com',
    location: 'Online via Microsoft CMT',
    start: '20270110',
    end: '20270111',
    allDay: true,
  },
  {
    uid: 'icamicst-2027-acceptance-notification@srmtrpec.edu.in',
    title: 'ICAMICST 2027: Notification of Acceptance',
    description: 'Double-blind peer-review decisions communicated to authors.',
    location: 'Online via Email / Microsoft CMT',
    start: '20270125',
    end: '20270126',
    allDay: true,
  },
  {
    uid: 'icamicst-2027-camera-ready@srmtrpec.edu.in',
    title: 'ICAMICST 2027: Camera-Ready Submission Deadline',
    description: 'Deadline to submit final formatted camera-ready papers and IEEE/Springer copyright forms.',
    location: 'Online',
    start: '20270212',
    end: '20270213',
    allDay: true,
  },
  {
    uid: 'icamicst-2027-registration-close@srmtrpec.edu.in',
    title: 'ICAMICST 2027: Author Registration Deadline',
    description: 'Mandatory author registration closes for paper inclusion in proceedings.',
    location: 'Online Registration Portal',
    start: '20270215',
    end: '20270216',
    allDay: true,
  },
];

export function generateIcsContent(): string {
  const now = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

  let ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SRM TRP Engineering College//ICAMICST 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:ICAMICST 2027 Conference & Deadlines',
    'X-WR-TIMEZONE:Asia/Kolkata',
  ];

  for (const event of ICAMICST_CALENDAR_EVENTS) {
    ics.push('BEGIN:VEVENT');
    ics.push(`UID:${event.uid}`);
    ics.push(`DTSTAMP:${now}`);

    if (event.allDay) {
      ics.push(`DTSTART;VALUE=DATE:${event.start}`);
      ics.push(`DTEND;VALUE=DATE:${event.end}`);
    } else {
      ics.push(`DTSTART;TZID=${event.tzid || 'Asia/Kolkata'}:${event.start}`);
      ics.push(`DTEND;TZID=${event.tzid || 'Asia/Kolkata'}:${event.end}`);
    }

    ics.push(`SUMMARY:${event.title.replace(/,/g, '\\,')}`);
    ics.push(`DESCRIPTION:${event.description}`);
    ics.push(`LOCATION:${event.location.replace(/,/g, '\\,')}`);
    ics.push('STATUS:CONFIRMED');
    ics.push('TRANSP:OPAQUE');
    ics.push('END:VEVENT');
  }

  ics.push('END:VCALENDAR');
  return ics.join('\r\n');
}

/**
 * Initiates direct browser download of the ICAMICST 2027 .ics calendar file.
 */
export function downloadIcsFile(filename: string = 'ICAMICST-2027-Conference.ics'): boolean {
  try {
    const icsData = generateIcsContent();
    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });

    // Modern browsers object URL
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();

    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 200);

    return true;
  } catch (error) {
    console.error('Failed to trigger standard .ics download, trying fallback data URI:', error);
    try {
      const icsData = generateIcsContent();
      const encoded = encodeURIComponent(icsData);
      const link = document.createElement('a');
      link.href = `data:text/calendar;charset=utf-8,${encoded}`;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      setTimeout(() => document.body.removeChild(link), 200);
      return true;
    } catch (fallbackError) {
      console.error('Both calendar download strategies failed:', fallbackError);
      return false;
    }
  }
}

/**
 * URL for adding ICAMICST 2027 directly into Google Calendar in 1-click.
 */
export function getGoogleCalendarUrl(): string {
  const baseUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
  const text = encodeURIComponent('ICAMICST 2027 - International Conference on Applied Mathematics, Intelligent Computing and Sustainable Technologies');
  // 2027-02-18 09:00 IST is 2027-02-18 03:30 UTC
  // 2027-02-19 18:00 IST is 2027-02-19 12:30 UTC
  const dates = '20270218T033000Z/20270219T123000Z';
  const details = encodeURIComponent(
    '2nd International Conference on Applied Mathematics, Intelligent Computing and Sustainable Technologies (ICAMICST 2027)\n\nOrganized by SRM TRP Engineering College, Tiruchirappalli, Tamil Nadu, India.\nHybrid Mode (Online & In-Person Sessions).\n\nKey Dates:\n- Full Manuscript Submission: January 10, 2027\n- Notification of Acceptance: January 25, 2027\n- Camera-Ready Paper: February 12, 2027\n- Registration Closes: February 15, 2027\n- Conference Dates: February 18–19, 2027\n\nOfficial Website: https://srmtrpec.edu.in'
  );
  const location = encodeURIComponent('SRM TRP Engineering College, NH-45 Highway, Irungalur, Tiruchirappalli 621105, Tamil Nadu, India');

  return `${baseUrl}&text=${text}&dates=${dates}&details=${details}&location=${location}`;
}

/**
 * URL for adding ICAMICST 2027 directly into Microsoft Outlook Live / 365.
 */
export function getOutlookCalendarUrl(): string {
  const baseUrl = 'https://outlook.live.com/calendar/0/action/compose?rru=addevent';
  const subject = encodeURIComponent('ICAMICST 2027 - International Conference (SRM TRP Engineering College)');
  const startdt = '2027-02-18T09:00:00+05:30';
  const enddt = '2027-02-19T18:00:00+05:30';
  const body = encodeURIComponent(
    '2nd International Conference on Applied Mathematics, Intelligent Computing and Sustainable Technologies (ICAMICST 2027) organized by SRM TRP Engineering College, Tiruchirappalli, Tamil Nadu, India. Hybrid Mode.'
  );
  const location = encodeURIComponent('SRM TRP Engineering College, NH-45, Irungalur, Tiruchirappalli 621105, India');

  return `${baseUrl}&subject=${subject}&startdt=${startdt}&enddt=${enddt}&body=${body}&location=${location}`;
}
