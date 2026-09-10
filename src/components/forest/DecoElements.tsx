'use client';

import React from 'react';

/**
 * Hacktoberfest 4 signature color squares
 */
export function ColorSquares({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-0 select-none ${className}`} aria-hidden="true">
      <span className="h-3.5 w-3.5 bg-[#e53927]" />
      <span className="h-3.5 w-3.5 bg-[#8bb2de]" />
      <span className="h-3.5 w-3.5 bg-[#f5b726]" />
      <span className="h-3.5 w-3.5 bg-[#e97b77]" />
    </div>
  );
}

/**
 * Top-Left Stepped Pixel Graphic (from hacktoberfest.com)
 */
export function DecoTopLeft({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 317.71 293.34" className="w-full h-auto">
        <path d="M122.2 195.59H73.32V244.47H122.2V195.59Z" fill="#F7F7F2" />
        <path d="M73.32 244.46H24.44V293.34H73.32V244.46Z" fill="#F7F7F2" />
        <path d="M171.08 146.71H122.2V195.59H171.08V146.71Z" fill="#F7F7F2" />
        <path d="M219.95 97.83H171.07V146.71H219.95V97.83Z" fill="#F7F7F2" />
        <path d="M268.83 48.95H219.95V97.83H268.83V48.95Z" fill="#F7F7F2" />
        <path d="M317.71 0.08H268.83V48.96H317.71V0.08Z" fill="#F7F7F2" />
        <path d="M146.63 48.88H171.07V0H146.63V48.88Z" fill="#E53927" />
        <path d="M146.63 97.9H171.07V49.02H146.63V97.9Z" fill="#E53927" />
        <path d="M97.76 48.88H122.2V0H97.76V48.88Z" fill="#E53927" />
        <path d="M97.76 97.9H122.2V49.02H97.76V97.9Z" fill="#E53927" />
        <path d="M48.88 48.88H73.32V0H48.88V48.88Z" fill="#E53927" />
        <path d="M48.88 97.9H73.32V49.02H48.88V97.9Z" fill="#E53927" />
        <path d="M0 48.88H24.44V0H0V48.88Z" fill="#E53927" />
        <path d="M0 97.9H24.44V49.02H0V97.9Z" fill="#E53927" />
        <path d="M73.32 146.57H97.76V97.69H73.32V146.57Z" fill="#E53927" />
        <path d="M73.32 195.58H97.76V146.7H73.32V195.58Z" fill="#E53927" />
        <path d="M24.45 146.57H48.89V97.69H24.45V146.57Z" fill="#E53927" />
        <path d="M24.45 195.58H48.89V146.7H24.45V195.58Z" fill="#E53927" />
      </svg>
    </div>
  );
}

/**
 * Top-Right Stepped Pixel Graphic (from hacktoberfest.com)
 */
export function DecoTopRight({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 317.94 293.26" className="w-full h-auto">
        <path d="M49.11 244.38H0V293.26H49.11V244.38Z" fill="#F7F7F2" />
        <path d="M97.99 195.51H49.11V244.39H97.99V195.51Z" fill="#F7F7F2" />
        <path d="M146.87 146.63H97.99V195.51H146.87V146.63Z" fill="#F7F7F2" />
        <path d="M195.75 97.75H146.87V146.63H195.75V97.75Z" fill="#F7F7F2" />
        <path d="M244.62 48.87H195.74V97.75H244.62V48.87Z" fill="#F7F7F2" />
        <path d="M292.86 0H243.98V48.88H292.86V0Z" fill="#F7F7F2" />
        <path d="M171.31 244.38H146.87V293.26H171.31V244.38Z" fill="#E53927" />
        <path d="M171.31 195.37H146.87V244.25H171.31V195.37Z" fill="#E53927" />
        <path d="M220.18 244.38H195.74V293.26H220.18V244.38Z" fill="#E53927" />
        <path d="M220.18 195.37H195.74V244.25H220.18V195.37Z" fill="#E53927" />
        <path d="M269.06 244.38H244.62V293.26H269.06V244.38Z" fill="#E53927" />
        <path d="M269.06 195.37H244.62V244.25H269.06V195.37Z" fill="#E53927" />
        <path d="M317.94 244.38H293.5V293.26H317.94V244.38Z" fill="#E53927" />
        <path d="M317.94 195.37H293.5V244.25H317.94V195.37Z" fill="#E53927" />
        <path d="M244.62 146.7H220.18V195.58H244.62V146.7Z" fill="#E53927" />
        <path d="M244.62 97.68H220.18V146.56H244.62V97.68Z" fill="#E53927" />
        <path d="M293.5 146.7H269.06V195.58H293.5V146.7Z" fill="#E53927" />
        <path d="M293.5 97.68H269.06V146.56H293.5V97.68Z" fill="#E53927" />
      </svg>
    </div>
  );
}

/**
 * Bottom-Left Stepped Pixel Graphic (from hacktoberfest.com)
 */
export function DecoBottomLeft({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 503.26 244.4" className="w-full h-auto">
        <path d="M48.88 195.51V146.63H0V195.51H48.88Z" fill="#E53927" />
        <path d="M48.89 244.39V195.51H0.01V244.39H48.89Z" fill="#E53927" />
        <path d="M48.89 146.64V97.76H0.01V146.64H48.89Z" fill="#E53927" />
        <path d="M48.89 195.52V146.64H24.45V195.52H48.89Z" fill="#E97B77" />
        <path d="M48.89 244.39V195.51H24.45V244.39H48.89Z" fill="#E97B77" />
        <path d="M48.89 146.64V97.76H24.45V146.64H48.89Z" fill="#E97B77" />
        <path d="M97.77 48.89V0.01H48.89V48.89H97.77Z" fill="#E53927" />
        <path d="M97.77 97.76V48.88H48.89V97.76H97.77Z" fill="#E53927" />
        <path d="M97.77 48.89V0.01H73.33V48.89H97.77Z" fill="#E97B77" />
        <path d="M97.77 97.76V48.88H73.33V97.76H97.77Z" fill="#E97B77" />
        <path d="M186.91 48.88V0H138.03V48.88H186.91Z" fill="#E53927" />
        <path d="M186.91 97.76V48.88H138.03V97.76H186.91Z" fill="#E53927" />
        <path d="M186.91 48.88V0H162.47V48.88H186.91Z" fill="#E97B77" />
        <path d="M186.91 97.76V48.88H162.47V97.76H186.91Z" fill="#E97B77" />
        <path d="M278.53 48.88V0H229.65V48.88H278.53Z" fill="#E53927" />
        <path d="M278.53 97.76V48.88H229.65V97.76H278.53Z" fill="#E53927" />
        <path d="M278.53 48.88V0H254.09V48.88H278.53Z" fill="#E97B77" />
        <path d="M278.53 97.76V48.88H254.09V97.76H278.53Z" fill="#E97B77" />
        <path d="M327.4 195.52V146.64H278.52V195.52H327.4Z" fill="#E53927" />
        <path d="M327.41 244.39V195.51H278.53V244.39H327.41Z" fill="#E53927" />
        <path d="M327.4 146.64V97.76H278.52V146.64H327.4Z" fill="#E53927" />
        <path d="M327.41 195.52V146.64H302.97V195.52H327.41Z" fill="#E97B77" />
        <path d="M327.41 244.4V195.52H302.97V244.4H327.41Z" fill="#E97B77" />
        <path d="M327.4 146.64V97.76H302.96V146.64H327.4Z" fill="#E97B77" />
        <path d="M415.27 195.52V146.64H366.39V195.52H415.27Z" fill="#E53927" />
        <path d="M415.28 244.4V195.52H366.4V244.4H415.28Z" fill="#E53927" />
        <path d="M415.27 146.64V97.76H366.39V146.64H415.27Z" fill="#E53927" />
        <path d="M415.28 195.51V146.63H390.84V195.51H415.28Z" fill="#E97B77" />
        <path d="M415.27 244.39V195.51H390.83V244.39H415.27Z" fill="#E97B77" />
        <path d="M415.27 146.63V97.75H390.83V146.63H415.27Z" fill="#E97B77" />
        <path d="M503.25 195.51V146.63H454.37V195.51H503.25Z" fill="#E53927" />
        <path d="M503.25 244.39V195.51H454.37V244.39H503.25Z" fill="#E53927" />
        <path d="M503.25 146.63V97.75H454.37V146.63H503.25Z" fill="#E53927" />
        <path d="M503.26 195.51V146.63H478.82V195.51H503.26Z" fill="#E97B77" />
        <path d="M503.25 244.39V195.51H478.81V244.39H503.25Z" fill="#E97B77" />
        <path d="M503.25 146.63V97.75H478.81V146.63H503.25Z" fill="#E97B77" />
      </svg>
    </div>
  );
}

/**
 * Bottom-Right Stepped Pixel Graphic (from hacktoberfest.com)
 */
export function DecoBottomRight({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 552.22 221.25" className="w-full h-auto">
        <path d="M239.45 97.76H0V122.2H239.45V97.76Z" fill="#671912" />
        <path d="M478.9 122.2H239.45V146.64H478.9V122.2Z" fill="#671912" />
        <path d="M503.34 146.64H478.9V171.08H503.34V146.64Z" fill="#671912" />
        <path d="M527.78 171.07H503.34V195.51H527.78V171.07Z" fill="#671912" />
        <path d="M552.22 195.51H527.78V219.95H552.22V195.51Z" fill="#671912" />
        <path d="M288.33 0H239.45V48.88H288.33V0Z" fill="#F5B726" />
        <path d="M288.33 48.88H239.45V97.76H288.33V48.88Z" fill="#F5B726" />
        <path d="M263.89 0H239.45V48.88H263.89V0Z" fill="#E53927" />
        <path d="M263.89 48.88H239.45V97.76H263.89V48.88Z" fill="#E53927" />
        <path d="M527.78 0H478.9V48.88H527.78V0Z" fill="#F5B726" />
        <path d="M527.78 48.88H478.9V97.76H527.78V48.88Z" fill="#F5B726" />
        <path d="M503.34 0H478.9V48.88H503.34V0Z" fill="#E53927" />
        <path d="M503.34 48.88H478.9V97.76H503.34V48.88Z" fill="#E53927" />
      </svg>
    </div>
  );
}

/**
 * Official Hacktoberfest Wordmark SVG Logo
 */
export function HacktoberfestLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 2243 215"
      aria-label="Hacktoberfest 2026"
      className={className}
    >
      <defs>
        <mask id="hacktober-26-badge-mask">
          <rect x="2000" y="0" width="260" height="215" fill="white" />
          <text
            x="2127"
            y="158"
            textAnchor="middle"
            fill="black"
            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
            fontWeight="900"
            fontSize="144"
            letterSpacing="-5"
          >
            26
          </text>
        </mask>
      </defs>
      <g fill="currentColor">
        {/* H */}
        <path d="M142.89 3.12H108.27V38.95L79.28 49.88C76.21 51.2 74.23 54.24 74.27 57.59L74.69 89.11C74.69 89.83 74.27 90.48 73.6 90.75L41.98 103.7V6.97H3.85V209.23H38.15V143.1L70.89 131.3C74.04 130.01 76.08 126.93 76.03 123.53L75.61 92.08C75.61 91.37 76.02 90.73 76.67 90.45L104.74 78.42V209.23H142.88V6.97H142.89Z" />
        {/* A */}
        <path d="M279.97 5.44H230.7L174.06 207.98H214.06L226.33 169.91H279.7L287.97 209.26H330.21L279.97 5.44ZM233.65 135.99L244.77 84.47C246.05 77.22 247.38 69.97 248.77 62.71C250.15 55.46 251.49 48.31 252.77 41.27H253.41C254.69 48.31 255.97 55.46 257.25 62.71C258.53 69.96 260.02 77.22 261.73 84.47L272.56 135.99H233.64Z" />
        {/* C */}
        <path d="M480.91 135.99H446.35C444 135.99 442.93 137.27 443.15 139.83C443.79 151.14 441.92 160.26 437.55 167.19C433.18 174.12 425.44 177.59 414.35 177.59C404.32 177.59 396.75 174.45 391.63 168.15C386.51 161.86 383.95 151.57 383.95 137.28V76.81C383.95 62.94 386.46 52.87 391.47 46.57C396.48 40.28 404.11 37.13 414.35 37.13C424.59 37.13 432.37 40.38 437.07 46.89C441.76 53.4 443.68 62.62 442.83 74.57H480.91C483.04 78.73 484.43 74.57 484.43 74.57C486.35 59.43 484.7 46.31 479.47 35.21C474.24 24.12 466.08 15.48 454.99 9.29C443.9 3.11 430.24 0.01 414.04 0.01C390.79 0.01 372.97 6.36 360.6 19.05C348.23 31.75 342.04 50.68 342.04 75.85V139.2C342.04 164.8 348.22 183.79 360.6 196.15C372.97 208.53 390.78 214.71 414.04 214.71C438.57 214.71 457.02 207.99 469.39 194.55C481.76 181.11 486.88 162.87 484.75 139.84H480.91Z" />
        {/* K */}
        <path d="M602.18 89.27L652.42 7.36H610.18L574.66 54.07C570.6 61.96 566.93 69.59 563.62 76.95C560.31 84.31 557.27 91.08 554.5 97.27H553.54C553.96 93.01 554.34 88.21 554.66 82.87C554.98 77.54 555.19 72.26 555.3 67.03C555.4 61.8 555.46 57.06 555.46 52.79V6.4H513.54V208.3H551.94V150.06L573.06 124.46L610.5 209.57H656.58L602.18 89.27Z" />
        {/* T */}
        <path d="M795.11 2.56H670.32V35.84H711.92V208.31H753.52V39.68H795.12V2.56Z" />
        {/* O */}
        <path d="M885.35 0C861.88 0 844.02 6.3 831.75 18.88C819.48 31.47 813.35 50.03 813.35 74.56V140.47C813.35 164.79 819.48 183.24 831.75 195.82C844.02 208.41 861.88 214.7 885.35 214.7C908.82 214.7 927.31 208.41 939.58 195.82C951.85 183.24 957.98 164.78 957.98 140.47V74.56C957.98 50.03 951.85 31.48 939.58 18.88C927.31 6.3 909.23 0 885.35 0ZM862.79 46.56C867.8 40.27 875.32 37.12 885.35 37.12C895.38 37.12 903.53 40.27 908.55 46.56V168.14C903.53 174.44 895.79 177.58 885.34 177.58C874.89 177.58 867.79 174.44 862.78 168.14C860.13 164.82 858.19 160.51 856.94 155.25V46.56Z" />
        {/* B */}
        <path d="M1081.81 102.07V100.79C1091.83 96.53 1099.14 90.66 1103.73 83.19C1108.32 75.73 1110.61 66.23 1110.61 54.71C1110.61 37.43 1105.17 24.42 1094.29 15.67C1083.41 6.93 1066.98 2.55 1045.02 2.55H986.78V208.29H1045.97C1071.14 212.13 1089.49 207.23 1101 197.41C1112.52 187.6 1118.28 172.35 1118.28 151.65C1118.28 138 1115.19 127.01 1109 118.69C1102.81 110.37 1093.75 104.82 1081.8 102.05L1081.81 102.07ZM1028.69 37.12H1043.09C1052.26 37.12 1058.98 39.15 1063.25 43.2C1067.51 47.25 1069.65 53.55 1069.65 62.08C1069.65 71.04 1067.62 77.81 1063.57 82.4C1059.51 86.99 1053.12 89.28 1044.37 89.28H1028.69V37.12ZM1069.49 170.54C1064.69 175.23 1057.17 177.58 1046.93 177.58H1028.69V120.62H1046.61C1056.85 120.62 1064.42 122.97 1069.33 127.66C1074.23 132.35 1076.69 139.39 1076.69 148.78C1076.69 158.17 1074.29 165.85 1069.49 170.54Z" />
        {/* E */}
        <path d="M1252.35 2.56H1143.24V208.3H1252.35V175.02H1185.16V123.82H1246.28V88.62H1185.16V39.66H1252.35V2.56Z" />
        {/* R */}
        <path d="M1424.49 207.34L1384.49 123.51C1394.73 118.93 1402.41 111.99 1407.53 102.39C1412.65 92.79 1415.21 80.53 1415.21 65.59C1415.21 44.26 1409.61 28.42 1398.41 18.08C1387.21 7.74 1369.45 2.56 1345.14 2.56H1285.31V208.3H1323.71V130.55H1344.51L1379.38 209.58H1421.94L1424.49 207.34ZM1366.74 89.11C1362.15 93.7 1354.85 95.99 1344.82 95.99H1327.22V39.35H1345.46C1355.27 39.35 1362.42 41.49 1366.9 45.75C1371.38 50.02 1373.62 57.16 1373.62 67.19C1373.62 77.22 1371.33 84.52 1366.74 89.11Z" />
        {/* F */}
        <path d="M1450.09 208.3V2.56H1555.68V39.68H1488.49V91.52H1546.4V127.68H1488.49V208.31H1450.09Z" />
        {/* E */}
        <path d="M1581.29 208.3V2.56H1686.88V39.68H1619.69V88.64H1680.81V123.84H1619.69V175.04H1686.88V208.32H1581.29Z" />
        {/* S */}
        <path d="M1775.82 214.87C1752.35 214.87 1735.61 209.33 1725.58 198.23C1715.55 187.14 1711.39 171.57 1713.1 151.51H1750.86C1753.63 160.26 1755.34 167.03 1759.18 171.83C1763.02 176.63 1768.99 179.03 1777.1 179.03C1785.21 179.03 1790.8 177.32 1794.54 173.91C1798.27 170.5 1800.14 165.27 1800.14 158.23L1748.94 111.51C1736.35 104.05 1727.39 95.89 1722.06 87.03C1716.72 78.18 1714.16 67.14 1714.38 53.91C1714.59 36.63 1719.77 23.35 1729.9 14.07C1740.03 4.79 1755.12 0.15 1775.18 0.15C1797.36 0.15 1813.9 5.43 1824.77 15.99C1835.65 26.55 1840.23 41.64 1838.53 61.27H1800.45C1797.89 54.02 1796.45 47.99 1792.93 43.19C1789.41 38.39 1783.92 35.99 1776.45 35.99C1769.84 35.99 1764.82 37.48 1761.41 40.47C1758 43.46 1756.18 48.04 1755.97 54.23L1807.49 99.99C1827.82 121.27 1841.73 140.79 1841.73 158.23C1841.73 176.58 1836.5 190.6 1826.05 200.3C1815.6 210.01 1798.85 214.86 1775.81 214.86Z" />
        {/* T */}
        <path d="M1904.13 208.3V39.68H1859.01V6.4H1983.8V35.84H1942.2V208.31H1904.13Z" />
        {/* 26 badge block */}
        <rect x="2012" y="3" width="230" height="209" rx="28" fill="currentColor" mask="url(#hacktober-26-badge-mask)" />
      </g>
    </svg>
  );
}

/**
 * MLH Logo SVG
 */
export function MLHLogo({ className = 'h-5 w-auto' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310.59 130.78" className={className} aria-label="Major League Hacking">
      <g>
        <path fill="#E73427" d="M98.85,1.41A17.32,17.32,0,0,1,108,10.57a16.51,16.51,0,0,1,1.41,6.68v86.06a2.78,2.78,0,0,1-2.75,2.8H86a2.43,2.43,0,0,1-1.92-.82,2.82,2.82,0,0,1-.74-2V25.12H66.79v78.22a2.87,2.87,0,0,1-.74,2,2.52,2.52,0,0,1-1.93.82H45.47a2.78,2.78,0,0,1-2.82-2.74V25.12H26.07v78.22a2.49,2.49,0,0,1-2.82,2.81H2.82A2.49,2.49,0,0,1,0,103.34V2.81A2.49,2.49,0,0,1,2.82,0H92.11A16.46,16.46,0,0,1,98.85,1.41Z" />
        <path fill="#1D539F" d="M199.19,80.38a2.69,2.69,0,0,1,2,.83,2.89,2.89,0,0,1,.78,2.05v20a2.83,2.83,0,0,1-.78,2,2.67,2.67,0,0,1-2,.84h-70.5c-2,0-3-1-3-2.88V2.88c0-1.92,1-2.88,3-2.88h21.64c2,0,3,1,3,2.88V77.65a2.49,2.49,0,0,0,.91,2,3.09,3.09,0,0,0,2.11.77Z" />
        <path fill="#F8B92A" d="M307.54,0a2.94,2.94,0,0,1,2.14.84,2.76,2.76,0,0,1,.91,2.05V103.57a2.76,2.76,0,0,1-.91,2.05,2.94,2.94,0,0,1-2.14.84H285.62a2.93,2.93,0,0,1-2.13-.84,2.69,2.69,0,0,1-.91-2.05V68.44a2.63,2.63,0,0,0-.79-2,2.82,2.82,0,0,0-2.05-.76H249a3.09,3.09,0,0,0-2.13.76,2.5,2.5,0,0,0-.91,2v35.13c0,1.92-1,2.89-3,2.89H221.2c-2,0-3-1-3-2.89V2.89c0-1.93,1-2.89,3-2.89H243c2,0,3,1,3,2.89V37c0,1.92,1,2.88,3,2.88h30.81a2.74,2.74,0,0,0,2.06-.83,2.93,2.93,0,0,0,.79-2V2.89a2.71,2.71,0,0,1,.9-2.05A2.92,2.92,0,0,1,285.62,0Z" />
      </g>
    </svg>
  );
}

/**
 * DEV Logo SVG
 */
export function DEVLogo({ className = 'h-5 w-auto' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 32 448 448" className={className} aria-label="DEV">
      <path fill="currentColor" d="M120.12 208.29c-3.88-2.9-7.77-4.35-11.65-4.35H91.03v104.47h17.45c3.88 0 7.77-1.45 11.65-4.35 3.88-2.9 5.82-7.25 5.82-13.06v-69.65c-.01-5.8-1.96-10.16-5.83-13.06zM404.1 32H43.9C19.7 32 .06 51.59 0 75.8v360.4C.06 460.41 19.7 480 43.9 480h360.2c24.21 0 43.84-19.59 43.9-43.8V75.8c-.06-24.21-19.7-43.8-43.9-43.8zM154.2 291.19c0 18.81-11.61 47.31-48.36 47.25h-46.4V172.98h47.38c35.44 0 47.36 28.46 47.37 47.28l.01 70.93zm100.68-88.66H201.6v38.42h32.57v29.57H201.6v38.41h53.29v29.57h-62.18c-11.16.29-20.44-8.53-20.72-19.69V193.7c-.27-11.15 8.56-20.41 19.71-20.69h63.19l-.01 29.52zm103.64 115.29c-13.2 30.75-36.85 24.63-47.44 0l-38.53-144.8h32.57l29.71 113.72 29.57-113.72h32.58l-38.46 144.8z" />
    </svg>
  );
}

/**
 * DigitalOcean Logo SVG
 */
export function DigitalOceanLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 font-display font-black tracking-tight select-none ${className}`}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-4 w-4 shrink-0" aria-label="DigitalOcean Logo">
        <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M16.0219 32V25.8036C22.6057 25.8036 27.6672 19.3032 25.1555 12.3845C24.2421 9.83756 22.187 7.78478 19.6372 6.87243C12.7109 4.36347 6.20324 9.45741 6.20324 15.9959H0C0 5.54192 10.1231 -2.63119 21.0834 0.790112C25.8785 2.27268 29.6842 6.11214 31.2065 10.902C34.6316 21.8881 26.4874 32 16.0219 32Z" />
        <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M16.0206 25.8419H9.85547V19.6836H16.0206V25.8419Z" />
        <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M9.85474 30.5956H5.09766V25.8438H9.85474V30.5956Z" />
        <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M5.10142 25.8441H1.10547V21.8906H5.06336V25.8441H5.10142Z" />
      </svg>
      <span className="text-xs font-black uppercase tracking-wider">DigitalOcean</span>
    </div>
  );
}

/**
 * PCCOE ACM Chapter Logo SVG
 */
export function PccoeAcmLogo({ className = 'h-16 w-auto' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1000"
      className={className}
      aria-label="PCCOE ACM Logo"
    >
      {/* Top Cyan Diamond Angle */}
      <polyline
        points="285,265 500,50 690,240"
        stroke="#0090D8"
        strokeWidth="58"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
        fill="none"
      />

      {/* Right Navy Solid Diamond Corner / Chevron */}
      <polyline
        points="640,280 945,500 640,720"
        stroke="#005A9C"
        strokeWidth="58"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
        fill="none"
      />

      {/* Navy Bottom Bar under PCCOE */}
      <line
        x1="440"
        y1="720"
        x2="650"
        y2="720"
        stroke="#005A9C"
        strokeWidth="58"
        strokeLinecap="square"
      />

      {/* Bottom Cyan Diamond Chevron */}
      <polyline
        points="245,695 500,950 690,760"
        stroke="#0090D8"
        strokeWidth="58"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
        fill="none"
      />

      {/* Text: "acm" (Bright Cyan/Blue) */}
      <text
        x="18"
        y="580"
        fill="#0090D8"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="360"
        letterSpacing="-12"
      >
        acm
      </text>

      {/* Text: "PCCOE" (Deep Navy) */}
      <text
        x="400"
        y="665"
        fill="#005A9C"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="115"
        letterSpacing="2"
      >
        PCCOE
      </text>
    </svg>
  );
}

