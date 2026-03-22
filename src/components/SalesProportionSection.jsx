import { useState } from 'react';
import { Card, Radio, Row, Col } from 'antd';
import { EllipsisOutlined } from '@ant-design/icons';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from 'recharts';
import { salesProportionData } from '../data/mockData';

export default function SalesProportionSection() {
  const [filter, setFilter] = useState('All');

  return (
    <Card
      title="The Proportion Of Sales"
      extra={
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Radio.Group
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            optionType="button"
          >
            <Radio.Button value="All">All</Radio.Button>
            <Radio.Button value="Online">Online</Radio.Button>
            <Radio.Button value="Stores">Stores</Radio.Button>
          </Radio.Group>
          <EllipsisOutlined style={{ fontSize: 18, color: 'rgba(0,0,0,0.45)' }} />
        </div>
      }
      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', borderRadius: 4 }}
    >
      <div style={{ fontSize: 14, fontWeight: 500, color: 'rgba(0,0,0,0.85)', marginBottom: 12 }}>Sales</div>
      <Row align="middle" gutter={16}>
        <Col xs={24} sm={12}>
          <div style={{ position: 'relative', height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salesProportionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {salesProportionData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`]}
                  contentStyle={{ borderRadius: 4, border: '1px solid #f0f0f0' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center', pointerEvents: 'none',
            }}>
              <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.45)' }}>Sales</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'rgba(0,0,0,0.85)' }}>$ 15,781</div>
            </div>
          </div>
        </Col>
        <Col xs={24} sm={12}>
          <div className="proportion-legend">
            {salesProportionData.map((item) => (
              <div key={item.name} className="legend-item">
                <span className="legend-dot" style={{ background: item.color }} />
                <span className="legend-name">{item.name}</span>
                <span className="legend-percent">{item.value.toFixed(2)}%</span>
                <span className="legend-value">$ {item.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </Card>
  );
}
