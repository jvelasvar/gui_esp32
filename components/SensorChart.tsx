
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SensorDataPoint } from '../types';

interface SensorChartProps {
  data: SensorDataPoint[];
}

const SensorChart: React.FC<SensorChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis 
          dataKey="timestamp" 
          tickFormatter={(time) => new Date(time).toLocaleTimeString()}
          stroke="#9ca3af"
          tick={{ fill: '#9ca3af' }}
        />
        <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1f2937',
            borderColor: '#374151',
            color: '#f9fafb',
          }}
          labelFormatter={(label) => new Date(label).toLocaleString()}
        />
        <Legend wrapperStyle={{ color: '#f9fafb' }} />
        <Line type="monotone" dataKey="sensor1" name="Sensor 1" stroke="#22d3ee" strokeWidth={2} dot={false} isAnimationActive={false} />
        <Line type="monotone" dataKey="sensor2" name="Sensor 2" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
        <Line type="monotone" dataKey="sensor3" name="Sensor 3" stroke="#f59e0b" strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SensorChart;
