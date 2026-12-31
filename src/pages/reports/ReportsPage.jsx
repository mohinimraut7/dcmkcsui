import { BarChart3, FileCheck2, PieChart, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import { useT } from '../../i18n/useT';

const TILES = [['performance', BarChart3], ['atr', PieChart], ['trends', TrendingUp], ['compliance', FileCheck2]];

export default function ReportsPage() {
  const { t } = useT();
  return (
    <>
      <PageHeader title={t('reports.title')} note={t('reports.note')} />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {TILES.map(([key, Icon]) => (
          <Link key={key} to={`/reports/${key}`} className="group">
            <Card className="flex h-full flex-col items-center px-5 py-9 text-center group-hover:border-gold">
              <Icon size={44} className="text-gold" aria-hidden />
              <h2 className="mt-4 text-lg font-bold">{t(`reports.${key}`)}</h2>
              <p className="mt-1 text-sm text-muted">{t(`reports.${key}Note`)}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
