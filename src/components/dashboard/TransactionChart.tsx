import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { motion } from 'framer-motion';

interface TransactionChartProps {
  data: Array<{
    date: string;
    recharges: number;
    achats: number;
  }>;
}

const TransactionChart: React.FC<TransactionChartProps> = ({ data }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800">Volume des transactions</h3>
        <p className="text-sm text-gray-500">Nombre de transactions par type et par jour</p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#9CA3AF', fontSize: 12 }} 
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              tick={{ fill: '#9CA3AF', fontSize: 12 }} 
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                border: 'none'
              }}
              formatter={(value: number, name: string) => [value, name === 'recharges' ? 'Recharges' : 'Achats']}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '15px' }} 
              formatter={(value) => (
                <span style={{ color: '#6B7280', fontSize: '12px' }}>
                  {value === 'recharges' ? 'Recharges' : 'Achats'}
                </span>
              )}
            />
            <Bar 
              dataKey="recharges" 
              name="recharges" 
              fill="#007BFF" 
              radius={[4, 4, 0, 0]} 
              barSize={20} 
            />
            <Bar 
              dataKey="achats" 
              name="achats" 
              fill="#40E0D0" 
              radius={[4, 4, 0, 0]} 
              barSize={20} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 flex justify-between items-center">
        <div>
          <span className="text-sm text-gray-500">Total recharges</span>
          <p className="text-xl font-bold text-gray-800">{data.reduce((acc, curr) => acc + curr.recharges, 0)} opérations</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Total achats</span>
          <p className="text-xl font-bold text-gray-800">{data.reduce((acc, curr) => acc + curr.achats, 0)} transactions</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionChart;
