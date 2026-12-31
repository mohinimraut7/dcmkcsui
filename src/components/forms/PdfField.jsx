import { useState } from 'react';
import { useT } from '../../i18n/useT';
import Field from './Field';
import FileBox from './FileBox';

const LIMIT = 20 * 1024 * 1024;

export default function PdfField({ label, hint, ...rest }) {
  const { t } = useT();
  const [problem, setProblem] = useState('');
  const check = ({ target }) => {
    const file = target.files[0];
    const issue = file && (file.type !== 'application/pdf' ? 'PDF_ONLY' : file.size > LIMIT && 'LIMIT_FILE_SIZE');
    setProblem(issue ? t(`error.${issue}`) : '');
    target.setCustomValidity(issue ? t(`error.${issue}`) : '');
  };
  return <Field as={FileBox} accept="application/pdf" label={label} hint={problem || hint || t('common.pdfHint')} onChange={check} {...rest} />;
}
