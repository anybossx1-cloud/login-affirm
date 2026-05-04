'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, CircleHelp, User, Lock, Key, X } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [showVerify, setShowVerify] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isExpired, setIsExpired] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Detectar cuando se completa el código
  useEffect(() => {
    if (otp.every(digit => digit !== '')) {
      // Si todos los campos están llenos, mostramos el error
      setIsExpired(true);
    } else {
      setIsExpired(false);
    }
  }, [otp]);

  const handleChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f7f9] flex flex-col items-center p-6 text-[#000033] relative">
      
      {/* Header */}
      <header className="w-full flex justify-between items-center max-w-5xl mb-12">
        <ArrowLeft className="w-6 h-6 cursor-pointer text-slate-600" />
        <div className="relative w-24 h-8">
          <Image src="/affirmlogo.png" alt="Affirm Logo" fill className="object-contain" priority />
        </div>
        <CircleHelp className="w-6 h-6 cursor-pointer text-slate-600" />
      </header>

      {/* Contenedor Principal */}
      <div className={`w-full max-w-[440px] flex flex-col items-center transition-opacity ${showVerify ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
        <div className="border-2 border-[#000033] p-2 rounded-full mb-6">
          <User className="w-6 h-6 text-[#000033]" />
        </div>
        
        <h1 className="text-3xl font-semibold mb-8 self-start">Log in</h1>

        <div className="w-full space-y-6">
          <input 
            type="text" 
            placeholder="Mobile number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full p-5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg"
          />

          <a href="#" className="block text-[#0000cc] font-semibold underline underline-offset-4">
            New number? Update your account.
          </a>

          <button 
            onClick={() => setShowVerify(true)}
            className="w-full bg-[#000033] text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-lg shadow-sm"
          >
            <Lock className="w-5 h-5" />
            Continue
          </button>

          <p className="text-[15px] text-gray-600 text-center px-4 leading-snug">
            We'll send you a verification code via SMS. Message and data rates may apply.
          </p>

          <a href="#" className="block text-center text-[#0000cc] font-semibold underline underline-offset-4 text-lg">
            Don't have an account? Create one.
          </a>

          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">Or, if you have a passkey</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <button className="w-full border border-gray-400 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-lg">
            <Key className="w-5 h-5 text-blue-600" />
            Log in with passkey
          </button>
        </div>

        <footer className="mt-12 text-[13px] text-gray-600 leading-relaxed text-center">
          By continuing, I agree to Affirm's <a href="#" className="underline font-bold text-slate-800">Terms of Service</a> and authorize Affirm to obtain, use, and share consumer reports about me. See our <a href="#" className="underline font-bold text-slate-800">Privacy Policy</a> to learn more.
        </footer>
      </div>

      {/* MODAL DE VERIFICACIÓN */}
      {showVerify && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-50 backdrop-blur-[2px]">
          <div className="bg-white w-full max-w-[460px] rounded-2xl shadow-2xl p-8 relative flex flex-col items-center animate-in fade-in zoom-in duration-200">
            
            <button 
              onClick={() => {
                setShowVerify(false);
                setIsExpired(false);
                setOtp(['', '', '', '', '', '']);
              }} 
              className="absolute top-6 left-6 text-gray-400 hover:text-black transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Banner de Código Expirado */}
            {isExpired && (
              <div className="w-full bg-[#fee2e2] text-[#1f2937] p-4 rounded-lg mb-6 text-center font-medium animate-in slide-in-from-top-2 duration-300">
                Verification code expired.
              </div>
            )}

            <div className={`${isExpired ? 'mt-2' : 'mt-8'} text-center space-y-4`}>
              <h2 className="text-3xl font-bold text-slate-900">We just texted you</h2>
              <p className="text-gray-600 px-8 leading-relaxed">
                Please enter the verification code we just sent to <span className="font-semibold text-black">{phoneNumber || '(380) 275-3228'}</span>.
              </p>
            </div>

            <div className="flex gap-3 my-12">
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  value={data}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`w-12 h-16 border-b-2 ${isExpired ? 'border-red-500 text-red-600' : 'border-gray-300 text-slate-900'} text-center text-4xl focus:outline-none font-light italic bg-transparent transition-colors`}
                />
              ))}
            </div>

            <button className="text-[#0000cc] font-bold text-lg hover:underline underline-offset-4 mb-4">
              Didn't get a code?
            </button>
          </div>
        </div>
      )}
    </main>
  );
}