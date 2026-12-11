export function ClayCharacterSaver({ className = 'h-36 w-36' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="char-saver-head" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF5E6" />
          <stop offset="100%" stopColor="#F3C69F" />
        </radialGradient>
        <linearGradient id="char-saver-body" x1="45" y1="84" x2="115" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19A599" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <radialGradient id="char-saver-coin" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
        <filter id="clay-soft-shadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#785F46" floodOpacity="0.18" />
        </filter>
      </defs>

      <g filter="url(#clay-soft-shadow)">
        {/* Hair / Beanie */}
        <path d="M52 54C52 34 64 22 80 22C96 22 108 34 108 54H52Z" fill="#E06D53" />
        {/* Torso */}
        <rect x="44" y="84" width="72" height="58" rx="28" fill="url(#char-saver-body)" />
        {/* Head */}
        <circle cx="80" cy="58" r="24" fill="url(#char-saver-head)" />
        {/* Eyes & Smile */}
        <circle cx="72" cy="57" r="2.6" fill="#1C1917" />
        <circle cx="88" cy="57" r="2.6" fill="#1C1917" />
        <circle cx="67" cy="62" r="3.5" fill="#E06D53" fillOpacity="0.35" />
        <circle cx="93" cy="62" r="3.5" fill="#E06D53" fillOpacity="0.35" />
        <path d="M74 65C76.5 68 83.5 68 86 65" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
        {/* Clay Coin Held */}
        <circle cx="116" cy="96" r="18" fill="url(#char-saver-coin)" />
        <circle cx="116" cy="96" r="12" stroke="#FFFDF9" strokeOpacity="0.5" strokeWidth="2" />
        <text
          x="116"
          y="102"
          textAnchor="middle"
          fill="#FFFDF9"
          fontSize="16"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          $
        </text>
      </g>
    </svg>
  );
}

export function ClayCharacterTraveler({ className = 'h-36 w-36' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="char-trav-head" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F5D7B8" />
          <stop offset="100%" stopColor="#D6A178" />
        </radialGradient>
        <linearGradient id="char-trav-body" x1="44" y1="84" x2="116" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC856B" />
          <stop offset="100%" stopColor="#C8563C" />
        </linearGradient>
        <linearGradient id="char-trav-card" x1="94" y1="88" x2="142" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#E7DDD0" />
        </linearGradient>
        <filter id="clay-soft-shadow-2" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#785F46" floodOpacity="0.18" />
        </filter>
      </defs>

      <g filter="url(#clay-soft-shadow-2)">
        {/* Hair Bun */}
        <circle cx="80" cy="24" r="12" fill="#292524" />
        <path d="M54 52C54 36 65 26 80 26C95 26 106 36 106 52H54Z" fill="#292524" />
        {/* Torso */}
        <rect x="44" y="84" width="72" height="58" rx="28" fill="url(#char-trav-body)" />
        {/* Head */}
        <circle cx="80" cy="58" r="24" fill="url(#char-trav-head)" />
        {/* Eyes & Smile */}
        <circle cx="72" cy="57" r="2.6" fill="#1C1917" />
        <circle cx="88" cy="57" r="2.6" fill="#1C1917" />
        <path d="M74 65C76.5 68 83.5 68 86 65" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
        {/* Mini Clay Card */}
        <rect x="94" y="88" width="46" height="30" rx="9" fill="url(#char-trav-card)" />
        <rect x="101" y="96" width="10" height="7" rx="2" fill="#D97706" />
        <circle cx="130" cy="109" r="3.5" fill="#0F766E" />
      </g>
    </svg>
  );
}

export function ClayCharacterSender({ className = 'h-36 w-36' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="char-send-head" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFEAD5" />
          <stop offset="100%" stopColor="#E9B58C" />
        </radialGradient>
        <linearGradient id="char-send-body" x1="44" y1="84" x2="116" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <filter id="clay-soft-shadow-3" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#785F46" floodOpacity="0.18" />
        </filter>
      </defs>

      <g filter="url(#clay-soft-shadow-3)">
        {/* Hair */}
        <path d="M52 54C52 34 65 24 80 24C95 24 108 34 108 54C102 44 92 40 80 40C68 40 58 44 52 54Z" fill="#0F766E" />
        {/* Waving Arm */}
        <rect x="102" y="70" width="22" height="44" rx="11" transform="rotate(24 102 70)" fill="#D97706" />
        {/* Torso */}
        <rect x="44" y="84" width="72" height="58" rx="28" fill="url(#char-send-body)" />
        {/* Head */}
        <circle cx="80" cy="58" r="24" fill="url(#char-send-head)" />
        {/* Eyes & Smile */}
        <circle cx="72" cy="57" r="2.6" fill="#1C1917" />
        <circle cx="88" cy="57" r="2.6" fill="#1C1917" />
        <path d="M74 65C76.5 68 83.5 68 86 65" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
        {/* Floating Spark Badge */}
        <circle cx="128" cy="64" r="10" fill="#0F766E" />
        <path d="M128 58V70M122 64H134" stroke="#FFFDF9" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ClayCharacterWithPhone({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 420" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="vec-skin" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFEAD5" />
          <stop offset="100%" stopColor="#E4A97E" />
        </radialGradient>
        <linearGradient id="vec-hair" x1="340" y1="15" x2="430" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2F2F" />
          <stop offset="100%" stopColor="#1C1917" />
        </linearGradient>
        <linearGradient id="vec-hoodie" x1="210" y1="40" x2="520" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1CA99C" />
          <stop offset="100%" stopColor="#0D6961" />
        </linearGradient>
        <linearGradient id="vec-pants" x1="80" y1="205" x2="500" y2="375" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#44403C" />
          <stop offset="100%" stopColor="#231F1E" />
        </linearGradient>
        <linearGradient id="vec-shoe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EE8B72" />
          <stop offset="100%" stopColor="#C8563C" />
        </linearGradient>
        <linearGradient id="vec-phone-shell" x1="505" y1="12" x2="588" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="100%" stopColor="#1C1917" />
        </linearGradient>
        <linearGradient id="vec-phone-screen" x1="512" y1="20" x2="581" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F3EDE3" />
        </linearGradient>
        <filter id="vec-clay-shadow" x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow dx="0" dy="14" stdDeviation="11" floodColor="#785F46" floodOpacity="0.22" />
        </filter>
      </defs>

      <g filter="url(#vec-clay-shadow)">
        {/* Unified Organic Trousers Silhouette (both legs as one fluid vector path) */}
        <path
          d="M356 202
             C318 248, 224 294, 96 312
             C82 314, 80 344, 98 348
             C226 334, 326 296, 396 248
             C448 256, 488 292, 466 334
             C452 360, 404 358, 356 350
             C340 348, 336 378, 354 382
             C416 392, 482 388, 504 344
             C528 294, 492 222, 434 206
             Z"
          fill="url(#vec-pants)"
        />
        {/* Subtle clay highlight along front leg */}
        <path
          d="M352 216C304 264 218 298 112 318"
          stroke="#FFFDF9"
          strokeOpacity="0.14"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Front Clay Sneaker (organic sculpted vector shoe) */}
        <path
          d="M98 310
             C94 296, 78 290, 68 298
             C58 306, 56 322, 42 326
             C28 330, 26 352, 44 354
             L100 350
             C108 349, 108 320, 98 310 Z"
          fill="url(#vec-shoe)"
        />
        <path d="M40 350C60 353 84 352 102 348" stroke="#FFFDF9" strokeWidth="7" strokeLinecap="round" />

        {/* Back Clay Sneaker */}
        <path
          d="M356 350
             C346 342, 326 344, 314 356
             C302 368, 304 384, 322 386
             L364 384
             C374 382, 372 358, 356 350 Z"
          fill="url(#vec-shoe)"
        />
        <path d="M312 382C330 385 350 384 366 380" stroke="#FFFDF9" strokeWidth="7" strokeLinecap="round" />

        {/* Left & Right Hands (behind/attached smoothly to cuffs) */}
        <path
          d="M208 42C198 34, 184 30, 178 36C172 42, 180 54, 190 56C198 58, 206 52, 208 42Z"
          fill="url(#vec-skin)"
        />

        {/* Unified Organic Hoodie Silhouette (torso + both arms as one fluid vector path) */}
        <path
          d="M354 110
             C302 108, 250 84, 214 42
             C202 28, 182 46, 194 62
             C236 112, 294 142, 344 152
             L348 214
             C350 232, 434 234, 442 210
             L444 156
             C482 146, 514 120, 534 86
             C544 70, 520 56, 508 72
             C490 98, 466 116, 438 122
             C430 104, 386 98, 354 110 Z"
          fill="url(#vec-hoodie)"
        />
        {/* Hoodie collar & soft clay rim highlight */}
        <path
          d="M366 112C378 128 408 130 422 114"
          stroke="#0A4E48"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M214 54C248 92 296 116 344 126"
          stroke="#FFFDF9"
          strokeOpacity="0.18"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Neck & Head */}
        <path d="M380 86C380 98 384 112 394 112C404 112 408 98 408 86Z" fill="url(#vec-skin)" />
        <path
          d="M358 60
             C358 34, 376 20, 396 20
             C416 20, 432 34, 432 60
             C432 82, 414 96, 395 96
             C376 96, 358 82, 358 60 Z"
          fill="url(#vec-skin)"
        />
        {/* Sculpted Organic Hair */}
        <path
          d="M356 56
             C354 24, 376 8, 404 10
             C424 12, 436 28, 432 54
             C422 38, 408 32, 392 34
             C374 36, 364 44, 356 56 Z"
          fill="url(#vec-hair)"
        />

        {/* Expressive Face */}
        <path d="M372 46C376 42 382 42 386 46" stroke="#292524" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M402 46C406 42 412 42 416 46" stroke="#292524" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="379" cy="56" r="3.6" fill="#1C1917" />
        <circle cx="409" cy="56" r="3.6" fill="#1C1917" />
        <circle cx="370" cy="65" r="4.8" fill="#E06D53" fillOpacity="0.34" />
        <circle cx="418" cy="65" r="4.8" fill="#E06D53" fillOpacity="0.34" />
        <path
          d="M380 70C387 82 403 82 410 70Z"
          fill="#FFFDF9"
          stroke="#1C1917"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Clay Smartphone raised high */}
        <g transform="rotate(8 544 76)">
          <rect x="506" y="10" width="76" height="132" rx="20" fill="url(#vec-phone-shell)" />
          <rect x="513" y="18" width="62" height="116" rx="14" fill="url(#vec-phone-screen)" />
          <rect x="533" y="23" width="22" height="4" rx="2" fill="#D6CEC2" />

          <rect x="520" y="34" width="48" height="16" rx="8" fill="#0F766E" />
          <circle cx="529" cy="42" r="4" fill="#FFFDF9" />
          <text
            x="537"
            y="45"
            fill="#FFFDF9"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Pitaca
          </text>

          <rect x="520" y="56" width="48" height="30" rx="8" fill="#E06D53" />
          <rect x="526" y="63" width="10" height="7" rx="2" fill="#FDE6C4" />
          <rect x="526" y="76" width="24" height="4" rx="2" fill="#FFFDF9" fillOpacity="0.85" />

          <rect x="520" y="92" width="48" height="14" rx="7" fill="#EAE2D6" />
          <rect x="526" y="97" width="26" height="4" rx="2" fill="#0F766E" />
          <rect x="520" y="112" width="22" height="12" rx="6" fill="#0F766E" />
          <rect x="546" y="112" width="22" height="12" rx="6" fill="#D97706" />
        </g>

        {/* Right Hand gripping Phone */}
        <path
          d="M506 72C498 76, 498 92, 512 94C520 94, 524 86, 522 78C520 72, 512 70, 506 72Z"
          fill="url(#vec-skin)"
        />
      </g>
    </svg>
  );
}
