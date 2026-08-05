import { Card, Col, Row } from "antd";

import { companies, metrics } from "../../mocks/data";

const numberFormatter = new Intl.NumberFormat("en-US");

export function KpiComparisonGrid() {
  return (
    <Row gutter={[14, 14]}>
      {metrics.map((metric) => {
        const ranked = companies
          .map((company) => ({ company, value: metric.values[company.key] }))
          .sort((a, b) => b.value - a.value);
        const max = ranked[0].value;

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
              {ranked.map(({ company, value }) => {
                const pct = Math.max(6, Math.round((value / max) * 100));
                return (
                  <div className="kpi-card__row" key={company.key}>
                    <div className="kpi-card__row-top">
                      <span
                        className="kpi-card__badge"
                        style={{ background: company.color }}
                      >
                        {company.key.slice(0, 2)}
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
