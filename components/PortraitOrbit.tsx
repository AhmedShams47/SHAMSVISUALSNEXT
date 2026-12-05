export default function PortraitOrbit() {
  return <div className="portrait-orbit">
    <img src="/images/portrait-about.webp" alt="Ahmed Shams" className="portrait-lens"/>
    <div className="dragon-flight" aria-hidden="true">
      <svg viewBox="0 0 160 96" className="orbit-dragon">
        <defs><linearGradient id="dragon-scale" x2=".8" y2="1"><stop stopColor="#e6c7ff"/><stop offset=".4" stopColor="#a576d2"/><stop offset="1" stopColor="#442761"/></linearGradient></defs>
        <g fill="url(#dragon-scale)" stroke="#dfc8ff" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M70 56 Q50 39 29 62 Q12 78 4 58 Q8 86 32 70 Q52 53 68 67 Q85 78 102 60 L118 43 134 45 151 34 140 35 146 30 132 29 126 19 126 30 117 25 119 33 Q108 37 96 49 Z"/>
          <path d="M87 58 Q78 32 42 7 Q53 25 42 31 Q59 31 59 43 Q70 39 72 53 Z"/>
          <path d="M87 56 Q90 26 107 9 Q104 28 113 33 Q100 33 99 46 Z"/>
          <path d="M79 63 67 78 55 81 66 83 74 80 89 65 M96 59 102 69 113 68 103 74 96 71 89 63"/>
        </g><circle cx="134" cy="33" r="1.5" fill="white"/>
      </svg>
    </div>
  </div>;
}
