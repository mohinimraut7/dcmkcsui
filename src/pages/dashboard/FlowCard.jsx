import { Network } from 'lucide-react';
import { useState } from 'react';
import { api } from '../../app/api';
import Card from '../../components/ui/Card';
import CardTitle from '../../components/ui/CardTitle';
import { useT } from '../../i18n/useT';
import FlowSteps from './FlowSteps';

// The server sends "Q3 FY 2026-27".
const quarterName = (label, t) => { const [, n, year] = label.match(/^Q(\d) FY (.+)$/); return t('flow.quarterName', { n, year }); };

export default function FlowCard() {
  const { t } = useT();
  const [quarter, setQuarter] = useState('');
  const { data } = api.useFlowQuery({ quarter });
  return (
    <Card className="p-5">
      <CardTitle icon={Network} title={t('flow.title')} note={t('flow.note')}>
        {data && (
          <select aria-label={t('flow.quarter')} value={data.quarter} onChange={(e) => setQuarter(e.target.value)} className="rounded-full border border-line bg-white px-2 py-2 text-[13px] font-semibold sm:px-3">
            {data.quarters.map((q) => <option key={q.key} value={q.key}>{quarterName(q.label, t)}</option>)}
          </select>
        )}
      </CardTitle>
      {data && <FlowSteps steps={data.steps} />}
    </Card>
  );
}
