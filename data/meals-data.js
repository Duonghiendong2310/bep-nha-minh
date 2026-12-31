"use strict";

/* ============================================================
   0. CUTE KAWAII VIETNAMESE FOOD SVG ILLUSTRATIONS (PHONG CÁCH DỄ THƯƠNG)
============================================================ */
const DISH_ART = {
  "ga-kho": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="38" ry="8" fill="#1F365C" opacity="0.14"/>
      <path d="M46 26c-3-6 2-11 0-16M60 22c-3-6 2-11 0-16M74 26c-3-6 2-11 0-16" stroke="#E3AA36" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
      <ellipse cx="60" cy="70" rx="40" ry="24" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.8"/>
      <ellipse cx="60" cy="67" rx="33" ry="18" fill="#FAE7AE"/>
      <ellipse cx="48" cy="64" rx="11" ry="8" fill="#C67B28" stroke="#8C4E12" stroke-width="2"/>
      <ellipse cx="68" cy="61" rx="12" ry="8.5" fill="#D48B32" stroke="#8C4E12" stroke-width="2"/>
      <ellipse cx="59" cy="72" rx="13" ry="8" fill="#C97F29" stroke="#8C4E12" stroke-width="2"/>
      <path d="M41 56c3-3 8-3 10 0" stroke="#2F5446" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M72 52c4-2 8 0 9 3" stroke="#4B6E58" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="52" cy="83" r="2.2" fill="#162642"/>
      <circle cx="68" cy="83" r="2.2" fill="#162642"/>
      <path d="M56 85.5c2 2.5 6 2.5 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="46" cy="85" rx="3.4" ry="2" fill="#F08A72" opacity="0.7"/>
      <ellipse cx="74" cy="85" rx="3.4" ry="2" fill="#F08A72" opacity="0.7"/>
    </svg>`,
  "ca-kho-to": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="98" rx="36" ry="7" fill="#1F365C" opacity="0.16"/>
      <path d="M48 25c-2-5 3-10 0-15M62 21c-2-5 3-10 0-15M75 26c-2-5 3-10 0-15" stroke="#E3AA36" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M24 58h72v13c0 14-14 23-36 23S24 85 24 71V58Z" fill="#B65A33" stroke="#162642" stroke-width="2.6"/>
      <rect x="17" y="54" width="12" height="7" rx="3.5" fill="#9E4725" stroke="#162642" stroke-width="2.2"/>
      <rect x="91" y="54" width="12" height="7" rx="3.5" fill="#9E4725" stroke="#162642" stroke-width="2.2"/>
      <ellipse cx="60" cy="58" rx="36" ry="13" fill="#7D3B1A" stroke="#162642" stroke-width="2.5"/>
      <ellipse cx="60" cy="57" rx="28" ry="9" fill="#C97D2D"/>
      <path d="M42 56c6-5 24-5 33 0-4 6-24 6-33 0Z" fill="#E9B86B" stroke="#7D3B1A" stroke-width="1.8"/>
      <circle cx="52" cy="56" r="2.2" fill="#D94E3B"/>
      <circle cx="67" cy="55" r="2.2" fill="#2F5446"/>
      <circle cx="74" cy="58" r="2" fill="#2F5446"/>
      <circle cx="51" cy="75" r="2.4" fill="#FFFDF6"/>
      <circle cx="69" cy="75" r="2.4" fill="#FFFDF6"/>
      <path d="M56 79c2.2 2.4 5.8 2.4 8 0" stroke="#FFFDF6" stroke-width="2.1" stroke-linecap="round"/>
      <ellipse cx="44" cy="78" rx="3.6" ry="2.1" fill="#F9B59B" opacity="0.7"/>
      <ellipse cx="76" cy="78" rx="3.6" ry="2.1" fill="#F9B59B" opacity="0.7"/>
    </svg>`,
  "thit-kho-trung": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="97" rx="35" ry="7" fill="#1F365C" opacity="0.15"/>
      <path d="M50 24c-2-5 3-9 0-14M66 22c-2-5 3-9 0-14" stroke="#E3AA36" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M23 56h74c0 22-14 37-37 37S23 78 23 56Z" fill="#2D538A" stroke="#162642" stroke-width="2.6"/>
      <ellipse cx="60" cy="56" rx="37" ry="13" fill="#FFFDF6" stroke="#162642" stroke-width="2.5"/>
      <ellipse cx="60" cy="56" rx="31" ry="10" fill="#D48B32"/>
      <rect x="38" y="47" width="16" height="12" rx="4" fill="#A95322" stroke="#6B3111" stroke-width="1.8"/>
      <rect x="58" y="49" width="15" height="11" rx="4" fill="#B65A28" stroke="#6B3111" stroke-width="1.8"/>
      <ellipse cx="76" cy="52" rx="7" ry="5.5" fill="#FFF9E6" stroke="#C68822" stroke-width="1.8"/>
      <ellipse cx="48" cy="57" rx="6.5" ry="5" fill="#FFF9E6" stroke="#C68822" stroke-width="1.8"/>
      <circle cx="51" cy="74" r="2.5" fill="#FAE7AE"/>
      <circle cx="69" cy="74" r="2.5" fill="#FAE7AE"/>
      <path d="M56 78c2.2 2.4 5.8 2.4 8 0" stroke="#FAE7AE" stroke-width="2.1" stroke-linecap="round"/>
      <ellipse cx="44" cy="77" rx="3.4" ry="2" fill="#F08A72" opacity="0.7"/>
      <ellipse cx="76" cy="77" rx="3.4" ry="2" fill="#F08A72" opacity="0.7"/>
    </svg>`,
  "dau-nhoi-thit": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="38" ry="7" fill="#1F365C" opacity="0.14"/>
      <ellipse cx="60" cy="68" rx="40" ry="22" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <ellipse cx="60" cy="66" rx="33" ry="16" fill="#E45C40" opacity="0.88"/>
      <rect x="36" y="51" width="22" height="17" rx="5" fill="#F9DF9B" stroke="#B87D20" stroke-width="2"/>
      <path d="M41 59h12" stroke="#9C4D27" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="61" y="54" width="22" height="17" rx="5" fill="#FBE5AB" stroke="#B87D20" stroke-width="2"/>
      <path d="M66 62h12" stroke="#9C4D27" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="52" cy="48" r="2.2" fill="#2F5446"/>
      <circle cx="67" cy="49" r="2.2" fill="#2F5446"/>
      <circle cx="52" cy="81" r="2.2" fill="#162642"/>
      <circle cx="68" cy="81" r="2.2" fill="#162642"/>
      <path d="M56 83.5c2 2.2 6 2.2 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="46" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
      <ellipse cx="74" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
    </svg>`,
  "bo-xao": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="38" ry="7" fill="#1F365C" opacity="0.14"/>
      <path d="M50 24c-2-5 3-10 0-14M66 24c-2-5 3-10 0-14" stroke="#4B6E58" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="60" cy="68" rx="40" ry="23" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <ellipse cx="60" cy="65" rx="33" ry="17" fill="#DDE9E0"/>
      <path d="M38 64c4-7 14-8 18-2s10 6 16 1 12-4 11 4c-1 7-15 9-25 8s-24-3-20-11Z" fill="#8C4327" stroke="#5A2815" stroke-width="1.8"/>
      <circle cx="44" cy="56" r="4" fill="#4B6E58"/>
      <circle cx="52" cy="53" r="4.5" fill="#6D9468"/>
      <circle cx="67" cy="54" r="4.5" fill="#4B6E58"/>
      <circle cx="76" cy="58" r="4" fill="#6D9468"/>
      <circle cx="60" cy="57" r="3.5" fill="#E3AA36"/>
      <circle cx="52" cy="82" r="2.2" fill="#162642"/>
      <circle cx="68" cy="82" r="2.2" fill="#162642"/>
      <path d="M56 84.5c2 2.2 6 2.2 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  "trung-cuon": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="38" ry="7" fill="#1F365C" opacity="0.14"/>
      <ellipse cx="60" cy="68" rx="40" ry="22" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <ellipse cx="60" cy="66" rx="33" ry="16" fill="#EDF3FA"/>
      <rect x="33" y="51" width="18" height="21" rx="7" fill="#F5C342" stroke="#C68822" stroke-width="2"/>
      <circle cx="42" cy="61" r="4.5" fill="#9E522C"/>
      <rect x="51" y="48" width="19" height="22" rx="7" fill="#FAD25A" stroke="#C68822" stroke-width="2"/>
      <circle cx="60.5" cy="59" r="4.8" fill="#9E522C"/>
      <rect x="70" y="52" width="18" height="20" rx="7" fill="#F5C342" stroke="#C68822" stroke-width="2"/>
      <circle cx="79" cy="62" r="4.5" fill="#9E522C"/>
      <circle cx="52" cy="81" r="2.2" fill="#162642"/>
      <circle cx="68" cy="81" r="2.2" fill="#162642"/>
      <path d="M56 83.5c2 2.2 6 2.2 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="46" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
      <ellipse cx="74" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
    </svg>`,
  "tom-rim": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="38" ry="7" fill="#1F365C" opacity="0.14"/>
      <ellipse cx="60" cy="68" rx="40" ry="22" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <ellipse cx="60" cy="66" rx="33" ry="16" fill="#FAE7AE"/>
      <path d="M40 62c0-10 12-13 17-7 3 4 1 11-5 11-3 0-4-2-2-4" stroke="#E05A34" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M62 60c0-10 13-12 17-6 3 4 1 11-5 11-3 0-4-2-2-4" stroke="#EB6E3D" stroke-width="7.5" stroke-linecap="round"/>
      <polygon points="56,50 64,50 60,42" fill="#E3AA36"/>
      <circle cx="52" cy="81" r="2.2" fill="#162642"/>
      <circle cx="68" cy="81" r="2.2" fill="#162642"/>
      <path d="M56 83.5c2 2.2 6 2.2 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="46" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
      <ellipse cx="74" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
    </svg>`,
  "thit-cuon": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="38" ry="7" fill="#1F365C" opacity="0.14"/>
      <ellipse cx="60" cy="68" rx="40" ry="22" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <rect x="33" y="52" width="32" height="14" rx="7" transform="rotate(-14 33 52)" fill="#F9F1DF" stroke="#C68822" stroke-width="2"/>
      <circle cx="38" cy="56" r="3.5" fill="#4B6E58"/>
      <circle cx="48" cy="54" r="3.2" fill="#E07A68"/>
      <rect x="52" y="57" width="32" height="14" rx="7" transform="rotate(-8 52 57)" fill="#FFF9EC" stroke="#C68822" stroke-width="2"/>
      <circle cx="58" cy="62" r="3.5" fill="#4B6E58"/>
      <circle cx="68" cy="61" r="3.2" fill="#E07A68"/>
      <circle cx="83" cy="62" r="9" fill="#E3AA36" stroke="#162642" stroke-width="2"/>
      <circle cx="83" cy="62" r="5" fill="#D94E3B"/>
      <circle cx="52" cy="82" r="2.2" fill="#162642"/>
      <circle cx="68" cy="82" r="2.2" fill="#162642"/>
      <path d="M56 84.5c2 2.2 6 2.2 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  "canh-chua": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#1F365C" opacity="0.14"/>
      <path d="M48 26c-2-5 3-10 0-15M60 22c-2-5 3-10 0-15M72 26c-2-5 3-10 0-15" stroke="#4B7BB5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 55h72c0 22-14 37-36 37S24 77 24 55Z" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <ellipse cx="60" cy="55" rx="36" ry="12" fill="#E8F0F8" stroke="#2D538A" stroke-width="2.4"/>
      <ellipse cx="60" cy="55" rx="30" ry="9" fill="#F2B857" opacity="0.82"/>
      <circle cx="48" cy="54" r="5" fill="#E05A34"/>
      <circle cx="64" cy="53" r="4.5" fill="#4B6E58"/>
      <ellipse cx="74" cy="56" rx="5" ry="3" fill="#FAD25A"/>
      <circle cx="51" cy="73" r="2.3" fill="#162642"/>
      <circle cx="69" cy="73" r="2.3" fill="#162642"/>
      <path d="M56 76.5c2 2.4 6 2.4 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="44" cy="76" rx="3.4" ry="2" fill="#F08A72" opacity="0.72"/>
      <ellipse cx="76" cy="76" rx="3.4" ry="2" fill="#F08A72" opacity="0.72"/>
    </svg>`,
  "canh-cua": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#1F365C" opacity="0.14"/>
      <path d="M50 25c-2-5 3-10 0-14M67 24c-2-5 3-10 0-14" stroke="#E3AA36" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 55h72c0 22-14 37-36 37S24 77 24 55Z" fill="#2F5446" stroke="#162642" stroke-width="2.6"/>
      <ellipse cx="60" cy="55" rx="36" ry="12" fill="#FFFDF6" stroke="#162642" stroke-width="2.4"/>
      <ellipse cx="60" cy="55" rx="30" ry="9" fill="#5D875E"/>
      <ellipse cx="53" cy="54" rx="10" ry="5" fill="#E3AA36"/>
      <ellipse cx="69" cy="56" rx="8" ry="4.5" fill="#D48B32"/>
      <circle cx="51" cy="73" r="2.4" fill="#FFFDF6"/>
      <circle cx="69" cy="73" r="2.4" fill="#FFFDF6"/>
      <path d="M56 76.5c2 2.4 6 2.4 8 0" stroke="#FFFDF6" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="44" cy="76" rx="3.4" ry="2" fill="#F9B59B" opacity="0.72"/>
      <ellipse cx="76" cy="76" rx="3.4" ry="2" fill="#F9B59B" opacity="0.72"/>
    </svg>`,
  "canh-bi": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#1F365C" opacity="0.14"/>
      <path d="M52 25c-2-5 3-10 0-14M66 23c-2-5 3-10 0-14" stroke="#E3AA36" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 55h72c0 22-14 37-36 37S24 77 24 55Z" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.6"/>
      <ellipse cx="60" cy="55" rx="36" ry="12" fill="#FFFDF6" stroke="#2D538A" stroke-width="2.4"/>
      <ellipse cx="60" cy="55" rx="30" ry="9" fill="#F2B84B"/>
      <rect x="44" y="50" width="11" height="8" rx="3" fill="#D97B24"/>
      <rect x="61" y="52" width="12" height="8" rx="3" fill="#E38B2B"/>
      <circle cx="57" cy="51" r="2.2" fill="#2F5446"/>
      <circle cx="51" cy="73" r="2.3" fill="#162642"/>
      <circle cx="69" cy="73" r="2.3" fill="#162642"/>
      <path d="M56 76.5c2 2.4 6 2.4 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  "rau-kem": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="96" rx="36" ry="7" fill="#1F365C" opacity="0.14"/>
      <ellipse cx="60" cy="68" rx="38" ry="21" fill="#FFFDF6" stroke="#2F5446" stroke-width="2.6"/>
      <ellipse cx="60" cy="65" rx="31" ry="15" fill="#E3F0E5"/>
      <circle cx="46" cy="58" r="9" fill="#5B8C5A" stroke="#2F5446" stroke-width="2"/>
      <circle cx="61" cy="55" r="10" fill="#74A86E" stroke="#2F5446" stroke-width="2"/>
      <circle cx="75" cy="60" r="8.5" fill="#5B8C5A" stroke="#2F5446" stroke-width="2"/>
      <circle cx="54" cy="63" r="3" fill="#E05A34"/>
      <circle cx="68" cy="62" r="2.5" fill="#E3AA36"/>
      <circle cx="52" cy="81" r="2.2" fill="#162642"/>
      <circle cx="68" cy="81" r="2.2" fill="#162642"/>
      <path d="M56 83.5c2 2.2 6 2.2 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="46" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
      <ellipse cx="74" cy="83" rx="3.2" ry="1.9" fill="#F08A72" opacity="0.72"/>
    </svg>`,
  "kim-chi": `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="97" rx="36" ry="7" fill="#1F365C" opacity="0.15"/>
      <path d="M25 58h70c0 20-13 34-35 34S25 78 25 58Z" fill="#FFFDF6" stroke="#9E3218" stroke-width="2.6"/>
      <ellipse cx="60" cy="58" rx="35" ry="11" fill="#FDE6D3" stroke="#9E3218" stroke-width="2.4"/>
      <path d="M35 55c3-11 16-14 23-6 7-10 21-8 25 5 2 6-8 10-24 10-16 0-26-3-24-9Z" fill="#D94526" stroke="#8C230E" stroke-width="2"/>
      <path d="M44 50c4-4 10-4 14 0M62 49c5-4 11-3 14 1" stroke="#F8D89C" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M46 58l8-4M66 56l9-3M55 46l4-6" stroke="#3F7A4D" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="51" cy="54" r="1.5" fill="#FFF7DF"/>
      <circle cx="62" cy="56" r="1.5" fill="#FFF7DF"/>
      <circle cx="71" cy="52" r="1.5" fill="#FFF7DF"/>
      <circle cx="51" cy="74" r="2.3" fill="#162642"/>
      <circle cx="69" cy="74" r="2.3" fill="#162642"/>
      <path d="M56 77.5c2 2.4 6 2.4 8 0" stroke="#162642" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="44" cy="77" rx="3.4" ry="2" fill="#F08A72" opacity="0.75"/>
      <ellipse cx="76" cy="77" rx="3.4" ry="2" fill="#F08A72" opacity="0.75"/>
    </svg>`
};

/* ============================================================
   1. CURATED 100% VIETNAMESE FAMILY MEAL DATABASE
      (ĐẦY ĐỦ GIÁ TỪNG MÓN + CÔNG THỨC NẤU CHI TIẾT TỪ A-Z)
============================================================ */
const MEAL_SETS = [
  {
    id: "ga-kho-gung-bac",
    title: "Gà kho gừng mật ong & Canh rau muống dầm sấu",
    subtitle: "Siêu dễ nấu 20 phút · Mềm mọng không khô, cực tiết kiệm cho gia đình & gym",
    region: "Cơm nhà Bắc Bộ",
    heroArt: "ga-kho",
    easyRank: 2,
    categories: ["de-nau", "tiet-kiem", "chong-ngan", "cut", "bulk", "nhanh"],
    tags: [
      { label: "⚡ Siêu dễ · 20p", style: "cypress" },
      { label: "Tiết kiệm · 29k/người", style: "gold" },
      { label: "45g Đạm", style: "" }
    ],
    time: "20 phút",
    pricePerPerson: 29000,
    macros: { kcal: 565, protein: 45, carb: 56, fat: 14 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "ga-kho",
        name: "Ức gà kho gừng lá chanh",
        pricePerPerson: 18000,
        kcal: 295,
        protein: 38,
        prepTime: "15 phút",
        difficulty: "Rất dễ",
        desc: "Miếng gà cắt vuông mềm mọng, áo sốt nước mắm gừng mật ong thơm ấm nức gian bếp.",
        steps: [
          "Cắt gà vuông 2cm, thấm thật khô rồi ướp sữa tươi + gừng băm 10 phút.",
          "Áp chảo lửa vừa-lớn 3–4 phút cho xém vàng mặt, không đảo liên tục.",
          "Rưới bát sốt pha sẵn, hạ lửa nhỏ rim 3–4 phút sệt bóng, tắt bếp rắc lá chanh."
        ],
        seasoning: [
          "Ức gà (hoặc đùi gà lọc xương): 170g / người",
          "Gừng tươi: 1 nhánh nhỏ (~10g) — chia nửa băm nhuyễn, nửa thái sợi mảnh",
          "Sữa tươi không đường (làm mềm thớ thịt): 1 thìa canh (15ml)",
          "Nước mắm ngon (loại 30–40 độ đạm): 1 thìa canh (15ml · ~1g muối — ăn nhạt vừa chuẩn)",
          "Mật ong (hoặc đường thốt nốt): 1 thìa cà phê (5ml)",
          "Nước lọc ấm: 3 thìa canh (45ml)",
          "Hành tím băm 1 củ, dầu ăn 1 thìa cà phê, lá chanh 2 lá thái chỉ, tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế & khử mùi: Xát nhẹ ức gà với 1/4 thìa cà phê muối và 2 lát gừng đập dập trong 1 phút rồi xả sạch. Dùng khăn giấy thấm thật khô mặt thịt (bước này giúp áp chảo xém vàng và không bị bắn dầu), sau đó cắt khối vuông đều 2cm để thịt chín cùng lúc.",
          "Tẩm ướp mềm thịt (10 phút): Trộn đều gà với 1 thìa canh sữa tươi không đường + 1/2 phần gừng băm + 1/3 thìa cà phê tiêu xay. Không ướp nước mắm lúc này để thịt không bị tiết nước và khô cứng.",
          "Pha bát sốt sẵn: Hòa tan 1 thìa canh nước mắm ngon + 1 thìa cà phê mật ong + 3 thìa canh nước lọc trong một bát nhỏ. Pha sẵn giúp khi nấu không bị cuống tay hay cháy chảo.",
          "Áp chảo khóa nước (3–4 phút): Làm nóng chảo chống dính với 1 thìa cà phê dầu ăn trên lửa vừa, phi hành tím thơm dậy mùi (khoảng 20 giây) rồi xếp gà trải đều một lớp. Để yên 1.5 phút cho mặt dưới xém vàng nhẹ rồi mới lật đảo thêm 2 phút cho săn đều các cạnh.",
          "Rim sốt & hoàn thiện (3–4 phút): Rưới bát sốt đã pha và cho nốt phần gừng thái sợi vào chảo. Hạ lửa nhỏ liu riu, mở vung rim 3–4 phút đến khi sốt sệt bóng bám áo quanh miếng gà (chỉ còn lớp sốt sánh ở đáy chảo). Tắt bếp ngay, rắc lá chanh thái chỉ và tiêu xay, đảo 1 vòng rồi gắp ra đĩa ăn nóng."
        ],
        secretTip: "Hai chìa khóa vàng của đầu bếp cho ức gà mềm mọng như thịt đùi: (1) chỉ ướp sữa tươi, chưa ướp mắm trước khi áp chảo để giữ trọn nước ngọt trong thớ thịt; (2) tổng thời gian áp chảo + rim không quá 8 phút vì ức gà chín quá lửa sẽ lập tức bị bã."
      },
      {
        role: "Món canh thanh",
        art: "canh-chua",
        name: "Canh rau muống luộc dầm sấu",
        pricePerPerson: 4000,
        kcal: 45,
        protein: 3,
        prepTime: "10 phút",
        difficulty: "Rất dễ",
        desc: "Nước canh xanh trong, vị chua thanh của sấu (hoặc chanh) giúp giải ngán tức thì.",
        steps: [
          "Nhặt rau muống non rửa sạch; đun sôi bùng 400ml nước với muối và sấu trước 3 phút.",
          "Thả rau vào nhấn ngập, mở vung luộc lửa lớn đúng 2 phút rồi vớt ngay.",
          "Dầm sấu lọc hạt (hoặc chờ nước âm ấm mới vắt chanh) cho nước chua thanh."
        ],
        seasoning: [
          "Rau muống ngọn non: 120g / người",
          "Sấu xanh cạo sạch vỏ (hoặc 1/2 quả chanh tươi): 2–3 quả",
          "Muối hạt: 1/4 thìa cà phê (~0.5g muối / phần)",
          "Nước lọc: 400ml / người (đủ ngập rau để rau không bị thâm)"
        ],
        detailedSteps: [
          "Sơ chế rau: Nhặt bỏ lá úa và đoạn gốc già xơ, ngắt khúc dài 10–12cm (dài quá khó gắp, ngắn quá dễ nát). Rửa 2–3 lần nước rồi vẩy ráo.",
          "Nấu nước chua trước: Cho nước lọc ngập nồi (tối thiểu 400ml/người), thêm 1/4 thìa cà phê muối hạt và sấu đã cạo vỏ, đun lửa lớn đến khi nước sôi bùng 2–3 phút cho sấu chín mềm (nếu dùng chanh thì bỏ qua bước thả sấu).",
          "Luộc rau xanh giòn (đúng 2 phút): Giữ lửa lớn và tuyệt đối MỞ VUNG. Thả rau muống vào, dùng đũa nhấn chìm ngập mặt nước ngay lập tức, đảo lật 1 lần ở giây thứ 60. Khi cọng rau chuyển xanh mướt và bấm nhẹ thấy mềm giòn (khoảng 2 phút) thì vớt ngay ra rổ thưa cho ráo nước, không xếp chồng dày làm rau hấp hơi bị vàng.",
          "Hoàn thiện nước canh: Vớt sấu ra bát, dùng thìa dầm nhuyễn lấy thịt chua rồi hòa ngược vào nồi nước luộc, lọc bỏ hạt. Nếu dùng chanh thay sấu, tắt bếp chờ 3–4 phút cho nước bớt sôi (còn khoảng 70°C) mới vắt nước cốt chanh để nước không bị đắng tinh dầu vỏ."
        ],
        secretTip: "Ba nguyên tắc luộc rau muống xanh như nhà hàng: nước phải nhiều và thật sôi bùng, thêm chút muối để tăng điểm sôi, luôn mở nắp vung trên lửa lớn và vớt ngay sau 2 phút."
      },
      {
        role: "Món kèm giòn",
        art: "rau-kem",
        name: "Dưa chuột bóp tỏi ớt mè rang",
        pricePerPerson: 4000,
        kcal: 55,
        protein: 2,
        prepTime: "7 phút",
        difficulty: "Rất dễ",
        desc: "Vị giòn sần sật, chua ngọt dịu nhẹ và thơm bùi mè rang làm mới hoàn toàn vị giác.",
        steps: [
          "Bổ đôi dưa, nạo sạch ruột hạt, dùng sống dao đập dập nhẹ rồi cắt miếng vát 3cm.",
          "Khuấy tan nước cốt chanh + muối + mật ong + tỏi ớt băm thành sốt trộn.",
          "Trộn nhẹ tay trước bữa ăn 5 phút, rắc mè rang vàng thơm lên mặt."
        ],
        seasoning: [
          "Dưa chuột non chắc ruột: 90g / người",
          "Tỏi băm nhuyễn: 1/2 thìa cà phê + ớt tươi bỏ hạt cắt lát (tùy độ cay)",
          "Nước cốt chanh (hoặc giấm gạo): 1 thìa cà phê (5ml)",
          "Mật ong (hoặc đường): 1/2 thìa cà phê",
          "Muối tinh: 1 nhúm nhỏ (~0.3g) + mè trắng rang vàng: 1/2 thìa cà phê"
        ],
        detailedSteps: [
          "Sơ chế giữ độ giòn: Rửa sạch dưa, cắt bỏ 2 đầu và xoa nhẹ nhựa trắng cho hết chát. Gọt sọc vỏ cho đẹp, bổ đôi theo chiều dọc rồi dùng thìa nhỏ nạo sạch phần ruột hạt mềm — đây là bước giúp đĩa dưa không bị chảy lênh láng nước.",
          "Đập dập tạo rãnh thấm vị: Úp mặt cắt dưa xuống thớt, đặt bản dao to lên thân dưa rồi vỗ nhẹ lòng bàn tay cho dưa nứt dập vừa tới (không nát vụn), sau đó cắt vát miếng dài khoảng 3cm.",
          "Pha nước trộn cân vị: Trong bát nhỏ, khuấy tan hoàn toàn muối + mật ong + nước cốt chanh trước, rồi mới thả tỏi ớt băm vào khuấy đều.",
          "Trộn & nghỉ 5 phút: Rưới nước trộn lên dưa chuột, xóc nhẹ tay 15–20 giây (không bóp mạnh tay kẻo dưa mềm xỉu). Để thấm đúng 5 phút ngay trước khi ngồi vào mâm, rắc mè rang vàng lên trên là dùng được ngay."
        ],
        secretTip: "Tuyệt đối chỉ trộn dưa trước giờ ăn 5–10 phút; trộn quá sớm muối sẽ rút hết nước khiến dưa bị ỉu. Nếu muốn giòn lạnh sảng khoái hơn, ngâm dưa đã rửa trong tô nước đá 5 phút trước khi đập."
      }
    ],
    tasteTip: "Rắc thêm lá chanh thái chỉ và ít tiêu xay nóng hổi — mùi thơm ấm mũi giúp người chán ăn ăn ngon miệng ngay.",
    gymTip: "Bữa vàng sau buổi tập tạ với 45g đạm nạc giá mềm. Người Cut dùng 1 chén cơm gạo lứt (120g), người Bulk ăn 1.5–2 chén cơm trắng.",
    ingredientsPerPerson: [
      { name: "Ức gà phi lê (95k/kg)", amount: 170, unit: "g", price: 16000 },
      { name: "Rau muống (14k/kg) & sấu/chanh", amount: 120, unit: "g", price: 4000 },
      { name: "Dưa chuột tươi (30k/kg)", amount: 90, unit: "g", price: 3000 },
      { name: "Gừng, lá chanh, tỏi, mè", amount: 20, unit: "g", price: 3000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "ca-loc-kho-to-nam-bo",
    title: "Cá lóc kho tộ & Canh chua miền Tây thanh mát",
    subtitle: "Bộ đôi kinh điển cơm Việt Nam Bộ · Đậm đà tiêu ớt, chua ngọt cực kích vị",
    region: "Cơm nhà Nam Bộ",
    heroArt: "ca-kho-to",
    easyRank: 7,
    categories: ["tiet-kiem", "chong-ngan", "cut", "bulk"],
    tags: [
      { label: "Chuẩn Việt · 35k/người", style: "gold" },
      { label: "41g Đạm cá sạch", style: "cypress" },
      { label: "30 phút", style: "" }
    ],
    time: "30 phút",
    pricePerPerson: 35000,
    macros: { kcal: 545, protein: 41, carb: 58, fat: 15 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "ca-kho-to",
        name: "Cá lóc kho tộ nước màu dừa",
        pricePerPerson: 18000,
        kcal: 270,
        protein: 32,
        prepTime: "20 phút",
        difficulty: "Dễ",
        desc: "Khúc cá lóc săn chắc thấm nước mắm tiêu thơm lừng, sắc nâu cánh gián óng ánh cực hao cơm.",
        steps: [
          "Chà sạch nhớt cá bằng muối + chanh, thấm khô, ướp mắm + nước màu + hành tím 15 phút.",
          "Đun lửa vừa 3 phút cho cá săn 2 mặt rồi chế nước dừa tươi xâm xấp mặt cá.",
          "Hạ lửa liu riu kho mở vung 12–15 phút đến khi sốt sánh, rắc tiêu đen & hành lá."
        ],
        seasoning: [
          "Cá lóc cắt khúc giữa dày 2.5–3cm: 160g / người",
          "Nước dừa tươi (hoặc nước sôi nóng): 70ml / người",
          "Nước mắm nhĩ ngon: 1.2 thìa canh (~18ml · ~1.3g muối)",
          "Nước màu dừa: 1/2 thìa cà phê (2.5ml)",
          "Đường thốt nốt (hoặc đường vàng): 1/2 thìa cà phê",
          "Hành tím băm 1 củ, dầu ăn 1 thìa cà phê, đầu hành lá, ớt trái, tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế khử nhớt & mùi tanh: Cạo sạch màng đen trong bụng cá (nếu còn — đây là chỗ gây tanh nhất). Xát đều khúc cá với 1 thìa muối hạt và nước cốt 1/2 quả chanh trong 1 phút cho hết nhớt, xả sạch nước lạnh rồi dùng khăn giấy thấm thật khô.",
          "Tẩm ướp cho cá săn chắc (15 phút): Xếp cá thẳng vào nồi đất hoặc chảo sâu lòng. Trộn 1.2 thìa canh nước mắm + 1/2 thìa cà phê nước màu dừa + 1/2 thìa cà phê đường + hành tím băm + 1/3 thìa cà phê tiêu, rưới đều hai mặt cá và ướp đủ 15 phút để muối kéo nhẹ nước giúp thịt cá dai ngọt.",
          "Kho săn mặt (3 phút): Rưới thêm 1 thìa cà phê dầu ăn, bắc nồi lên bếp mở lửa vừa đun khoảng 2–3 phút. Khi nước ướp sôi lăn tăn, nhẹ nhàng lật khúc cá 1 lần duy nhất để cả hai mặt cá đều săn lại và bám màu nâu đẹp.",
          "Kho liu riu bằng nước dừa (12–15 phút): Chế nước dừa tươi (hoặc nước nóng — tuyệt đối không đổ nước lạnh làm cá tanh) xâm xấp 2/3 thân cá. Khi sôi bùng thì hớt sạch bọt, hạ lửa nhỏ liu riu và mở hé vung kho 12–15 phút. Không đảo mạnh, chỉ nghiêng nồi hoặc dùng thìa múc nước kho rưới lên mặt cá 2–3 lần.",
          "Hoàn thiện: Khi nước kho sánh lại màu cánh gián óng ánh (còn khoảng 2–3 thìa sốt để chấm rau), thả đầu hành lá cắt khúc, 1 trái ớt đập nhẹ và rắc thật nhiều tiêu xay thơm nồng rồi tắt bếp."
        ],
        secretTip: "Luôn đổ nước dừa ấm hoặc nước sôi khi kho cá và chỉ lật cá đúng 1 lần lúc đầu; tuyệt đối không dùng nước lạnh sẽ khiến thịt cá bị tanh và bở nát."
      },
      {
        role: "Món canh thanh",
        art: "canh-chua",
        name: "Canh chua dứa, đậu bắp & giá đỗ",
        pricePerPerson: 9000,
        kcal: 90,
        protein: 5,
        prepTime: "12 phút",
        difficulty: "Rất dễ",
        desc: "Vị chua thanh từ me chín quyện ngọt dịu của dứa, thơm nồng mùi ngò gai rau ôm đặc trưng Việt Nam.",
        steps: [
          "Dầm me chín với 50ml nước nóng lọc lấy nước cốt; xào nhanh cà chua + dứa 1 phút.",
          "Đổ nước sôi + nước cốt me, nêm chua ngọt vừa miệng rồi thả đậu bắp nấu 2 phút.",
          "Tắt bếp mới thả giá đỗ, rau ôm, ngò gai và rắc tỏi phi thơm."
        ],
        seasoning: [
          "Dứa (thơm) chín vừa: 50g thái lát mỏng 0.5cm",
          "Cà chua chín: 1/2 quả bổ múi cau · Đậu bắp: 40g cắt vát · Giá đỗ: 40g",
          "Me chín: 15g dầm với 50ml nước sôi lọc bỏ hạt",
          "Nước lọc sôi: 350ml / người",
          "Nước mắm ngon 2/3 thìa canh + đường 1/2 thìa cà phê + muối 1 nhúm nhỏ",
          "Rau ôm (ngò om), ngò gai thái khúc 1cm + 1/2 thìa cà phê tỏi phi vàng"
        ],
        detailedSteps: [
          "Sơ chế nguyên liệu: Dầm me chín trong 50ml nước sôi 2 phút rồi lọc qua rây lấy nước cốt mịn. Đậu bắp rửa nguyên trái trước khi cắt vát 3cm (không ngâm sau khi cắt để bớt nhớt); dứa thái lát mỏng; cà chua bổ múi cau; giá đỗ rửa nhẹ để ráo.",
          "Phi tỏi & xào tạo màu (1.5 phút): Đun nóng nồi với 1 thìa cà phê dầu ăn trên lửa vừa, phi thơm tỏi băm đến khi vàng nhạt thì vớt ra 1/2 để rắc cuối. Cho cà chua và dứa vào phần dầu còn lại đảo nhanh 1 phút cho dứa thơm và cà chua ra màu cam đỏ tự nhiên.",
          "Nấu nước canh & cân bằng vị (3 phút): Đổ 350ml nước sôi vào nồi, rưới nước cốt me vào từng chút một rồi nêm nước mắm + đường + nhúm muối. Nếm thử: canh chua miền Tây đạt chuẩn là vị chua thanh nhẹ ở đầu lưỡi, hậu ngọt dịu và mặn vừa chứ không gắt.",
          "Thả rau theo đúng thứ tự chín: Thả đậu bắp vào nấu lửa vừa đúng 2 phút đến khi vỏ chuyển xanh đậm là vừa giòn. Tắt bếp ngay rồi mới thả giá đỗ, rau ôm, ngò gai vào nhấn chìm, múc ra tô và rắc phần tỏi phi thơm lên mặt."
        ],
        secretTip: "Tách sẵn 1/2 lượng tỏi phi vàng để rắc sau cùng và chỉ thả giá đỗ + rau thơm khi đã tắt bếp — sức nóng dư của nước canh làm giá chín giòn sần sật và giữ trọn tinh dầu thơm của rau ôm."
      },
      {
        role: "Món kèm giòn",
        art: "rau-kem",
        name: "Đậu rồng & rau sống chấm nước kho quẹt",
        pricePerPerson: 5000,
        kcal: 40,
        protein: 2,
        prepTime: "5 phút",
        difficulty: "Rất dễ",
        desc: "Rau giòn xanh mát chấm cùng chút nước cá kho sánh tiêu ớt — ăn tới đâu mê tới đó.",
        steps: [
          "Tước xơ nhẹ hai mép đậu rồng, ngâm rửa rau với nước muối loãng 5 phút rồi vẩy thật ráo.",
          "Cắt đậu rồng khúc vát 4cm, dưa leo cắt thanh dài bằng ngón tay.",
          "Bày đĩa mát giòn (hoặc chần nước sôi 30 giây nếu thích ăn ấm) chấm nước cá kho."
        ],
        seasoning: [
          "Đậu rồng non xanh: 50g + dưa leo: 40g + rau thơm: 10g / người",
          "Chấm trực tiếp với phần sốt sánh từ nồi cá lóc kho tộ (không cần pha thêm muối)"
        ],
        detailedSteps: [
          "Chọn & sơ chế rau: Chọn trái đậu rồng non (bẻ nhẹ nghe tiếng giòn rắc, mép răng cưa còn xanh mướt). Tước nhẹ xơ dọc 2 bên cuống, ngâm cùng dưa leo và rau thơm trong nước muối loãng 5 phút rồi xả lại 2 lần nước sạch, vẩy thật ráo.",
          "Cắt miếng dễ chấm: Cắt vát đậu rồng thành khúc 4cm, bổ dưa leo bỏ bớt ruột rồi cắt thanh dài 6cm để dễ cầm chấm nước sốt.",
          "Tùy chọn chần ấm (30 giây): Nếu nhà có người lớn tuổi hoặc thích ăn rau ấm bụng, thả đậu rồng vào nước sôi chần nhanh đúng 30 giây rồi vớt ra ngâm nước nguội 10 giây là rau vừa mềm ngọt vừa xanh giòn."
        ],
        secretTip: "Dùng chính nước sốt cá kho tộ để chấm rau sống giúp bạn không nạp thêm muối từ chén chấm thứ hai, mà vị rau giòn lại làm món cá kho thanh thoát gấp đôi."
      }
    ],
    tasteTip: "Vị mặn thơm tiêu của cá kho tộ kết hợp húp muỗng canh chua ngò ôm nóng hổi là bộ đôi 'giải cứu' cơn chán ăn số 1 của ẩm thực Việt.",
    gymTip: "Cá lóc là nguồn đạm trắng siêu nạc (32g đạm, rất ít mỡ). Người tập gym chỉ cần hạn chế tóp mỡ khi kho và ăn 1 chén cơm gạo lứt.",
    ingredientsPerPerson: [
      { name: "Cá lóc cắt khúc (96k/kg)", amount: 160, unit: "g", price: 16000 },
      { name: "Dứa, cà chua, đậu bắp, giá", amount: 150, unit: "g", price: 6000 },
      { name: "Me chín, rau ôm, nước dừa", amount: 30, unit: "g", price: 5000 },
      { name: "Đậu rồng & dưa leo (30k/kg)", amount: 90, unit: "g", price: 5000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "dau-phu-sot-ca-rau-ngot",
    title: "Đậu phụ sốt cà chua & Canh rau ngót thịt bằm",
    subtitle: "Siêu dễ nấu chỉ 15 phút · Không cần cầu kỳ, mềm ngọt dễ ăn nhất nhà",
    region: "Cơm nhà Siêu Dễ",
    heroArt: "dau-nhoi-thit",
    easyRank: 1,
    categories: ["de-nau", "tiet-kiem", "chong-ngan", "cut", "nhanh"],
    tags: [
      { label: "⚡ Siêu dễ · 15p", style: "cypress" },
      { label: "Tiết kiệm · 27k/người", style: "gold" },
      { label: "Ai cũng nấu được", style: "cobalt" }
    ],
    time: "15 phút",
    pricePerPerson: 27000,
    macros: { kcal: 510, protein: 31, carb: 56, fat: 16 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "dau-nhoi-thit",
        name: "Đậu phụ chiên sơ sốt cà chua hành lá",
        pricePerPerson: 10000,
        kcal: 225,
        protein: 15,
        prepTime: "10 phút",
        difficulty: "Siêu dễ",
        desc: "Đậu phụ cắt vuông chiên vàng nhẹ, rim sốt cà chua đỏ au thơm hành lá — không cần nhồi phức tạp.",
        steps: [
          "Thấm thật khô đậu phụ, cắt vuông 3cm rồi áp chảo lửa vừa 2–3 phút/mặt cho vàng nhẹ.",
          "Phi hành tím xào cà chua băm nhỏ với 1 nhúm muối 2 phút cho nhừ đỏ sánh.",
          "Nêm nước mắm + 3 thìa nước, thả đậu rim lửa nhỏ 3 phút, rắc hành lá tắt bếp."
        ],
        seasoning: [
          "Đậu phụ trắng (bìa chắc): 1.5 bìa (~150g) / người",
          "Cà chua chín đỏ mọng: 1.5 quả (~100g) — bỏ hạt, thái hạt lựu nhỏ",
          "Nước mắm ngon: 2/3 thìa canh (~10ml · ~0.8g muối)",
          "Nước lọc: 3 thìa canh (45ml) + đường 1/3 thìa cà phê (dịu vị chua)",
          "Hành tím băm 1/2 củ, dầu ăn 1 thìa cà phê, hành lá cắt khúc 1cm, tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế đậu không bị nát: Rửa nhẹ đậu phụ rồi đặt lên khăn giấy thấm thật khô mặt ngoài (giúp đậu không dính chảo và không bắn dầu). Cắt miếng vuông 3x3cm dày khoảng 1.5cm; đừng cắt quá mỏng kẻo đậu bị khô cứng.",
          "Áp chảo vàng 2 mặt (4 phút): Dùng chảo chống dính với 1 thìa cà phê dầu ăn trên lửa vừa. Xếp đậu vào để yên 2 phút cho mặt dưới se vàng hanh rồi mới dùng sạn nhẹ nhàng lật sang mặt còn lại 2 phút, gắp ra đĩa riêng.",
          "Xào sốt cà chua sánh mịn (2–3 phút): Cũng trên chảo đó, phi thơm đầu hành tím băm 15 giây, trút cà chua thái hạt lựu cùng 1 nhúm muối nhỏ vào đảo đều. Dùng lưng thìa dầm nhẹ cà chua 2 phút cho tan nhừ thành sốt đỏ mịn.",
          "Rim thấm sốt & hoàn thiện (3 phút): Chế 3 thìa canh nước lọc, nêm 2/3 thìa canh nước mắm ngon và 1/3 thìa cà phê đường cho dịu độ chua. Thả đậu vào lắc nhẹ chảo (hạn chế dùng đũa khuấy mạnh) rồi rim lửa nhỏ 3 phút đến khi sốt sệt bám đều quanh miếng đậu. Tắt bếp, rắc thật nhiều hành lá xanh và tiêu xay."
        ],
        secretTip: "Rắc 1 nhúm muối ngay lúc vừa bỏ cà chua vào chảo sẽ phá vỡ màng tế bào cà chua, giúp cà nhanh nhuyễn ra sốt đỏ bóng đẹp chỉ trong 2 phút mà không cần máy xay."
      },
      {
        role: "Món canh thanh",
        art: "canh-cua",
        name: "Canh rau ngót nấu thịt nạc bằm",
        pricePerPerson: 11000,
        kcal: 115,
        protein: 13,
        prepTime: "10 phút",
        difficulty: "Siêu dễ",
        desc: "Món canh quốc dân dễ nấu nhất Việt Nam — ngọt tự nhiên, mát lành cực dễ nuốt.",
        steps: [
          "Tuốt lá rau ngót rửa sạch rồi vò nhẹ tay 10–15 giây cho lá hơi dập mềm.",
          "Xào săn 50g thịt bằm với hành tím & 1/2 thìa mắm, đổ 350ml nước sôi hớt bọt.",
          "Thả rau ngót nấu lửa vừa 3–4 phút cho mềm ngọt, nêm nhạt vừa ăn rồi tắt bếp."
        ],
        seasoning: [
          "Rau ngót tươi tuốt sạch lá (bỏ cọng cứng): 80g / người",
          "Thịt heo nạc vai băm nhuyễn: 50g / người",
          "Nước lọc sôi: 350ml / người",
          "Nước mắm ngon: 1/2 thìa canh (~0.6g muối) + hành tím băm 1/2 củ + tiêu"
        ],
        detailedSteps: [
          "Sơ chế & vò lá (bí quyết mềm ngọt): Tuốt bỏ cọng cứng chỉ lấy lá rau ngót, rửa sạch 2–3 lần. Cho rau vào rổ, dùng hai bàn tay vò nhẹ nhàng khoảng 10–15 giây đến khi lá hơi nhàu mềm (không vò nát vụn) — bước này giúp rau hết hăng và tiết vị ngọt tự nhiên.",
          "Xào thịt bằm dậy mùi (1.5 phút): Ướp nhanh thịt bằm với 1/3 thìa cà phê nước mắm và chút tiêu. Làm nóng nồi với 1/2 thìa cà phê dầu, phi thơm hành tím rồi cho thịt vào đảo tơi trên lửa vừa 1 phút cho săn thơm (dùng đũa đánh tơi để thịt không vón cục to).",
          "Nấu nước dùng trong: Chế 350ml nước sôi vào nồi thịt, đun sôi mạnh lại rồi dùng thìa vớt sạch lớp bọt trắng trên mặt để nước canh trong vắt.",
          "Nấu canh đúng độ chín (3–4 phút): Thả rau ngót vào nhấn ngập nước, đun lửa vừa 3–4 phút đến khi cọng lá mềm mượt là chín (đừng nấu quá lâu trên 6 phút làm rau vàng úa). Nêm nốt phần nước mắm còn lại vừa khẩu vị nhạt thanh rồi tắt bếp."
        ],
        secretTip: "Vò nhẹ lá rau ngót trước khi nấu là tuyệt chiêu lâu đời của bếp Việt: lá rau mềm mướt dễ nuốt hơn hẳn và nước canh ngọt lịm dù gần như không dùng bột ngọt."
      },
      {
        role: "Món kèm giòn",
        art: "rau-kem",
        name: "Dưa leo chấm muối vừng / cà pháo",
        pricePerPerson: 3000,
        kcal: 30,
        protein: 1,
        prepTime: "3 phút",
        difficulty: "Siêu dễ",
        desc: "Cắt lát ăn ngay không cần bật bếp, giòn mát cân bằng bữa cơm.",
        steps: [
          "Ngâm lạnh dưa leo 5–10 phút, cắt bỏ đầu xoa nhẹ cho hết nhựa đắng.",
          "Gọt sọc vỏ, cắt lát xéo dày 0.5cm xếp đều ra đĩa.",
          "Dọn kèm chén muối vừng (mè) rang thơm hoặc 3–4 quả cà pháo muối sẵn."
        ],
        seasoning: [
          "Dưa leo non chắc quả: 90g / người",
          "Muối vừng rang (chỉ dùng 1/4 thìa cà phê · ~0.1g muối) hoặc cà pháo muối"
        ],
        detailedSteps: [
          "Sơ chế không bị đắng: Rửa sạch dưa leo, cắt 2 lát mỏng ở đầu và đuôi rồi xoa tròn lên mặt cắt 10 giây cho tiết hết nhựa trắng, xả lại nước sạch.",
          "Cắt lát đều đẹp: Bào sọc vỏ xen kẽ để giữ độ giòn và chất xơ, thái lát vát dày đều khoảng 0.5cm (không thái quá mỏng kẻo mất độ giòn rụm).",
          "Bày đĩa thưởng thức: Xếp quạt ra đĩa, chấm nhẹ muối vừng rang bùi thơm (người tập gym ưu tiên muối vừng nhạt thay vì cà pháo mặn để giữ mức muối thấp)."
        ],
        secretTip: "Cho dưa leo vào ngăn mát tủ lạnh (hoặc tô nước đá) 10 phút trước khi cắt — lát dưa mát lạnh giòn rụm ăn xen với đậu phụ sốt cà nóng hổi cực kỳ đã miệng."
      }
    ],
    tasteTip: "Mâm cơm 15 phút chuẩn vị cơm mẹ nấu — chan nước sốt cà chua và canh rau ngót ngọt thanh lên cơm nóng là người chán ăn cũng ăn ngon lành.",
    gymTip: "Muốn tăng thêm đạm cho người tập gym, chỉ cần luộc thêm 1–2 quả trứng gà thả vào nồi canh hoặc ăn kèm là đủ 40g+ Protein cực nhanh.",
    ingredientsPerPerson: [
      { name: "Đậu phụ trắng (4k/bìa)", amount: 1.5, unit: "bìa", price: 6000 },
      { name: "Cà chua chín (25k/kg) & hành", amount: 110, unit: "g", price: 4000 },
      { name: "Thịt nạc vai băm (145k/kg)", amount: 50, unit: "g", price: 7000 },
      { name: "Rau ngót tươi", amount: 80, unit: "g", price: 4000 },
      { name: "Dưa leo (30k/kg)", amount: 90, unit: "g", price: 3000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "thit-kho-trung-cut",
    title: "Thịt kho trứng cút nước dừa & Canh cải thảo gừng",
    subtitle: "Hương vị cơm sum vầy thân thương · Nạc mềm béo bùi, chuẩn mâm cơm Việt",
    region: "Cơm gia đình Việt",
    heroArt: "thit-kho-trung",
    easyRank: 8,
    categories: ["chong-ngan", "bulk"],
    tags: [
      { label: "Cơm nhà · 41k/người", style: "gold" },
      { label: "39g Protein", style: "cobalt" },
      { label: "30 phút", style: "" }
    ],
    time: "30 phút",
    pricePerPerson: 41000,
    macros: { kcal: 615, protein: 39, carb: 60, fat: 22 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "thit-kho-trung",
        name: "Thịt nạc vai kho trứng cút nước dừa",
        pricePerPerson: 26000,
        kcal: 345,
        protein: 32,
        prepTime: "25 phút",
        difficulty: "Dễ",
        desc: "Thịt mềm tơi không ngấy mỡ, trứng cút thấm vị kho nước dừa vàng óng thơm lừng.",
        steps: [
          "Chần thịt nạc vai cắt vuông 3cm trong 1 phút cho sạch bọt; luộc trứng cút 5 phút bóc vỏ.",
          "Ướp thịt với nước mắm, nước màu dừa, hành tỏi băm 15 phút cho thấm.",
          "Đảo săn thịt 3 phút, đổ nước dừa kho liu riu mở vung 18 phút, thả trứng kho thêm 7 phút."
        ],
        seasoning: [
          "Thịt heo nạc vai (có chút vân mỡ mỏng cho mềm): 130g / người",
          "Trứng cút tươi: 4 quả / người",
          "Nước dừa tươi: 100ml / người (đủ xâm xấp thịt)",
          "Nước mắm ngon: 1.2 thìa canh (~18ml · ~1.3g muối)",
          "Nước màu dừa: 1/2 thìa cà phê + đường 1/3 thìa cà phê",
          "Hành tím 1 củ + tỏi 2 tép băm nhuyễn + 1/3 thìa cà phê tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế thịt sạch thơm: Cắt thịt nạc vai thành khối vuông đều 3cm. Đun nồi nước sôi có vài lát gừng hoặc củ hành tím đập dập, thả thịt chần nhanh 1 phút cho ra hết bọt bẩn rồi vớt ra xả sạch dưới vòi nước lạnh, để ráo.",
          "Luộc trứng cút dễ bóc vỏ: Cho trứng cút vào nồi nước lạnh có 1/2 thìa muối, đun sôi tính đúng 5 phút rồi vớt ngay vào tô nước lạnh 2 phút. Đập nhẹ cho vỏ rạn đều rồi lăn nhẹ dưới nước — vỏ sẽ tuột ra nguyên mảng mà không rách lòng trắng.",
          "Tẩm ướp thấm sâu (15 phút): Trộn thịt với hành tỏi băm, 1.2 thìa canh nước mắm, 1/2 thìa cà phê nước màu dừa, 1/3 thìa cà phê đường và tiêu xay; ướp ít nhất 15 phút.",
          "Đảo săn & kho nước dừa (18 phút): Cho thịt lên bếp đảo lửa vừa 3 phút cho bề mặt săn lại và thơm nức mùi mắm tỏi. Đổ nước dừa tươi ngập xâm xấp mặt thịt, đun sôi hớt sạch bọt rồi hạ lửa nhỏ liu riu, mở vung kho 18 phút (mở vung giúp nước kho trong và lên màu hổ phách tự nhiên).",
          "Kho trứng & hoàn thiện (7 phút): Khi thịt thử xiên đũa thấy mềm tơi, thả trứng cút vào kho nhỏ lửa thêm 7 phút để vỏ trứng áo màu nâu óng đẹp mà lòng trắng không bị chai cứng. Nêm lại nhạt vừa miệng, rắc tiêu xay và tắt bếp."
        ],
        secretTip: "Thả trứng cút ở 7 phút cuối thay vì kho từ đầu là bí quyết để trứng thấm màu nâu đẹp nhưng vẫn mềm béo, không bao giờ bị dai sần sật."
      },
      {
        role: "Món canh thanh",
        art: "canh-chua",
        name: "Canh cải thảo nấu gừng tôm khô",
        pricePerPerson: 8000,
        kcal: 55,
        protein: 4,
        prepTime: "10 phút",
        difficulty: "Rất dễ",
        desc: "Ngọt dịu ấm bụng, mùi gừng thơm nhẹ giúp trung hòa vị đậm đà của thịt kho.",
        steps: [
          "Ngâm tôm khô nước ấm 10 phút rồi giã dập nhẹ; tách riêng phần cọng và lá cải thảo.",
          "Xào thơm tôm khô + 3 lát gừng, đổ 350ml nước đun sôi 5 phút cho ngọt nước.",
          "Thả cọng cải nấu 2 phút, tiếp tục thả phần lá nấu 1 phút, nêm nhẹ và rắc hành lá."
        ],
        seasoning: [
          "Cải thảo tươi: 120g / người (tách riêng cọng trắng và lá xanh, cắt khúc 4cm)",
          "Tôm khô nhỏ: 10g (ngâm nước ấm 10 phút, giữ lại nước ngâm trong)",
          "Gừng tươi: 3 lát mỏng đập dập + hành lá cắt nhỏ",
          "Nước lọc: 350ml / người + muối 1/4 thìa cà phê (~0.5g muối) + chút tiêu trắng"
        ],
        detailedSteps: [
          "Sơ chế thông minh: Rửa sạch tôm khô, ngâm trong nước ấm 10 phút cho mềm rồi vớt ra giã dập nhẹ (giữ lại nước ngâm tôm đã lắng cặn để nấu canh cực ngọt). Cải thảo rửa sạch, cắt tách riêng phần cọng trắng cứng và phần lá mềm để nấu không bị nát.",
          "Nấu nước dùng ngọt gừng (5 phút): Phi nhẹ đầu hành với 1/2 thìa cà phê dầu ăn, cho tôm khô và 3 lát gừng đập dập vào đảo thơm 30 giây. Chế nước lọc cùng nước ngâm tôm khô vào đun sôi liu riu 5 phút cho ra hết vị ngọt tự nhiên.",
          "Nấu cải thảo đúng độ giòn ngọt (3 phút): Thả phần cọng trắng cải thảo vào nấu lửa vừa 2 phút cho chín trong, sau đó mới thả phần lá xanh vào nấu thêm đúng 1 phút. Nêm 1/4 thìa cà phê muối (vì tôm khô đã có vị mặn nhẹ), rắc hành lá và tiêu trắng rồi tắt bếp."
        ],
        secretTip: "Giã dập tôm khô và tách riêng cọng – lá cải thảo khi nấu giúp nước canh ngọt sâu tự nhiên mà phần cọng vừa mềm trong, phần lá vẫn giữ độ tươi ngọt."
      },
      {
        role: "Món kèm giòn",
        art: "rau-kem",
        name: "Dưa cải muối chua (hoặc dưa giá)",
        pricePerPerson: 7000,
        kcal: 30,
        protein: 1,
        prepTime: "3 phút",
        difficulty: "Rất dễ",
        desc: "Vị chua thanh giòn rụm — món kèm quốc dân giúp ăn thịt kho không bao giờ ngán.",
        steps: [
          "Rửa xả nhanh dưa cải qua nước đun sôi để nguội để hạ bớt độ mặn gắt.",
          "Vắt ráo nhẹ tay (không vắt kiệt quá sẽ mất độ giòn), cắt khúc vừa gắp 3cm.",
          "Xếp đĩa thêm 2 lát ớt tươi và chút tỏi băm (tùy thích) là ăn ngay."
        ],
        seasoning: [
          "Dưa cải muối chua vàng giòn (hoặc dưa giá): 60g / người",
          "Ớt tươi thái lát + 1/4 thìa cà phê đường (tùy chọn để dịu vị chua gắt)"
        ],
        detailedSteps: [
          "Giảm mặn chuẩn sức khỏe: Cho dưa cải vào tô nước đun sôi để nguội (hoặc nước lọc sạch), bóp xả nhẹ 10 giây rồi vớt ra vắt ráo vừa tay. Bước này giúp giảm tới 40% lượng muối thừa trên dưa muối mà vẫn giữ độ chua giòn ngon miệng.",
          "Cắt & hoàn thiện: Cắt dưa thành khúc vừa gắp 3cm. Nếu dưa hơi chua gắt, trộn thêm 1/4 thìa cà phê đường và vài lát ớt tươi, để 2 phút là cân vị hoàn hảo khi ăn cùng thịt kho trứng."
        ],
        secretTip: "Luôn xả sơ dưa muối bằng nước sôi để nguội trước khi ăn: vừa sạch, vừa giảm đáng kể lượng natri cho dân gym mà vị chua giòn lại thanh dịu hơn hẳn."
      }
    ],
    tasteTip: "Trứng cút béo bùi quyện nước thịt kho dừa và dưa cải chua là hương vị tuổi thơ khiến cả gia đình ai cũng gắp liền tay.",
    gymTip: "Chọn thịt nạc vai hoặc thịt thăn thay cho ba chỉ nhiều mỡ; khi ăn tập gym ưu tiên lòng trắng trứng + thịt nạc và 1.5 chén cơm.",
    ingredientsPerPerson: [
      { name: "Thịt heo nạc vai (145k/kg)", amount: 130, unit: "g", price: 19000 },
      { name: "Trứng cút (1k/quả) & nước dừa", amount: 4, unit: "quả", price: 8000 },
      { name: "Cải thảo (28k/kg), tôm khô", amount: 130, unit: "g", price: 7000 },
      { name: "Dưa cải chua giòn", amount: 60, unit: "g", price: 4000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "bo-xao-thien-ly",
    title: "Thịt bò xào hoa thiên lý & Canh cà chua trứng mây",
    subtitle: "Siêu nhanh 18 phút · Bổ sắt, chắc cơ, mềm ngọt dễ ăn khi mệt mỏi",
    region: "Cơm nhà Hà Nội",
    heroArt: "bo-xao",
    easyRank: 6,
    categories: ["de-nau", "bulk", "nhanh", "chong-ngan"],
    tags: [
      { label: "⚡ Siêu dễ · 18p", style: "cypress" },
      { label: "79k/người", style: "gold" },
      { label: "42g Protein", style: "cobalt" }
    ],
    time: "18 phút",
    pricePerPerson: 79000,
    macros: { kcal: 610, protein: 42, carb: 60, fat: 20 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "bo-xao",
        name: "Bò thăn xào hoa thiên lý tỏi thơm",
        pricePerPerson: 63000,
        kcal: 295,
        protein: 31,
        prepTime: "12 phút",
        difficulty: "Rất dễ",
        desc: "Thịt bò mềm mọng không dai, hoa thiên lý giòn ngọt thơm dịu rất tốt cho giấc ngủ.",
        steps: [
          "Thái bò thật mỏng ngang thớ (2–3mm), ướp dầu hào + tỏi + 1 thìa dầu ăn 10 phút.",
          "Đun chảo nóng già, xào bò lửa lớn đúng 60 giây vừa tái thì trút riêng ra đĩa.",
          "Xào hoa thiên lý lửa lớn 1 phút với 1 thìa nước, đổ bò lại đảo đều 20 giây tắt bếp."
        ],
        seasoning: [
          "Thịt bò thăn mềm: 130g / người (để ngăn đá 15 phút trước khi thái sẽ dễ cắt lát mỏng)",
          "Hoa thiên lý tươi (chọn nụ xanh chắc): 85g / người",
          "Dầu hào: 1 thìa cà phê (5ml) + nước tương nhạt: 1/2 thìa cà phê (~0.9g muối tổng)",
          "Tỏi đập dập băm nhỏ: 2 tép (chia đôi để ướp và phi)",
          "Dầu ăn (hoặc dầu oliu): 2 thìa cà phê (1 thìa để ướp mềm bò, 1 thìa để xào) + tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế & thái bò chuẩn đầu bếp: Dùng khăn giấy thấm khô thịt bò, quan sát đường vân thớ thịt rồi đặt dao cắt VUÔNG GÓC (ngang thớ) thành lát mỏng 2–3mm — cắt sai dọc thớ bò sẽ dai như cao su. Rửa nhẹ hoa thiên lý trong chậu nước cho sạch cát, vớt ra rổ để thật ráo.",
          "Tẩm ướp khóa ẩm (10 phút): Trộn bò với 1 thìa cà phê dầu hào + 1/2 thìa cà phê nước tương + 1/2 phần tỏi băm + 1/3 thìa cà phê tiêu. Cuối cùng trộn thêm 1 thìa cà phê dầu ăn để dầu bao quanh miếng thịt giúp giữ nước khi xào.",
          "Xào riêng thịt bò lửa lớn (đúng 60 giây): Đun chảo thật nóng đến khi hơi bốc khói nhẹ mới cho 1 thìa cà phê dầu và phi thơm phần tỏi còn lại 10 giây. Đổ bò trải rộng mặt chảo, đảo thật nhanh tay trên lửa lớn đúng 60 giây — thấy mặt thịt vừa chuyển nâu hồng (tái 80%) lập tức trút ra đĩa riêng.",
          "Xào hoa thiên lý xanh giòn (1 phút): Không cần rửa chảo, giữ lửa lớn trút hoa thiên lý vào cùng 1 thìa canh nước lọc (tạo hơi nóng làm hoa chín nhanh mà không cần nhiều dầu), đảo nhanh tay đúng 1 phút cho hoa chuyển xanh mướt.",
          "Ghép món & tắt bếp ngay (20 giây): Trút ngược toàn bộ thịt bò cùng nước ngọt trong đĩa vào chảo, xóc đều tay 20 giây cho quyện mùi tỏi hoa, rắc tiêu xay rồi tắt bếp bày đĩa ăn ngay lúc nóng."
        ],
        secretTip: "Ba quy tắc xào bò không bao giờ bị dai hay ra nước: thái mỏng ngang thớ, trộn 1 thìa dầu ăn vào bước ướp cuối, và luôn xào riêng bò trên chảo thật nóng trong đúng 60 giây."
      },
      {
        role: "Món canh thanh",
        art: "canh-bi",
        name: "Canh cà chua trứng mây hành ngò",
        pricePerPerson: 7000,
        kcal: 85,
        protein: 6,
        prepTime: "8 phút",
        difficulty: "Rất dễ",
        desc: "Nóng hổi, sợi trứng vàng mềm mượt như mây, cực êm bụng cho người đang chán ăn.",
        steps: [
          "Xào mềm cà chua múi cau với đầu hành và nhúm muối 2 phút cho tiết màu đỏ cam.",
          "Đổ 350ml nước sôi, nêm vừa miệng rồi hạ lửa nhỏ liu riu.",
          "Khuấy nhẹ nồi nước tạo vòng xoáy, rót trứng đánh tan thành dòng mảnh, tắt bếp rắc hành ngò."
        ],
        seasoning: [
          "Trứng gà ta: 1 quả / người (đánh tan đều với 1 thìa nước lọc)",
          "Cà chua chín đỏ: 1 quả vừa (~80g) bổ múi cau",
          "Nước lọc sôi: 350ml / người",
          "Nước mắm 1/2 thìa canh (~0.6g muối) + đầu hành tím + hành lá, ngò rí, tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế & đánh trứng mượt: Bổ cà chua thành 6 múi cau. Đập trứng vào bát, thêm 1 thìa canh nước lọc (bí quyết giúp vân trứng mỏng tơi) và đánh nhẹ tay cho lòng đỏ – lòng trắng hòa đều, không đánh nổi bọt quá nhiều.",
          "Xào cà chua lấy màu đẹp (2 phút): Đun nóng nồi với 1/2 thìa cà phê dầu ăn, phi thơm đầu hành rồi cho cà chua và 1 nhúm muối vào xào lửa vừa 2 phút đến khi cạnh cà chua hơi mềm và tiết ra dầu màu đỏ cam đẹp mắt.",
          "Đun sôi & nêm nước canh (2 phút): Đổ 350ml nước sôi vào nồi nấu thêm 2 phút cho cà chua ra vị chua thanh, nêm 1/2 thìa canh nước mắm vừa ăn (nhạt thanh dễ uống).",
          "Tạo vân trứng mây không bị tanh (30 giây): Hạ bếp xuống lửa NHỎ cho nước chỉ sôi lăn tăn (nước sôi sục sẽ làm trứng vỡ đục). Dùng đũa khuấy tròn nồi canh tạo vòng xoáy nhẹ, tay kia rót trứng từ từ thành dòng mảnh theo vòng tròn. Đợi 15 giây cho trứng nổi thành từng dải mây vàng mượt thì tắt bếp ngay, rắc hành lá, ngò rí và chút tiêu xay."
        ],
        secretTip: "Nước sôi mạnh làm trứng vụn và đục canh; hãy hạ lửa nhỏ lăn tăn, khuấy tạo vòng xoáy nhẹ rồi rót trứng thành dòng mảnh — bạn sẽ có bát canh vân mây vàng óng như ngoài hàng."
      },
      {
        role: "Món kèm giòn",
        art: "dau-nhoi-thit",
        name: "Đậu phụ non hấp xì dầu gừng",
        pricePerPerson: 6000,
        kcal: 70,
        protein: 5,
        prepTime: "8 phút",
        difficulty: "Rất dễ",
        desc: "Mát mịn tan nhẹ trên đầu lưỡi, tăng thêm đạm sạch mà không cần dầu chiên.",
        steps: [
          "Cắt đậu non khoanh dày 1.5cm xếp đĩa sâu lòng, hấp cách thủy lửa vừa 6 phút.",
          "Nghiêng đĩa chắt bỏ toàn bộ nước tiết ra từ đậu để sốt không bị loãng.",
          "Rải gừng sợi + hành lá, rưới sốt xì dầu pha nước ấm & dầu mè dùng nóng."
        ],
        seasoning: [
          "Đậu phụ non (đậu hũ lụa): 100g / người",
          "Nước tương (xì dầu) nhạt: 2/3 thìa canh (~10ml · ~0.4g muối)",
          "Nước ấm: 1 thìa canh (15ml) + đường 1/4 thìa cà phê + dầu mè thơm 3 giọt",
          "Gừng tươi thái chỉ 1 thìa cà phê + hành lá chẻ sợi"
        ],
        detailedSteps: [
          "Cắt đậu không bị vỡ: Mở hộp đậu non, đặt úp nhẹ ra đĩa sâu lòng rồi dùng dao nhúng qua nước lạnh cắt thành lát dày 1.5cm (dao ướt giúp lát cắt phẳng mịn không dính vỡ).",
          "Hấp nóng cách thủy (6 phút): Đun sôi nước trong nồi hấp, đặt đĩa đậu vào hấp lửa vừa đúng 6 phút cho đậu nóng đều tận lõi. Không hấp lửa lớn quá lâu kẻo đậu bị rỗ mặt.",
          "Chắt nước & pha sốt (1 phút): Lấy đĩa đậu ra, dùng thìa giữ nhẹ miếng đậu và nghiêng đĩa chắt sạch phần nước trắng tiết ra — đây là bước cực quan trọng để sốt thấm đậm vào đậu. Khuấy tan nước tương + nước ấm + chút đường + 3 giọt dầu mè.",
          "Hoàn thiện: Rải gừng thái chỉ và hành lá chẻ sợi lên mặt đậu nóng rồi rưới đều bát sốt xì dầu ấm lên trên là thưởng thức ngay."
        ],
        secretTip: "Đừng bao giờ quên bước chắt bỏ nước đậu sau khi hấp — bỏ qua bước này sẽ làm nước tương bị loãng nhạt và đậu dễ có mùi đậu sống."
      }
    ],
    tasteTip: "Đậu phụ non mềm mượt + canh trứng mây ấm nóng cực kỳ dễ ăn vào những ngày bạn bị mệt, căng thẳng và không muốn nhai nhiều.",
    gymTip: "Thịt bò thăn giàu Creatine và sắt tự nhiên hỗ trợ sức mạnh tập gym. Nếu đang giảm mỡ, dùng 1 thìa cà phê dầu xào và 1 chén cơm gạo lứt.",
    ingredientsPerPerson: [
      { name: "Thịt bò thăn (400k/kg)", amount: 130, unit: "g", price: 52000 },
      { name: "Hoa thiên lý (125k/kg)", amount: 85, unit: "g", price: 11000 },
      { name: "Trứng gà ta (4k) & cà chua", amount: 1, unit: "phần", price: 7000 },
      { name: "Đậu phụ non", amount: 100, unit: "g", price: 6000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "trung-cuon-thit-nam",
    title: "Trứng cuộn thịt bằm nấm hương & Canh bí đỏ thịt bằm",
    subtitle: "Siêu dễ nấu 15–20p · Tiết kiệm 33k/người, vàng rực ấm áp cả nhà đều mê",
    region: "Cơm nhà Siêu Dễ",
    heroArt: "trung-cuon",
    easyRank: 3,
    categories: ["de-nau", "tiet-kiem", "nhanh", "chong-ngan", "bulk"],
    tags: [
      { label: "⚡ Siêu dễ · 18p", style: "cypress" },
      { label: "Tiết kiệm · 33k/người", style: "gold" },
      { label: "34g Protein", style: "cobalt" }
    ],
    time: "18 phút",
    pricePerPerson: 33000,
    macros: { kcal: 555, protein: 34, carb: 56, fat: 21 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "trung-cuon",
        name: "Trứng cuộn thịt nạc bằm nấm hương",
        pricePerPerson: 17000,
        kcal: 270,
        protein: 23,
        prepTime: "12 phút",
        difficulty: "Rất dễ",
        desc: "Lớp trứng vàng ươm mềm xốp cuộn nhân thịt nấm hương thơm lừng, cắt khoanh siêu đẹp.",
        steps: [
          "Xào chín thịt bằm + nấm hương thái nhỏ + hành tím với 1/2 thìa mắm, trút ra bát.",
          "Đánh 2 quả trứng với 1 thìa nước lọc + hành lá; tráng lửa nhỏ trên chảo chống dính.",
          "Khi mặt trứng còn hơi ẩm (80% chín), rải nhân cuộn chặt tay rồi cắt khoanh 2cm."
        ],
        seasoning: [
          "Trứng gà ta: 2 quả / người",
          "Thịt heo nạc vai bằm: 60g + nấm hương khô ngâm nở cắt hạt lựu nhỏ: 3 tai",
          "Nước lọc (giúp trứng mềm dẻo không rách khi cuộn): 1 thìa canh (15ml)",
          "Nước mắm ngon: 1/2 thìa canh (~0.8g muối tổng) + hành tím 1/2 củ + hành lá thái nhỏ + tiêu"
        ],
        detailedSteps: [
          "Sơ chế & xào nhân chín trước (3 phút): Ngâm nấm hương khô trong nước ấm 10 phút, vắt ráo, cắt bỏ chân nấm rồi thái hạt lựu thật nhỏ (cắt to sẽ làm rách vỏ trứng khi cuộn). Phi thơm hành tím với 1/2 thìa cà phê dầu, xào thịt nạc bằm + nấm hương + 1/2 thìa canh nước mắm + tiêu trên lửa vừa 3 phút cho chín ráo rồi trút ra bát.",
          "Đánh trứng chuẩn độ dẻo: Đập 2 quả trứng vào bát cùng 1 thìa canh nước lọc, hành lá thái thật nhỏ và 1 nhúm tiêu (không cho thêm muối vì nhân đã vừa đậm). Khuấy đều tay cho hòa tan hoàn toàn.",
          "Tráng trứng lửa nhỏ (2 phút): Dùng khăn giấy thấm 1 thìa cà phê dầu ăn lau đều khắp mặt chảo chống dính (chảo quá nhiều dầu trứng sẽ bị phồng rộp). Mở lửa NHỎ, đổ trứng vào lắc nghiêng chảo cho dàn đều tròn đẹp.",
          "Cuộn tròn đúng thời điểm (1.5 phút): Quan sát mặt trên trứng vừa se lại nhưng vẫn còn hơi ẩm ướt (chín khoảng 80% — đừng đợi khô cứng sẽ khó dính mép). Rải đều nhân thịt nấm thành dải ngang ở 1/3 mép gần bạn, dùng sạn silicon gập mép và cuộn tròn chắc tay về phía trước. Lăn nhẹ cuộn trứng thêm 30 giây trên chảo cho mép dán kín và vàng thơm.",
          "Cắt khoanh đẹp mắt: Gắp ra thớt để nghỉ đúng 1–2 phút cho cuộn trứng định hình rồi mới dùng dao sắc cắt khoanh dày 2cm (cắt lúc vừa nhấc khỏi chảo nhân dễ bung). Bày đĩa ăn nóng cùng cơm hoặc chấm tương cà."
        ],
        secretTip: "Cho 1 thìa nước lọc vào trứng, xào nhân thật ráo và cuộn ngay lúc mặt trứng còn hơi ẩm là 3 bí quyết giúp cuộn trứng vàng mịn, dính chặt mép và cắt khoanh tròn đẹp như bếp Nhật."
      },
      {
        role: "Món canh thanh",
        art: "canh-bi",
        name: "Canh bí đỏ hầm mềm thịt bằm",
        pricePerPerson: 9000,
        kcal: 95,
        protein: 8,
        prepTime: "15 phút",
        difficulty: "Rất dễ",
        desc: "Bí đỏ bùi ngọt tự nhiên, thơm dịu mùi tàu, bổ mắt và giàu tinh bột chậm tốt cho sức khỏe.",
        steps: [
          "Cắt bí đỏ khối vuông đều 2.5cm; xào săn 30g thịt bằm với hành tím & 1/2 thìa mắm.",
          "Đổ 350ml nước sôi hớt bọt, thả bí đỏ hầm lửa vừa 10–12 phút đến khi xiên đũa mềm bùi.",
          "Nêm nhạt vừa ăn, tắt bếp rắc hành lá và mùi tàu (ngò gai) thái nhỏ."
        ],
        seasoning: [
          "Bí đỏ gọt vỏ bỏ ruột (chọn bí dẻo vàng đậm): 110g / người",
          "Thịt heo nạc bằm: 30g / người",
          "Nước lọc sôi: 350ml / người",
          "Nước mắm ngon: 1/2 thìa canh (~0.6g muối) + hành tím + hành lá + 2 lá mùi tàu (ngò gai)"
        ],
        detailedSteps: [
          "Sơ chế bí chín đều: Gọt vỏ bí đỏ, cạo sạch lớp ruột xốp bên trong, cắt khối vuông đều nhau khoảng 2.5cm để tất cả các miếng chín mềm cùng lúc (không có miếng sượng, miếng nát).",
          "Xào thịt thơm & nấu nước trong (2 phút): Phi thơm hành tím với 1/2 thìa cà phê dầu ăn, cho thịt nạc bằm và 1/3 thìa cà phê nước mắm vào đảo tơi săn mặt. Chế 350ml nước sôi vào đun sôi lại và vớt sạch bọt.",
          "Hầm bí bở ngọt (10–12 phút): Thả bí đỏ vào nồi, đậy hé vung đun lửa vừa 10–12 phút. Dùng đầu đũa xiên nhẹ miếng bí thấy đi qua êm ru là đạt độ mềm bùi (nếu thích nước canh hơi sánh bùi thì dùng thìa dầm nát 2 miếng bí vào nước). Nêm nốt phần nước mắm còn lại, tắt bếp và rắc hành lá + mùi tàu thái nhỏ."
        ],
        secretTip: "Đừng thiếu 2 lá mùi tàu (ngò gai) thái nhỏ cuối cùng — hương thơm đặc trưng của mùi tàu nâng mùi canh bí đỏ lên một tầm hoàn toàn khác và át sạch vị ngấy."
      },
      {
        role: "Món kèm giòn",
        art: "rau-kem",
        name: "Cải chíp luộc chấm xì dầu trứng",
        pricePerPerson: 4000,
        kcal: 35,
        protein: 2,
        prepTime: "5 phút",
        difficulty: "Rất dễ",
        desc: "Rau cải xanh mướt giòn ngọt, cân bằng hoàn hảo vị béo thơm của trứng cuộn.",
        steps: [
          "Bổ đôi dọc cây cải chíp (hoặc tách từng bẹ), rửa thật kỹ kẽ gốc đất cát.",
          "Đun nước sôi bùng có nhúm muối + 3 giọt dầu ăn, luộc mở vung đúng 2 phút.",
          "Vớt ngay ra đĩa thoáng xếp vòng tròn, chấm nước tương tỏi ớt nhạt."
        ],
        seasoning: [
          "Rau cải chíp (cải thìa) non: 110g / người",
          "Nước luộc: 500ml + muối hạt 1/4 thìa cà phê + 3 giọt dầu ăn (giúp rau bóng xanh)",
          "Nước chấm: 1 thìa cà phê nước tương (~0.3g muối) + lát ớt tươi"
        ],
        detailedSteps: [
          "Sơ chế sạch kẽ gốc: Cắt bỏ phần gốc già, tách từng bẹ (hoặc bổ đôi dọc thân cải nhỏ) rồi rửa kỹ phần kẽ bẹ dưới vòi nước chảy để sạch hết cát đất.",
          "Luộc giữ màu xanh bóng (đúng 2 phút): Đun nồi nước sôi bùng, thả 1/4 thìa cà phê muối hạt và 3 giọt dầu ăn. Thả phần cọng trắng xuống trước 30 giây rồi nhấn ngập cả phần lá, mở vung luộc lửa lớn thêm 1.5 phút (tổng đúng 2 phút).",
          "Vớt & bày đĩa: Vớt cải ra đĩa rải đều cho bay hơi nhanh để rau giữ màu xanh ngọc bích và độ giòn ngọt, dọn kèm chén nước tương dầm lát ớt."
        ],
        secretTip: "Cho 3 giọt dầu ăn vào nước sôi và nhúng phần cọng cải xuống trước 30 giây là mẹo của bếp Hoa giúp cải thìa chín đều từ cọng đến lá và xanh bóng mướt mắt."
      }
    ],
    tasteTip: "Sắc vàng hoa hướng dương của trứng cuộn và canh bí đỏ tạo cảm giác ấm cúng vui mắt, giúp cả người lớn lẫn trẻ nhỏ đều thích ăn.",
    gymTip: "Bữa ăn bình dân đủ đạm hoàn chỉnh (trứng + thịt nạc). Nếu đang giảm mỡ, dùng 1 quả nguyên + 2 lòng trắng trứng để hạ bớt chất béo.",
    ingredientsPerPerson: [
      { name: "Trứng gà ta (4k/quả)", amount: 2, unit: "quả", price: 8000 },
      { name: "Thịt heo nạc băm (145k/kg)", amount: 90, unit: "g", price: 13000 },
      { name: "Bí đỏ (24k/kg) & nấm hương", amount: 120, unit: "g", price: 5000 },
      { name: "Rau cải chíp tươi", amount: 110, unit: "g", price: 4000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "tom-rim-thom",
    title: "Tôm tươi rim dứa chua ngọt & Canh mướp mồng tơi",
    subtitle: "Siêu dễ nấu 18 phút · Ngọt thanh ít béo, giải nhiệt mùa nóng",
    region: "Cơm nhà Miền Trung",
    heroArt: "tom-rim",
    easyRank: 4,
    categories: ["de-nau", "chong-ngan", "cut", "nhanh"],
    tags: [
      { label: "⚡ Siêu dễ · 18p", style: "cypress" },
      { label: "Ít béo · 43k/người", style: "gold" },
      { label: "Gym Cut · 10g Fat", style: "" }
    ],
    time: "18 phút",
    pricePerPerson: 43000,
    macros: { kcal: 485, protein: 36, carb: 54, fat: 10 },
    dishes: [
      {
        role: "Món mặn chính",
        art: "tom-rim",
        name: "Tôm thẻ tươi rim dứa (thơm)",
        pricePerPerson: 30000,
        kcal: 225,
        protein: 27,
        prepTime: "12 phút",
        difficulty: "Rất dễ",
        desc: "Dứa tạo vị chua ngọt tự nhiên không cần nhiều đường, tôm săn đỏ au cực bắt cơm.",
        steps: [
          "Cắt râu tôm, rút chỉ lưng, thấm thật khô (giữ đầu tôm nấu canh), ướp tiêu & hành 5 phút.",
          "Đảo tôm lửa lớn 1.5–2 phút cho vỏ đỏ au rồi thả dứa lát mỏng vào đảo chung.",
          "Rưới 1 thìa mắm + 2 thìa nước, rim lửa vừa 3–4 phút cho sốt sánh bóng, rắc hành lá."
        ],
        seasoning: [
          "Tôm thẻ tươi (cỡ vừa, chắc thịt): 130g / người",
          "Dứa (thơm) chín vàng vừa tới: 70g thái lát mỏng 0.5cm",
          "Nước mắm ngon: 1 thìa canh (15ml · ~0.9g muối) + nước lọc 2 thìa canh",
          "Hành tím băm 1/2 củ + dầu ăn 1 thìa cà phê + hành lá + tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế tôm sạch & không tanh: Cắt bỏ phần đầu nhọn, râu và chân tôm (nếu cắt riêng đầu tôm thì giữ lại cho món canh mướp cực ngọt). Dùng tăm xiên ngang đốt thứ 2 từ đầu xuống để kéo nhẹ sợi chỉ đen trên lưng tôm ra, rửa nhanh nước muối loãng rồi thấm thật khô để khi rim tôm giòn vỏ và không ra nước.",
          "Ướp nhẹ giữ vị ngọt biển (5 phút): Trộn tôm với 1/2 phần hành tím băm và 1/3 thìa cà phê tiêu xay (chưa cho nước mắm lúc này để tôm không tiết nước làm mềm thịt).",
          "Áp chảo săn vỏ tôm (2 phút): Đun nóng chảo với 1 thìa cà phê dầu ăn trên lửa lớn, phi thơm phần hành tím còn lại 15 giây rồi đổ tôm vào đảo nhanh tay 1.5–2 phút đến khi toàn bộ vỏ tôm chuyển màu đỏ cam cong nhẹ.",
          "Rim dứa sánh bóng (3–4 phút): Thả dứa thái lát mỏng vào đảo cùng 30 giây cho dậy mùi thơm, rồi rưới 1 thìa canh nước mắm ngon + 2 thìa canh nước lọc. Hạ lửa vừa rim mở vung 3–4 phút đến khi nước dứa hòa quyện nước mắm keo sánh bám óng ánh quanh thân tôm (đừng rim quá 5 phút kẻo tôm bị khô xác). Tắt bếp, rắc hành lá và tiêu xay."
        ],
        secretTip: "Dùng dứa chín vàng vừa (không quá xanh gắt, không quá chín nhũn) vừa tạo độ chua ngọt tự nhiên không cần thêm đường, vừa làm nước rim sánh bóng đẹp mắt."
      },
      {
        role: "Món canh thanh",
        art: "canh-cua",
        name: "Canh mướp hương nấu mồng tơi",
        pricePerPerson: 4000,
        kcal: 45,
        protein: 2,
        prepTime: "8 phút",
        difficulty: "Rất dễ",
        desc: "Thơm lừng mùi mướp, trơn mát cổ họng, cực kỳ nhẹ bụng cho những ngày oi bức.",
        steps: [
          "Rửa đầu tôm giã nhẹ, hòa 350ml nước lọc qua rây lấy nước ngọt đun sôi, vớt bọt.",
          "Thả mướp hương cắt miếng vát vào nấu lửa vừa đúng 2 phút cho thơm mềm.",
          "Cho rau mồng tơi vào nhấn ngập, sôi bùng 40 giây thì nêm nhạt và tắt bếp ngay."
        ],
        seasoning: [
          "Mướp hương non: 70g (gọt sạch vỏ, bổ đôi cắt miếng vát dày 1.5cm)",
          "Rau mồng tơi tươi nhặt lá và ngọn non: 60g / người",
          "Đầu tôm tươi tận dụng từ món tôm rim + 350ml nước lọc",
          "Muối hạt 1/4 thìa cà phê + 1/3 thìa cà phê nước mắm (~0.5g muối)"
        ],
        detailedSteps: [
          "Nấu nước dùng đầu tôm siêu ngọt (3 phút): Rửa sạch phần đầu tôm vừa sơ chế, cho vào cối giã nhẹ với nhúm muối hạt rồi hòa cùng 350ml nước lọc, lọc qua rây bỏ xác vỏ. Đun sôi nước lọc này trên lửa vừa, gạch tôm sẽ nổi lên thành mảng thơm béo đẹp mắt (hớt bỏ bọt trắng nếu có).",
          "Nấu mướp chín thơm (2 phút): Thả mướp hương cắt miếng vát vào nồi nước sôi, nấu lửa vừa đúng 2 phút đến khi cạnh mướp hơi trong và tỏa hương thơm dịu (nếu nấu quá lâu mướp sẽ nhũn thâm).",
          "Thả mồng tơi giữ màu xanh ngọc (40 giây): Cho rau mồng tơi vào nhấn ngập nước, tăng lửa vừa cho canh sôi bùng trở lại đúng 40 giây. Nêm 1/3 thìa cà phê nước mắm vừa miệng thanh ngọt rồi tắt bếp múc ngay ra tô (không đậy vung sau khi tắt bếp để rau không bị chuyển màu vàng)."
        ],
        secretTip: "Mồng tơi chín cực nhanh: chỉ cần sôi bùng lại 40 giây là tắt bếp và mở vung ngay, rau sẽ xanh mướt mơn mởn và nước canh thanh trong không hề bị nhớt đặc."
      },
      {
        role: "Món kèm giòn",
        art: "trung-cuon",
        name: "Trứng hấp nấm hương mềm mịn",
        pricePerPerson: 6000,
        kcal: 80,
        protein: 7,
        prepTime: "12 phút",
        difficulty: "Rất dễ",
        desc: "Mịn mượt như bánh flan mặn, bổ sung thêm đạm sạch mà hoàn toàn không dùng dầu chiên.",
        steps: [
          "Đánh nhẹ 1 quả trứng với 80ml nước ấm (tỷ lệ 1 trứng : 1.5 nước) + 1/3 thìa mắm + nấm băm.",
          "Lọc hỗn hợp qua rây mịn vào bát, hớt hết bọt khí trên mặt.",
          "Đậy đĩa nhỏ lên miệng bát, hấp lửa NHỎ liu riu 10 phút, rưới dầu mè & hành lá."
        ],
        seasoning: [
          "Trứng gà ta: 1 quả (~50ml) / người",
          "Nước lọc ấm (~40°C, không dùng nước sôi hay nước lạnh): 75–80ml / người",
          "Nấm hương ngâm nở thái thật nhỏ: 1 tai + hành lá cắt nhuyễn",
          "Nước mắm ngon: 1/3 thìa canh (~0.3g muối) + 2 giọt dầu mè thơm"
        ],
        detailedSteps: [
          "Pha chuẩn tỷ lệ vàng 1 : 1.5: Đập 1 quả trứng vào bát, đánh nhẹ tay theo một chiều để hạn chế tạo bọt. Rót từ từ 80ml nước lọc ẤM (~40°C — dùng nước ấm giúp trứng tan đều không bị tách nước) cùng 1/3 thìa canh nước mắm, khuấy đều rồi cho nấm hương thái thật nhỏ vào.",
          "Lọc rây chống rỗ mặt: Rót hỗn hợp trứng qua rây lọc mịn vào bát sứ chịu nhiệt, dùng thìa hớt sạch những bong bóng bọt nhỏ còn nổi trên mặt.",
          "Hấp cách thủy lửa nhỏ (10 phút): Đun sôi nước trong nồi hấp, hạ xuống lửa NHỎ liu riu rồi mới đặt bát trứng vào. Úp một chiếc đĩa nhỏ (hoặc bọc màng bọc chịu nhiệt chọc 3 lỗ nhỏ) lên miệng bát để hơi nước nắp nồi không nhỏ xuống làm rỗ mặt trứng. Hấp đúng 10 phút; lắc nhẹ bát thấy mặt trứng rung núng nính như bánh flan là chín hoàn hảo.",
          "Hoàn thiện: Nhấc bát trứng ra, rắc hành lá cắt nhuyễn và rưới 2 giọt dầu mè thơm lừng lên mặt là dùng nóng ngay."
        ],
        secretTip: "4 bí quyết cho bát trứng hấp mịn như gương không một lỗ rỗ: dùng nước ấm tỷ lệ 1:1.5, lọc qua rây, đậy kín miệng bát chống nhỏ giọt nước, và luôn hấp ở lửa nhỏ liu riu."
      }
    ],
    tasteTip: "Enzyme tự nhiên trong dứa tươi hỗ trợ tiêu hóa đạm cực tốt, giảm cảm giác đầy bụng ở người hay chán ăn.",
    gymTip: "Tổng chất béo cả mâm chỉ 10g — cực lý tưởng cho bữa tối của người đang siết mỡ mà vẫn no êm bụng đến sáng.",
    ingredientsPerPerson: [
      { name: "Tôm thẻ tươi (210k/kg)", amount: 130, unit: "g", price: 27000 },
      { name: "Dứa gọt sẵn (40k/kg)", amount: 70, unit: "g", price: 3000 },
      { name: "Mướp hương & mồng tơi", amount: 130, unit: "g", price: 4000 },
      { name: "Trứng gà ta (4k) & nấm", amount: 1, unit: "phần", price: 6000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  },
  {
    id: "thit-than-luoc-cuon",
    title: "Thịt thăn heo luộc cuốn bánh tráng & Canh nấm hạt sen",
    subtitle: "Chỉ cần luộc, không dầu mỡ · Cuốn rau sống tươi mát cực dễ làm",
    region: "Cơm cuốn Miền Trung",
    heroArt: "thit-cuon",
    easyRank: 5,
    categories: ["de-nau", "chong-ngan", "cut", "nhanh"],
    tags: [
      { label: "⚡ Siêu dễ · Không chiên", style: "cypress" },
      { label: "Đổi gió · 45k/người", style: "gold" },
      { label: "20 phút", style: "" }
    ],
    time: "20 phút",
    pricePerPerson: 45000,
    macros: { kcal: 515, protein: 37, carb: 50, fat: 15 },
    dishes: [
      {
        role: "Món chính đổi vị",
        art: "thit-cuon",
        name: "Thịt thăn nạc luộc cuốn bánh tráng",
        pricePerPerson: 24000,
        kcal: 255,
        protein: 31,
        prepTime: "20 phút",
        difficulty: "Rất dễ",
        desc: "Thịt luộc thơm hành gừng, thái lát mỏng mềm ngọt tự nhiên, cuốn bánh tráng cực vui.",
        steps: [
          "Chần thịt trong nước sôi 1 phút rồi xả sạch bọt để thịt trắng thơm và nước dùng trong.",
          "Luộc ngập nước với hành tím đập dập, gừng và chút muối ở lửa nhỏ liu riu 12–15 phút.",
          "Tắt bếp đậy vung ủ thêm 5 phút, ngâm nhanh nước sôi nguội 2 phút rồi thái lát mỏng ngang thớ."
        ],
        seasoning: [
          "Thịt thăn heo (hoặc nạc vai ít mỡ, giữ nguyên khổ dày ~4cm): 145g / người",
          "Hành tím đập dập: 2 củ + gừng tươi: 3 lát đập dập",
          "Muối hạt: 1/4 thìa cà phê (~0.3g thấm vào thịt) + 500ml nước lọc",
          "Bánh tráng mỏng (4–5 lá) + bún tươi: 80g / người"
        ],
        detailedSteps: [
          "Chần sơ khử hôi (1 phút): Rửa sạch miếng thịt thăn. Đun sôi nồi nước nhỏ, thả thịt vào chần đúng 1 phút cho ra hết bọt đục rồi vớt ra xả sạch dưới vòi nước lạnh (đổ bỏ nước chần này).",
          "Luộc liu riu giữ ngọt (12–15 phút): Đặt nồi nước mới ngập mặt thịt cùng 2 củ hành tím đập dập, 3 lát gừng và 1/4 thìa cà phê muối hạt. Đun sôi bùng rồi lập tức hạ xuống lửa NHỎ liu riu (nước chỉ lăn tăn nhẹ, không sôi sục sẽ làm thịt thăn bị khô cứng), hớt bọt và luộc 12–15 phút tùy độ dày miếng thịt.",
          "Ủ nhiệt & kiểm tra chín (5 phút): Tắt bếp, đậy kín vung ủ thịt ngay trong nồi nước nóng thêm 5 phút. Dùng chiếc đũa xiên vào giữa miếng thịt: nếu nước chảy ra trong veo (không còn hồng đỏ) là thịt đã chín ngọt hoàn hảo. Giữ lại toàn bộ nồi nước luộc trong thơm này để nấu canh hạt sen.",
          "Sốc mát & thái lát mỏng: Vớt thịt ngâm vào bát nước đun sôi để nguội (hoặc nước đá loãng) 2 phút để mặt thịt trắng sáng không bị thâm khô. Thấm ráo rồi thái lát mỏng 2–3mm ngang thớ bày ra đĩa."
        ],
        secretTip: "Luộc lửa nhỏ liu riu rồi tắt bếp đậy vung ủ thêm 5 phút là kỹ thuật luộc chậm của đầu bếp: thịt thăn heo dù không có mỡ vẫn mềm mọng, ngọt lịm và không hề bị bã."
      },
      {
        role: "Rau cuốn & chấm",
        art: "rau-kem",
        name: "Rau sống, dứa, dưa leo & mắm tỏi ớt",
        pricePerPerson: 12000,
        kcal: 150,
        protein: 3,
        prepTime: "8 phút",
        difficulty: "Rất dễ",
        desc: "Đa dạng màu sắc và độ giòn mát, chấm nước mắm chua ngọt tỏi ớt nổi đẹp mắt.",
        steps: [
          "Ngâm rau sống nước muối loãng 10 phút, vẩy thật ráo nước để bánh tráng không bị rách.",
          "Khuấy tan 1 đường + 3 nước ấm + 1 mắm trước, sau cùng mới cho 1 nước cốt chanh.",
          "Thả tỏi ớt băm nhuyễn (đã để khô) sau cùng để nổi đều tuyệt đẹp trên mặt bát."
        ],
        seasoning: [
          "Xà lách, tía tô, húng quế, diếp cá: 70g + dưa leo, dứa cắt thanh dài 6cm: 80g / người",
          "Nước mắm ngon: 1 thìa canh (15ml · ~0.9g muối)",
          "Nước ấm: 3 thìa canh (45ml) + đường: 1 thìa canh (15g) + nước cốt chanh: 1 thìa canh (15ml)",
          "Tỏi băm nhuyễn 1 thìa cà phê + ớt bỏ hạt băm nhuyễn 1/2 thìa cà phê"
        ],
        detailedSteps: [
          "Sơ chế rau cuốn ráo nước: Nhặt sạch xà lách và các loại rau thơm, ngâm nước muối loãng 10 phút rồi xả lại 2 lần, vẩy thật ráo (rau còn ướt sũng sẽ làm bánh tráng dính nhão rách khi cuốn). Cắt dưa leo bỏ ruột và dứa tươi thành các thanh dài 6cm đều nhau.",
          "Pha nước mắm tỷ lệ vàng 1 : 1 : 1 : 3: Cho 1 thìa canh đường + 3 thìa canh nước ấm vào bát khuấy tan hoàn toàn trước. Tiếp theo thêm 1 thìa canh nước mắm ngon khuấy đều, rồi mới rót 1 thìa canh nước cốt chanh tươi (đã lọc bỏ hạt để không đắng).",
          "Mẹo làm tỏi ớt nổi đẹp trên mặt: Băm tỏi và ớt thật nhuyễn mịn (không giã nát ra nước), thả vào bát nước chấm sau cùng và khuấy nhẹ 1 vòng — nhờ mật độ đường mắm đã cân bằng, tỏi ớt sẽ nổi kín đỏ trắng cực bắt mắt."
        ],
        secretTip: "Thứ tự pha quyết định độ ngon và đẹp: luôn hòa tan Đường → Nước ấm → Nước mắm → Chanh trước, rồi mới thả tỏi ớt băm khô vào cuối cùng để 100% tỏi ớt nổi đều không chìm đáy."
      },
      {
        role: "Món canh ấm",
        art: "canh-bi",
        name: "Canh nấm kim châm hạt sen",
        pricePerPerson: 9000,
        kcal: 65,
        protein: 3,
        prepTime: "15 phút",
        difficulty: "Rất dễ",
        desc: "Tận dụng nước luộc thịt trong ngọt, hạt sen bùi mềm giúp bữa tối êm bụng và dễ ngủ.",
        steps: [
          "Kiểm tra lấy sạch tâm sen (tránh đắng), rửa sạch; cắt bỏ gốc nấm kim châm tách sợi vừa ăn.",
          "Đun sôi lại nước luộc thịt thăn, hầm hạt sen & cà rốt lửa vừa 12 phút cho mềm bùi.",
          "Thả nấm kim châm nấu thêm đúng 2 phút, nêm nhạt và rắc ngò rí + tiêu xay."
        ],
        seasoning: [
          "Nước luộc thịt thăn đã vớt sạch bọt: 350ml / người",
          "Hạt sen tươi bỏ vỏ lụa & tâm xanh: 30g / người",
          "Nấm kim châm tươi: 40g + cà rốt thái lát mỏng 2mm: 20g",
          "Muối 1/5 thìa cà phê (hoặc 1/3 thìa nước mắm · ~0.4g muối) + ngò rí + tiêu xay"
        ],
        detailedSteps: [
          "Sơ chế hạt sen không đắng & nấm sạch: Dùng tăm xiên nhẹ xuyên qua từng hạt sen tươi để đẩy sạch phần tâm màu xanh bên trong (chỉ sót 2–3 tâm sen cũng khiến cả nồi canh bị đắng). Cắt bỏ 2cm gốc có mùn của nấm kim châm, rửa nhanh dưới vòi nước rồi tách thành từng chùm nhỏ vừa gắp.",
          "Hầm hạt sen bùi mềm (12 phút): Lọc nồi nước luộc thịt thăn (bỏ xác hành gừng cũ) đun sôi lại trên lửa vừa. Thả hạt sen và cà rốt thái lát mỏng vào hầm 12 phút (không đậy kín vung để nước canh trong veo). Thử bấm 1 hạt sen thấy mềm bở là đạt.",
          "Nấu nấm kim châm giòn ngọt (2 phút): Thả nấm kim châm vào nấu lửa vừa đúng 2 phút (nấu lâu nấm sẽ bị dai), nêm thật nhạt vì nước luộc thịt đã ngọt sẵn. Tắt bếp, rắc ngò rí và chút tiêu xay thơm dịu."
        ],
        secretTip: "Hầm hạt sen tươi nhớ mở hé vung và tuyệt đối không nêm mặn sớm (muối làm hạt sen lâu mềm); chỉ nêm gia vị ở 2 phút cuối cùng khi thả nấm."
      }
    ],
    tasteTip: "Khi quá ngán ăn cơm bằng bát đũa, đổi sang tự tay cuốn bánh tráng rau sống + dứa chua ngọt sẽ giúp cả nhà ăn vui và ngon miệng hơn hẳn.",
    gymTip: "Dùng thịt thăn nạc ít mỡ, kiểm soát khoảng 4–5 lá bánh tráng và 70–80g bún tươi là đủ chuẩn Macro giảm mỡ.",
    ingredientsPerPerson: [
      { name: "Thịt thăn heo nạc (150k/kg)", amount: 145, unit: "g", price: 22000 },
      { name: "Rau sống, dưa leo & dứa", amount: 150, unit: "g", price: 7000 },
      { name: "Bánh tráng & bún tươi", amount: 90, unit: "g", price: 5000 },
      { name: "Nấm kim châm (115k/kg) & sen", amount: 70, unit: "g", price: 9000 },
      { name: "Chanh, tỏi, ớt, hành gừng", amount: 1, unit: "phần", price: 2000 }
    ]
  },
  {
    id: "thit-ap-chao-kim-chi",
    title: "Thịt nạc vai áp chảo cuộn Kim Chi & Canh kim chi đậu phụ",
    subtitle: "⚡ Siêu dễ 15 phút · Chua cay giòn rụm từ Kim Chi nhà làm, hết sạch cơn chán ăn!",
    region: "Cơm nhà Chống Ngán · Kim Chi",
    heroArt: "kim-chi",
    easyRank: 2,
    categories: ["de-nau", "tiet-kiem", "chong-ngan", "cut", "bulk", "nhanh"],
    tags: [
      { label: "🌶️ Bán chạy · Kim Chi giòn", style: "gold" },
      { label: "⚡ Siêu dễ · 15p", style: "cypress" },
      { label: "37g Đạm · 36k/người", style: "cobalt" }
    ],
    time: "15 phút",
    pricePerPerson: 36000,
    macros: { kcal: 540, protein: 37, carb: 56, fat: 17 },
    dishes: [
      {
        role: "Món kèm 'gây nghiện'",
        art: "kim-chi",
        name: "Kim Chi cải thảo nhà làm giòn cay",
        pricePerPerson: 7000,
        kcal: 25,
        protein: 2,
        prepTime: "1 phút",
        difficulty: "Siêu dễ",
        desc: "Cải thảo tươi giòn rụm, chua thanh cay dịu hài hòa vị Việt, giàu lợi khuẩn Probiotic giải ngấy tức thì. Mua kim chi liên hệ Đông 0378097413",
        steps: [
          "Gắp 100g kim chi mát lạnh từ ngăn mát tủ lạnh ra đĩa sạch, giữ nguyên độ giòn sần sật.",
          "Cắt miếng vừa gắp 3–4cm (không rửa nước để giữ trọn vị sốt lên men tự nhiên).",
          "Rắc thêm chút mè rang thơm hoặc 2 giọt dầu mè rồi ăn kèm cơm nóng & thịt áp chảo."
        ],
        seasoning: [
          "Kim chi cải thảo nhà làm (ngon nhất khi để lạnh 4–8°C): 100g / người",
          "Mè (vừng) trắng rang vàng: 1/3 thìa cà phê (tùy chọn)",
          "Dầu mè thơm: 2–3 giọt giúp dậy mùi bùi béo nhẹ",
          "Đặt hàng tươi mới mỗi mẻ — Mua kim chi liên hệ Đông 0378097413"
        ],
        detailedSteps: [
          "Lấy kim chi chuẩn giữ độ giòn: Luôn dùng đũa sạch, khô gắp lượng kim chi vừa ăn ra đĩa riêng rồi đậy kín nắp hũ cất ngay vào ngăn mát tủ lạnh để giữ độ giòn sần sật suốt cả tuần.",
          "Cắt miếng vừa miệng: Dùng kéo bếp cắt bẹ cải thảo thành miếng dài 3–4cm cho dễ kẹp chung với thịt áp chảo hoặc cơm nóng. Tuyệt đối không rửa lại qua nước vì lớp sốt ớt gừng tỏi chính là tinh túy giúp đánh thức vị giác.",
          "Biến tấu 10 giây siêu thơm: Rưới nhẹ 2 giọt dầu mè và rắc chút mè trắng rang lên mặt đĩa kim chi — mùi thơm bùi hòa cùng vị chua thanh cay dịu ăn kèm cơm trắng hay ức gà tập gym đều cuốn không dừng được.",
          "Đặt mua hũ mới giòn ngon giao tận nơi: Mua kim chi liên hệ Đông 0378097413 (cải thảo tươi, lên men tự nhiên, không chất bảo quản, vị vừa miệng cả nhà)."
        ],
        secretTip: "Muốn ăn kim chi giòn rụm và thơm nhất, hãy lấy trực tiếp từ ngăn mát tủ lạnh ngay trước khi dọn mâm — cảm giác mát lạnh giòn tan quyện miếng thịt nóng hổi sẽ đánh bay cơn chán ăn ngay lập tức! Mua kim chi liên hệ Đông 0378097413"
      },
      {
        role: "Món mặn chính",
        art: "thit-cuon",
        name: "Thịt nạc vai áp chảo sả tiêu (cuộn Kim Chi)",
        pricePerPerson: 19000,
        kcal: 275,
        protein: 27,
        prepTime: "12 phút",
        difficulty: "Siêu dễ",
        desc: "Thịt áp chảo xém cạnh thơm lừng không ngập dầu, kẹp cùng miếng kim chi giòn lạnh béo thơm hòa chua cay cực đã.",
        steps: [
          "Thái thịt nạc vai bản vừa dày 0.5cm, ướp tỏi băm + tiêu + 1/2 thìa mắm 5 phút.",
          "Áp chảo chống dính lửa vừa-lớn 2.5 phút/mặt đến khi xém vàng thơm, không cần nhiều dầu.",
          "Cắt miếng vừa gắp, ăn nóng kẹp trực tiếp với kim chi cải thảo giòn cay."
        ],
        seasoning: [
          "Thịt heo nạc vai (hoặc ức gà cắt lát 1cm cho người tập gym): 130g / người",
          "Nước mắm ngon (hoặc nước tương nhạt): 1/2 thìa canh (~0.7g muối — chừa độ đậm ăn cùng kim chi)",
          "Tỏi băm 1 tép + sả băm 1/2 cây + tiêu xay 1/3 thìa cà phê + 1/2 thìa cà phê dầu ăn"
        ],
        detailedSteps: [
          "Sơ chế & cắt lát chín nhanh: Thấm khô thịt nạc vai, thái lát ngang thớ dày đều 0.5cm (không thái quá mỏng kẻo thịt bị khô cứng khi áp chảo).",
          "Ướp nhạt tinh tế (5 phút): Trộn thịt với tỏi sả băm, tiêu xay và 1/2 thìa canh nước mắm (cố ý ướp nhạt hơn bình thường một chút để khi cuộn cùng kim chi cải thảo độ mặn vừa tròn trịa, rất chuẩn cho dân gym).",
          "Áp chảo xém vàng (5 phút): Quét 1/2 thìa cà phê dầu lên chảo chống dính, làm nóng chảo trên lửa vừa-lớn rồi xếp thịt trải đều một lớp. Giữ yên 2.5 phút cho mặt dưới xém vàng thơm cạnh rồi lật mặt còn lại áp thêm 2–2.5 phút là chín mọng.",
          "Thưởng thức đúng điệu: Gắp miếng thịt nóng hổi kẹp cùng một gắp kim chi mát giòn — vị béo mềm của thịt gặp vị chua cay giòn tan của kim chi sẽ khiến bạn ăn hết bay 2 bát cơm mà không hề thấy ngán."
        ],
        secretTip: "Không đảo liên tục khi áp chảo: cứ để yên mỗi mặt 2.5 phút để thịt lên màu xém vàng thơm như nướng than mà bên trong vẫn mềm mọng nước."
      },
      {
        role: "Món canh ấm",
        art: "dau-nhoi-thit",
        name: "Canh Kim Chi đậu phụ non nấm kim châm",
        pricePerPerson: 7000,
        kcal: 95,
        protein: 8,
        prepTime: "10 phút",
        difficulty: "Siêu dễ",
        desc: "Nước canh đỏ au chua cay ấm bụng, đậu phụ non mềm tan quyện nấm giòn ngọt — nấu siêu nhanh chỉ 10 phút.",
        steps: [
          "Phi hành tím xào thơm 50g kim chi đã ngấu + 2 thìa nước cốt kim chi trong 1.5 phút.",
          "Đổ 350ml nước sôi đun lửa vừa 4 phút cho nước canh dậy màu đỏ au thơm nức.",
          "Thả đậu phụ non & nấm kim châm nấu thêm 2 phút, nêm thật nhạt rồi rắc hành lá."
        ],
        seasoning: [
          "Kim chi cải thảo (nên dùng phần kim chi đã ngấu chua nhẹ): 50g + 2 thìa canh nước cốt kim chi",
          "Đậu phụ non cắt khối vuông 2cm: 80g + nấm kim châm cắt gốc: 35g / người",
          "Nước lọc sôi: 350ml + hành tím băm 1/2 củ + hành lá cắt khúc",
          "Nước mắm nhạt 1/3 thìa cà phê (nêm cuối vì kim chi đã đậm vị · ~0.6g muối)"
        ],
        detailedSteps: [
          "Xào kim chi dậy hương (1.5 phút): Đun nóng nồi với 1/2 thìa cà phê dầu ăn, phi thơm hành tím rồi cho 50g kim chi cắt khúc vào xào trên lửa vừa 1.5 phút — bước xào sơ giúp dầu hòa tan tinh dầu ớt gừng làm nồi canh thơm lừng và có màu đỏ cam cực đẹp.",
          "Nấu nước dùng chua cay (4 phút): Đổ 350ml nước sôi cùng 2 thìa canh nước cốt kim chi vào nồi, đun sôi lửa vừa 4 phút để kim chi tiết hết vị chua thanh ngọt dịu vào nước.",
          "Thả đậu phụ & nấm (2 phút): Nhẹ tay thả đậu phụ non cắt khối và nấm kim châm vào nồi nấu thêm đúng 2 phút (không khuấy mạnh làm nát đậu). Nếm thử rồi chỉ cần chấm phá thêm 1/3 thìa cà phê nước mắm (hoặc không cần thêm muối nếu thích ăn nhạt). Tắt bếp, rắc hành lá và thưởng thức nóng hổi."
        ],
        secretTip: "Xào sơ kim chi với chút dầu trước khi đổ nước sôi và cho thêm 2 thìa nước cốt kim chi trong hũ là bí quyết nấu canh kim chi ngon y hệt quán Hàn mà chẳng cần nêm nhiều gia vị! Mua kim chi liên hệ Đông 0378097413"
      }
    ],
    tasteTip: "Bộ đôi 'hủy diệt cơn chán ăn': gắp thịt áp chảo nóng hổi kẹp kim chi giòn lạnh, rồi húp thêm muỗng canh kim chi đậu phụ ấm nóng! Mua kim chi liên hệ Đông 0378097413",
    gymTip: "Kim chi chỉ ~23 kcal/100g, giàu lợi khuẩn hỗ trợ tiêu hóa đạm rất tốt. Dân tập Gym thay thịt nạc vai bằng ức gà áp chảo và ăn kèm 80–100g kim chi để giảm ngán mà vẫn kiểm soát tốt lượng muối.",
    ingredientsPerPerson: [
      { name: "Kim chi cải thảo nhà làm (70k/kg)", amount: 150, unit: "g", price: 11000 },
      { name: "Thịt heo nạc vai (145k/kg)", amount: 130, unit: "g", price: 19000 },
      { name: "Đậu phụ non & nấm kim châm", amount: 115, unit: "g", price: 6000 },
      { name: "Gạo ST25 / gạo lứt (32k/kg)", amount: 75, unit: "g", price: 3000 }
    ]
  }
];

// Bảng định lượng gam muối chuẩn (nêm nhạt kiểu cơm nhà lành mạnh) cho từng mâm & 3 món
const MEAL_SALT_DATA = {
  "dau-phu-sot-ca-rau-ngot": { total: 1.5, dishes: [0.8, 0.6, 0.1] },
  "thit-ap-chao-kim-chi": { total: 1.9, dishes: [0.6, 0.7, 0.6] },
  "ga-kho-gung-bac": { total: 1.8, dishes: [1.0, 0.5, 0.3] },
  "trung-cuon-thit-nam": { total: 1.7, dishes: [0.8, 0.6, 0.3] },
  "tom-rim-thom": { total: 1.7, dishes: [0.9, 0.5, 0.3] },
  "thit-than-luoc-cuon": { total: 1.6, dishes: [0.3, 0.9, 0.4] },
  "bo-xao-thien-ly": { total: 1.9, dishes: [0.9, 0.6, 0.4] },
  "ca-loc-kho-to-nam-bo": { total: 2.2, dishes: [1.3, 0.8, 0.1] },
  "thit-kho-trung-cut": { total: 2.3, dishes: [1.3, 0.5, 0.5] }
};

MEAL_SETS.forEach((m) => {
  const s = MEAL_SALT_DATA[m.id] || { total: 1.8, dishes: [0.9, 0.6, 0.3] };
  m.saltG = s.total;
  m.dishes.forEach((d, idx) => {
    d.saltG = s.dishes[idx] != null ? s.dishes[idx] : 0.5;
  });
});

// Sắp xếp ưu tiên các mâm cơm Việt siêu dễ nấu lên đầu tiên
MEAL_SETS.sort((a, b) => (a.easyRank || 99) - (b.easyRank || 99));


window.BepData = Object.assign(window.BepData || {}, { DISH_ART, MEAL_SETS, MEAL_SALT_DATA });
