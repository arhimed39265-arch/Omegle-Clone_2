// import Link from 'next/link';
// import { Github, Twitter } from 'lucide-react';

// export default function Footer() {
//   return (
//     <footer className="w-full bg-gray-900 border-t border-gray-800 py-6 text-gray-400">
//       <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-4">
        
//         {/* Ссылки на служебные страницы */}
//         <div className="flex gap-6 text-sm">
//           <Link href="/rules" className="hover:text-white transition-colors">Правила</Link>
//           <Link href="/privacy" className="hover:text-white transition-colors">Конфиденциальность</Link>
//           <Link href="/contact" className="hover:text-white transition-colors">Контакты</Link>
//         </div>

//         {/* Иконки социальных сетей */}
//         <div className="flex gap-4">
//           <a href="#" className="hover:text-blue-400 transition-colors">
//             <Twitter className="w-5 h-5" />
//           </a>
//           <a href="#" className="hover:text-white transition-colors">
//             <Github className="w-5 h-5" />
//           </a>
//         </div>

//         {/* Копирайт */}
//         <p className="text-xs mt-2">
//           © 2026 OmegleClone. Все права защищены.
//         </p>
//       </div>
//     </footer>
//   );
// }

// components/Footer.tsx
'use client';
import React from 'react';

function Footer() {
  return (
    <div className="relative z-10 text-center py-6 text-xs text-zinc-500 bg-black border-b border-white/10">
      &copy; {new Date().getFullYear()} Incognito | Anonymous Video/Voice chat
    </div>
  );
}

export default Footer;
