'use client';

import { useState } from 'react';

export default function POSDashboard() {
  const [cart, setCart] = useState([
    { id: 1, name: 'AquaDrop 5L Box', quantity: 2, price: 4.99 },
    { id: 2, name: 'AquaDrop 1L Bottle', quantity: 5, price: 1.50 }
  ]);
  const [isPrinting, setIsPrinting] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    setIsPrinting(true);
    // Give the DOM a tiny fraction of a second to render the print view, then trigger the hardware
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
      setCart([]); // Clear cart after successful transaction
    }, 150);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      
      {/* 1. MAIN POS TERMINAL (Hidden during thermal printing) */}
      <div className="flex-1 p-6 print:hidden">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">AquaDrop POS</h1>
            <p className="text-gray-500 font-medium mt-1">Walk-In Customer Terminal</p>
          </div>
          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold text-sm">
            Status: Online (Connected to InnoDB)
          </div>
        </header>

        <div className="grid grid-cols-3 gap-6">
          {/* Mock Product Catalog */}
          <div className="col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold mb-4">Quick Add</h2>
            <div className="grid grid-cols-3 gap-4">
              {['5L Box', '1L Bottle', '10L Jug', 'Cup Stack', 'Cooler Stand'].map(item => (
                <button key={item} className="h-32 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center transition-all">
                  <span className="font-semibold text-gray-700">{item}</span>
                  <span className="text-sm text-gray-400 mt-1">Tap to add</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cart & Checkout Panel */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col h-[calc(100vh-140px)]">
            <h2 className="text-xl font-bold mb-4">Current Order</h2>
            
            <div className="flex-1 overflow-y-auto pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-800">{item.name}</div>
                    <div className="text-sm text-gray-500">${item.price.toFixed(2)} x {item.quantity}</div>
                  </div>
                  <div className="font-bold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-gray-100">
              <div className="flex justify-between items-center text-xl font-black text-gray-900 mb-6">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95 flex justify-center items-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                Complete & Print Receipt
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. THERMAL PRINTER RENDER BLOCK (Only visible to the hardware printer via CSS) */}
      <div className="hidden print:block print:w-[80mm] print:text-black print:bg-white text-sm font-mono p-0 m-0">
        <div className="text-center font-bold text-xl mb-1">AQUADROP ENTERPRISE</div>
        <div className="text-center text-xs mb-4">Walk-In Local Order</div>
        <div className="text-center mb-4 pb-2 border-b border-black border-dashed">
          Invoice: INV-{Math.random().toString(36).substr(2, 9).toUpperCase()}
        </div>
        
        <table className="w-full mb-4">
          <thead>
            <tr className="border-b border-black">
              <th className="text-left pb-1">Item</th>
              <th className="text-right pb-1">Qty</th>
              <th className="text-right pb-1">Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, idx) => (
              <tr key={idx}>
                <td className="text-left py-1">{item.name}</td>
                <td className="text-right py-1">{item.quantity}</td>
                <td className="text-right py-1">${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="text-right font-bold mt-4 border-t border-black border-dashed pt-2 text-lg">
          TOTAL: ${total.toFixed(2)}
        </div>
        
        <div className="text-center mt-8 text-xs">
          Thank you for your business!<br/>
          Served at: {new Date().toLocaleTimeString()}
        </div>
      </div>

    </div>
  );
}
