import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Tabs from '../../components/ui/Tabs';
import PageHeader from '../../components/ui/PageHeader';
import { useT } from '../../i18n/useT';
import AtrReport from './AtrReport';
import ComplianceReport from './ComplianceReport';
import PerformanceReport from './PerformanceReport';
import TrendsReport from './TrendsReport';

const REPORTS = { performance: PerformanceReport, atr: AtrReport, trends: TrendsReport, compliance: ComplianceReport };

export default function ReportPage() {
  const { kind } = useParams();
  const navigate = useNavigate();
  const { t } = useT();
  const Report = REPORTS[kind];
  if (!Report) return <Navigate to="/reports" replace />;
  return (
    <>
      <PageHeader title={t(`reports.${kind}`)} note={t(`reports.${kind}Note`)} />
      <Tabs label={t('reports.title')} active={kind} onChange={(key) => navigate(`/reports/${key}`)} tabs={Object.keys(REPORTS).map((key) => [key, t(`reports.${key}`)])} />
      <Report />
    </>
  );
}
