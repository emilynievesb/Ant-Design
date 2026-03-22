import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { storeConversion } from '../data/mockData';

function CircularGauge({ value, active }) {
  const data = [
    { value: value },
    { value: 100 - value },
  ];
  const color = active ? '#1677ff' : '#d9d9d9';

  return (
    <div style={{ width: 40, height: 40, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={14}
            outerRadius={19}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            strokeWidth={0}
          >
            <Cell fill={color} />
            <Cell fill="#f0f0f0" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function StoreConversionSection() {
  const [activeStore, setActiveStore] = useState('Store-1');

  return (
    <div style={{
      background: '#fff',
      borderRadius: 4,
      marginBottom: 24,
      boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', borderBottom: '1px solid #f0f0f0' }}>
        {storeConversion.map((store) => {
          const isActive = activeStore === store.name;
          return (
            <div
              key={store.name}
              onClick={() => setActiveStore(store.name)}
              style={{
                flex: 1,
                padding: '16px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
                borderBottom: isActive ? '2px solid #1677ff' : '2px solid transparent',
                marginBottom: -1,
                borderRight: '1px solid #f0f0f0',
                minWidth: 0,
              }}
            >
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{
                  fontSize: 11,
                  color: 'rgba(0,0,0,0.45)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {store.name}
                </div>
                <div style={{
                  fontSize: 12,
                  color: 'rgba(0,0,0,0.45)',
                  marginBottom: 2,
                }}>
                  Conver...
                </div>
                <div style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: 'rgba(0,0,0,0.85)',
                }}>
                  {store.value}%
                </div>
              </div>
              <CircularGauge value={store.value} active={isActive} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
