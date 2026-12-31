import AgendaSection from './AgendaSection';
import AttendanceSection from './AttendanceSection';
import MomSection from './MomSection';
import PreviousSection from './PreviousSection';
import ResolutionSection from './ResolutionSection';
import SummarySection from './SummarySection';

export const SECTIONS = {
  agenda: AgendaSection, previous: PreviousSection, attendance: AttendanceSection, resolutions: ResolutionSection, mom: MomSection, summary: SummarySection,
};

// Members see the proceedings only after the meeting is completed.
export const visibleSections = (meeting, user) => Object.keys(SECTIONS)
  .filter((name) => user.role !== 'member' || meeting.status === 'completed' || ['agenda', 'previous'].includes(name));
