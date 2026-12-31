import { api } from '../../app/api';
import FormActions from '../../components/forms/FormActions';
import PdfField from '../../components/forms/PdfField';
import Card from '../../components/ui/Card';
import FileLink from '../../components/ui/FileLink';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm, toFormData } from '../../lib/forms';

// The signed paper report of the meeting, kept as a scan.
export default function ReportCard({ meeting, isCollector }) {
  const { t } = useT();
  const [save, saving] = useAction(api.useSaveReportMutation, 'report.saved');
  const submit = (event) => save({ id: meeting._id, body: toFormData(readForm(event)) });
  return (
    <Card className="space-y-4 p-6">
      <h2 className="font-bold">{t('report.title')}</h2>
      {meeting.report?.key ? <FileLink file={meeting.report} /> : <p className="text-sm text-muted">{t('report.empty')}</p>}
      {isCollector && (
        <form onSubmit={submit} className="space-y-3">
          <PdfField name="file" label={t('report.file')} required />
          <FormActions saving={saving} label={t('report.save')} />
        </form>
      )}
    </Card>
  );
}
