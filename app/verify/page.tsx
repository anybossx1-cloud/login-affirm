import { X } from 'lucide-react';
import LoginPage from '../page'; // Reutilizamos el fondo de la página anterior

export default function VerifyPage() {
  return (
    <div className="relative">
      {/* Fondo desenfocado o bloqueado (simulando la página de atrás) */}
      <div className="opacity-50 pointer-events-none">
        <LoginPage />
      </div>

      {/* Overlay Oscuro */}
      <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-50">
        {/* Modal Blanco */}
        <div className="bg-white w-full max-w-[460px] rounded-2xl shadow-2xl p-8 relative flex flex-col items-center">
          
          <button className="absolute top-6 left-6 text-gray-400 hover:text-black">
            <X className="w-6 h-6" />
          </button>

          <div className="mt-8 text-center space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">We just texted you</h2>
            <p className="text-gray-600 px-8">
              Please enter the verification code we just sent to <span className="font-semibold text-black">(380) 275-3228</span>.
            </p>
          </div>

          {/* Inputs del Código */}
          <div className="flex gap-2 my-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="w-12 h-16 border-b-2 border-gray-300 flex items-center justify-center">
                <span className="text-4xl text-gray-300 font-light">0</span>
              </div>
            ))}
          </div>

          <button className="text-[#0000cc] font-bold text-lg hover:underline underline-offset-4 mb-4">
            Didn't get a code?
          </button>
        </div>
      </div>
    </div>
  );
}