/* Biểu tượng nét vẽ và hình dán, dùng chung kiểu với app Speak English B2–C2 */
const ICON={
home:'<path class="f" d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M10 21v-5h4v5"/>',
route:'<circle class="f" cx="6" cy="19" r="2.5"/><circle class="f" cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
rev:'<path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5"/>',
chat:'<path class="f" d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-5 4v-4H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M8 9h8M8 12.5h5"/>',
pen:'<path class="f" d="M4.500 19.500l1-5L16 4l4 4L9.500 18.500z"/><path d="M13.500 6.500l4 4"/>',
look:'<circle class="f" cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>',
next:'<path d="M5 12h14M13 6l6 6-6 6"/>',dn:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M4.500 12.500l5 5 10-11"/>',
note:'<path class="f" d="M6 3.500h12a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 19V5A1.500 1.500 0 0 1 6 3.500z"/><path d="M8.500 8.500h7M8.500 12h7M8.500 15.500h4"/>',
sub:'<rect class="f" x="3" y="5" width="18" height="14" rx="3"/><path d="M6.500 12h4M13.500 12h4M6.500 15.500h7M16.500 15.500h1"/>',
eye:'<path class="f" d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
swap:'<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
head:'<path d="M5 15v-3a7 7 0 0 1 14 0v3"/><rect class="f" x="3" y="14" width="4.500" height="6.500" rx="2"/><rect class="f" x="16.500" y="14" width="4.500" height="6.500" rx="2"/>',
stop:'<rect class="f" x="6" y="6" width="12" height="12" rx="3"/>',play:'<path class="f" d="M8 5l11 7-11 7z"/>',
slow:'<path class="f" d="M4 15.500a6.500 6.500 0 0 1 13 0z"/><path d="M17 15.500h1.500a2.500 2.500 0 1 0-2.200-3.700M7 15.500V18M14 15.500V18"/>',
book:'<path class="f" d="M12 6.500C9.500 4.500 6.500 4.500 3.500 5.500v13c3-1 6-1 8.500 1 2.500-2 5.500-2 8.500-1v-13c-3-1-6-1-8.500 1z"/><path d="M12 6.500v13"/>',
bulb:'<path class="f" d="M12 3a6 6 0 0 0-3.500 10.900c.4.400.5 1 .5 1.600h6c0-.6.100-1.200.5-1.600A6 6 0 0 0 12 3z"/><path d="M9.500 18.500h5M10.500 21h3"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
mark:'<path class="f" d="M8 4h8a2 2 0 0 1 2 2v14l-6-4-6 4V6a2 2 0 0 1 2-2z"/>',gear:'<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle class="f" cx="15" cy="7" r="2.500"/><circle class="f" cx="9" cy="17" r="2.500"/>',
send:'<path class="f" d="M21 3l-7 18-4-7-7-4z"/><path d="M21 3L10 14"/>',flame:'<path class="f" d="M12 3c1 4 6 5.500 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 .5 1.500 1 2 2 2.500C10.500 8 10.500 5.500 12 3z"/>',
star:'<path class="f" d="M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.8z"/>',flip:'<rect class="f" x="4" y="7" width="11" height="14" rx="3"/><path d="M9 3.500h8a3 3 0 0 1 3 3V17"/>',
duo:'<circle class="f" cx="9" cy="8" r="3.500"/><path d="M3 20a6 6 0 0 1 12 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6 6 0 0 1 3 5.500"/>',brief:'<rect class="f" x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
sad:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8.500 16q3.500-3 7 0M9 9.500h.01M15 9.500h.01"/>',mid:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8.500 15h7M9 9.500h.01M15 9.500h.01"/>',joy:'<circle class="f" cx="12" cy="12" r="9"/><path d="M8 14q4 4.500 8 0M9 9.500h.01M15 9.500h.01"/>',
gram:'<path class="f" d="M4 5h7v6H4zM13 13h7v6h-7z"/><path d="M15.500 5v6M13 8h5M4 16h6"/>',retry:'<path d="M20 12a8 8 0 1 1-2.500-5.800L20 8.500M20 4v4.500h-4.500"/>',
spk:'<path class="f" d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',mic:'<rect class="f" x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M9 21h6"/>',
bag:'<path class="f" d="M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h7M14 13h7M10 11.500h4v3h-4z"/>',
heart:'<path class="f" d="M12 20C5 15.500 3 12 4 8.500 5 5 10 4.500 12 8.500 14 4.500 19 5 20 8.500c1 3.500-1 7-8 11.500z"/>',
clock:'<circle class="f" cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',cap:'<path class="f" d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c3.500 2.500 8.500 2.500 12 0v-4.500M22 9v6"/>',mouth:'<path class="f" d="M3 12c3-5 6-5 9-3 3-2 6-2 9 3-3 6-15 6-18 0z"/><path d="M3 12h18"/>',chart:'<path d="M4 20h16"/><rect class="f" x="5" y="11" width="3.500" height="9"/><rect class="f" x="10.500" y="6" width="3.500" height="14"/><rect class="f" x="16" y="13" width="3.500" height="7"/>',puzzle:'<path class="f" d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z"/>'};
const ic=(k,c='')=>`<svg class="ic ${c}" data-i="${k}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||''}</svg>`;
/* Hình dán nhỏ cạnh tiêu đề */
const STK={star:'<path d="M24 6l5.300 11 12 1.600-8.800 8.300 2.200 12L24 33l-10.700 5.900 2.200-12-8.800-8.300 12-1.600z" fill="#ffd84d"/>',book:'<path d="M24 14c-5-4-11-4-17-2v25c6-2 12-2 17 2 5-4 11-4 17-2V12c-6-2-12-2-17 2z" fill="#fff3c4"/><path d="M24 14v25"/>',clock:'<circle cx="24" cy="25" r="16" fill="#fff"/><path d="M24 16v9l6 4M12 8l-5 5M36 8l5 5"/>',heart:'<path d="M24 40C10 31 6 24 8 16c2-7 12-8 16 0 4-8 14-7 16 0 2 8-2 15-16 24z" fill="#ffd84d"/>',cup:'<path d="M10 16h24v14a9 9 0 0 1-9 9h-6a9 9 0 0 1-9-9z" fill="#fff3c4"/><path d="M34 20h4a5 5 0 0 1 0 11h-4M17 10q3-3 0-6M26 10q3-3 0-6"/>',umb:'<path d="M6 25a18 18 0 0 1 36 0q-4.500-4-9 0-4.500-4-9 0-4.500-4-9 0-4.500-4-9 0z" fill="#ffd84d"/><path d="M24 25v13a4 4 0 0 0 8 0M24 7V4"/>',egg:'<path d="M24 5c9 0 14 14 14 22a14 14 0 0 1-28 0C10 19 15 5 24 5z" fill="#fff"/><path d="M11 25l6-4 5 5 5-5 5 5 5-4" />',bag:'<rect x="7" y="16" width="34" height="24" rx="6" fill="#fff3c4"/><path d="M17 16v-4a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4M7 26h34"/>'};
const stk=k=>`<svg class="stk" viewBox="0 0 48 48" aria-hidden="true" stroke="#161616" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" fill="none">${STK[k]}</svg>`;

