
import React from 'react';

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, colorClass }) => {
  return (
    <div className={`bg-surface rounded-lg shadow-lg p-4 flex items-center border-l-4 ${colorClass}`}>
      <div className="p-3 bg-overlay rounded-full mr-4">
        {icon}
      </div>
      <div>
        <p className="text-sm text-subtle font-medium">{title}</p>
        <p className="text-2xl font-bold text-text">{value.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default StatCard;
