import React, { useState } from 'react';
import QRCode from 'react-qr-code';

const USDTLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png" alt="USDT" className={className} />
);

const BSCLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/smartchain/info/logo.png" alt="BSC" className={className} />
);

const TRXLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/tron/info/logo.png" alt="TRX" className={className} />
);

const SOLLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/solana/info/logo.png" alt="SOL" className={className} />
);

const TONLogo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 56 56" className={className} xmlns="http://www.w3.org/2000/svg">
    <path fill="#0098EA" d="M28,56c15.5,0,28-12.5,28-28S43.5,0,28,0S0,12.5,0,28S12.5,56,28,56z"/>
    <path fill="#FFFFFF" d="M37.6,15.6H18.4c-3.5,0-5.7,3.8-4,6.9l11.8,20.5c0.8,1.3,2.7,1.3,3.5,0l11.8-20.5 C43.3,19.4,41.1,15.6,37.6,15.6L37.6,15.6z M26.3,36.8l-2.6-5l-6.2-11.1c-0.4-0.7,0.1-1.6,1-1.6h7.8L26.3,36.8L26.3,36.8z M38.5,20.7l-6.2,11.1l-2.6,5V19.1h7.8C38.4,19.1,38.9,20,38.5,20.7z"/>
  </svg>
);

interface UpgradeModalProps {
  onClose: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'lifetime'>('lifetime');
  const [paymentMethod, setPaymentMethod] = useState<'binance' | 'crypto'>('crypto');
  const [cryptoNetwork, setCryptoNetwork] = useState<string>('bsc');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  const [view, setView] = useState<'main' | 'crypto-networks' | 'crypto-deposit' | 'binance-deposit' | 'payment-proof'>('main');

  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [proofError, setProofError] = useState('');

  const binanceId = '521881922';

  const cryptoAddresses: Record<string, string> = {
    bsc: '0xe5bef3f944bb3ffbab737c7e98938d77ac423d6e',
    trx: 'TQqfAL9Y8mGXtaRWRciR2QdMEoihqHgVAY',
    ton: 'UQDofq2dEPluHqI_QEF86e8wcu7ndKxoiRDCiUSsUjoxcaBR'
  };
  
  const networks = [
    { id: 'bsc', name: 'BSC', fullName: 'BNB Smart Chain (BEP20)', Logo: BSCLogo },
    { id: 'trx', name: 'TRX', fullName: 'Tron (TRC20)', Logo: TRXLogo },
    { id: 'ton', name: 'TON', fullName: 'The Open Network (TON)', Logo: TONLogo }
  ];

  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubscribe = () => {
    if (paymentMethod === 'crypto') {
      setView('crypto-networks');
      return;
    }
    if (paymentMethod === 'binance') {
      setView('binance-deposit');
      return;
    }
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-md w-full p-8 text-center animate-fade-in-scale shadow-2xl border border-emerald-100 dark:border-emerald-900/30">
          <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Welcome to Pro!</h2>
          <p className="text-slate-600 dark:text-slate-300">Your subscription is active. Enjoy an ad-free experience with exclusive features.</p>
        </div>
      </div>
    );
  }

  const renderCryptoNetworks = () => (
    <div className="p-6 h-full flex flex-col bg-white dark:bg-slate-900">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => setView('main')} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Choose Network</h3>
      </div>
      
      <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {networks.map(net => (
          <div 
            key={net.id}
            onClick={() => {
              setCryptoNetwork(net.id);
              setView('crypto-deposit');
            }}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-colors bg-white dark:bg-slate-900"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">{net.name}</span>
                  <span className="text-slate-500 dark:text-slate-400 text-sm ml-2">{net.fullName}</span>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              <p>Est. arrival 1 mins</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCryptoDeposit = () => {
    const network = networks.find(n => n.id === cryptoNetwork);
    const address = cryptoAddresses[cryptoNetwork] || '';
    const amount = selectedPlan === 'lifetime' ? '9.99' : '2.99';
    
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 relative">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button onClick={() => setView('crypto-networks')} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            Deposit USDT
          </h3>
          <div className="flex gap-2">
            <button className="p-2 -mr-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </button>
            <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar pb-24 flex-1">
          <div className="flex justify-center mb-8 relative">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative">
              <QRCode value={address} size={200} />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg p-1">
                  <USDTLogo className="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
              <p className="text-sm text-blue-600/70 dark:text-blue-400/70 mb-1 font-medium">Selected Plan</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900 dark:text-white capitalize">{selectedPlan} Plan</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-xl">${amount}</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Network</p>
              <div className="flex items-center gap-3">
                {network && <network.Logo className="w-8 h-8 shrink-0" />}
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-lg">{network?.name}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{network?.fullName}</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Deposit Address</p>
              <div className="flex gap-2 items-start">
                <div className="flex-1 font-medium text-base break-all text-yellow-600 dark:text-yellow-500 select-all leading-relaxed">
                  {address}
                </div>
                <button 
                  onClick={() => handleCopy(address)}
                  className="p-2 h-fit bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 transition-colors mt-0.5 shrink-0"
                >
                  {isCopied ? (
                    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-900 absolute bottom-0 left-0 right-0 rounded-b-2xl z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t dark:border-slate-800">
          <button
            onClick={() => setView('payment-proof')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors text-[15px] shadow-lg shadow-blue-600/20"
          >
            Upload Payment Proof
          </button>
        </div>
      </div>
    );
  };

  const renderBinanceDeposit = () => {
    const amount = selectedPlan === 'lifetime' ? '9.99' : '2.99';
    
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 relative">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button onClick={() => setView('main')} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            Binance Pay
          </h3>
          <div className="flex gap-2">
            <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar pb-24 flex-1">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-[#FCD535]/10 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-[#FCD535]" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-3.5-8.5l3.5-3.5 3.5 3.5-1.414 1.414L12 10.828l-2.086 2.086L8.5 11.5z" />
              </svg>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
              <p className="text-sm text-blue-600/70 dark:text-blue-400/70 mb-1 font-medium">Selected Plan</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900 dark:text-white capitalize">{selectedPlan} Plan</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-xl">${amount}</span>
              </div>
            </div>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Binance Pay ID</p>
              <div className="flex gap-2 items-center">
                <div className="flex-1 font-bold text-2xl text-slate-900 dark:text-white select-all">
                  {binanceId}
                </div>
                <button 
                  onClick={() => handleCopy(binanceId)}
                  className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-colors shrink-0"
                >
                  {isCopied ? (
                    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 font-medium">Please send the exact amount to this Binance Pay ID.</p>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-900 absolute bottom-0 left-0 right-0 rounded-b-2xl z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t dark:border-slate-800">
          <button 
            onClick={() => setView('payment-proof')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors text-[15px] shadow-lg shadow-blue-600/20"
          >
            Upload Payment Proof
          </button>
        </div>
      </div>
    );
  };

  const renderPaymentProof = () => {
    const handleSubmitProof = () => {
      if (!name.trim()) {
        setProofError('Please enter your name');
        return;
      }
      if (!whatsapp.trim()) {
        setProofError('Please enter your WhatsApp number');
        return;
      }
      if (!transactionId.trim() && !screenshot) {
        setProofError('Please provide either a transaction ID or a screenshot');
        return;
      }
      
      setProofError('');
      setIsProcessing(true);
      
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      }, 2000);
    };

    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 relative">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button onClick={() => setView(paymentMethod === 'binance' ? 'binance-deposit' : 'crypto-deposit')} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Payment Proof
          </h3>
          <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar pb-24 flex-1">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Please provide your details and upload the payment proof so we can verify and activate your subscription.
          </p>

          {proofError && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
              {proofError}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">WhatsApp Number <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white" 
              />
            </div>

            <div className="pt-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Upload Screenshot <span className="text-slate-400 font-normal">(Optional)</span></label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-700 border-dashed rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer relative">
                <div className="space-y-1 text-center w-full">
                  {screenshot ? (
                    <div className="flex flex-col items-center">
                      <svg className="mx-auto h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="mt-2 block text-sm font-medium text-slate-900 dark:text-white truncate max-w-[200px]">{screenshot.name}</span>
                      <button onClick={(e) => { e.preventDefault(); setScreenshot(null); }} className="mt-1 text-xs text-red-500 hover:text-red-600 font-medium">Remove file</button>
                    </div>
                  ) : (
                    <>
                      <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <div className="flex text-sm text-slate-600 dark:text-slate-400 justify-center w-full">
                        <label className="relative cursor-pointer bg-transparent rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 focus-within:outline-none w-full">
                          <span>Choose file</span>
                          <input type="file" className="sr-only" accept="image/*" onChange={e => {
                            if (e.target.files && e.target.files[0]) {
                              setScreenshot(e.target.files[0]);
                            }
                          }} />
                        </label>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">PNG, JPG up to 5MB</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
              <span className="flex-shrink-0 mx-4 text-slate-400 text-sm font-medium">OR</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Transaction ID <span className="text-slate-400 font-normal">(Optional)</span></label>
              <input 
                type="text" 
                value={transactionId}
                onChange={e => setTransactionId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white font-mono text-sm" 
              />
            </div>
            
            <p className="text-[11px] text-amber-600 dark:text-amber-500 mt-2">
              * You must provide either a screenshot or a transaction ID to verify your payment.
            </p>
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-900 absolute bottom-0 left-0 right-0 rounded-b-2xl z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t dark:border-slate-800">
          <button
            onClick={handleSubmitProof}
            disabled={isProcessing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                Processing...
              </>
            ) : (
              <>Upload</>
            )}
          </button>
        </div>
      </div>
    );
  };

  const renderMainView = () => (
    <div className="flex flex-col h-full max-h-[85vh] overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 md:p-8 text-white relative shrink-0">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="flex items-center gap-3 mb-3">
          <span className="shiny-rgb-badge text-white font-black text-xs px-3.5 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-blue-500/30 border border-white/40 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-cyan-200 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            Premium
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Upgrade to Novafact Pro</h2>
        <p className="text-blue-100 max-w-md text-sm md:text-base">Unlock premium features, remove all ads, and get unlimited access to all verified facts.</p>
      </div>

      <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 bg-white dark:bg-slate-900 flex-1">
        
        {/* Left Column: Plans */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">Select a Plan</h3>
          
          <div className="space-y-4">
            <button 
              onClick={() => setSelectedPlan('monthly')}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                selectedPlan === 'monthly' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-900 dark:text-white">Monthly</span>
                <span className="font-bold text-slate-900 dark:text-white">$2.99<span className="text-sm font-normal text-slate-500 dark:text-slate-400">/mo</span></span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Billed monthly. Cancel anytime.</p>
            </button>

            <button 
              onClick={() => setSelectedPlan('lifetime')}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all relative ${
                selectedPlan === 'lifetime' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="absolute -top-3 right-4 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                BEST VALUE
              </div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-900 dark:text-white">Lifetime</span>
                <span className="font-bold text-slate-900 dark:text-white">$9.99<span className="text-sm font-normal text-slate-500 dark:text-slate-400">/once</span></span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Pay once, enjoy forever.</p>
            </button>
          </div>

          <div className="mt-8 hidden md:block">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3 uppercase tracking-wider">Pro Features</h3>
            <ul className="space-y-3">
              {['Ad-free experience', 'Unlimited AI Research', 'Early access to new features', 'Priority support'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Payment */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">Payment Method</h3>
          
          <div className="space-y-3 mb-6">
            <div 
              onClick={() => setPaymentMethod('binance')}
              className={`w-full p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'binance' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-[#FCD535]" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-3.5-8.5l3.5-3.5 3.5 3.5-1.414 1.414L12 10.828l-2.086 2.086L8.5 11.5z" />
                  </svg>
                  <span className="font-semibold text-slate-900 dark:text-white">Binance Pay</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'binance' ? 'border-blue-600' : 'border-slate-300'}`}>
                  {paymentMethod === 'binance' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                </div>
              </div>
            </div>

            <div 
              onClick={() => setPaymentMethod('crypto')}
              className={`w-full p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'crypto' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <USDTLogo className="w-6 h-6 shrink-0" />
                  <span className="font-semibold text-slate-900 dark:text-white">Crypto Pay</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'crypto' ? 'border-blue-600' : 'border-slate-300'}`}>
                  {paymentMethod === 'crypto' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={handleSubscribe}
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 shrink-0"
          >
            <>Continue to Pay {selectedPlan === 'lifetime' ? '$9.99' : '$2.99'}</>
          </button>
          <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1.5 shrink-0">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Secure 256-bit encryption
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white dark:bg-slate-900 rounded-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden relative flex flex-col ${view === 'main' ? 'max-w-4xl max-h-[90vh]' : 'max-w-[420px] h-[720px] max-h-[90vh]'}`}>
        {view === 'main' && renderMainView()}
        {view === 'crypto-networks' && renderCryptoNetworks()}
        {view === 'crypto-deposit' && renderCryptoDeposit()}
        {view === 'binance-deposit' && renderBinanceDeposit()}
        {view === 'payment-proof' && renderPaymentProof()}
      </div>
    </div>
  );
};

export default UpgradeModal;
