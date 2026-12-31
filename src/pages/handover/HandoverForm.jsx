import { useState } from 'react';
import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import UserPicker from '../../components/forms/UserPicker';
import Card from '../../components/ui/Card';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm } from '../../lib/forms';
import HandoverPreview from './HandoverPreview';

export default function HandoverForm() {
  const { t } = useT();
  const [round, setRound] = useState(0);
  const [people, setPeople] = useState({});
  const [save, saving] = useAction(api.useCreateHandoverMutation, 'handover.saved');
  const submit = async (event) => {
    if (await save({ body: readForm(event) })) { setPeople({}); setRound(round + 1); }
  };
  return (
    <Card className="p-6">
      <form key={round} onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <UserPicker name="from" label={t('handover.from')} onPick={(from) => setPeople((p) => ({ ...p, from }))} />
          <UserPicker name="to" label={t('handover.to')} onPick={(to) => setPeople((p) => ({ ...p, to }))} />
        </div>
        {people.from && <HandoverPreview user={people.from} />}
        <Field as="textarea" rows="4" name="note" label={t('handover.text')} hint={t('handover.textHint')} required />
        <FormActions saving={saving} disabled={!people.from || !people.to} label={t('handover.save')} />
      </form>
    </Card>
  );
}
