import { Link } from 'react-router-dom';
import type { MovieInsight, Verdict } from '../utils/insights';
import { formatAUD } from './ReportTable';
import { getPoster, gradientFor } from '../utils/posters';

const LABELS: Record<Verdict, string> = {
  strong: 'Doing well',
  steady: 'Steady',
  watch: 'Needs review',
  poor: 'Struggling',
  ended: 'Ended',
};

interface Props {
  insight: MovieInsight;
}

export default function InsightCard({ insight }: Props) {
  const poster = getPoster(insight.movieId);

  return (
    <article className={`ins-card ins-${insight.verdict}`}>
      <div
        className="ins-thumb"
        style={{ backgroundImage: poster ? `url("${poster}")` : gradientFor(insight.title) }}
        aria-hidden="true"
      />
      <div className="ins-body">
        <header className="ins-head">
          <h3>
            <Link to={`/movies/${insight.movieId}`}>{insight.title}</Link>
          </h3>
          <span className={`ins-badge ins-badge-${insight.verdict}`}>{LABELS[insight.verdict]}</span>
        </header>

        <p className="ins-revenue">
          {formatAUD(insight.revenue)}
          {insight.percentChange !== null && (
            <span className={insight.percentChange >= 0 ? 'ins-up' : 'ins-down'}>
              {insight.percentChange >= 0 ? '▲' : '▼'} {Math.abs(insight.percentChange).toFixed(1)}%
            </span>
          )}
        </p>

        <p className="ins-desc">{insight.description}</p>

        <p className="ins-decision">
          <strong>Decision:</strong> {insight.decision}
        </p>
      </div>
    </article>
  );
}