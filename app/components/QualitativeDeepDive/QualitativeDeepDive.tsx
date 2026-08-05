import { CheckCircleOutlined, WarningOutlined } from "@ant-design/icons";
import { Card, Col, Row, Segmented } from "antd";
import { useState } from "react";

import type { Company, QualitativeInsights } from "../../lib/metrics-types";

export function QualitativeDeepDive({
  companies,
  qualitative,
}: {
  companies: Company[];
  qualitative: Record<string, QualitativeInsights>;
}) {
  const [selected, setSelected] = useState<string>(companies[0]?.key ?? "");
  const insights: QualitativeInsights = qualitative[selected] ?? { growth: [], risk: [] };

  return (
    <div className="qualitative-deep-dive">
      <div className="qualitative-deep-dive__head">
        <div>
          <h3 className="qualitative-deep-dive__title">
            Qualitative intelligence deep-dive
          </h3>
          <div className="qualitative-deep-dive__sub">
            AI-extracted from the ingested 10-K
          </div>
        </div>
        <Segmented
          value={selected}
          onChange={(value) => setSelected(value as string)}
          options={companies.map((c) => ({ label: c.name, value: c.key }))}
        />
      </div>

      <Row gutter={[14, 14]} className="qualitative-deep-dive__grid">
        <Col xs={24} md={12}>
          <Card
            title={
              <span className="qualitative-deep-dive__card-title is-good">
                Top growth drivers
              </span>
            }
          >
            <ul className="qual-list">
              {insights.growth.map((text) => (
                <li className="qual-list__item is-good" key={text}>
                  <CheckCircleOutlined />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            title={
              <span className="qualitative-deep-dive__card-title is-warn">
                Top risk factors
              </span>
            }
          >
            <ul className="qual-list">
              {insights.risk.map((text) => (
                <li className="qual-list__item is-warn" key={text}>
                  <WarningOutlined />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
