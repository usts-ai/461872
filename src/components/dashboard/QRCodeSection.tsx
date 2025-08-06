import React, { useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'react-qr-code';

interface QRCodeSectionProps {
  userName: string;
  braceletId: string;
  balance: number;
  lastRecharge: string;
}

const QRCodeSection: React.FC<QRCodeSectionProps> = ({ 
  userName, 
  braceletId, 
  balance, 
  lastRecharge 
}) => {
  const [rechargeAmount, setRechargeAmount] = useState<number>(20);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);

  const qrValue = `https://cashflow-rfid.fr/recharge?bracelet=${braceletId}&amount=${rechargeAmount}`;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const handleRechargeClick = () => {
    setShowConfirmation(true);
    // Simulation d'une recharge - dans un vrai scénario, on dirigerait vers une page de paiement
    setTimeout(() => {
      setShowConfirmation(false);
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
    },
    tap: { scale: 0.95 }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      whileHover={{ 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">Bracelet RFID</h3>
        <p className="text-sm text-gray-500">Rechargez votre bracelet en scannant le QR code</p>
      </div>
      
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="bg-gray-50 rounded-xl p-4 mb-2">
            <motion.div
              initial={{ opacity: 0, rotate: -5 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ rotate: 2, scale: 1.03 }}
            >
              <QRCode
                size={180}
                value={qrValue}
                viewBox={`0 0 256 256`}
              />
            </motion.div>
          </div>
          <p className="text-sm text-gray-500 text-center">Scannez ce QR code pour recharger le bracelet</p>
          <div className="text-center mt-2">
            <p className="text-lg font-bold text-gray-800">{userName}</p>
            <p className="text-xs text-gray-500">ID: {braceletId}</p>
          </div>
        </div>
        
        <div className="flex flex-col">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Solde actuel</span>
              <span className="text-lg font-bold text-[#007BFF]">{balance.toFixed(2)}€</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#007BFF] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(balance / 50 * 100, 100)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
          
          <div className="mb-6">
            <label htmlFor="amount" className="block text-sm font-medium text-gray-600 mb-2">
              Montant à recharger (€)
            </label>
            <div className="flex items-center space-x-2">
              {[10, 20, 50].map((amount) => (
                <motion.button
                  key={amount}
                  type="button"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => setRechargeAmount(amount)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                    rechargeAmount === amount 
                      ? 'bg-[#007BFF] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {amount}€
                </motion.button>
              ))}
              <input 
                type="number" 
                id="amount"
                min="5"
                step="5"
                value={rechargeAmount}
                onChange={(e) => setRechargeAmount(parseInt(e.target.value))}
                className="block w-full py-1.5 px-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-700"
              />
            </div>
          </div>
          
          <div className="text-sm text-gray-500 mb-4">
            Dernière recharge: {formatDate(lastRecharge)}
          </div>
          
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={handleRechargeClick}
            disabled={showConfirmation}
            className={`w-full py-2 px-4 rounded-lg font-medium text-white transition-colors ${
              showConfirmation 
                ? 'bg-green-500' 
                : 'bg-[#007BFF] hover:bg-blue-600'
            }`}
          >
            {showConfirmation ? 'QR Code généré !' : 'Générer QR Code'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default QRCodeSection;
