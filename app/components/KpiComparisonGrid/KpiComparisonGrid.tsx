import { Card, Col, Row } from "antd";

import type { Company, MetricRow } from "../../lib/metrics-types";

const numberFormatter = new Intl.NumberFormat("en-US");

export function KpiComparisonGrid({
  companies,
  metrics,
}: {
  companies: Company[];
  metrics: MetricRow[];
}) {
  return (
    <Row gutter={[14, 14]}>
      {metrics.map((metric) => {
        const ranked = companies
          .map((company) => ({ company, value: metric.values[company.key] }))
          .filter((entry): entry is { company: Company; value: number } => entry.value != null)
          .sort((a, b) => b.value - a.value);
        const max = ranked[0]?.value ?? 0;

        return (
          <Col xs={24} md={12} xl={8} key={metric.key}>
            <Card
              className="kpi-card"
              title={
                <div className="kpi-card__head">
                  <span className="kpi-card__label">{metric.label}</span>
                  <span className="kpi-card__sub">{metric.sub} · $M</span>
                </div>
              }
            >
              {ranked.length === 0 && <div className="kpi-card__sub">No data reported</div>}
              {ranked.map(({ company, value }) => {
                const pct = max > 0 ? Math.max(6, Math.round((value / max) * 100)) : 0;
                return (
                  <div className="kpi-card__row" key={company.key}>
                    <div className="kpi-card__row-top">
                      <span
                        className="kpi-card__badge"
                        style={{ background: company.color }}
                      >
                        {company.initials}
                      </span>
                      <span className="kpi-card__name">{company.name}</span>
                      <span className="kpi-card__value">
                        {numberFormatter.format(value)}
                      </span>
                    </div>
                    <div className="kpi-card__bar-track">
                      <div
                        className="kpi-card__bar-fill"
                        style={{ width: `${pct}%`, background: company.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </Card>
          </Col>
        );
      })}
    </Row>
  );
}
