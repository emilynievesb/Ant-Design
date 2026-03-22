import { useState } from 'react';
import { Row, Col, Tabs, DatePicker, Space } from 'antd';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { salesTrendData, salesRanking } from '../data/mockData';

const { RangePicker } = DatePicker;

const timeFilters = ['All day', 'All week', 'All month', 'All year'];

export default function SalesTrendSection() {
  const [activeFilter, setActiveFilter] = useState('All year');

  return (
    <div style={{ background: '#fff', borderRadius: 4, padding: '20px 24px', marginBottom: 24, boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Tabs
          defaultActiveKey="sales"
          items={[
            { key: 'sales', label: 'Sales' },
            { key: 'visits', label: 'Visits' },
          ]}
          style={{ marginBottom: 0 }}
        />
        <Space>
          <Space size={4}>
            {timeFilters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  padding: '2px 12px',
                  fontSize: 13,
                  cursor: 'pointer',
                  border: 'none',
                  background: 'transparent',
                  color: activeFilter === f ? '#1677ff' : 'rgba(0,0,0,0.45)',
                  fontWeight: activeFilter === f ? 500 : 400,
                }}
              >
                {f}
              </button>
            ))}
          </Space>
          <RangePicker
            size="small"
            placeholder={['Start date', 'End date']}
            style={{ width: 220 }}
          />
        </Space>
      </div>

      <Row gutter={24}>
        <Col xs={24} lg={16}>
          <div className="section-title">Stores Sales Trend</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={salesTrendData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.45)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.45)' }} domain={[0, 1400]} ticks={[0, 200, 400, 600, 800, 1000, 1200]} />
              <Tooltip
                contentStyle={{ borderRadius: 4, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                cursor={{ fill: 'rgba(0,0,0,0.04)' }}
              />
              <Bar dataKey="value" fill="#1677ff" radius={[2, 2, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </Col>
        <Col xs={24} lg={8}>
          <div className="section-title">Sales Ranking</div>
          <ul className="ranking-list">
            {salesRanking.map((item) => (
              <li key={item.rank} className="ranking-item">
                <span
                  className="ranking-badge"
                  style={{
                    background: item.rank <= 3 ? '#314659' : '#c0c4cc',
                  }}
                >
                  {item.rank}
                </span>
                <span className="ranking-name">{item.name}</span>
                <span className="ranking-value">{item.value.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </Col>
      </Row>
    </div>
  );
}
