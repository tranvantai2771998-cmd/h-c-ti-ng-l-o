import { IllustratedMedia } from './IllustratedMedia';

interface LaoMnemonicArtProps {
  id: string;
  alt: string;
  imageSrc?: string;
  className?: string;
}

function renderStorybookSvg(id: string) {
  switch (id) {
    // 1. ຂ — Trứng (fallback SVG if image unavailable)
    case 'kho-khai':
      return (
        <g>
          <ellipse cx="32" cy="46" rx="22" ry="9" fill="#D99B52" stroke="#3A2D24" strokeWidth="2" />
          <path d="M14 45 Q32 53 50 45" fill="none" stroke="#8C5A2B" strokeWidth="1.8" />
          <ellipse cx="26" cy="34" rx="9" ry="12" transform="rotate(-10 26 34)" fill="#FFF6E5" stroke="#3A2D24" strokeWidth="2" />
          <ellipse cx="39" cy="35" rx="8.5" ry="11.5" transform="rotate(12 39 35)" fill="#F9E5C8" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="24" cy="31" r="1.4" fill="#B57B42" />
          <circle cx="28" cy="36" r="1.2" fill="#B57B42" />
          <circle cx="38" cy="33" r="1.4" fill="#B57B42" />
        </g>
      );

    // 2. ສ — Con hổ
    case 'so-sua':
    case 'v22':
      return (
        <g>
          <circle cx="20" cy="20" r="6" fill="#F29438" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="44" cy="20" r="6" fill="#F29438" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="32" cy="34" r="17" fill="#F29438" stroke="#3A2D24" strokeWidth="2" />
          <path d="M27 18 L29 24 M32 17 L32 25 M37 18 L35 24" stroke="#3A2D24" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="32" cy="40" rx="9" ry="7" fill="#FFF4E4" />
          <circle cx="26" cy="32" r="2.3" fill="#231D1A" />
          <circle cx="38" cy="32" r="2.3" fill="#231D1A" />
          <polygon points="29,37 35,37 32,41" fill="#D45B4B" />
          <path d="M28 43 Q32 46 36 43" fill="none" stroke="#3A2D24" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    // 3. ຖ — Cái túi
    case 'tho-thong':
      return (
        <g>
          <path d="M23 23 C23 13 41 13 41 23" fill="none" stroke="#9B4500" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M16 24 H48 L52 51 C52 54 49 56 46 56 H18 C15 56 12 54 12 51 Z" fill="#2453B8" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <path d="M15 35 H49" stroke="#F4C15D" strokeWidth="3.5" />
          <path d="M22 35 L25 32 L28 35 L25 38 Z M36 35 L39 32 L42 35 L39 38 Z" fill="#FFF6E5" />
        </g>
      );

    // 4. ຜ — Con ong
    case 'pho-pheng':
      return (
        <g>
          <ellipse cx="26" cy="22" rx="8" ry="11" transform="rotate(-24 26 22)" fill="#DCE7FF" stroke="#2D3A5C" strokeWidth="2" />
          <ellipse cx="38" cy="22" rx="8" ry="11" transform="rotate(24 38 22)" fill="#DCE7FF" stroke="#2D3A5C" strokeWidth="2" />
          <ellipse cx="32" cy="38" rx="16" ry="12" fill="#F5B82E" stroke="#3A2D24" strokeWidth="2" />
          <path d="M27 27 V49 M35 27 V49" stroke="#3A2D24" strokeWidth="3.5" />
          <circle cx="21" cy="36" r="2" fill="#231D1A" />
          <path d="M48 38 L54 38" stroke="#3A2D24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M19 29 Q15 22 12 24 M23 28 Q20 20 17 21" fill="none" stroke="#3A2D24" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    // 5. ຝ — Cơn mưa
    case 'fo-fon':
      return (
        <g>
          <path d="M18 34 H47 C52 34 55 30 55 26 C55 21 51 18 46 19 C44 13 38 10 31 12 C25 13 21 17 21 22 C16 22 12 25 12 29 C12 32 15 34 18 34 Z" fill="#DCE7FF" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 41 L19 50 M32 41 L29 52 M42 41 L39 50" stroke="#0037B0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="54" r="2" fill="#2563EB" />
          <circle cx="46" cy="49" r="2" fill="#2563EB" />
        </g>
      );

    // 6. ຫ — Con ngỗng
    case 'ho-han':
      return (
        <g>
          <path d="M16 50 Q32 54 48 50" fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 46 C22 36 33 34 44 37 C50 38 52 44 45 48 C37 51 22 50 22 46 Z" fill="#FFFFFF" stroke="#3A2D24" strokeWidth="2" />
          <path d="M26 42 C24 31 24 22 28 17 C31 14 35 15 35 19 C35 22 32 23 31 26 C30 31 32 36 35 39" fill="#FFFFFF" stroke="#3A2D24" strokeWidth="2" strokeLinecap="round" />
          <polygon points="24,18 16,20 24,22" fill="#E67E22" stroke="#3A2D24" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="28" cy="18" r="1.5" fill="#231D1A" />
        </g>
      );

    // 7. ກ — Con gà (fallback SVG)
    case 'ko-kai':
    case 'v25':
      return (
        <g>
          <path d="M24 18 C24 12 30 12 30 17 C32 13 37 15 35 20" fill="#D9483B" stroke="#3A2D24" strokeWidth="1.8" />
          <path d="M18 40 C18 28 28 22 36 25 C43 27 49 24 52 30 C52 38 45 47 33 47 C24 47 18 44 18 40 Z" fill="#2453B8" stroke="#1E2438" strokeWidth="2" />
          <circle cx="26" cy="27" r="7" fill="#FFF4E4" stroke="#3A2D24" strokeWidth="2" />
          <polygon points="19,27 12,29 19,31" fill="#F2A93B" stroke="#3A2D24" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="25" cy="26" r="1.6" fill="#231D1A" />
          <path d="M29 47 V55 M36 47 V55" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    // 8. ຈ — Cái cốc
    case 'cho-chok':
      return (
        <g>
          <path d="M44 26 H50 C54 26 56 29 56 34 C56 39 54 42 50 42 H44" fill="none" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M16 20 H45 L42 49 C41.5 53 38.5 55 34 55 H27 C22.5 55 19.5 53 19 49 Z" fill="#DCE7FF" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 32 H43" stroke="#0037B0" strokeWidth="2.5" />
          <path d="M24 13 Q26 9 24 6 M34 13 Q36 9 34 6" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    // 9. ດ — Em bé
    case 'do-dek':
    case 'word-person':
      return (
        <g>
          <circle cx="32" cy="30" r="16" fill="#FCD9B8" stroke="#3A2D24" strokeWidth="2" />
          <path d="M26 15 C28 9 36 10 34 16" fill="none" stroke="#3A2D24" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="26" cy="29" r="2" fill="#231D1A" />
          <circle cx="38" cy="29" r="2" fill="#231D1A" />
          <circle cx="22" cy="34" r="2.8" fill="#F29B9B" opacity="0.7" />
          <circle cx="42" cy="34" r="2.8" fill="#F29B9B" opacity="0.7" />
          <path d="M27 36 Q32 40 37 36" fill="none" stroke="#3A2D24" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 54 C20 46 44 46 46 54" fill="#2453B8" stroke="#1E2438" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    // 10. ຕ — Con mắt
    case 'to-ta':
      return (
        <g>
          <path d="M9 32 Q32 12 55 32 Q32 52 9 32 Z" fill="#FFFFFF" stroke="#1E2438" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="10" fill="#2453B8" stroke="#1E2438" strokeWidth="2" />
          <circle cx="32" cy="32" r="4.5" fill="#111827" />
          <circle cx="35" cy="29" r="2.2" fill="#FFFFFF" />
        </g>
      );

    // 11. ບ — Con dê
    case 'bo-bae':
      return (
        <g>
          <path d="M24 20 C20 11 14 12 16 18 M40 20 C44 11 50 12 48 18" fill="none" stroke="#8C5A2B" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="17" cy="29" rx="5" ry="3" transform="rotate(-20 17 29)" fill="#EFE4D2" stroke="#3A2D24" strokeWidth="1.8" />
          <ellipse cx="47" cy="29" rx="5" ry="3" transform="rotate(20 47 29)" fill="#EFE4D2" stroke="#3A2D24" strokeWidth="1.8" />
          <path d="M21 24 C21 18 43 18 43 24 L40 43 C39 48 25 48 24 43 Z" fill="#FFF8EE" stroke="#3A2D24" strokeWidth="2" />
          <path d="M29 47 L32 54 L35 47" fill="#D6C4AA" stroke="#3A2D24" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="27" cy="31" r="2" fill="#231D1A" />
          <circle cx="37" cy="31" r="2" fill="#231D1A" />
          <ellipse cx="32" cy="39" rx="4" ry="2.5" fill="#D98B7C" />
        </g>
      );

    // 12. ປ — Con cá (fallback SVG)
    case 'po-pa':
      return (
        <g>
          <polygon points="45,32 56,22 54,32 56,42" fill="#E66A43" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 32 C18 18 38 18 47 32 C38 46 18 46 12 32 Z" fill="#2453B8" stroke="#1E2438" strokeWidth="2" />
          <circle cx="21" cy="30" r="2.3" fill="#FFFFFF" />
          <circle cx="20.5" cy="30" r="1.1" fill="#111827" />
          <path d="M29 24 Q33 32 29 40 M36 25 Q40 32 36 39" fill="none" stroke="#F4C15D" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    // 13. ຢ — Thuốc
    case 'yo-ya':
      return (
        <g>
          <rect x="21" y="12" width="22" height="8" rx="2.5" fill="#2453B8" stroke="#1E2438" strokeWidth="2" />
          <rect x="17" y="20" width="30" height="33" rx="6" fill="#FFFFFF" stroke="#1E2438" strokeWidth="2" />
          <rect x="20" y="27" width="24" height="19" rx="3" fill="#EEF2FF" />
          <path d="M32 31 V42 M26.5 36.5 H37.5" stroke="#BA1A1A" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    // 14. ອ — Cái tô
    case 'o-o':
      return (
        <g>
          <ellipse cx="32" cy="27" rx="21" ry="6.5" fill="#DCE7FF" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M11 27 C12 44 21 50 32 50 C43 50 52 44 53 27" fill="#2453B8" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="24" y="49" width="16" height="4.5" rx="2" fill="#1E3A8A" />
          <path d="M18 35 H46" stroke="#F4C15D" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    // 15. ຄ — Con trâu
    case 'kho-khuay':
      return (
        <g>
          <path d="M20 24 C10 21 10 11 19 14 M44 24 C54 21 54 11 45 14" fill="none" stroke="#2D2B33" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 23 C20 18 44 18 44 23 L42 42 C41 48 23 48 22 42 Z" fill="#5A6175" stroke="#1F2430" strokeWidth="2" />
          <ellipse cx="32" cy="42" rx="9" ry="5.5" fill="#3E4352" />
          <circle cx="27" cy="31" r="2" fill="#FFFFFF" />
          <circle cx="37" cy="31" r="2" fill="#FFFFFF" />
          <circle cx="29" cy="42" r="1.4" fill="#111827" />
          <circle cx="35" cy="42" r="1.4" fill="#111827" />
        </g>
      );

    // 16. ງ — Con bò
    case 'ngo-ngua':
    case 'v24':
      return (
        <g>
          <path d="M22 19 C17 13 13 15 16 20 M42 19 C47 13 51 15 48 20" fill="none" stroke="#C89B63" strokeWidth="3" strokeLinecap="round" />
          <path d="M19 24 C19 17 45 17 45 24 L43 41 C43 46 21 46 21 41 Z" fill="#FFFDF9" stroke="#3A2D24" strokeWidth="2" />
          <path d="M21 21 C27 21 28 29 22 30 Z" fill="#4B3B31" />
          <ellipse cx="32" cy="42" rx="11" ry="7" fill="#F7C2B6" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="27" cy="30" r="2" fill="#231D1A" />
          <circle cx="37" cy="30" r="2" fill="#231D1A" />
          <circle cx="28" cy="41" r="1.4" fill="#6E443B" />
          <circle cx="36" cy="41" r="1.4" fill="#6E443B" />
        </g>
      );

    // 17. ຊ — Con voi (fallback SVG)
    case 'so-sang':
      return (
        <g>
          <ellipse cx="16" cy="32" rx="8" ry="12" fill="#9CA3B4" stroke="#2D3140" strokeWidth="2" />
          <ellipse cx="48" cy="32" rx="8" ry="12" fill="#9CA3B4" stroke="#2D3140" strokeWidth="2" />
          <circle cx="32" cy="31" r="14" fill="#B5BCCB" stroke="#2D3140" strokeWidth="2" />
          <path d="M32 36 V49 C32 53 38 53 38 49" fill="none" stroke="#8C94A6" strokeWidth="6" strokeLinecap="round" />
          <circle cx="27" cy="29" r="2" fill="#1F2430" />
          <circle cx="37" cy="29" r="2" fill="#1F2430" />
        </g>
      );

    // 18. ຍ — Con muỗi
    case 'nyo-nyung':
      return (
        <g>
          <ellipse cx="24" cy="24" rx="11" ry="5" transform="rotate(-28 24 24)" fill="#DCE7FF" stroke="#1E3A8A" strokeWidth="1.8" />
          <ellipse cx="40" cy="24" rx="11" ry="5" transform="rotate(28 40 24)" fill="#DCE7FF" stroke="#1E3A8A" strokeWidth="1.8" />
          <ellipse cx="32" cy="35" rx="4.5" ry="11" fill="#4B5563" stroke="#1F2430" strokeWidth="1.8" />
          <circle cx="32" cy="22" r="4" fill="#374151" />
          <path d="M32 18 L32 10" stroke="#1F2430" strokeWidth="2" strokeLinecap="round" />
          <path d="M27 34 L16 44 M37 34 L48 44 M28 40 L20 52 M36 40 L44 52" stroke="#1F2430" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    // 19. ທ — Lá cờ
    case 'tho-thung':
      return (
        <g>
          <path d="M16 12 V54" stroke="#6B4423" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="16" cy="11" r="2.6" fill="#F4C15D" stroke="#6B4423" strokeWidth="1.5" />
          <path d="M18 15 H50 V38 H18 Z" fill="#C81E2B" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <rect x="18" y="21" width="32" height="11" fill="#0037B0" />
          <circle cx="34" cy="26.5" r="4.2" fill="#FFFFFF" />
        </g>
      );

    // 20. ນ — Con chim
    case 'no-nok':
      return (
        <g>
          <path d="M16 38 C18 24 31 19 41 25 C46 28 50 26 53 23 C52 34 45 45 31 45 C22 45 16 42 16 38 Z" fill="#2563EB" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <path d="M27 34 C33 30 41 31 44 37 C38 41 31 40 27 34 Z" fill="#93C5FD" stroke="#1E2438" strokeWidth="1.6" />
          <polygon points="17,29 10,31 17,34" fill="#F59E0B" stroke="#3A2D24" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="23" cy="29" r="1.8" fill="#FFFFFF" />
          <path d="M29 45 V52 M35 45 V52" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    // 21. ພ — Ngọn núi
    case 'pho-phu':
      return (
        <g>
          <circle cx="48" cy="18" r="6" fill="#F4C15D" />
          <polygon points="8,50 26,18 44,50" fill="#2E7D5B" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="28,50 43,25 57,50" fill="#479C74" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="21,27 26,18 31,27 28,25 26,28 24,25" fill="#FFFFFF" />
        </g>
      );

    // 22. ຟ — Ngọn lửa
    case 'fo-fai':
      return (
        <g>
          <path d="M32 10 C42 22 48 31 48 40 C48 49 41 55 32 55 C23 55 16 49 16 40 C16 32 21 26 24 22 C24 27 27 29 28 26 C28 19 30 14 32 10 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 28 C37 34 40 39 40 44 C40 49 36 52 32 52 C28 52 24 49 24 44 C24 39 27 34 32 28 Z" fill="#FACC15" />
        </g>
      );

    // 23. ມ — Con mèo (fallback SVG)
    case 'mo-maeo':
      return (
        <g>
          <polygon points="18,27 16,14 27,21" fill="#E09145" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="46,27 48,14 37,21" fill="#E09145" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="35" r="15" fill="#F2AE66" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="26" cy="33" r="2" fill="#231D1A" />
          <circle cx="38" cy="33" r="2" fill="#231D1A" />
          <polygon points="30,37 34,37 32,40" fill="#D45B4B" />
          <path d="M12 35 H20 M12 39 H20 M44 35 H52 M44 39 H52" stroke="#3A2D24" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );

    // 24. ຣ — Xe cộ
    case 'ro-rot':
      return (
        <g>
          <path d="M16 34 L22 22 H42 L48 34 Z" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <rect x="10" y="33" width="44" height="14" rx="5" fill="#2453B8" stroke="#1E2438" strokeWidth="2" />
          <circle cx="20" cy="48" r="5.5" fill="#2D3140" stroke="#111827" strokeWidth="2" />
          <circle cx="44" cy="48" r="5.5" fill="#2D3140" stroke="#111827" strokeWidth="2" />
          <circle cx="20" cy="48" r="2" fill="#E5E7EB" />
          <circle cx="44" cy="48" r="2" fill="#E5E7EB" />
          <rect x="48" y="37" width="5" height="3.5" rx="1" fill="#FACC15" />
        </g>
      );

    // 25. ລ — Con khỉ
    case 'lo-ling':
      return (
        <g>
          <circle cx="15" cy="31" r="6" fill="#9C6137" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="49" cy="31" r="6" fill="#9C6137" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="32" cy="33" r="15" fill="#9C6137" stroke="#3A2D24" strokeWidth="2" />
          <ellipse cx="32" cy="37" rx="11" ry="9" fill="#F5D3B3" />
          <circle cx="27" cy="29" r="5" fill="#F5D3B3" />
          <circle cx="37" cy="29" r="5" fill="#F5D3B3" />
          <circle cx="27" cy="30" r="2" fill="#231D1A" />
          <circle cx="37" cy="30" r="2" fill="#231D1A" />
          <path d="M27 40 Q32 44 37 40" fill="none" stroke="#3A2D24" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    // 26. ວ — Cái quạt
    case 'vo-vi':
      return (
        <g>
          <path d="M12 36 C12 20 21 12 32 12 C43 12 52 20 52 36 L32 44 Z" fill="#F29438" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 44 L20 17 M32 44 L32 13 M32 44 L44 17" stroke="#FFF4E4" strokeWidth="1.8" />
          <rect x="29.5" y="43" width="5" height="12" rx="2.5" fill="#8C5A2B" stroke="#3A2D24" strokeWidth="1.8" />
        </g>
      );

    // 27. ຮ — Ngôi nhà
    case 'ho-huan':
      return (
        <g>
          <polygon points="10,32 32,12 54,32" fill="#B45309" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
          <rect x="17" y="31" width="30" height="22" fill="#FFF4E4" stroke="#3A2D24" strokeWidth="2" />
          <rect x="27" y="39" width="10" height="14" rx="1.5" fill="#2453B8" stroke="#1E2438" strokeWidth="1.8" />
          <rect x="20" y="36" width="5" height="5" fill="#93C5FD" stroke="#1E2438" strokeWidth="1.4" />
          <rect x="39" y="36" width="5" height="5" fill="#93C5FD" stroke="#1E2438" strokeWidth="1.4" />
        </g>
      );

    // Compounds (ຫ + low consonant -> elevated tone arrow motif)
    case 'hng':
    case 'hny':
    case 'hn':
    case 'hm':
    case 'hl':
    case 'hw':
      return (
        <g>
          <rect x="12" y="18" width="40" height="32" rx="8" fill="#DCE7FF" stroke="#0037B0" strokeWidth="2" />
          <path d="M22 40 L32 25 L42 40" fill="none" stroke="#9B4500" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 26 V44" stroke="#0037B0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="48" cy="18" r="6" fill="#F4C15D" stroke="#9B4500" strokeWidth="1.8" />
        </g>
      );

    // Word & Vowel visual helpers
    case 'word-hello':
      return (
        <g>
          <circle cx="32" cy="32" r="20" fill="#FFE6CC" stroke="#9B4500" strokeWidth="2" />
          <path d="M24 42 C24 31 29 22 32 18 C35 22 40 31 40 42 Z" fill="#FCD9B8" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 18 V42" stroke="#3A2D24" strokeWidth="1.8" />
        </g>
      );

    case 'word-price':
      return (
        <g>
          <path d="M16 20 H34 L50 36 L36 50 L20 34 V20 Z" fill="#F4C15D" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="27" r="3" fill="#FFFDF9" stroke="#3A2D24" strokeWidth="1.8" />
          <path d="M29 36 L39 36" stroke="#9B4500" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'word-discount':
      return (
        <g>
          <circle cx="32" cy="32" r="20" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
          <path d="M32 20 V42 M24 35 L32 43 L40 35" fill="none" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'word-rice':
      return (
        <g>
          <polygon points="18,28 32,12 46,28" fill="#E3B26B" stroke="#5C3D1E" strokeWidth="2" strokeLinejoin="round" />
          <rect x="20" y="28" width="24" height="22" rx="3" fill="#D49B54" stroke="#5C3D1E" strokeWidth="2" />
          <path d="M20 35 H44 M20 42 H44" stroke="#8C5A2B" strokeWidth="1.8" />
        </g>
      );

    case 'word-chili':
      return (
        <g>
          <path d="M26 20 C24 14 30 11 33 15" fill="none" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 22 C33 19 46 28 45 45 C44 50 39 51 36 47 C32 39 21 34 21 26 C21 24 22 23 24 22 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" strokeLinejoin="round" />
        </g>
      );

    case 'word-question':
      return (
        <g>
          <circle cx="32" cy="32" r="20" fill="#DCE7FF" stroke="#0037B0" strokeWidth="2" />
          <path d="M25 25 C25 20 30 18 33 19 C37 20 38 25 34 28 C32 30 32 32 32 35" fill="none" stroke="#0037B0" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="32" cy="43" r="2.3" fill="#0037B0" />
        </g>
      );

    case 'v6': // bàn tay
      return (
        <g>
          <path d="M22 46 V24 C22 21 26 21 26 24 V31 V19 C26 16 30 16 30 19 V30 V18 C30 15 34 15 34 18 V30 V22 C34 19 38 19 38 22 V35 L42 30 C44 28 47 30 45 33 L39 45 C37 49 33 52 28 52 C24 52 22 49 22 46 Z" fill="#FCD9B8" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
        </g>
      );

    case 'v8': // con cua
      return (
        <g>
          <ellipse cx="32" cy="38" rx="14" ry="10" fill="#E05A3F" stroke="#7F1D1D" strokeWidth="2" />
          <path d="M18 35 C12 29 12 22 18 22 C16 25 18 27 21 26 M46 35 C52 29 52 22 46 22 C48 25 46 27 43 26" fill="none" stroke="#E05A3F" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="27" cy="27" r="2.2" fill="#231D1A" />
          <circle cx="37" cy="27" r="2.2" fill="#231D1A" />
        </g>
      );

    case 'word-number':
      return (
        <g>
          <rect x="12" y="14" width="40" height="36" rx="8" fill="#EEF2FF" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M22 25 L26 22 V42 M22 42 H30" fill="none" stroke="#0037B0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 26 C36 22 44 22 44 26 C44 30 36 34 36 42 H45" fill="none" stroke="#9B4500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'word-drink':
      return (
        <g>
          <path d="M20 22 H44 L41 52 H23 Z" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 31 H42 L40 50 H24 Z" fill="#8C5A2B" opacity="0.85" />
          <path d="M35 22 L40 10 L46 11" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="26" y="25" width="6" height="6" rx="1.2" fill="#FFFFFF" opacity="0.9" />
          <rect x="33" y="28" width="5" height="5" rx="1.2" fill="#FFFFFF" opacity="0.8" />
        </g>
      );

    case 'word-direction':
      return (
        <g>
          <path d="M32 12 V54" stroke="#6B4423" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 18 H44 L51 24 L44 30 H18 Z" fill="#2453B8" stroke="#1E2438" strokeWidth="2" strokeLinejoin="round" />
          <path d="M46 34 H20 L13 40 L20 46 H46 Z" fill="#F29438" stroke="#3A2D24" strokeWidth="2" strokeLinejoin="round" />
        </g>
      );

    case 'word-time':
      return (
        <g>
          <circle cx="32" cy="32" r="20" fill="#FFF8EE" stroke="#1E3A8A" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="2.2" fill="#9B4500" />
          <path d="M32 32 V20 M32 32 L41 37" stroke="#0037B0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="16" r="1.5" fill="#747686" />
          <circle cx="48" cy="32" r="1.5" fill="#747686" />
          <circle cx="32" cy="48" r="1.5" fill="#747686" />
          <circle cx="16" cy="32" r="1.5" fill="#747686" />
        </g>
      );

    case 'word-family':
      return (
        <g>
          <circle cx="22" cy="24" r="7" fill="#FCD9B8" stroke="#3A2D24" strokeWidth="2" />
          <circle cx="42" cy="24" r="7" fill="#FCD9B8" stroke="#3A2D24" strokeWidth="2" />
          <path d="M12 48 C13 38 31 38 32 48" fill="#2453B8" stroke="#1E2438" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 48 C33 38 51 38 52 48" fill="#D97706" stroke="#3A2D24" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 18 C32 14 27 14 27 18 C27 21 32 24 32 24 C32 24 37 21 37 18 C37 14 32 14 32 18 Z" fill="#DC2626" />
        </g>
      );

    case 'word-work':
      return (
        <g>
          <path d="M12 18 C19 15 26 16 32 20 C38 16 45 15 52 18 V48 C45 45 38 46 32 50 C26 46 19 45 12 48 Z" fill="#FFFDF9" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 20 V50" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M17 26 H27 M17 33 H27 M37 26 H47 M37 33 H47" stroke="#9B4500" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'word-health':
      return (
        <g>
          <rect x="13" y="18" width="38" height="30" rx="6" fill="#FFFDF9" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M25 18 V14 C25 12 27 11 29 11 H35 C37 11 39 12 39 14 V18" fill="none" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M32 25 V41 M24 33 H40" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'word-society':
      return (
        <g>
          <circle cx="32" cy="32" r="20" fill="#DCE7FF" stroke="#1E3A8A" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="10" ry="20" fill="none" stroke="#1E3A8A" strokeWidth="1.8" />
          <path d="M13 26 H51 M13 38 H51" stroke="#1E3A8A" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="4" fill="#D97706" stroke="#3A2D24" strokeWidth="1.5" />
        </g>
      );

    case 'word-business':
      return (
        <g>
          <rect x="12" y="14" width="40" height="36" rx="6" fill="#FFF8EE" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="19" y="34" width="6" height="10" rx="1.5" fill="#9B4500" />
          <rect x="29" y="27" width="6" height="17" rx="1.5" fill="#2453B8" />
          <rect x="39" y="21" width="6" height="23" rx="1.5" fill="#15803D" />
          <path d="M18 28 L28 22 L43 18" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'word-academic':
      return (
        <g>
          <polygon points="32,14 54,24 32,34 10,24" fill="#1E3A8A" stroke="#172554" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 29 V41 C20 45 44 45 44 41 V29" fill="#2453B8" stroke="#172554" strokeWidth="2" />
          <path d="M51 25 V40" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="51" cy="42" r="2.8" fill="#F59E0B" />
        </g>
      );

    // Default storybook sound-wave / tone motif for remaining vowels & tones
    default:
      return (
        <g>
          <rect x="12" y="16" width="40" height="32" rx="8" fill="#EEF2FF" stroke="#0037B0" strokeWidth="2" />
          <path d="M19 36 Q26 20 32 32 T45 28" fill="none" stroke="#0037B0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="24" r="2.5" fill="#9B4500" />
          <circle cx="44" cy="39" r="2.5" fill="#15803D" />
        </g>
      );
  }
}

export function LaoMnemonicArt({
  id,
  alt,
  imageSrc,
  className = 'w-14 h-14 rounded-lg',
}: LaoMnemonicArtProps) {
  if (imageSrc) {
    return (
      <IllustratedMedia
        src={imageSrc}
        alt={alt}
        fallbackTitle={alt}
        className={`border border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-[#FAF5EA] ${className}`}
      />
    );
  }

  return (
    <div
      className={`overflow-hidden border border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-[#FAF5EA] dark:bg-[#232533] flex items-center justify-center shrink-0 ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full p-1"
        aria-hidden="true"
      >
        {renderStorybookSvg(id)}
      </svg>
    </div>
  );
}
