import { useParams } from 'react-router-dom';
import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import CommitteeHeader from './CommitteeHeader';
import CommitteeMeetings from './CommitteeMeetings';
import CommitteeTasks from './CommitteeTasks';
// import Members from './Members';
import Members from './Members.jsx';
export default function CommitteePage() {
  const { id } = useParams();
  const query = api.useCommitteeQuery(id);
  return (
    <Result query={query}>
      {(committee) => (
        <div className="space-y-6">
          <CommitteeHeader committee={committee} />
          <Members committee={committee} />
          <CommitteeMeetings committee={committee} />
          <CommitteeTasks committee={committee} />
        </div>
      )}
    </Result>
  );
}
