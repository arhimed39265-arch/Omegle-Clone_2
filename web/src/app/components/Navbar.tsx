// "use client"; // Обязательно пишем это первой строкой, так как используем motion

// import Link from 'next/link';
// import { motion } from 'motion/react';
// import { Video, User } from 'lucide-react';

// export default function Navbar() {
//   return (
//     <motion.nav 
//       // Анимация: панель выезжает сверху (от y: -50 к y: 0) и плавно появляется
//       initial={{ y: -50, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.5 }}
//       // Стили Tailwind: фиксированная высота, темный фон, контент распределен по краям
//       className="w-full h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 text-white"
//     >
//       {/* Логотип */}
//       <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:text-blue-400 transition-colors">
//         <Video className="w-6 h-6 text-blue-500" />
//         <span>OmegleClone</span>
//       </Link>

//       {/* Ссылки навигации */}
//       <div className="flex items-center gap-6 font-medium">
//         <Link href="/" className="hover:text-blue-400 transition-colors">Главная</Link>
//         <Link href="/chat" className="hover:text-blue-400 transition-colors">Чат</Link>
//       </div>

//       {/* Кнопка профиля / входа */}
//       <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
//         <User className="w-5 h-5" />
//         <span>Войти</span>
//       </button>
//     </motion.nav>
//   );
// }

'use client'

import React from "react";
import { motion } from "motion/react";
import { Sparkle } from "lucide-react";

function Navbar({show}:{show:Boolean}) {
    if(!show){
        return null
    }
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-30 bg-black/50 backdrop-blur border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">

        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10">
          <Sparkle size={18} color="white" />
        </span>

        <span className="text-lg font-semibold tracking-tight text-white">
          Incognito
        </span>

      </div>
    </motion.div>
  );
}

export default Navbar;