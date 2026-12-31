import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import Tabs from '../../components/ui/Tabs';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import MeetingHeader from './MeetingHeader';
import { SECTIONS, visibleSections } from './sections';

export default function MeetingPage() {
  const { id } = useParams();
  const { t, pick } = useT();
  const { isCollector, user } = useAuth();
  const [tab, setTab] = useState('agenda');
  const query = api.useMeetingQuery(id);
  return (
    <Result query={query}>
      {(meeting) => {
        const Section = SECTIONS[tab];
        const canRecord = isCollector && ['agenda_sent', 'published'].includes(meeting.status) && new Date(meeting.startsAt) <= new Date();
        return (
          <>
            <MeetingHeader meeting={meeting} />
            <Tabs label={pick(meeting.title)} active={tab} onChange={setTab} tabs={visibleSections(meeting, user).map((s) => [s, t(`section.${s}`)])} />
            <Section meeting={meeting} canRecord={canRecord} isCollector={isCollector} />
          </>
        );
      }}
    </Result>
  );
}
