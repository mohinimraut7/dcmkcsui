import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import ActionCentre from './ActionCentre';
import FlowCard from './FlowCard';
import Hero from './Hero';
import Performance from './Performance';
import Pulse from './Pulse';
import RecentActivities from './RecentActivities';
import UpcomingMeetings from './UpcomingMeetings';

export default function DashboardPage() {
  const query = api.useDashboardQuery();
  return (
    <div className="space-y-5">
      <Hero />
      <Result query={query}>
        {(data) => (
          <>
            <Pulse stats={data.stats} />
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]"><FlowCard /><ActionCentre actions={data.actions} /></div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <Performance rows={data.performance} />
              <UpcomingMeetings meetings={data.meetings} />
              <RecentActivities items={data.activities} />
            </div>
          </>
        )}
      </Result>
    </div>
  );
}
