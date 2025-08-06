import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StatCard from '../components/dashboard/StatCard';
import RechargeChart from '../components/dashboard/RechargeChart';
import TransactionsList from '../components/dashboard/TransactionsList';
import TransactionChart from '../components/dashboard/TransactionChart';
import MerchantPieChart from '../components/dashboard/MerchantPieChart';
import QRCodeSection from '../components/dashboard/QRCodeSection';
import { 
  mockTransactions, 
  mockUsers, 
  mockDashboardStats, 
  rechargeData,
  transactionData,
  merchantData
} from '../data/mockData';

const Dashboard: React.FC = () => {
  useEffect(() => {
    document.title = 'CashFlow RFID | Tableau de Bord';
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 50
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <motion.section 
          className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] opacity-90"></div>
            <div className="absolute inset-0">
              {/* Abstract shapes for background */}
              <motion.div
                className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-white opacity-10"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0]
                }}
                transition={{
                  duration: 8,
                  ease: "easeInOut",
                  times: [0, 0.5, 1],
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              <motion.div
                className="absolute bottom-1/3 left-1/3 w-32 h-32 rounded-full bg-white opacity-10"
                animate={{ 
                  scale: [1, 1.2, 1],
                  x: [0, -30, 0],
                  y: [0, 30, 0]
                }}
                transition={{
                  duration: 6,
                  ease: "easeInOut",
                  times: [0, 0.5, 1],
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              <motion.div
                className="absolute top-2/3 right-1/3 w-48 h-48 rounded-full bg-white opacity-10"
                animate={{ 
                  scale: [1, 1.1, 1],
                  x: [0, 40, 0],
                  y: [0, -40, 0]
                }}
                transition={{
                  duration: 10,
                  ease: "easeInOut",
                  times: [0, 0.5, 1],
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div 
              className="text-center mb-12"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Système Cashless RFID
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-blue-100">
                Gérez vos bracelets et transactions en toute simplicité
              </p>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={childVariants}>
                <StatCard 
                  title="Utilisateurs Totaux" 
                  value={mockDashboardStats.totalUsers} 
                  icon={
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                  color="bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
                  growthValue={8.2}
                  growthText="depuis le mois dernier"
                />
              </motion.div>
              
              <motion.div variants={childVariants}>
                <StatCard 
                  title="Utilisateurs Actifs" 
                  value={mockDashboardStats.activeUsers} 
                  icon={
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  }
                  color="bg-gradient-to-r from-[#7B1FA2] to-[#FF6F00]"
                  growthValue={5.4}
                  growthText="depuis la semaine dernière"
                />
              </motion.div>
              
              <motion.div variants={childVariants}>
                <StatCard 
                  title="Transactions Totales" 
                  value={mockDashboardStats.totalTransactions} 
                  icon={
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  }
                  color="bg-gradient-to-r from-[#FF6F00] to-[#FF9800]"
                  growthValue={12.7}
                  growthText="depuis le mois dernier"
                />
              </motion.div>
              
              <motion.div variants={childVariants}>
                <StatCard 
                  title="Volume Total (€)" 
                  value={mockDashboardStats.totalVolume.toLocaleString()} 
                  icon={
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                  color="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50]"
                  growthValue={9.3}
                  growthText="depuis le mois dernier"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
        
        {/* Dashboard Content */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* First Row - Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <RechargeChart data={rechargeData} />
              <TransactionChart data={transactionData} />
            </div>
            
            {/* Second Row - QR Code & Merchants */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <QRCodeSection 
                userName={mockUsers[0].name}
                braceletId={mockUsers[0].braceletId}
                balance={mockUsers[0].balance}
                lastRecharge={mockUsers[0].lastRecharge}
              />
              <MerchantPieChart data={merchantData} />
            </div>
            
            {/* Third Row - Transactions List */}
            <div className="grid grid-cols-1 gap-8">
              <TransactionsList transactions={mockTransactions} />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
