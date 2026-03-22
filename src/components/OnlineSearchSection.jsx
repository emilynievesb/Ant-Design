import { Card, Table, Typography, Space } from 'antd';
import { EllipsisOutlined, InfoCircleOutlined, CaretUpOutlined } from '@ant-design/icons';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { searchTableData } from '../data/mockData';

const { Text, Link } = Typography;

const searchWaveData = [
  { v: 30 }, { v: 40 }, { v: 25 }, { v: 55 }, { v: 35 }, { v: 50 }, { v: 40 }, { v: 45 },
];

const columns = [
  { title: 'Rank', dataIndex: 'rank', key: 'rank', render: (v) => <Text type="secondary">{v}</Text> },
  { title: 'Keyword', dataIndex: 'keyword', key: 'keyword', render: (v) => <Link>{v}</Link> },
  { title: 'Users', dataIndex: 'users', key: 'users', render: (v) => <Text type="secondary">{v}</Text>,
    sorter: true,
  },
  {
    title: 'Weekly Range', dataIndex: 'weeklyRange', key: 'weeklyRange',
    sorter: true,
    render: () => (
      <span>
        <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#1677ff', marginRight: 6 }} />
        <Text type="secondary">Status</Text>
      </span>
    ),
  },
];

export default function OnlineSearchSection() {
  return (
    <Card
      title="Online Top Search"
      extra={<EllipsisOutlined style={{ fontSize: 18, color: 'rgba(0,0,0,0.45)' }} />}
      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', borderRadius: 4 }}
      styles={{ body: { paddingTop: 12 } }}
    >
      {/* Metrics row */}
      <div style={{ display: 'flex', gap: 32, marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'rgba(0,0,0,0.45)', fontSize: 13 }}>
            Search Users <InfoCircleOutlined style={{ fontSize: 12 }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 4 }}>
            <div>
              <span style={{ fontSize: 28, fontWeight: 500, color: 'rgba(0,0,0,0.85)' }}>12,321</span>
              <span style={{ marginLeft: 8, color: '#f5222d', fontSize: 13 }}>
                17.1 <CaretUpOutlined />
              </span>
            </div>
            <div style={{ width: 100, height: 36 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={searchWaveData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
                  <defs>
                    <linearGradient id="searchGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1677ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1677ff" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#1677ff" fill="url(#searchGrad)" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'rgba(0,0,0,0.45)', fontSize: 13 }}>
            Per Capita Search <InfoCircleOutlined style={{ fontSize: 12 }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 4 }}>
            <div>
              <span style={{ fontSize: 28, fontWeight: 500, color: 'rgba(0,0,0,0.85)' }}>2.7</span>
              <span style={{ marginLeft: 8, color: '#f5222d', fontSize: 13 }}>
                26.2 <CaretUpOutlined />
              </span>
            </div>
            <div style={{ width: 100, height: 36 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={searchWaveData.map((d, i) => ({ v: [25, 35, 45, 30, 50, 40, 35, 42][i] }))} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
                  <defs>
                    <linearGradient id="perGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1677ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1677ff" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#1677ff" fill="url(#perGrad)" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <Table
        dataSource={searchTableData.slice(0, 5)}
        columns={columns}
        pagination={{ pageSize: 5, total: 15, size: 'small', showSizeChanger: false }}
        size="small"
        rowKey="key"
      />
    </Card>
  );
}
