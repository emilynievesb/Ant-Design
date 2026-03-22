import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, Brush,
} from 'recharts';
import { trafficPaymentsData } from '../data/mockData';

export default function TrafficPaymentsChart() {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 4,
      padding: '20px 24px',
      boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
    }}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trafficPaymentsData} margin={{ top: 10, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis
            dataKey="time"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.45)' }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.45)' }}
            domain={[0, 130]}
            ticks={[0, 20, 40, 60, 80, 100, 120]}
          />
          <Tooltip
            contentStyle={{ borderRadius: 4, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
          />
          <Legend
            wrapperStyle={{ paddingTop: 8, fontSize: 13 }}
            iconType="plainline"
            formatter={(value) => <span style={{ color: 'rgba(0,0,0,0.65)' }}>{value}</span>}
          />
          <Line
            type="linear"
            dataKey="traffic"
            name="Traffic"
            stroke="#1677ff"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="linear"
            dataKey="payments"
            name="Payments"
            stroke="#52c41a"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Brush
            dataKey="time"
            height={20}
            stroke="#f0f0f0"
            fill="#fafafa"
            travellerWidth={6}
            startIndex={0}
            endIndex={trafficPaymentsData.length - 1}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
