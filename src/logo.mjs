// PRETTY YOU, redrawn from the salon's own posters (img-049). Same letters and spacing, as clean outlines.
const d = 'M0 0H13V100H0Z M13 0H36C56 0 69 11 69 29S56 58 36 58H13V54.5H34C48 54.5 56 45 56 29S48 3.5 34 3.5H13Z ' +
 'M105.5 0H118.5V100H105.5Z M118.5 0H143C162 0 175 10 175 27C175 41 165 50 151 52L183 100H167L136 53H118.5V49.5H141C154 49.5 162 41 162 27S154 3.5 141 3.5H118.5Z ' +
 'M216.5 0H280V3.5H229.5V48H268V51.5H229.5V96.5H281V100H216.5Z M308 0H389V3.5H355V100H342V3.5H308Z M416.5 0H498V3.5H464.5V100H451.5V3.5H416.5Z ' +
 'M525.5 0H540L572.5 53L605 0H609.5L574.5 57.5V100H561.5V58Z M679.5 0H694L726.5 53L759 0H763.5L728.5 57.5V100H715.5V58Z ' +
 'M837 -1.5C866 -1.5 888 20 888 50S866 101.5 837 101.5S786 80 786 50S808 -1.5 837 -1.5ZM837 2C815 2 799.5 21 799.5 50S815 98 837 98S874.5 79 874.5 50S859 2 837 2Z ' +
 'M920.5 0H933.5V62C933.5 85 944 97 961 97S994 84 994 62V0H997.5V62C997.5 87 983 101.5 959 101.5S920.5 87 920.5 62Z';
export const logo = (cls = '') => `<svg class="${cls}" viewBox="0 -2 998 104" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
// header version with the second line of the logo underneath
export const logoFull = (cls = '') => `<svg class="${cls}" viewBox="0 -2 998 212" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/><text x="0" y="204" font-family="Familjen Grotesk, sans-serif" font-size="74" font-weight="500" textLength="998" lengthAdjust="spacing">BEAUTY SALON</text></svg>`;
