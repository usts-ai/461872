import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion } from 'framer-motion';

interface RechargeChartProps {
  data: Array<{
    date: string;
    amount: number;
  }>;
}

const RechargeChart: React.FC<RechargeChartProps> = ({ data }) => {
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
        <h3 className="text-lg font-bold text-gray-800">Montant des recharges</h3>
        <p className="text-sm text-gray-500">Évolution des recharges de bracelets sur les 7 derniers jours</p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#007BFF" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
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
              tickFormatter={(value) => `${value}€`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                border: 'none'
              }}
              formatter={(value: number) => [`${value}€`, 'Montant']}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Area 
              type="monotone" 
              dataKey="amount" 
              stroke="#007BFF" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorAmount)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 flex justify-between items-center">
        <div>
          <span className="text-sm text-gray-500">Total de la période</span>
          <p className="text-xl font-bold text-gray-800">{data.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}€</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Moyenne par jour</span>
          <p className="text-xl font-bold text-gray-800">
            {Math.round(data.reduce((acc, curr) => acc + curr.amount, 0) / data.length).toLocaleString()}€
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default RechargeChart;
