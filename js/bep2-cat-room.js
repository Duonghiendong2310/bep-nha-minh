"use strict";

(function () {
  /* ============================================================
     PHÒNG MÈO 2.5D — 30 MÈO NÂNG CẤP (3 TƯ THẾ), SÀN GỖ + TỔ MÈO + SÂN SAU,
     ĐỒ TRANG TRÍ TRỰC QUAN, TƯƠNG TÁC VẬT LÝ TRƯỚC → THOẠI SAU & CHẾ ĐỘ SAU 18H
  ============================================================ */
    const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
    const L = (d, c, w) => P(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round"`);
    const O = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
    const red = '#D85A30', blu = '#378ADD', grn = '#639922', yel = '#EF9F27', pur = '#7F77DD', pnk = '#D4537E', wht = '#fff', brn = '#854F0B';
    const cap = c => P('M32 31Q60-6 88 31Z', c);
    const H = {
      kimchi: P('M36 30Q30 4 50 12Q60-8 72 10Q94 2 84 30Z', '#c0392b') + L('M60 29V8M60 22L46 14M60 20l14-9', '#f3d9a0', 3),
      band: L('M30 35Q60 20 90 35', red, 8),
      drum: P('M50 30Q38 2 66 6Q84 16 66 30Z', '#c98a3d') + L('M70 10L86 0', wht, 6),
      pho: L('M70 30L100 0M80 32L108 6', brn, 3) + P('M38 24q14-18 22 2q-14 6-22-2Z', grn),
      nap: P('M30 32Q50-4 92 14L100 34L84 24L88 32Z', blu) + O(100, 36, 6, wht),
      chef: P('M40 30V18C24 20 26 0 44 5C48-5 72-5 76 5C94 0 96 20 80 18V30Z', wht, 'stroke="#bbb"'),
      egg: P('M34 28q-6-14 14-12q4-16 24-8q24 0 14 20Z', wht, 'stroke="#ddd"') + O(61, 19, 9, yel),
      khoai: P('M34 24Q44 2 74 10Q96 20 86 28Q60 36 34 24Z', '#9b3f6b') + L('M50 18h6M68 22h6', wht, 2),
      rice: P('M60-2L88 30H32Z', wht, 'stroke="#ccc"') + P('M50 18h20v12H50Z', '#2f4a35'),
      rau: L('M60 30V8M60 24L42 10M60 22l18-14', grn, 4) + P('M42 10q-14-12-4-14q14 2 4 14ZM78 8q2-16 14-10q0 12-14 10ZM60 8q-12-14 0-18q12 4 0 18Z', grn),
      fish: P('M36 18q20-20 40 0q-20 20-40 0ZM74 18l16-12v24Z', '#8a9aa8') + O(46, 15, 2, '#222'),
      shrimp: L('M46 28Q30-6 8 8M74 28Q90-6 112 8', red, 3) + P('M36 30Q60 0 84 30Z', '#f0805a') + L('M50 19q10 5 20 0', wht, 2),
      tofu: P('M42 6h36v24H42Z', '#fdf3d0', 'stroke="#c9a94f"') + P('M52 6h16v8H52Z', red),
      yog: P('M38 30q-6-12 12-12q-4-12 12-12q-2-8 6-10q-2 10 8 14q12 0 6 10q12 4 2 10Z', '#fbeaf0', 'stroke="#ED93B1"'),
      chuoi: P('M28 12Q50 44 94 8Q82 26 58 24Q40 22 28 12Z', '#f5d142') + L('M93 9l5-5', brn, 4),
      dua: P('M30 30Q60-14 90 30Z', '#3B6D11') + P('M37 30Q60-3 83 30Z', '#E24B4A') + O(52, 22, 2, '#222') + O(62, 14, 2, '#222') + O(70, 23, 2, '#222'),
      banhmi: P('M22 24Q30 4 60 6T100 20Q90 32 60 30T22 24Z', '#d99a45') + L('M42 13l8 10M58 11l8 10M74 13l8 10', '#f8dfae', 3),
      cafe: cap('#6b442a') + O(60, 8, 6, '#f3e0c0') + L('M36 54a11 11 0 1 0 22 0a11 11 0 1 0-22 0M62 54a11 11 0 1 0 22 0a11 11 0 1 0-22 0M58 53h4', '#333', 2.5),
      flower: [0, 72, 144, 216, 288].map(a => O(84 + 7 * Math.cos(a / 57.3), 26 + 7 * Math.sin(a / 57.3), 5, pnk)).join('') + O(84, 26, 4, '#FAC775'),
      cap: cap(blu) + P('M60 25h42q0 9-18 7Z', blu),
      rope: L('M30 35Q60 20 90 35', pur, 8),
      vo: L('M30 36Q60 22 90 36M90 36l18-6M90 36l16 8', '#c0392b', 7),
      swim: cap('#185FA5') + L('M30 34h60', '#222', 3) + O(48, 33, 8, '#9fdcf0') + O(72, 33, 8, '#9fdcf0'),
      helmet: cap(yel) + L('M48 14l-4 12M60 10v15M72 14l4 12', brn, 3),
      leo: cap(red) + O(60, 19, 8, '#FAC775') + O(60, 19, 4, wht),
      astro: `<circle cx="60" cy="53" r="53" fill="#b5d4f433" stroke="#ddd" stroke-width="5"/>` + L('M28 26q8-10 20-14', wht, 4),
      bac: P('M40 30V6l10 10l10-16l10 16l10-10v24Z', '#c9ced6', 'stroke="#777"'),
      vang: P('M36 30V2l12 12l12-18l12 18l12-12v28Z', '#ffd23f', 'stroke="#a86f00" stroke-width="2"') + O(60, 20, 4, '#E24B4A'),
      bong: L('M30 35Q60 20 90 35', wht, 8),
      none: ''
    };
    const S = (x, y, t, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="500" fill="${f}">${t}</text>`;
    const X = {
      ta: L('M46 108h28', '#333', 4) + P('M40 100h8v16h-8ZM72 100h8v16h-8Z', '#333'),
      apron: P('M46 96h28l8 30H38Z', wht) + L('M46 97l-6-8M74 97l6-8', wht, 3),
      ran: L('M40 87q20 12 40 0M72 93l5 24', '#444', 10) + P('M40 87q20 12 40 0M72 93l5 24', 'none', 'stroke="#fff" stroke-width="5" stroke-dasharray="4 5"'),
      bib: P('M44 100h32v22H44Z', wht) + S(60, 116, '19', '#222'),
      rope: L('M22 100Q10 144 60 134T98 100', pur, 3),
      water: P('M54 100h12v22H54Z', '#9fdcf0') + P('M56 94h8v6h-8Z', '#185FA5'),
      gloves: O(30, 116, 13, '#c0392b') + O(90, 116, 13, '#c0392b'),
      ball: O(60, 112, 15, '#e67e22') + L('M45 112h30M60 97v30', '#222', 1.5),
      suit: P('M46 100h28v18H46Z', '#c9ced6') + O(53, 109, 3, red) + O(66, 109, 3, blu),
      m7: O(60, 110, 12, '#c9ced6') + S(60, 114, '7', '#222'),
      m30: O(60, 110, 13, '#ffd23f') + S(60, 114, '30', '#412402'),
      scarf: L('M40 87q20 12 40 0M72 93l5 22', red, 9),
      tie: P('M60 92l-13-7v15ZM60 92l13-7v15Z', red) + O(60, 92, 3.5, red),
      bell: L('M42 88q18 9 36 0', red, 5) + O(60, 97, 6, yel),
      none: ''
    };
    const CATS_DATA = `Kim Chi|kimchi,apron,#c0392b|Thêm chén kim chi cho bữa cơm tròn vị nhé!
Tạ Đôi|band,ta,${blu}|Nâng tạ xong nhớ nạp đủ đạm nha!
Ức Gà|drum,bell,${grn}|Nấu đúng lửa 7 phút là thịt mềm mọng ngay!
Phở|pho,scarf,#185FA5|Sáng làm tô phở nóng là cả ngày tràn năng lượng!
Ngủ Bù|nap,none,${pur}|Khò khò... Ăn ngon rồi ngủ đủ giấc mới khỏe lâu dài 💤
Đầu Bếp|chef,tie,#999|Kiểm tra tủ lạnh trước khi đi chợ để khỏi lãng phí!
Trứng Luộc|egg,tie,${yel}|Đúng 7 phút là lòng đào đẹp xuất sắc!
Khoai Lang|khoai,scarf,${brn}|Tinh bột chậm giúp no êm cả buổi sáng!
Cơm Trắng|rice,apron,${red}|Bữa cơm nhà nóng hổi luôn là điều ấm áp nhất!
Rau Muống|rau,apron,${grn}|Mở vung lửa lớn 2 phút là rau xanh mướt!
Cá Lóc|fish,ran,${brn}|Nồi cá kho sôi lăn tăn thơm nức cả xóm!
Tôm|shrimp,apron,#f0805a|Tôm rim dứa vừa chua ngọt vừa giàu đạm!
Đậu Phụ|tofu,bell,#5DCAA5|Nhẹ bụng mà vẫn đủ dinh dưỡng cho cả nhà!
Sữa Chua|yog,tie,${pnk}|Mỗi ngày một hộp sữa chua cho bụng êm ru!
Chuối|chuoi,bell,${grn}|Nạp nhanh một quả chuối trước khi vận động nhé!
Dưa Hấu|dua,bell,#3B6D11|Đừng quên uống đủ nước mỗi ngày nha!
Bánh Mì|banhmi,scarf,${blu}|8 phút là có bữa sáng đủ chất mang đi rồi!
Cà Phê|cafe,tie,#6b442a|Lập thực đơn 7 ngày xong là cả tuần thảnh thơi!
Chạy Bộ|band,bib,${red}|Đều đặn mỗi ngày quan trọng hơn hoàn hảo một ngày!
Nhảy Dây|rope,rope,${pnk}|Đổi món linh hoạt để bữa cơm không bao giờ ngán!
Yoga|flower,none,${pur}|Ăn chậm nhai kỹ để cảm nhận trọn vị cơm nhà!
Bình Nước|cap,water,#185FA5|Làm một ngụm nước mát nào bạn ơi!
Võ Sĩ|vo,gloves,#444|Hôm nay bạn đã rất nỗ lực rồi!
Bơi Lội|swim,none,#185FA5|Cân bằng đạm – tinh bột – chất xơ mới bền phong độ!
Đạp Xe|helmet,bib,${grn}|Đi chợ có danh sách sẵn vừa nhanh vừa tiết kiệm!
Bóng Rổ|bong,ball,#c0392b|Nồi thịt kho cả nhà 4–6 người ăn đều mê tít!
Leo Núi|leo,scarf,#0F6E56|Mỗi bữa cơm tự nấu là một cột mốc đáng tự hào!
Phi Hành Gia|astro,suit,#e8eaf0|Gian bếp nhỏ cũng có thể tỏa sáng như bầu trời sao!
Siêng Năng 7 Ngày|bac,m7,#534AB7|7 ngày chăm chỉ rồi, thói quen tốt đã hình thành!
Vàng 30 Ngày|vang,m30,#A32D2D|30 ngày đồng hành cùng Bếp Nhà Mình — quá đỉnh!`.split('\n').map((r, idx) => {
      const [name, style, baseQuote] = r.split('|');
      const EXTRA_QUOTES = [
        ['Ăn cơm có thêm dĩa kim chi chua cay là hết nước chấm!', 'Meo ủ kim chi chuẩn vị lắm, sen cứ yên tâm nấu cơm nha!'],
        ['Nâng 2 hiệp tạ rồi, tối nay cho meo thêm miếng thịt nha sen!', 'Cơ bắp cần đạm, sen nhớ chấm đủ protein hôm nay nhé!'],
        ['Ức gà áp chảo 7 phút vàng ươm, ăn hoài không ngán luôn!', 'Tủ lạnh còn ức gà không sen? Meo thấy thơm tới tận phòng rồi!'],
        ['Nước dùng phở ninh kỹ thơm nức mũi, meo nghe mà tỉnh cả ngủ!', 'Phở bò hay phở gà cũng được, miễn có thêm hành lá nha sen!'],
        ['Đừng gọi meo dậy... meo đang mơ thấy núi cá hồi nướng... 💤', 'Ngủ đủ 8 tiếng mới có sức nấu cơm ngon đó sen... khò khò 💤'],
        ['Đầu bếp trưởng điểm danh! Tủ lạnh còn gì sắp hết hạn không nào?', 'Nấu ăn bằng tình yêu thì món rau luộc cũng thành tiệc 5 sao!'],
        ['Canh chuẩn 7 phút là lòng đào dẻo quẹo, không hơn không kém 1 giây!', 'Sáng làm 2 quả trứng luộc gọn lẹ, no tới tận trưa luôn!'],
        ['Khoai lang mật nướng thơm lừng góc bếp, meo xin ké nửa củ nha!', 'Tinh bột chậm từ khoai lang giữ năng lượng êm ru cả buổi chiều!'],
        ['Nồi cơm trắng vừa bật nấc, mở nắp ra khói thơm bay khắp nhà!', 'Cơm nhà nóng hổi ăn với gì cũng thấy ấm lòng hết trơn!'],
        ['Rau muống xào tỏi lửa lớn mới xanh giòn sần sật nha sen!', 'Ăn thêm rau xanh cho đẹp da mượt lông giống meo nè!'],
        ['Cá lóc kho tộ tiêu xanh mà rưới lên cơm nóng thì hao cơm lắm!', 'Nghe mùi cá kho là meo tự động ngồi ngay ngắn chờ cơm rồi!'],
        ['Tôm thẻ rim mặn ngọt bóng bẩy, cho meo xin một con nhỏ xíu thôi!', 'Đỏ au giòn sần sật — tôm tươi mua về nấu ngay mới ngọt!'],
        ['Đậu phụ sốt cà chua mềm tan, thanh đạm mà đưa cơm cực kỳ!', 'Bữa nào muốn ăn nhẹ bụng, cứ gọi đội đậu phụ tụi meo nha!'],
        ['Hũ sữa chua mát lạnh sau bữa cơm, tốt bụng mà lại thơm ngon!', 'Meo liếm nắp sữa chua sạch bóng rồi, sen đừng cười nha!'],
        ['Trước khi tập làm 1 quả chuối là nạp năng lượng siêu nhanh!', 'Chuối chín thơm phức, làm sinh tố hay ăn tươi đều mê ly!'],
        ['Trời nắng mà có miếng dưa hấu ướp lạnh là mát tới tận râu!', 'Cắn một miếng dưa hấu giòn tan, quên hết mệt mỏi luôn!'],
        ['Bánh mì vỏ giòn rụm, sáng bận quá cứ kẹp trứng ốp la là chuẩn!', 'Nghe tiếng bánh mì giòn rôm rốp là bụng meo réo ầm ĩ rồi!'],
        ['Làm ly cà phê sữa đá ít đường cho tỉnh táo nào sen ơi!', 'Mùi cà phê rang xay thơm quá, meo ngồi canh bếp phụ sen nhé!'],
        ['Chạy bộ 20 phút quanh sân sau xong thấy người nhẹ tênh luôn!', 'Vận động nhẹ mỗi ngày để ăn cơm nhà càng thêm ngon miệng!'],
        ['Nhảy dây 100 cái đốt năng lượng cực nhanh, sen thử thi với meo không?', 'Nhịp 1-2-3 đều tăm tắp, meo nhảy không hề vướng đuôi nha!'],
        ['Hít sâu... thở đều... giữ tâm bình an trước khi mở tủ lạnh nha!', 'Tập yoga giãn cơ 5 phút cho lưng đỡ mỏi sau khi đứng bếp nè!'],
        ['Uống ngay một ngụm nước lọc đi sen, đừng để khát mới uống nha!', 'Đủ nước thì lông mượt, da đẹp, cả ngày không bị uể oải!'],
        ['Mài quyền 3 đường xong rồi, tối nay meo bảo vệ nồi cá kho cho!', 'Kỷ luật ăn uống mỗi ngày là bí kíp võ công đỉnh nhất đó!'],
        ['Bơi sải 5 vòng mát rượi, giờ bụng meo đói cồn cào rồi sen ơi!', 'Vận động dưới nước xong ăn bát canh nóng là hết ý!'],
        ['Đạp xe đi chợ vừa khỏe chân vừa chọn được rau tươi rói!', 'Gió mát quá, rủ cả nhà cuối tuần đạp xe công viên đi sen!'],
        ['Úp rổ một cú ghi 3 điểm! Ăn đủ chất mới bật cao thế này được!', 'Tinh thần đồng đội: sen nấu cơm, meo cổ vũ hết mình!'],
        ['Leo lên đỉnh núi rồi mới thấy hộp cơm nhà mang theo ngon gấp đôi!', 'Mỗi ngày tiến thêm một bước nhỏ, chẳng mấy chốc chạm đỉnh!'],
        ['Từ trạm vũ trụ nhìn xuống vẫn thấy bếp nhà mình sáng đèn ấm nhất!', 'Bay ngoài không gian cũng không quên nhớ mùi cơm nhà đâu nha!'],
        ['7 ngày kiên trì liên tiếp — sen xứng đáng nhận huy chương bạc lấp lánh!', 'Thói quen tốt bắt đầu từ những bữa cơm nhỏ mỗi ngày đó!'],
        ['30 ngày giữ lửa Bếp Nhà Mình — vương miện vàng dành riêng cho sen!', 'Cả nhà 30 chú mèo vỗ tay rần rần chúc mừng cột mốc 30 ngày!']
      ];
      const extras = EXTRA_QUOTES[idx] || [];
      return { id: idx + 1, idx, name: `Mèo ${name}`, shortName: name, style, quote: baseQuote, quotes: [baseQuote, ...extras] };
    });

    const NIGHT_QUOTES = [
      'Sau 18h rồi, đèn phòng ấm áp quá — tối nay nhà mình ăn món gì nhẹ bụng nhỉ?',
      'Trời tối dịu rồi, ngoài sân sau có đom đóm bay kìa sen ơi ✨',
      'Bữa tối ăn sớm một chút cho dễ ngủ nhé, meo gác bếp giúp sen!',
      'Đêm mát lành, nghe tiếng côn trùng ngoài sân sau mà muốn cuộn tròn ngủ ghê~'
    ];

    const F = ['#a39484', '#e3a862', '#6a6a72', '#f3ece2', '#b99a7a', '#d98a4a', '#8c6a53', '#c8ccd2', '#f1d9b5'];
    const star = (x, y, r, f, d = 0) => P(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, f, `class="sp" style="animation-delay:${d}s"`);
    const E = (x, y, a, b, f, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${x2}/>`;
    const sparks = c => star(4, 18, 8, c) + star(116, 40, 6, c, .6) + star(8, 92, 5, c, 1.1) + star(113, 6, 5, c, .3);
    const wings = (f, s) => `<g class="wg">` + P('M40 92C10 50-14 52-18 58C-8 66-12 74-14 78C-4 80-6 90-6 94C4 94 4 104 8 106C20 112 34 112 44 106ZM80 92C110 50 134 52 138 58C128 66 132 74 134 78C124 80 126 90 126 94C116 94 116 104 112 106C100 112 86 112 76 106Z', f, `stroke="${s}" stroke-width="2.5"`) + '</g>';
    const cape = (a, b) => P('M38 88Q8 110 2 140Q30 130 44 140Q60 132 76 140Q90 130 118 140Q112 110 82 88Z', a, `stroke="${b}" stroke-width="3"`);
    const R = {
      17: [L('M100 30q-8-9 0-17t0-15M112 36q-7-8 0-15', '#b08968', 3), P('M84 102h24v18q0 9-12 9t-12-9Z', wht, 'stroke="#6b442a" stroke-width="2"') + L('M108 106q11 6 0 14', '#6b442a', 3) + E(96, 103, 10, 3, '#6b442a')],
      18: [L('M-4 66h22M-8 82h20M-2 98h18', red, 4), L('M48 86l12 20 12-20', blu, 5) + O(60, 110, 10, '#ffd23f') + star(60, 110, 7, wht)],
      19: [L('M12 130Q-12 40 60-10Q132 40 108 130', pur, 3.5), P('M10 118h8v18h-8ZM102 118h8v18h-8Z', yel) + star(20, 60, 7, pnk, .4) + star(102, 66, 7, yel, .9)],
      20: [`<circle class="sp" cx="60" cy="52" r="52" fill="#ffd9ec66" stroke="${pnk}" stroke-width="2" stroke-dasharray="3 8"/>`, [-70, -35, 35, 70, 0].map(a => E(60, 124, 8, 17, '#f19ac0', `transform="rotate(${a} 60 140)" stroke="#fff" stroke-width="1.5"`)).join('')],
      21: [[[10, 40], [110, 58], [14, 76]].map(([x, y], k) => P(`M${x} ${y - 12}q11 15 0 19q-11-4 0-19Z`, '#6ec6ea', `class="sp" style="animation-delay:${k * .5}s"`)).join(''), P('M88 94h18v36H88Z', '#9fdcf0', 'stroke="#185FA5" stroke-width="2"') + P('M92 86h10v8H92Z', '#185FA5') + P('M88 106h18v10H88Z', wht)],
      22: [P('M16 128Q-8 80 22 52Q18 76 34 78Q16 30 60-14Q52 22 78 34Q80 20 96 14Q88 44 106 60Q112 56 114 44Q132 92 102 128Z', '#ff9b3d66', 'class="sp"'), P('M40 112h40v9H40Z', '#111') + L('M56 120l-6 16M64 120l6 16', '#111', 6) + star(60, 116, 6, '#ffd23f')],
      23: [O(12, 40, 6, '#9fdcf0') + O(108, 24, 4, '#9fdcf0') + O(112, 72, 7, '#9fdcf0'), P('M-8 124q17-14 34 0t34 0t34 0t34 0v18H-8Z', '#3aa7d8cc') + L('M-6 132q15-8 30 0t30 0t30 0t30 0', wht, 2.5)],
      24: [P('M-6 20q12-16 26-4q14-2 12 10H-4Z', wht) + O(108, 10, 11, '#ffc83d'), [16, 104].map(x => `<g class="spin" style="transform-origin:${x}px 120px;animation-duration:2s"><circle cx="${x}" cy="120" r="17" fill="none" stroke="#333" stroke-width="4"/>` + L(`M${x - 15} 120h30M${x} 105v30`, '#777', 2) + '</g>').join('') + L('M16 120L60 106L104 120', '#c0392b', 4)],
      25: [L('M88 2h30', '#c0392b', 5) + L('M92 5l5 20h12l5-20M97 5l9 20M110 5l-9 20', '#999', 1.5), `<g class="fl">` + O(12, 84, 14, '#e67e22') + L('M-2 84h28M12 70v28', '#222', 1.5) + '</g>' + P('M36 130h18v10H30ZM66 130h18l6 10H66Z', wht, 'stroke="#c0392b" stroke-width="2"')],
      26: [P('M-10 130L28 40L56 130Z', '#8fa7a0') + P('M50 130L98 20L132 130Z', '#6f8f86') + P('M87 45L98 20L108 51L99 44Z', wht), L('M106 132V62', '#854F0B', 4) + P('M106 62h18l-6 8l6 8h-18Z', red) + L('M36 98q-16 12 0 26', '#c98a3d', 5)]
    };
    const M = {
      27: [O(6, 32, 11, '#f0805a') + E(6, 32, 19, 5, 'none', 'stroke="#ffd9a0" stroke-width="2" transform="rotate(-20 6 32)"') + wings('#9fdcf0', '#fff'), `<g class="sp">` + P('M20 112q-6 22 6 34q10-14 4-34ZM90 112q-6 20 4 34q12-12 6-34Z', '#ff9b3d') + '</g>' + P('M18 86h14v28H18ZM88 86h14v28H88Z', '#c9ced6', 'stroke="#fff" stroke-width="2"')],
      28: [wings('#e4deff', '#9887ef') + cape('#534AB7', '#e4deff'), [[14, '#9fdcf0'], [106, '#f2a6d0']].map(([x, f]) => P(`M${x} 104l10 14l-10 22l-10-22Z`, f, 'stroke="#fff" stroke-width="2" class="fl"')).join('') + sparks('#fff')],
      29: [wings('#ffe27a', '#a86f00') + cape('#A32D2D', '#ffd23f'), [10, 26, 94, 110].map((x, k) => `<g class="fl" style="animation-delay:${k * .4}s">` + O(x, 134 - k % 2 * 10, 9, '#ffd23f') + O(x, 134 - k % 2 * 10, 5, '#f2a600') + '</g>').join('') + sparks('#fff3b0')]
    };

    function getFur(i) {
      return i === 4 ? '#c9c3e8' : i === 29 ? '#f5c542' : F[(i * 2) % 9];
    }

    /* TƯ THẾ 1: MÈO NGỒI (đủ 30 mèo nâng cấp: Thường + 10 Hiếm + 3 Đặc biệt) */
    function buildSitSvg(catObj) {
      const i = catObj.idx;
      const [h, x, c] = catObj.style.split(',');
      const f = getFur(i);
      const eyes = (i === 4 || i === 20)
        ? L('M40 54q7 6 14 0M66 54q7 6 14 0', '#333', 2.5)
        : [47, 73].map(a => `<ellipse cx="${a}" cy="54" rx="7" ry="8" fill="#17110d"/>` + O(a + 2.5, 51, 2.5, wht) + `<rect class="lid" x="${a - 8}" y="45" width="16" height="18" fill="${f}" style="animation-delay:${(i % 7) * 0.5}s"/>`).join('');
      const k = i > 26 ? 2 : i > 16 ? 1 : 0;
      const [back, front] = k === 2 ? M[i] : k === 1 ? R[i] : ['', ''];
      const body =
        `<path class="t" d="M82 122C118 128 114 98 104 82" fill="none" stroke="${f}" stroke-width="12" stroke-linecap="round"/>` +
        P('M40 82C24 102 26 128 44 130H76C94 128 96 102 80 82Z', c) +
        P('M27 44L24 10L52 28ZM93 44L96 10L68 28Z', f) +
        P('M31 35L30 19L44 29ZM89 35L90 19L76 29Z', '#e8a7a4') +
        P('M60 24C88 24 100 42 97 60L101 68L90 70C82 84 72 87 60 87S38 84 30 70L19 68L23 60C20 42 32 24 60 24Z', f) +
        (i % 3 === 1 ? L('M60 31v8M50 32l2 7M70 32l-2 7M25 57l11 3M95 57l-11 3', '#0004', 3.5) : '') +
        `<ellipse cx="60" cy="70" rx="17" ry="11" fill="#fff8ee"/>` +
        eyes +
        P('M55 65h10l-5 6Z', '#d9827f') +
        L('M60 71q-3 6-8 3M60 71q3 6 8 3', '#333', 1.5) +
        L('M40 68L14 63M40 73L15 77M80 68L106 63M80 73L105 77', wht, 1.2) +
        X[x] +
        `<ellipse cx="47" cy="129" rx="11" ry="6" fill="#fff8ee"/><ellipse cx="73" cy="129" rx="11" ry="6" fill="#fff8ee"/>` +
        H[h];
      return `<svg viewBox="-20 -20 160 168" class="w-full h-full overflow-visible" aria-hidden="true">${back}${body}${front}</svg>`;
    }

    /* TƯ THẾ 2: MÈO ĐI NGANG 4 CHÂN (quay trái mặc định, lật ngang khi đi phải) */
    function buildWalkSvg(catObj) {
      const i = catObj.idx;
      const [h, , c] = catObj.style.split(',');
      const f = getFur(i);
      const stripes = i % 3 === 1
        ? L('M68 62q2 10 0 18M82 60q2 11 0 19M96 63q2 9 0 16', '#0004', 4)
        : '';
      // Vẽ lại mũ nhỏ của mèo đặt gọn trên đầu lúc đi ngang
      const miniHat = H[h] ? `<g transform="translate(-8, 4) scale(0.68)">${H[h]}</g>` : '';
      return `
        <svg viewBox="-10 -8 156 140" class="w-full h-full overflow-visible" aria-hidden="true">
          <!-- Đuôi vểnh cong khi đi dạo -->
          <path class="walk-tail" d="M112 72 C136 68 140 34 124 22" fill="none" stroke="${f}" stroke-width="11" stroke-linecap="round" />
          <!-- 2 chân phía sau (bước đối xứng) -->
          <rect class="leg-b" x="48" y="88" width="12" height="34" rx="6" fill="${f}" opacity="0.82" />
          <rect class="leg-a" x="94" y="88" width="12" height="34" rx="6" fill="${f}" opacity="0.82" />
          <!-- Thân mèo nằm ngang + áo/vòng cổ theo màu riêng -->
          <ellipse cx="78" cy="76" rx="40" ry="23" fill="${f}" />
          <path d="M52 57 Q78 52 100 58 Q104 78 96 96 Q74 100 50 94 Z" fill="${c}" opacity="0.92" />
          ${stripes}
          <!-- 2 chân phía trước (bước nhịp nhàng) -->
          <rect class="leg-a" x="56" y="90" width="13" height="36" rx="6.5" fill="${f}" />
          <ellipse class="leg-a" cx="61" cy="124" rx="8" ry="4.5" fill="#fff8ee" />
          <rect class="leg-b" x="100" y="90" width="13" height="36" rx="6.5" fill="${f}" />
          <ellipse class="leg-b" cx="105" cy="124" rx="8" ry="4.5" fill="#fff8ee" />
          <!-- Tai & Đầu mèo nhìn nghiêng -->
          <polygon points="18,46 14,18 36,34" fill="${f}" />
          <polygon points="20,40 19,25 32,35" fill="#e8a7a4" />
          <polygon points="48,44 54,18 34,34" fill="${f}" />
          <polygon points="46,39 50,25 37,35" fill="#e8a7a4" />
          <ellipse cx="34" cy="56" rx="26" ry="22" fill="${f}" />
          <ellipse cx="22" cy="64" rx="13" ry="9" fill="#fff8ee" />
          <!-- Mắt, mũi, râu -->
          <ellipse cx="22" cy="51" rx="4.5" ry="6.2" fill="#17110d" />
          <circle cx="23.5" cy="48.5" r="1.8" fill="#fff" />
          <ellipse cx="36" cy="51" rx="4.5" ry="6.2" fill="#17110d" />
          <circle cx="37.5" cy="48.5" r="1.8" fill="#fff" />
          <polygon points="15,61 23,61 19,66" fill="#d9827f" />
          <path d="M19 66 q-2 4 -5 2 M19 66 q2 4 5 2" fill="none" stroke="#333" stroke-width="1.4" stroke-linecap="round" />
          <path d="M10 62 L-6 58 M10 66 L-6 69" stroke="#fff" stroke-width="1.4" stroke-linecap="round" />
          ${miniHat}
        </svg>
      `;
    }

    /* TƯ THẾ 3: MÈO CUỘN TRÒN NẰM NGỦ (giống bé mèo cam cuộn tròn trong ảnh bạn gửi) */
    function buildSleepSvg(catObj) {
      const i = catObj.idx;
      const [h, , c] = catObj.style.split(',');
      const f = getFur(i);
      const stripes = L('M88 30 q6 14 2 28 M104 28 q7 16 2 30 M120 34 q6 13 1 24', '#0003', 5);
      const sleepHat = H[h] ? `<g transform="translate(8, 12) scale(0.62) rotate(-10)">${H[h]}</g>` : '';
      return `
        <svg viewBox="0 0 166 108" class="w-full h-full overflow-visible" aria-hidden="true">
          <!-- Thân cuộn tròn êm ái -->
          <ellipse cx="98" cy="60" rx="52" ry="34" fill="${f}" />
          <path d="M62 42 Q98 24 134 42 Q144 62 132 82 Q98 92 64 80 Z" fill="${c}" opacity="0.22" />
          ${stripes}
          <!-- Đầu gối lên đệm -->
          <polygon points="28,46 24,22 46,36" fill="${f}" />
          <polygon points="30,41 28,28 42,37" fill="#e8a7a4" />
          <polygon points="62,42 70,22 50,35" fill="${f}" />
          <ellipse cx="48" cy="62" rx="28" ry="24" fill="${f}" />
          <ellipse cx="42" cy="70" rx="14" ry="9.5" fill="#fff8ee" />
          <!-- Đôi mắt nhắm ngủ cong êm -->
          <path d="M29 58 q6 6 12 0 M50 58 q6 6 12 0" fill="none" stroke="#3a2918" stroke-width="2.6" stroke-linecap="round" />
          <polygon points="38,66 46,66 42,71" fill="#d9827f" />
          <!-- Đuôi quấn tròn ôm lấy thân -->
          <path d="M138 66 C144 92 94 98 62 84" fill="none" stroke="${f}" stroke-width="15" stroke-linecap="round" />
          <path d="M138 66 C144 92 94 98 62 84" fill="none" stroke="#0002" stroke-width="15" stroke-linecap="round" opacity="0.16" />
          ${sleepHat}
        </svg>
      `;
    }

  const DECOR_IDS = [
    "mat-cream",
    "bowl-fish",
    "plant-olive",
    "cushion-gold",
    "scratch-tower",
    "starry-window"
  ];

  const ROOM_BG_SVG = `      <svg id="roomBgSvg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" class="room-bg-svg">
        <defs>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#87CEFA" />
            <stop offset="65%" stop-color="#D4F0FF" />
            <stop offset="100%" stop-color="#FFF5DC" />
          </linearGradient>
          <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0C1536" />
            <stop offset="60%" stop-color="#1E2C5E" />
            <stop offset="100%" stop-color="#31417A" />
          </linearGradient>
          <!-- Tường sau & tường hông trái tạo khối phòng 3D -->
          <linearGradient id="backWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FCF4E4" />
            <stop offset="100%" stop-color="#EFE0C2" />
          </linearGradient>
          <linearGradient id="leftWall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#E5D0AC" />
            <stop offset="100%" stop-color="#F2E2C4" />
          </linearGradient>
          <!-- Sàn gỗ ấm 2.5D -->
          <linearGradient id="woodFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DDA96C" />
            <stop offset="48%" stop-color="#CC9152" />
            <stop offset="100%" stop-color="#B67A3C" />
          </linearGradient>
          <!-- Cỏ sân sau -->
          <linearGradient id="yardGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#90C96E" />
            <stop offset="100%" stop-color="#649D47" />
          </linearGradient>
          <radialGradient id="lampHalo" cx="50%" cy="32%" r="58%">
            <stop offset="0%" stop-color="#FFE08A" stop-opacity="0.68" />
            <stop offset="55%" stop-color="#FFB957" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#FFB957" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="sunShaft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF9D6" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#FFF9D6" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- ===== 1. SÂN SAU (BÊN PHẢI x: 615..960) ===== -->
        <rect x="615" y="0" width="345" height="305" fill="url(#skyDay)" />
        <rect x="615" y="0" width="345" height="305" fill="url(#skyNight)" class="night-only" />

        <g class="day-only">
          <circle cx="888" cy="66" r="28" fill="#FFE066" />
          <circle cx="888" cy="66" r="40" fill="#FFE066" opacity="0.25" />
          <g fill="#FFFFFF" opacity="0.92">
            <ellipse cx="722" cy="62" rx="28" ry="12" />
            <ellipse cx="740" cy="56" rx="20" ry="12" />
            <ellipse cx="812" cy="106" rx="22" ry="9" />
          </g>
        </g>

        <g class="night-only">
          <path d="M895 45 A24 24 0 1 0 915 84 A19 19 0 1 1 895 45 Z" fill="#FFE999" />
          <circle cx="670" cy="48" r="2.2" fill="#FFF7D6" />
          <circle cx="725" cy="36" r="1.8" fill="#FFF7D6" />
          <circle cx="775" cy="70" r="2.4" fill="#FFF7D6" />
          <circle cx="835" cy="42" r="1.7" fill="#FFF7D6" />
          <circle cx="930" cy="115" r="2" fill="#FFF7D6" />
        </g>

        <!-- Hàng rào gỗ sân sau -->
        <g fill="#C99662" stroke="#9A6838" stroke-width="2">
          <rect x="620" y="208" width="340" height="10" rx="3" />
          <rect x="620" y="254" width="340" height="10" rx="3" />
          <rect x="640" y="180" width="24" height="120" rx="5" />
          <rect x="684" y="180" width="24" height="120" rx="5" />
          <rect x="728" y="180" width="24" height="120" rx="5" />
          <rect x="772" y="180" width="24" height="120" rx="5" />
          <rect x="816" y="180" width="24" height="120" rx="5" />
          <rect x="860" y="180" width="24" height="120" rx="5" />
          <rect x="904" y="180" width="24" height="120" rx="5" />
        </g>

        <!-- Bụi cây & hoa -->
        <g>
          <ellipse cx="702" cy="296" rx="48" ry="26" fill="#5D9B45" />
          <ellipse cx="764" cy="294" rx="56" ry="30" fill="#6BB04E" />
          <ellipse cx="896" cy="296" rx="64" ry="34" fill="#589340" />
          <circle cx="690" cy="288" r="5" fill="#FFDF6B" />
          <circle cx="758" cy="282" r="5" fill="#FF9EB5" />
          <circle cx="886" cy="285" r="5" fill="#FFFFFF" />
          <circle cx="914" cy="292" r="4.5" fill="#FFDF6B" />
        </g>

        <!-- Thảm cỏ sân sau + lối đá phối cảnh -->
        <rect x="615" y="294" width="345" height="246" fill="url(#yardGrass)" />
        <ellipse cx="678" cy="368" rx="34" ry="13" fill="#EBE2D2" opacity="0.9" />
        <ellipse cx="752" cy="398" rx="39" ry="14" fill="#EBE2D2" opacity="0.86" />
        <ellipse cx="838" cy="426" rx="44" ry="16" fill="#EBE2D2" opacity="0.82" />

        <g class="firefly">
          <circle cx="695" cy="245" r="4" fill="#FFF282" />
          <circle cx="810" cy="222" r="3.5" fill="#FFF282" />
          <circle cx="905" cy="252" r="4" fill="#FFF282" />
          <circle cx="755" cy="335" r="3" fill="#FFF282" />
        </g>

        <!-- ===== 2. PHÒNG TRONG NHÀ CÓ PHỐI CẢNH GÓC 3D (x: 0..635) ===== -->
        <!-- Tường sau -->
        <rect x="76" y="0" width="559" height="296" fill="url(#backWall)" />
        <!-- Tường hông trái nghiêng phối cảnh 3D -->
        <polygon points="0,0 76,0 76,296 0,362" fill="url(#leftWall)" />
        <line x1="76" y1="0" x2="76" y2="296" stroke="#C8A97E" stroke-width="2.5" />

        <!-- Len chân tường 3D -->
        <rect x="76" y="274" width="559" height="22" fill="#E3C79D" />
        <polygon points="0,336 76,274 76,296 0,362" fill="#D5B484" />
        <line x1="76" y1="274" x2="635" y2="274" stroke="#C59E6B" stroke-width="2" />

        <!-- Sàn gỗ 2.5D với đường vân phối cảnh sâu -->
        <polygon points="0,362 76,296 635,296 635,540 0,540" fill="url(#woodFloor)" />
        <g stroke="#9B632D" stroke-width="1.8" opacity="0.42">
          <!-- Đường ngang giãn rộng dần về phía trước tạo cảm giác 3D -->
          <line x1="56" y1="316" x2="635" y2="316" />
          <line x1="30" y1="342" x2="635" y2="342" />
          <line x1="0" y1="374" x2="635" y2="374" />
          <line x1="0" y1="414" x2="635" y2="414" />
          <line x1="0" y1="462" x2="635" y2="462" />
          <line x1="0" y1="516" x2="635" y2="516" />
          <!-- Đường ván xiên nhẹ theo phối cảnh -->
          <line x1="160" y1="296" x2="90" y2="540" opacity="0.28" />
          <line x1="310" y1="296" x2="285" y2="540" opacity="0.28" />
          <line x1="465" y1="296" x2="495" y2="540" opacity="0.28" />
          <line x1="600" y1="296" x2="635" y2="540" opacity="0.28" />
        </g>

        <!-- Khung cửa gỗ mở thông ra sân sau (có độ dày 3D) -->
        <polygon points="598,38 636,38 636,296 598,296" fill="#A97443" stroke="#7E5128" stroke-width="3" />
        <rect x="606" y="50" width="22" height="236" fill="#DDF3FF" opacity="0.35" />
        <!-- Tia nắng xiên từ cửa vào sàn ban ngày -->
        <polygon points="602,296 635,296 540,460 445,460" fill="url(#sunShaft)" class="day-only" />

        <!-- Đèn trần ấm -->
        <line x1="320" y1="0" x2="320" y2="44" stroke="#7E5128" stroke-width="3" />
        <path d="M290 66 Q320 34 350 66 Z" fill="#E8B968" stroke="#9B6B2E" stroke-width="2.5" />
        <ellipse cx="320" cy="68" rx="13" ry="6" fill="#FFF2B2" />
        <circle cx="320" cy="185" r="245" fill="url(#lampHalo)" class="night-only" />

        <!-- ===== 3. ĐỒ TRANG TRÍ ĐÃ ĐẶT (HIỆN THÀNH HÌNH 2.5D) ===== -->

        <!-- [Decor 1] Cửa sổ đêm sao (starry-window) -->
        <g id="decor-starry-window">
          <rect x="235" y="72" width="176" height="122" rx="12" fill="#8CCEF5" stroke="#8C592C" stroke-width="8" />
          <rect x="239" y="76" width="168" height="114" rx="8" fill="url(#skyNight)" class="night-only" />
          <g class="day-only">
            <circle cx="368" cy="108" r="14" fill="#FFE066" />
            <ellipse cx="288" cy="112" rx="22" ry="9" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="330" cy="144" rx="18" ry="7" fill="#FFFFFF" opacity="0.75" />
          </g>
          <g class="night-only">
            <path d="M370 94 A14 14 0 1 0 384 118 A11 11 0 1 1 370 94 Z" fill="#FFE999" />
            <circle cx="268" cy="102" r="2" fill="#FFF" />
            <circle cx="295" cy="126" r="1.6" fill="#FFF" />
            <circle cx="338" cy="96" r="2.2" fill="#FFF7C0" />
            <circle cx="310" cy="160" r="1.7" fill="#FFF" />
            <circle cx="366" cy="154" r="2" fill="#FFF7C0" />
          </g>
          <line x1="323" y1="72" x2="323" y2="194" stroke="#8C592C" stroke-width="5" />
          <line x1="235" y1="133" x2="411" y2="133" stroke="#8C592C" stroke-width="5" />
          <rect x="226" y="191" width="194" height="12" rx="5" fill="#A66D3B" />
        </g>

        <!-- [Decor 2] Thảm kem ấm (mat-cream) — thảm bầu dục giống góc ảnh tham khảo -->
        <g id="decor-mat-cream">
          <ellipse cx="348" cy="426" rx="150" ry="50" fill="#F6D1C8" stroke="#A65446" stroke-width="3.5" />
          <ellipse cx="348" cy="426" rx="139" ry="43" fill="#F9EEDF" stroke="#C58B6B" stroke-width="2" />
          <ellipse cx="348" cy="426" rx="116" ry="33" fill="none" stroke="#E2C397" stroke-width="2.2" stroke-dasharray="7 6" />
        </g>

        <!-- [Decor 3] Cây cào móng gỗ (scratch-tower) -->
        <g id="decor-scratch-tower">
          <ellipse cx="526" cy="346" rx="48" ry="15" fill="#7D4C20" opacity="0.28" />
          <rect x="486" y="326" width="80" height="17" rx="7" fill="#A86E3B" stroke="#7A4B22" stroke-width="2" />
          <rect x="516" y="218" width="20" height="110" rx="4" fill="#D9B47C" stroke="#A67C46" stroke-width="2" />
          <g stroke="#B3894F" stroke-width="2">
            <line x1="517" y1="234" x2="535" y2="238" />
            <line x1="517" y1="250" x2="535" y2="254" />
            <line x1="517" y1="266" x2="535" y2="270" />
            <line x1="517" y1="282" x2="535" y2="286" />
            <line x1="517" y1="298" x2="535" y2="302" />
          </g>
          <rect x="484" y="206" width="84" height="16" rx="8" fill="#F5E5C8" stroke="#B68A55" stroke-width="2" />
          <g id="towerPom">
            <line x1="492" y1="222" x2="492" y2="254" stroke="#9B6B3B" stroke-width="2" />
            <circle cx="492" cy="260" r="8" fill="#E88A6B" />
          </g>
        </g>

        <!-- [Decor 4] Chậu cây ô-liu (plant-olive) -->
        <g id="decor-plant-olive">
          <ellipse cx="434" cy="314" rx="24" ry="8" fill="#6B4420" opacity="0.25" />
          <path d="M415 278 L453 278 L447 314 L421 314 Z" fill="#C97148" stroke="#944B2A" stroke-width="2" />
          <rect x="411" y="270" width="46" height="10" rx="4" fill="#D98359" stroke="#944B2A" stroke-width="2" />
          <path d="M434 270 Q432 234 434 208" stroke="#6E5233" stroke-width="4" fill="none" stroke-linecap="round" />
          <ellipse cx="418" cy="240" rx="14" ry="7" transform="rotate(-25 418 240)" fill="#6D9E4A" />
          <ellipse cx="450" cy="236" rx="14" ry="7" transform="rotate(25 450 236)" fill="#7EB159" />
          <ellipse cx="421" cy="216" rx="13" ry="6.5" transform="rotate(-35 421 216)" fill="#7EB159" />
          <ellipse cx="448" cy="214" rx="13" ry="6.5" transform="rotate(30 448 214)" fill="#6D9E4A" />
          <ellipse cx="434" cy="200" rx="10" ry="6" fill="#8CC265" />
        </g>

        <!-- [Decor 5] Đệm vàng hướng dương (cushion-gold) -->
        <g id="decor-cushion-gold">
          <ellipse cx="298" cy="350" rx="44" ry="17" fill="#F2B830" stroke="#C58B16" stroke-width="2.5" />
          <ellipse cx="298" cy="346" rx="34" ry="11" fill="#FFD45E" />
          <circle cx="298" cy="346" r="5" fill="#C58B16" opacity="0.65" />
        </g>

        <!-- [Decor 6] Bát cá gỗ (bowl-fish) -->
        <g id="decor-bowl-fish">
          <ellipse cx="486" cy="466" rx="28" ry="10" fill="#7D4F22" opacity="0.28" />
          <path d="M462 450 Q486 472 510 450 L506 464 Q486 478 466 464 Z" fill="#A96E3B" stroke="#75471F" stroke-width="2" />
          <ellipse cx="486" cy="450" rx="24" ry="8" fill="#F2D7A8" stroke="#75471F" stroke-width="2" />
          <path d="M475 450 Q485 443 494 450 Q485 455 475 450 Z" fill="#7C96A8" />
          <polygon points="493,450 500,445 500,455" fill="#7C96A8" />
        </g>

        <!-- ===== 4. TỔ CHO MÈO Ở TRONG NHÀ (GÓC TRÁI CHO MÈO NGỦ BÙ CUỘN TRÒN) ===== -->
        <g id="indoor-cat-nest">
          <ellipse cx="132" cy="402" rx="88" ry="30" fill="#6E441F" opacity="0.28" />
          <!-- Mái vòm tổ mây tre đan -->
          <path d="M54 388 C54 294 210 294 210 388 Z" fill="#D59A5A" stroke="#8C5928" stroke-width="3.5" />
          <path d="M68 352 Q132 336 196 352" fill="none" stroke="#B67A3C" stroke-width="2" />
          <path d="M82 328 Q132 315 182 328" fill="none" stroke="#B67A3C" stroke-width="2" />
          <polygon points="74,318 66,288 98,305" fill="#D59A5A" stroke="#8C5928" stroke-width="3" stroke-linejoin="round" />
          <polygon points="190,318 198,288 166,305" fill="#D59A5A" stroke="#8C5928" stroke-width="3" stroke-linejoin="round" />
          <path d="M76 392 C76 328 188 328 188 392 Z" fill="#6B4425" />
          <ellipse cx="132" cy="396" rx="74" ry="22" fill="#F9E9CE" stroke="#C59860" stroke-width="2.5" />
          <ellipse cx="132" cy="394" rx="58" ry="15" fill="#F3D4CC" />
          <rect x="102" y="301" width="60" height="17" rx="6" fill="#FFF7E6" stroke="#8C5928" stroke-width="1.5" />
          <text x="132" y="313" text-anchor="middle" font-size="11" font-weight="700" fill="#6B4425">Tổ mèo</text>
        </g>

        <!-- ===== 5. CUỘN LEN TRÊN SÀN GỖ ===== -->
        <g id="yarnBall" class="yarn-interactive" role="button" aria-label="Cuộn len đồ chơi">
          <ellipse cx="226" cy="486" rx="22" ry="7" fill="#6B411B" opacity="0.28" />
          <path d="M240 480 Q270 496 296 482 Q316 472 330 484" fill="none" stroke="#D85A4A" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="226" cy="470" r="19" fill="#E36555" stroke="#A63A2E" stroke-width="2" />
          <path d="M210 464 Q226 456 242 466 M209 474 Q226 468 243 476 M217 453 Q228 470 220 488 M232 453 Q239 470 230 488" fill="none" stroke="#F8A89B" stroke-width="2" stroke-linecap="round" />
        </g>
      </svg>`;

  const WALK_ZONES = [
    { xMin: 25, xMax: 58, yMin: 64, yMax: 89 },
    { xMin: 68, xMax: 91, yMin: 65, yMax: 89 }
  ];

  let nightOverride = null; // null = tự động theo giờ (>=18h hoặc <6h)
  let currentRoot = null;
  let currentPlacedDecor = new Set();
  const actorMap = new Map();
  let yarnOffsetPx = 0;
  let yarnAngle = 0;
  let lastAutoInteractAt = 0;

  function isNightNow() {
    if (nightOverride !== null) return nightOverride;
    const h = new Date().getHours();
    return h >= 18 || h < 6;
  }

  function depthScaleForY(yPct) {
    const t = Math.max(0, Math.min(1, (yPct - 62) / 28));
    return (0.85 + t * 0.25).toFixed(3);
  }

  function pickRandomSpot() {
    const zone = Math.random() < 0.62 ? WALK_ZONES[0] : WALK_ZONES[1];
    return {
      x: Math.round((zone.xMin + Math.random() * (zone.xMax - zone.xMin)) * 10) / 10,
      y: Math.round((zone.yMin + Math.random() * (zone.yMax - zone.yMin)) * 10) / 10
    };
  }

  function setCatPose(el, pose) {
    el.classList.remove("pose-sit", "pose-walk", "pose-sleep");
    el.classList.add("pose-" + pose);
  }

  function clearCatAction(el) {
    el.classList.remove("act-knead", "act-eat", "act-scratch", "act-bat", "act-nudge");
    el.querySelectorAll(".temp-zzz").forEach((n) => n.remove());
  }

  function spawnEmojiBurst(el, emojis, opts) {
    const o = opts || {};
    emojis.forEach((h, idx) => {
      const span = document.createElement("span");
      span.className = "fx-particle";
      span.style.left = o.left || "50%";
      span.style.top = o.top || "4px";
      span.style.fontSize = o.size || "15px";
      span.textContent = h;
      span.style.setProperty("--dx", ((idx - (emojis.length - 1) / 2) * 18) + "px");
      span.style.setProperty("--dy", o.dy || "-36px");
      span.style.setProperty("--rot", o.rot || "0deg");
      span.style.animationDelay = (idx * 0.11) + "s";
      el.appendChild(span);
      setTimeout(() => span.remove(), 1100);
    });
  }

  function spawnHearts(el) {
    ["❤️", "💛", "💗"].forEach((h, idx) => {
      const span = document.createElement("span");
      span.className = "heart-pop";
      span.textContent = h;
      span.style.setProperty("--dx", ((idx - 1) * 18) + "px");
      span.style.animationDelay = (idx * 0.08) + "s";
      el.appendChild(span);
      setTimeout(() => span.remove(), 1150);
    });
  }

  function showSpeech(catId, text) {
    const info = actorMap.get(catId);
    if (!info || !info.el.isConnected) return;
    const old = info.el.querySelector(".cat-speech");
    if (old) old.remove();
    if (info.speechTimer) clearTimeout(info.speechTimer);

    const bubble = document.createElement("div");
    bubble.className = "cat-speech";
    bubble.textContent = text;
    info.el.appendChild(bubble);
    info.speechTimer = setTimeout(() => bubble.remove(), 3600);
  }

  function triggerDecorAnim(svgId, cls, ms) {
    if (!currentRoot) return;
    const g = currentRoot.querySelector("#" + svgId);
    if (!g) return;
    g.classList.remove(cls);
    void g.offsetWidth;
    g.classList.add(cls);
    if ((ms || 1400) > 0) setTimeout(() => g.classList.remove(cls), ms || 1400);
  }

  function rollYarnBall(dir) {
    if (!currentRoot) return;
    const yEl = currentRoot.querySelector("#yarnBall");
    if (!yEl) return;
    const step = dir != null ? dir * 42 : (yarnOffsetPx >= 40 ? -42 : 42);
    yarnOffsetPx = Math.max(-24, Math.min(84, yarnOffsetPx + step));
    yarnAngle += step * 4.5;
    yEl.style.transform = "translateX(" + yarnOffsetPx + "px) rotate(" + yarnAngle + "deg)";
  }

  function scheduleReaction(catId, info, delayMs, text) {
    if (info.reactTimer) clearTimeout(info.reactTimer);
    info.reactTimer = setTimeout(() => {
      if (!actorMap.has(catId)) return;
      showSpeech(catId, text);
    }, delayMs);
  }

  const OBJECT_INTERACTIONS = [
    {
      id: "mat-cream",
      requireDecor: "mat-cream",
      x: 36,
      y: 80,
      onArrive: (catId, info) => {
        if (Math.random() < 0.55) {
          setCatPose(info.el, "sit");
          info.el.classList.add("act-knead");
          triggerDecorAnim("decor-mat-cream", "rug-ripple", 2200);
          spawnEmojiBurst(info.el, ["🐾", "✨"], { top: "65%", dy: "-22px", size: "14px" });
          scheduleReaction(catId, info, 1500, "Nhào bột trên thảm êm tay quá, sen thử không?");
        } else {
          setCatPose(info.el, "sleep");
          triggerDecorAnim("decor-mat-cream", "rug-ripple", 1200);
          scheduleReaction(catId, info, 1300, "Thảm kem ấm áp, nằm phơi bụng xíu nha~");
        }
      }
    },
    {
      id: "cushion-gold",
      requireDecor: "cushion-gold",
      x: 31,
      y: 65,
      onArrive: (catId, info) => {
        setCatPose(info.el, "sleep");
        triggerDecorAnim("decor-cushion-gold", "cushion-squish", 3200);
        const z = document.createElement("span");
        z.className = "zzz-bubble temp-zzz";
        z.textContent = "💤";
        info.el.appendChild(z);
        scheduleReaction(catId, info, 1400, "Đệm hướng dương lún êm ru... meo chợp mắt tí đây ☀️");
      }
    },
    {
      id: "bowl-fish",
      requireDecor: "bowl-fish",
      x: 47,
      y: 86,
      onArrive: (catId, info) => {
        setCatPose(info.el, "sit");
        info.el.classList.add("act-eat");
        triggerDecorAnim("decor-bowl-fish", "bowl-wiggle", 1800);
        spawnEmojiBurst(info.el, ["🐟", "✨"], { top: "62%", dy: "-24px", size: "14px" });
        scheduleReaction(catId, info, 1600, "Ngon quá sen ơi! Chấm bát cá gỗ 10 điểm giòn rụm!");
      }
    },
    {
      id: "scratch-tower",
      requireDecor: "scratch-tower",
      x: 54.5,
      y: 64,
      onArrive: (catId, info) => {
        if (Math.random() < 0.5) {
          setCatPose(info.el, "sit");
          info.el.classList.add("act-scratch");
          triggerDecorAnim("decor-scratch-tower", "tower-shake", 1500);
          triggerDecorAnim("towerPom", "pom-swing", 2500);
          spawnEmojiBurst(info.el, ["///", "⚡"], { top: "35%", dy: "-20px", size: "14px" });
          scheduleReaction(catId, info, 1500, "Mài móng xong rồi, yên tâm meo không cào ghế đâu!");
        } else {
          info.el.classList.add("is-jumping");
          setTimeout(() => info.el.classList.remove("is-jumping"), 550);
          setCatPose(info.el, "sit");
          info.y = 39.5;
          info.el.style.top = "39.5%";
          info.el.style.setProperty("--depth", "0.86");
          info.el.style.zIndex = "24";
          triggerDecorAnim("towerPom", "pom-swing", 2200);
          scheduleReaction(catId, info, 1100, "Đứng trên nóc cây cào móng thấy cả bếp nhỏ xíu luôn!");
        }
      }
    },
    {
      id: "plant-olive",
      requireDecor: "plant-olive",
      x: 45,
      y: 61,
      onArrive: (catId, info) => {
        setCatPose(info.el, "sit");
        info.el.classList.add("act-nudge");
        triggerDecorAnim("decor-plant-olive", "plant-sway", 2200);
        spawnEmojiBurst(info.el, ["🍃", "🍃"], { top: "12%", dy: "26px", rot: "45deg", size: "14px" });
        scheduleReaction(catId, info, 1500, "Lá ô-liu thơm mát ghê... ủa rụng mất 2 lá rồi!");
      }
    },
    {
      id: "starry-window",
      requireDecor: "starry-window",
      x: 33.8,
      y: 37.5,
      onArrive: (catId, info) => {
        info.el.classList.add("is-jumping");
        setTimeout(() => info.el.classList.remove("is-jumping"), 550);
        setCatPose(info.el, "sit");
        info.el.style.setProperty("--depth", "0.82");
        info.el.style.zIndex = "18";
        scheduleReaction(
          catId,
          info,
          1100,
          isNightNow() ? "Đếm được 12 ngôi sao ngoài cửa sổ rồi nè ✨" : "Ngoài cửa sổ có đám mây giống hệt con cá!"
        );
      }
    },
    {
      id: "yarnBall",
      requireDecor: null,
      x: 24,
      y: 88,
      onArrive: (catId, info) => {
        setCatPose(info.el, "sit");
        info.el.classList.add("act-bat");
        setTimeout(() => rollYarnBall(1), 160);
        setTimeout(() => {
          if (actorMap.has(catId)) rollYarnBall(-1);
        }, 950);
        scheduleReaction(catId, info, 1450, "Vờn cuộn len mệt phờ nhưng vui hết sảy!");
      }
    }
  ];

  function getAvailableInteractions() {
    return OBJECT_INTERACTIONS.filter((o) => !o.requireDecor || currentPlacedDecor.has(o.requireDecor));
  }

  function moveCatToTarget(catId, target) {
    const info = actorMap.get(catId);
    if (!info || info.isSleeping || !info.el.isConnected) return;

    if (info.reactTimer) { clearTimeout(info.reactTimer); info.reactTimer = null; }
    clearCatAction(info.el);
    if (target.x > info.x) info.el.classList.add("face-right");
    else info.el.classList.remove("face-right");
    setCatPose(info.el, "walk");

    info.x = target.x;
    info.y = target.y;
    info.el.style.left = target.x + "%";
    info.el.style.top = target.y + "%";
    info.el.style.setProperty("--depth", depthScaleForY(target.y));
    info.el.style.zIndex = String(15 + Math.round(target.y / 4));

    if (info.stopTimer) clearTimeout(info.stopTimer);
    info.stopTimer = setTimeout(() => {
      if (!actorMap.has(catId) || info.isSleeping || !info.el.isConnected) return;
      info.el.classList.remove("face-right");
      if (typeof target.onArrive === "function") {
        target.onArrive(catId, info);
      } else {
        setCatPose(info.el, "sit");
      }
    }, 2900);
  }

  function moveCatOnce(catId, forceInteract) {
    const info = actorMap.get(catId);
    if (!info || info.isSleeping) return;
    const objs = getAvailableInteractions();
    const now = Date.now();
    // 45% tỉ lệ tự tương tác đồ vật, cách nhau tối thiểu 15s toàn phòng để giữ nhịp êm dịu
    const canAutoInteract = forceInteract || (now - lastAutoInteractAt >= 15000 && Math.random() < 0.45);
    if (objs.length && canAutoInteract) {
      lastAutoInteractAt = now;
      const picked = objs[Math.floor(Math.random() * objs.length)];
      const jitterX = picked.id === "mat-cream" ? (Math.random() * 10 - 5) : 0;
      moveCatToTarget(catId, Object.assign({}, picked, { x: Math.round((picked.x + jitterX) * 10) / 10 }));
    } else {
      moveCatToTarget(catId, pickRandomSpot());
    }
  }

  function callCatToObject(objId) {
    const target = OBJECT_INTERACTIONS.find((o) => o.id === objId);
    if (!target) return;
    if (target.requireDecor && !currentPlacedDecor.has(target.requireDecor)) return;
    const freeCats = Array.from(actorMap.entries()).filter(([, info]) => !info.isSleeping);
    if (!freeCats.length) return;
    freeCats.sort((a, b) => Math.hypot(a[1].x - target.x, a[1].y - target.y) - Math.hypot(b[1].x - target.x, b[1].y - target.y));
    moveCatToTarget(freeCats[0][0], target);
  }

  function scheduleNextWalk(catId) {
    const info = actorMap.get(catId);
    if (!info || info.isSleeping) return;
    const delay = 9000 + Math.random() * 11000;
    info.walkTimer = setTimeout(() => {
      if (!actorMap.has(catId)) return;
      moveCatOnce(catId, false);
      scheduleNextWalk(catId);
    }, delay);
  }

  function destroy() {
    actorMap.forEach((info) => {
      if (info.walkTimer) clearTimeout(info.walkTimer);
      if (info.stopTimer) clearTimeout(info.stopTimer);
      if (info.speechTimer) clearTimeout(info.speechTimer);
      if (info.reactTimer) clearTimeout(info.reactTimer);
    });
    actorMap.clear();
    currentRoot = null;
  }

  function syncNightUI(root) {
    const night = isNightNow();
    root.classList.toggle("is-night", night);
    const badge = root.querySelector("[data-room-time-badge]");
    const btn = root.querySelector("[data-room-toggle-night]");
    if (badge) badge.textContent = night ? "🌙 Sau 18h · Ấm áp" : "☀️ Ban ngày · Sân sau";
    if (btn) btn.textContent = night ? "☀️ Ban ngày" : "🌙 Sau 18h";
  }

  function mount(containerEl, opts) {
    destroy();
    if (!containerEl) return;
    const options = opts || {};
    const roomCatIds = Array.isArray(options.roomCatIds) ? options.roomCatIds : [];
    currentPlacedDecor = new Set(Array.isArray(options.placedDecor) ? options.placedDecor : ["mat-cream"]);
    yarnOffsetPx = 0;
    yarnAngle = 0;

    containerEl.className = "bep2-cat-room-25d";
    containerEl.innerHTML = `
      ${ROOM_BG_SVG}
      <div class="scene-cats-layer" data-cats-layer></div>
      <div class="scene-night-tint"></div>
      <div class="scene-top-bar">
        <span class="scene-pill" data-room-time-badge>☀️ Ban ngày · Sân sau</span>
        <div class="scene-controls">
          ${roomCatIds.length ? '<button type="button" class="scene-ctrl-btn" data-room-walk-now>🐾 Đi dạo</button>' : ""}
          <button type="button" class="scene-ctrl-btn" data-room-toggle-night>🌙 Sau 18h</button>
        </div>
      </div>
      ${roomCatIds.length ? "" : '<div class="scene-empty-hint">Chưa có mèo nào trong phòng. Hãy Chốt ngày hoặc làm Nhiệm vụ hằng ngày để đón mèo, rồi bấm vào chú mèo ở bộ sưu tập để mời vào phòng!</div>'}
    `;

    currentRoot = containerEl;
    syncNightUI(containerEl);

    // Hiển thị các đồ trang trí đã đặt
    DECOR_IDS.forEach((id) => {
      const g = containerEl.querySelector("#decor-" + id);
      if (g) g.style.display = currentPlacedDecor.has(id) ? "inline" : "none";
    });

    // Chạm trực tiếp vào thảm & đồ vật để gọi mèo chạy tới tương tác vật lý
    [
      ["decor-mat-cream", "mat-cream"],
      ["decor-cushion-gold", "cushion-gold"],
      ["decor-bowl-fish", "bowl-fish"],
      ["decor-scratch-tower", "scratch-tower"],
      ["decor-plant-olive", "plant-olive"],
      ["decor-starry-window", "starry-window"],
      ["yarnBall", "yarnBall"]
    ].forEach(([svgId, objId]) => {
      const el = containerEl.querySelector("#" + svgId);
      if (!el) return;
      el.classList.add("decor-clickable");
      el.addEventListener("click", () => {
        if (svgId === "yarnBall") rollYarnBall();
        callCatToObject(objId);
      });
    });

    const toggleNightBtn = containerEl.querySelector("[data-room-toggle-night]");
    if (toggleNightBtn) {
      toggleNightBtn.addEventListener("click", () => {
        nightOverride = !isNightNow();
        syncNightUI(containerEl);
      });
    }
    const walkNowBtn = containerEl.querySelector("[data-room-walk-now]");
    if (walkNowBtn) {
      walkNowBtn.addEventListener("click", () => {
        actorMap.forEach((_, id) => moveCatOnce(id, false));
      });
    }

    // Dựng các chú mèo trong phòng
    const layer = containerEl.querySelector("[data-cats-layer]");
    const initialSpots = [
      { x: 35, y: 80 },
      { x: 50, y: 72 },
      { x: 76, y: 76 },
      { x: 86, y: 85 },
      { x: 28, y: 86 },
      { x: 45, y: 87 }
    ];
    let spotIdx = 0;

    roomCatIds.forEach((rawId) => {
      const id = Number(rawId);
      const catObj = CATS_DATA.find((c) => c.id === id);
      if (!catObj) return;
      const isSleepyCat = id === 5; // Mèo Ngủ Bù cuộn tròn trong tổ mèo và bay 💤
      const pos = isSleepyCat
        ? { x: 13.8, y: 72.5 }
        : initialSpots[spotIdx++ % initialSpots.length];

      const el = document.createElement("div");
      el.className = "cat-actor " + (isSleepyCat ? "pose-sleep" : "pose-sit");
      el.style.left = pos.x + "%";
      el.style.top = pos.y + "%";
      el.style.setProperty("--depth", isSleepyCat ? "0.96" : depthScaleForY(pos.y));
      el.style.zIndex = isSleepyCat ? "22" : String(15 + Math.round(pos.y / 4));
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.setAttribute("aria-label", catObj.name);

      const zzzHtml = isSleepyCat
        ? '<span class="zzz-bubble">💤</span><span class="zzz-bubble d2">💤</span><span class="zzz-bubble d3">💤</span>'
        : "";

      el.innerHTML =
        zzzHtml +
        '<div class="cat-shadow"></div>' +
        '<div class="cat-jump-wrap">' +
          '<div class="cat-walk-bob">' +
            '<div class="cat-breathe">' +
              '<div class="cat-flip">' +
                '<div class="pose-layer sit">' + buildSitSvg(catObj) + "</div>" +
                '<div class="pose-layer walk">' + buildWalkSvg(catObj) + "</div>" +
                '<div class="pose-layer sleep">' + buildSleepSvg(catObj) + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<span class="cat-name-tag">' + catObj.shortName + "</span>";

      const handleTap = () => {
        el.classList.remove("is-jumping");
        void el.offsetWidth;
        el.classList.add("is-jumping");
        setTimeout(() => el.classList.remove("is-jumping"), 600);
        spawnHearts(el);
        const info = actorMap.get(id);
        const pool = isNightNow() && id !== 5
          ? catObj.quotes.concat([NIGHT_QUOTES[id % NIGHT_QUOTES.length]])
          : catObj.quotes;
        const prevIdx = info ? info.lastQuoteIdx : -1;
        const nextIdx = (prevIdx + 1) % pool.length;
        if (info) info.lastQuoteIdx = nextIdx;
        showSpeech(id, pool[nextIdx]);
      };

      el.addEventListener("click", handleTap);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleTap();
        }
      });

      layer.appendChild(el);
      actorMap.set(id, {
        el,
        x: pos.x,
        y: pos.y,
        isSleeping: isSleepyCat,
        lastQuoteIdx: -1,
        walkTimer: null,
        stopTimer: null,
        speechTimer: null,
        reactTimer: null
      });
      if (!isSleepyCat) scheduleNextWalk(id);
    });
  }

  function getCatSitSvg(catId) {
    const catObj = CATS_DATA.find((c) => c.id === Number(catId));
    return catObj ? buildSitSvg(catObj) : "";
  }

  window.Bep2CatRoom = {
    mount,
    destroy,
    getCatSitSvg
  };
})();
