import React from 'react';
import { motion } from 'framer-motion';
import { Transaction } from '../../data/mockData';

interface TransactionsListProps {
  transactions: Transaction[];
}

const TransactionsList: React.FC<TransactionsListProps> = ({ transactions }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit'
    }).format(date);
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      whileHover={{ 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">Transactions récentes</h3>
        <p className="text-sm text-gray-500">Liste des dernières activités sur la plateforme</p>
      </div>
      
      <motion.div 
        className="divide-y divide-gray-100"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {transactions.map((transaction, index) => (
          <motion.div 
            key={transaction.id} 
            className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
            variants={itemVariants}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-full ${transaction.type === 'recharge' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {transaction.type === 'recharge' ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  )}
                </div>
                
                <div>
                  <p className="font-medium text-gray-800">
                    {transaction.type === 'recharge' ? 'Recharge bracelet' : transaction.productName || 'Achat'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {transaction.type === 'purchase' && transaction.merchantName 
                      ? `Chez ${transaction.merchantName}` 
                      : 'Via paiement électronique'}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(transaction.timestamp)}</p>
                </div>
              </div>
              
              <div className={`text-lg font-bold ${transaction.type === 'recharge' ? 'text-green-600' : 'text-red-600'}`}>
                {transaction.type === 'recharge' ? '+' : ''}{transaction.amount}€
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="p-6 bg-gray-50 border-t border-gray-100">
        <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium rounded-lg transition-colors">
          Voir toutes les transactions
        </button>
      </div>
    </motion.div>
  );
};

export default TransactionsList;
