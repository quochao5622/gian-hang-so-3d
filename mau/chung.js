// Dữ liệu và hộp chi tiết cho sảnh trưng bày.
// product: tóm tắt từ chính backdrop của doanh nghiệp.
// Gian 1-18 là doanh nghiệp thật. Gian 19-20 còn trống (empty): không có catalogue, tham quan tự động bỏ qua.
// Khi có doanh nghiệp: thay tên, bỏ empty, thêm mục vào CATALOGUES, thay ảnh gian-nn.webp và logo/nn.webp.
// Muốn hiện nhiều hơn 10 gian thì khai báo <html data-so-gian="20">.
// Logo của gian n: trung-bay-3d/logo/nn.webp, backdrop: trung-bay-3d/gian-nn.webp.
const count = Number(document.documentElement.dataset.soGian ?? 10);
export const BOOTHS = [
  { name: 'Công ty TNHH Sản xuất Dịch vụ Thương mại Tiến Thịnh', product: 'Dây đồng, dây nhôm tráng men' },
  { name: 'Công ty Cổ phần Tập đoàn Công nghệ IDEA', product: 'Thiết kế máy, tự động hóa, gia công CNC' },
  { name: 'Công ty Cổ phần Công nghiệp Cao su Miền Nam (CASUMINA)', product: 'Lốp xe' },
  { name: 'Công ty TNHH CNS AMURA PRECISION', product: 'Khuôn mẫu và ép nhựa' },
  { name: 'Công ty TNHH Hồng Ký', product: 'Máy hàn, máy khoan, động cơ điện' },
  { name: 'Công ty TNHH Sản xuất Thương mại & Dịch vụ Đại Tam Long', product: 'Dây chuyền sơn tĩnh điện' },
  { name: 'Công ty TNHH MTV Cao su Thống Nhất (RUTHIMEX)', product: 'Sản phẩm cao su kỹ thuật' },
  { name: 'Công ty TNHH Chế tác Mica DPP', product: 'Sản phẩm mica' },
  { name: 'Công ty CP Thương mại Xuất nhập khẩu Trường An', product: 'Thanh chống, kẹp treo ống, ty ren' },
  { name: 'Công ty Cổ phần Sản xuất Thương mại VIETLABEL', product: 'In tem nhãn' },
  { name: 'Công ty Cổ phần Cát Vạn Lợi', product: 'Ống thép luồn dây điện, vật tư cơ điện (M&E)' },
  { name: 'Công ty CP Sản xuất Xây dựng và Thương mại Đại Dũng', product: 'Kết cấu thép và cơ khí kỹ thuật cao' },
  { name: 'Công ty CP Thương mại Cơ khí Tân Thanh', product: 'Container, sơmi rơmoóc, logistics' },
  { name: 'Công ty Cổ phần Bóng đèn Điện Quang', product: 'Chiếu sáng, thiết bị điện, sản phẩm thông minh' },
  { name: 'Công ty CP Dây Cáp Điện DAPHACO', product: 'Dây và cáp điện thương hiệu DAPHACO, LION' },
  { name: 'Công ty CP Thang máy Thiên Nam', product: 'Thang máy tải khách, gia đình, tải hàng' },
  { name: 'Công ty CP Sản xuất Nhựa Duy Tân', product: 'Nhựa gia dụng, công nghiệp và bao bì' },
  { name: 'Công ty TNHH MTV Công nghiệp – In – Bao bì LIKSIN', product: 'In ấn và bao bì' },
  { name: 'Sẵn sàng đón doanh nghiệp', product: 'Vị trí trưng bày dành cho doanh nghiệp công nghiệp Thành phố Hồ Chí Minh', empty: true },
  { name: 'Sẵn sàng đón doanh nghiệp', product: 'Vị trí trưng bày dành cho doanh nghiệp công nghiệp Thành phố Hồ Chí Minh', empty: true },
].slice(0, count);
// Catalogue đặt trên quầy, xếp cùng thứ tự với BOOTHS. Không có thông tin thì bỏ trống, đừng tự thêm.
// Gian 1, 3, 5, 6: chép từ trang giới thiệu của doanh nghiệp. Các gian còn lại: chép (và dịch) từ backdrop.
// coverY: phần ảnh đầu tiên lấy làm bìa, 0 là mép trên, 1 là mép dưới.
export const CATALOGUES = [
  {
    name: 'Công ty TNHH Tiến Thịnh',
    slogan: 'Nền tảng của chất lượng',
    about: 'Công ty TNHH Tiến Thịnh có 35 năm kinh nghiệm sản xuất dây đồng / nhôm tráng men (Enameled Wire). Chúng tôi là một trong những doanh nghiệp hàng đầu Đông Nam Á trong lĩnh vực này, tham gia chuỗi cung ứng toàn cầu và hợp tác cùng các tập đoàn như Samsung, Toyota, Toshiba...',
    heading: 'Đặc tính sản phẩm',
    points: [
      'Dây đồng / nhôm tráng men các loại; đường kính đa dạng từ 0,05 mm – 4,00 mm; chỉ số chịu nhiệt 130°C – 240°C.',
      'Đạt tiêu chuẩn quốc tế (UL, JIS C, NEMA, IEC, GB) hoặc thiết kế theo yêu cầu khách hàng.',
      'Hệ thống quản lý chất lượng: ISO 9001:2015 & IATF 16949. Hệ thống quản lý môi trường: ISO 14001:2015 & chứng nhận RoHS, REACH.',
      'Dây Litz ứng dụng cho ghế sưởi, ô tô điện, sạc không dây trên ô tô, ăng-ten, cảm biến, bộ thu phát, biến tần, cáp điều khiển, bếp từ, nồi cơm điện và máy quang phổ y tế.',
      'Dây từ (Magnet wire) dùng trong động cơ, máy biến áp, thiết bị điện tử và viễn thông.',
    ],
    address: '743 Tỉnh lộ 15, Xã Tân Thạnh Đông, Huyện Củ Chi, TP.HCM, Việt Nam',
    email: 'info@tienthinhwire.com.vn',
    web: 'www.tienthinhwire.com.vn/en/',
    photos: ['01'], coverY: 1,
  },
  {
    name: 'Công ty Cổ phần Tập đoàn Công nghệ IDEA',
    slogan: 'Every great machine starts with an idea.',
    about: 'IDEA Group hoạt động từ năm 2010, với hơn 15 năm kinh nghiệm, hơn 250 khách hàng, hơn 1.200 dự án và hơn 260 kỹ sư.',
    heading: 'Lĩnh vực hoạt động',
    points: [
      'Thiết kế máy: 3D CAD và kỹ thuật.',
      'Giải pháp tự động hóa: dây chuyền trọn gói (turnkey) và robot.',
      'Gia công CNC: sản xuất OEM và ODM.',
    ],
    photos: ['02'],
  },
  {
    name: 'Công ty CP Công nghiệp Cao su Miền Nam (CASUMINA)',
    slogan: 'Bạn đường tin cậy',
    about: 'Công ty Cổ phần Công nghiệp Cao su Miền Nam – CASUMINA – được thành lập ngay từ những năm đầu sau ngày giải phóng đất nước (19/04/1976), là nhà sản xuất săm lốp hàng đầu tại Việt Nam và dẫn đầu ngành công nghiệp cao su. Với đội ngũ lãnh đạo tâm huyết, ngày càng trẻ hóa cùng đội ngũ nhân viên sáng tạo, trình độ chuyên môn vững vàng, CASUMINA xác định tầm nhìn rõ ràng: "Trở thành nhà sản xuất lốp xe hàng đầu Đông Nam Á".',
    heading: 'Sản phẩm và lĩnh vực kinh doanh',
    points: [
      'Sản xuất và kinh doanh sản phẩm cao su công nghiệp, sản phẩm cao su thương mại.',
      'Kinh doanh, xuất nhập khẩu nguyên vật liệu, hóa chất, thiết bị ngành công nghiệp cao su.',
      'Kinh doanh dịch vụ thương mại.',
      'Kinh doanh bất động sản và các ngành nghề khác theo quy định của pháp luật.',
    ],
    address: 'Trụ sở chính: 180 Nguyễn Thị Minh Khai, Phường 6, Quận 3, TP.HCM, Việt Nam. Văn phòng: 146 Nguyễn Biểu, Phường 2, Quận 5, TP.HCM, Việt Nam.',
    phone: '(+84) 28 38 362 369, (+84) 28 38 362 373',
    email: 'casumina@casumina.com.vn',
    web: 'www.casumina.com/',
    photos: ['03'], coverY: 1,
  },
  {
    name: 'Công ty TNHH CNS AMURA PRECISION',
    slogan: 'Mold & Injection',
    about: 'Khuôn mẫu và dịch vụ ép nhựa, sản xuất linh kiện nhựa cho ô tô và điện tử.',
    heading: 'Sản phẩm và năng lực',
    points: [
      'Khuôn ép nhựa.',
      'Khuôn dập.',
      'Khuôn đúc áp lực.',
      'Dịch vụ ép nhựa.',
      'Độ chính xác gia công ±0,003 mm; năng lực sản xuất 24/7.',
      'Quản lý chất lượng ISO 9001:2015; chứng nhận an toàn UL.',
    ],
    photos: ['04b', '04'],
  },
  {
    name: 'Công ty TNHH Hồng Ký',
    slogan: 'Thương hiệu cơ khí & máy hàn hàng đầu Việt Nam',
    about: 'Cơ khí Hồng Ký là nhà sản xuất chuyên nghiệp lớn nhất tại Việt Nam về biến áp hàn, máy hàn điện tử TIG/MIG/INVERTER, máy cắt Plasma, động cơ điện, máy khoan, máy chế biến gỗ, máy ngành thép và vật liệu mài. Với hơn 35 năm kinh nghiệm sản xuất và phân phối toàn quốc, chúng tôi đã đầu tư công nghệ máy gia công cơ khí CNC độ chính xác cao nhằm cải thiện rõ rệt chất lượng sản phẩm. Hồng Ký tự hào là đơn vị đầu tiên và duy nhất tại Việt Nam thiết kế và chế tạo thành công máy hàn điện tử Inverter, máy hàn TIG, MIG và máy cắt Plasma.',
    heading: 'Danh mục sản phẩm',
    points: [
      'Máy hàn – máy công cụ (MMA, TIG, MIG, PLASMA, khoan bàn, máy cắt sắt...).',
      'Máy chế biến gỗ (máy chà nhám, máy ghép gỗ, máy phay, máy khoan...).',
      'Máy ngành thép (máy xẻ băng, máy xả tấm, máy cán ống...).',
      'Động cơ điện (Motor Hồng Ký).',
      'Vật liệu mài (nhám chổi, cước trắng, vòng nhám...).',
    ],
    address: 'Số 38 Đường Tây Lân, Phường Bình Trị Đông A, Quận Bình Tân, TP.HCM, Việt Nam',
    phone: '(+84) 28 73036536, (+84) 909 073 505',
    email: 'export@hongky.vn',
    web: 'www.en.hongky.com',
    photos: ['05'], coverY: 0.12,
  },
  {
    name: 'Công ty TNHH Sản xuất Thương mại & Dịch vụ Đại Tam Long',
    slogan: 'GOLD LINE',
    about: 'Đại Tam Long là đơn vị hàng đầu chuyên tư vấn, thiết kế, chế tạo, cung cấp và lắp đặt hệ thống thiết bị dây chuyền sơn tĩnh điện tại Việt Nam với phương châm "Sự hài lòng của khách hàng là thành công của chúng tôi". Thương hiệu GOLD LINE đã trở thành đối tác tin cậy của các nhà đầu tư trong và ngoài nước. Quy trình sản xuất đạt chuẩn quốc tế, áp dụng ISO 9001:2015 và ISO 14001:2015.',
    heading: 'Sản phẩm và dịch vụ',
    points: [
      'Tư vấn, thiết kế, chế tạo và lắp đặt dây chuyền sơn tĩnh điện bột và nước theo công nghệ Mỹ và châu Âu.',
      'Cung cấp thiết bị, vật tư ngành sơn tĩnh điện và hóa chất xử lý bề mặt kim loại trước khi sơn.',
      'Gia công cơ khí, gia công sơn tĩnh điện.',
      'Nhà phân phối độc quyền thiết bị sơn tĩnh điện của Nordson (Mỹ), Total (Hàn Quốc).',
      'Lắp đặt hệ thống nước tinh khiết sinh hoạt và công nghiệp, hệ thống xử lý nước thải công nghiệp.',
    ],
    address: 'OXI, Cục Kỹ Thuật QK7, HL60B, Ấp Thống Nhất 1, Xã Tân Thới Nhì, Huyện Hóc Môn, TP.HCM, Việt Nam',
    phone: '(028) 3713 3234',
    email: 'info@daitamlong.com',
    web: 'www.daitamlong.com/en',
    photos: ['06'], coverY: 0,
  },
  {
    name: 'Công ty TNHH MTV Cao su Thống Nhất (RUTHIMEX)',
    about: 'Các sản phẩm của RUTHIMEX đang dẫn đầu thị trường về chất lượng.',
    heading: 'Các nhóm sản phẩm tiêu biểu',
    points: [
      'Cấp thoát nước, khai thác khoáng sản, xây dựng.',
      'Ô tô, y tế, thực phẩm và nước uống.',
      'Joint cao su trong điện gia dụng, cao su giảm chấn.',
      'Silicone cách điện, mousse xốp EVA, nhựa kỹ thuật.',
      'Ứng dụng: ô tô và xe máy, điện và điện tử, xây dựng và khai thác khoáng sản, ngành cấp thoát nước, silicone profiles, máy móc thiết bị.',
    ],
    photos: ['07', '07b', '07c'], coverY: 0.45,
  },
  {
    name: 'Công ty TNHH Chế tác Mica DPP',
    slogan: 'An tâm hợp tác, hài lòng chất lượng',
    about: 'DPP Acrylic Solution, từ năm 1990. Chứng nhận quốc tế: SMETA (Sedex) và ISO 9001:2015.',
    heading: 'Tiêu chuẩn chất lượng',
    points: [
      'Dán: không cần thanh tam giác, không rò rỉ, liên kết chắc chắn, không bong bóng, trong suốt.',
      'Làm bóng: kích thước chính xác, lấp lánh như pha lê, chi tiết tinh xảo.',
      'Gia nhiệt: kích thước chính xác, độ trong suốt cao, cấu trúc vững chắc, không bong bóng, không khúc xạ.',
      'Gia công chi tiết: kích thước chính xác, liên kết chắc chắn, chi tiết tinh xảo, trong suốt.',
    ],
    address: 'Showroom: Số 14-16, đường số 12, KDC T30, Bình Hưng, Bình Chánh, TP.HCM. Nhà máy: Lô EB 30, Đường số 19, KCN giai đoạn 2 Hiệp Phước, Xã Hiệp Phước, Huyện Nhà Bè, TP.HCM.',
    phone: '0934 793 030',
    email: 'salesadmin@dppacrylic.com',
    web: 'dppacrylic.com',
    photos: ['08'], coverY: 0.5,
  },
  {
    name: 'Công ty CP Thương mại Xuất nhập khẩu Trường An',
    slogan: 'TAG TANIMEXCO',
    heading: 'Sản phẩm chính',
    points: [
      'Thanh chống đa năng (strut channel).',
      'Kẹp treo ống (pipe hanger).',
      'Ty ren (threaded rod).',
      'Bu lông chữ U (U-bolt).',
      'Kẹp treo clevis.',
      'Năng lực sản xuất: đột dập, cắt laser CNC, chấn gấp, mạ kẽm, hàn.',
    ],
    photos: ['09', '09b'],
  },
  {
    name: 'Công ty Cổ phần Sản xuất Thương mại VIETLABEL',
    slogan: 'Label solution for you',
    heading: 'Sản phẩm',
    points: ['Giải pháp in tem nhãn.'],
    photos: ['10', '10b'],
  },
  {
    name: 'Công ty Cổ phần Cát Vạn Lợi',
    about: 'Công ty Cổ phần Cát Vạn Lợi (CAT VAN LOI JSC) được thành lập vào năm 2007 để sản xuất ống thép luồn dây điện, ống ruột gà lõi thép & phụ kiện và vật tư cơ điện (M&E) cho các tòa nhà và nhà máy công nghiệp. Nhà máy có diện tích 15.000 m² với công suất hơn 8.000 tấn/năm và đạt chứng nhận Hệ thống Quản lý Chất lượng ISO 9001:2015.',
    heading: 'Sản phẩm và năng lực',
    points: [
      'Ống thép luồn dây điện.',
      'Ống ruột gà lõi thép và phụ kiện.',
      'Vật tư cơ điện (M&E) trọn gói cho các nhà thầu điện.',
      'Theo các tiêu chuẩn quốc tế ANSI, UL, JIS, BS, IEC và TCVN.',
      'CVL® được hơn 1.000 nhà máy công nghiệp và tòa nhà chấp thuận trong suốt hơn 15 năm qua.',
    ],
    address: 'Trụ sở chính: Số 47, Đường số 12, Khu dân cư Cityland Park Hills, Phường 10, Quận Gò Vấp, TP.HCM, Việt Nam. Nhà máy: Lô F1.2, Đường số 8, KCN Cơ khí Ô tô TP.HCM, Xã Hòa Phú, Huyện Củ Chi, TP.HCM, Việt Nam.',
    phone: '(84.28) 2253 3939',
    email: 'baogia@catvanloi.com',
    web: 'www.catvanloi.com/en.html',
    photos: ['11', '11b'],
  },
  {
    name: 'Công ty CP Sản xuất Xây dựng và Thương mại Đại Dũng',
    about: 'Tập đoàn Đại Dũng là đối tác xây dựng công nghiệp tiên phong và giàu giá trị trong lĩnh vực chế tạo kết cấu thép và giải pháp cơ khí tại Việt Nam, phục vụ mọi phân khúc xây dựng trọng điểm ở cả thị trường trong nước và quốc tế, với 30 năm kinh nghiệm và hơn 2.500 dự án tại hơn 50 quốc gia.',
    heading: 'Sản phẩm và năng lực',
    points: [
      'Tư vấn, thiết kế, sản xuất và lắp dựng kết cấu thép và cơ khí kỹ thuật cao, hạng nặng.',
      '6 cụm nhà máy trên tổng diện tích 100 ha, công suất sản xuất đạt 300.000 tấn/năm.',
      'Hạng mục tiêu biểu: giàn khoan dầu khí, cơ sở công nghiệp, sân vận động, sân bay, cầu, cột truyền tải điện.',
      'Có một nhà máy đạt chứng nhận LEED Gold v4.',
    ],
    address: '121–123 Đường Bạch Đằng, Phường 2, Quận Tân Bình, TP.HCM, Việt Nam',
    phone: '+84 28 38681689',
    email: 'marketing@daidung.vn',
    web: 'www.daidung.com/en/home-english/',
    photos: ['12', '12b'],
  },
  {
    name: 'Công ty CP Thương mại Cơ khí Tân Thanh',
    slogan: 'Luôn dẫn đầu về chất lượng',
    about: 'Được thành lập vào năm 1994, Tân Thanh tự hào là thương hiệu hàng đầu Việt Nam về Container, Sơmi rơmoóc và dịch vụ Logistics. Tân Thanh tự hào là doanh nghiệp có sản phẩm đạt chuẩn Thương hiệu Quốc gia năm 2022.',
    heading: 'Sản phẩm và dịch vụ',
    points: [
      'Vận tải container; sản xuất và mua bán container.',
      'Rơmoóc, sơmi rơmoóc.',
      'Container kho, container văn phòng, container lạnh, nhà container.',
      'Cho thuê container, rơmoóc, sơmi rơmoóc.',
      'Cho thuê đầu kéo, xe đầu kéo.',
    ],
    address: 'Khu phố 4, Đường Trường Sơn, Phường Linh Trung, TP. Thủ Đức, TP.HCM, Việt Nam',
    phone: '(+84 28) 37 222 545, hotline +84 968 039 939',
    email: 'info@tanthanhcontainer.com',
    web: 'www.tanthanhcontainer.com/en',
    photos: ['13', '13b'],
  },
  {
    name: 'Công ty Cổ phần Bóng đèn Điện Quang',
    about: 'Thành lập năm 1973, Điện Quang hiện là công ty công nghệ hàng đầu trong lĩnh vực cung cấp các sản phẩm, dịch vụ và giải pháp chiếu sáng, thiết bị điện và điều khiển thông minh. Sản phẩm có mặt tại 63 tỉnh, thành trên cả nước và được xuất khẩu sang hơn 30 quốc gia và vùng lãnh thổ.',
    heading: '5 nhóm sản phẩm',
    points: [
      'Nhóm ngành chiếu sáng.',
      'Nhóm ngành thiết bị điện.',
      'Nhóm ngành gia dụng.',
      'Nhóm sản phẩm thông minh.',
      'Nhóm ngành năng lượng mặt trời.',
    ],
    address: '121–123–125 Hàm Nghi, Phường Nguyễn Thái Bình, Quận 1, TP.HCM, Việt Nam',
    phone: 'Hotline: 19001257',
    email: 'info@dienquang.com',
    web: 'www.b2b.dienquang.com/?view=en',
    photos: ['14', '14b'],
  },
  {
    name: 'Công ty CP Dây Cáp Điện DAPHACO',
    slogan: 'Thương hiệu DAPHACO & LION',
    about: 'Công ty Cổ phần Dây Cáp Điện DAPHACO được thành lập năm 1999, chuyên sản xuất dây cáp điện phục vụ thị trường trong nước và xuất khẩu, là một trong những nhà sản xuất chuyên nghiệp hàng đầu tại Việt Nam về cáp điện mang thương hiệu DAPHACO và LION (100% Đồng nguyên chất), với mạng lưới phân phối gồm hơn 200 đại lý.',
    heading: 'Danh mục sản phẩm',
    points: [
      'Dây điện dân dụng.',
      'Cáp điện lực hạ thế.',
      'Cáp chậm cháy, cáp chống cháy.',
      'Cáp dẫn điện đầu vào, cáp điều khiển.',
      'Cáp vặn xoắn hạ thế, cáp điện nhôm, dây dẫn trần.',
    ],
    address: '15/15 Phan Văn Hớn, Khu phố 5, Phường Tân Thới Nhất, Quận 12, TP.HCM, Việt Nam',
    phone: '(+84) 28 3719 1177',
    email: 'dapha@daphaco.com',
    web: 'www.daphaco.com/en/',
    photos: ['15', '15b'],
  },
  {
    name: 'Công ty CP Thang máy Thiên Nam',
    about: 'Thang máy Thiên Nam được thành lập năm 1994. Chỉ sau vài năm hoạt động, Thiên Nam đã liên tục dẫn đầu cả nước về quy mô sản xuất, chất lượng sản phẩm và phát triển dịch vụ. Nhà máy Đức Hòa (Long An) có công suất lên đến 1.000 thang/năm; mạng lưới hơn 23 chi nhánh và văn phòng đại diện trên toàn quốc.',
    heading: 'Dòng sản phẩm chính',
    points: [
      'Thang máy tải khách (PX Series, PE Series, thang máy chung cư).',
      'Thang giường bệnh (Bed Lift).',
      'Thang máy gia đình (Homelift).',
      'Thang tải hàng (Freight Elevator).',
      'Thang máy ô tô (Automobile Elevator).',
    ],
    address: '1/8C Hoàng Việt, Phường 4, Quận Tân Bình, TP.HCM, Việt Nam',
    phone: '(+84) 28 5449 0210',
    email: 'info@tne.vn',
    web: 'www.tne.vn/en/home.html',
    photos: ['16', '16b'],
  },
  {
    name: 'Công ty CP Sản xuất Nhựa Duy Tân',
    slogan: 'Thành viên của SCGP',
    about: 'Thành lập năm 1987 tại TP.HCM, Công ty CP Sản xuất Nhựa Duy Tân là nhà cung cấp toàn diện các giải pháp bao bì nhựa cứng và sản phẩm nhựa cao cấp bao gồm cả gia dụng và công nghiệp. Năm 2021, Duy Tân trở thành thành viên của SCG Packaging (SCGP), mở rộng phục vụ hơn 60 quốc gia ở mảng bao bì nhựa cứng.',
    heading: 'Danh mục sản phẩm',
    points: [
      'Sản phẩm gia dụng: sản phẩm gia đình, PET, Plaxury, Matsu, Plassy, nội thất, sản phẩm trẻ em.',
      'Sản phẩm công nghiệp: pallet, sóng nhựa công nghiệp, rổ lớn, thùng nhựa, kệ dụng cụ, thùng rác công cộng.',
      'Sản phẩm bao bì: bao bì mỹ phẩm, hóa chất, thực phẩm, dược phẩm, dầu nhớt; nắp – nút; phôi PET.',
    ],
    address: '298 Hồ Học Lãm, Phường An Lạc, Quận Bình Tân, TP.HCM, Việt Nam',
    phone: '+84 28 3876 2222',
    email: 'info@duytan.com',
    web: 'www.duytan.com/en-us/default.aspx',
    photos: ['17', '17b'],
  },
  {
    name: 'Công ty TNHH MTV Công nghiệp – In – Bao bì LIKSIN',
    about: 'LIKSIN là một tập thể có chung tầm nhìn và sứ mệnh cung cấp các giải pháp in ấn và bao bì toàn diện với sản phẩm chất lượng cao và dịch vụ tốt nhất cho khách hàng. Thành lập năm 1978 với hơn 40 năm kinh nghiệm, LIKSIN là nhà sản xuất in ấn và bao bì hàng đầu Việt Nam.',
    heading: 'Danh mục sản phẩm',
    points: [
      'Bao bì mềm nhiều lớp (bao bì ghép phức hợp; bao bì màng thổi từ 5–9 lớp).',
      'Bao bì giấy.',
      'Nhãn mác.',
      'Nguyên vật liệu cho ngành in.',
      'Phục vụ thực phẩm & đồ uống, thủy sản, nông nghiệp, dược phẩm, hóa nông, mỹ phẩm và chăm sóc cá nhân.',
    ],
    address: '159 Kinh Dương Vương, Phường 12, Quận 6, TP.HCM, Việt Nam',
    phone: '(+84) 28 37512562',
    email: 'info@liksin.vn',
    web: 'www.liksin.vn',
    photos: ['18', '18b'],
  },
];
const photo = n => link(`trung-bay-3d/san-pham-${n}.webp`);
export const coverPhoto = i => photo(CATALOGUES[i].photos[0]);
export const TITLE = 'KHÔNG GIAN TRƯNG BÀY SỐ, TÀI LIỆU SỐ SẢN PHẨM CÔNG NGHIỆP CHỦ LỰC VÀ NHÓM SẢN PHẨM CÔNG NGHIỆP TIỀM NĂNG\nTHÀNH PHỐ HỒ CHÍ MINH';

const root = new URL('..', import.meta.url);
export const link = path => new URL(path, root).href;
// Thay ảnh gian hoặc logo thì tăng số v để máy từng mở bản cũ tải lại ảnh.
export const image = i => link(`trung-bay-3d/gian-${String(i + 1).padStart(2, '0')}.webp?v=2`);
export const logo = i => link(`trung-bay-3d/logo/${String(i + 1).padStart(2, '0')}.webp?v=2`);
export const $ = id => document.getElementById(id);

document.body.insertAdjacentHTML('beforeend', `
  <nav class="bar" aria-label="Điều khiển">
    <p class="brand">Không gian trưng bày số<small>Sản phẩm công nghiệp Thành phố Hồ Chí Minh</small></p>
    <button id="tour" hidden>Tham quan tự động</button>
    <button id="toggle" aria-expanded="false" aria-controls="list">Danh sách gian hàng</button>
    <button id="fullscreen" hidden>Toàn màn hình</button>
  </nav>
  <ul id="list" hidden></ul>
  <p id="hint" role="status" class="off"></p>
  <dialog id="dialog" aria-labelledby="name">
    <div class="detail">
      <a id="full" target="_blank" rel="noopener" title="Mở ảnh gốc"><img id="photo" alt=""></a>
      <div class="info">
        <p id="number"></p>
        <img id="logo" alt="">
        <h2 id="name"></h2>
        <p id="product"></p>
        <button class="primary" id="open-catalogue" autofocus>Mở catalogue</button>
        <div class="row"><button id="prev">Gian trước</button><button id="next">Gian sau</button></div>
        <button id="close">Đóng</button>
      </div>
    </div>
  </dialog>
  <dialog id="catalogue" aria-labelledby="k-name">
    <div class="book">
      <section class="leaf">
        <img id="k-logo" alt=""><h2 id="k-name"></h2><p id="k-slogan"></p>
        <div id="k-intro"><h3>Giới thiệu doanh nghiệp</h3><p id="k-about"></p></div>
        <h3 id="k-heading"></h3><ul id="k-points"></ul>
        <div id="k-contact"><h3>Liên hệ</h3><p id="k-address"></p><p id="k-phone"></p><p><a id="k-email"></a></p><p><a id="k-web" target="_blank" rel="noopener"></a></p></div>
      </section>
      <section class="leaf"><h3>Hình ảnh sản phẩm</h3><div id="k-photos"></div></section>
    </div>
    <button id="k-close" class="primary" autofocus>Đóng catalogue</button>
  </dialog>`);

export const dialog = $('dialog'), catalogue = $('catalogue');
let current = 0;
// go: khách chọn một gian trong danh sách. step: khách chuyển gian khi hộp chi tiết đang mở.
export const ui = { go: showBooth, step: () => {} };

export function hint(text) {
  if (text) $('hint').textContent = text;
  $('hint').classList.toggle('off', !text);
}
export function toggleList(open) {
  $('list').hidden = !open;
  $('toggle').setAttribute('aria-expanded', open);
}
export function showBooth(i) {
  current = i;
  const b = BOOTHS[i];
  $('photo').src = $('full').href = image(i);
  $('photo').alt = `Backdrop gian hàng ${b.name}`;
  $('number').textContent = `Gian ${i + 1} / ${BOOTHS.length}`;
  $('name').textContent = b.name;
  $('product').textContent = b.product;
  $('logo').src = logo(i);
  $('open-catalogue').hidden = !!b.empty;
  if (!dialog.open) dialog.showModal();
}
export function showCatalogue(i) {
  const c = CATALOGUES[i];
  for (const key of ['name', 'slogan', 'about', 'heading', 'address', 'phone', 'email', 'web']) $(`k-${key}`).textContent = c[key] ?? '';
  $('k-logo').src = logo(i);
  $('k-intro').hidden = !c.about;
  $('k-contact').hidden = !c.address;
  $('k-points').replaceChildren(...c.points.map(p => Object.assign(document.createElement('li'), { textContent: p })));
  $('k-email').href = `mailto:${c.email}`;
  $('k-web').href = `https://${c.web}`;
  $('k-photos').replaceChildren(...c.photos.map(photo).map(src => {
    const a = Object.assign(document.createElement('a'), { href: src, target: '_blank', rel: 'noopener', title: 'Mở ảnh lớn' });
    a.append(Object.assign(new Image(), { src, alt: `Hình ảnh sản phẩm của ${c.name}` }));
    return a;
  }));
  catalogue.showModal();
  catalogue.scrollTop = 0;
}
// Máy không chạy được 3D thì vẫn xem được từng gian qua danh sách.
export function no3D(error) {
  console.error(error);
  $('scene').hidden = true;
  ui.go = showBooth;
  ui.step = () => {};
  hint('Thiết bị này không hiển thị được cảnh 3D. Bạn vẫn xem được từng gian trong danh sách.');
  toggleList(true);
}

BOOTHS.forEach((b, i) => {
  const li = document.createElement('li'), button = document.createElement('button'), n = document.createElement('b');
  n.textContent = i + 1;
  button.append(n, Object.assign(new Image(), { src: logo(i), alt: '', loading: 'lazy' }), b.name);
  button.onclick = () => { toggleList(false); hint(); ui.go(i); };
  li.append(button);
  $('list').append(li);
});
$('toggle').onclick = () => toggleList($('list').hidden);
$('close').onclick = () => dialog.close();
$('open-catalogue').onclick = () => showCatalogue(current);
$('k-close').onclick = () => catalogue.close();
catalogue.onclick = e => { if (e.target === catalogue) catalogue.close(); };
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
const step = d => { showBooth((current + d + BOOTHS.length) % BOOTHS.length); ui.step(current); };
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
addEventListener('keydown', e => { if (e.key === 'Escape') toggleList(false); });
if (document.fullscreenEnabled) {
  $('fullscreen').hidden = false;
  $('fullscreen').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  addEventListener('fullscreenchange', () => { $('fullscreen').textContent = document.fullscreenElement ? 'Thu nhỏ' : 'Toàn màn hình'; });
}

// ---------- Tiện ích Three.js ----------
export function asColor(T, texture) {
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
export async function loadBooths(T) {
  const loader = new T.TextureLoader();
  return (await Promise.all(BOOTHS.map((_, i) => loader.loadAsync(image(i))))).map(t => asColor(T, t));
}
export const SERIF = '"Playfair Display", Georgia, serif', SANS = '"Be Vietnam Pro", Arial, sans-serif';
// Chữ vẽ lên canvas không tự chờ phông tải xong, nên phải gọi hàm này trước.
export const loadFonts = () => Promise.all([`700 40px ${SERIF}`, `600 40px ${SANS}`, `400 40px ${SANS}`]
  .map(font => document.fonts.load(font, 'Aa Ưu Đỗ'))).catch(e => console.warn('Không tải được phông chữ', e));
// Viết chữ vào giữa khung w x h, tự giảm cỡ đến khi vừa. Ký tự \n là chỗ bắt buộc xuống dòng.
export function drawText(g, text, x, y, w, h, size, color, font = `600 {} ${SANS}`, balance = true) {
  let lines, s = size;
  const wrap = max => text.split('\n').flatMap(part => {
    const out = [''];
    for (const word of part.split(' ')) {
      const next = `${out.at(-1)} ${word}`.trim();
      if (g.measureText(next).width > max && out.at(-1)) out.push(word);
      else out[out.length - 1] = next;
    }
    return out;
  });
  for (; s > 12; s -= 2) {
    g.font = font.replace('{}', `${s}px`);
    lines = wrap(w);
    if (lines.length * s * 1.35 <= h && lines.every(l => g.measureText(l).width <= w)) break;
  }
  // Chia chữ đều các dòng, tránh rớt một chữ lẻ xuống dòng cuối.
  if (balance) for (let max = w; max > w * 0.3; max -= w * 0.02) {
    const next = wrap(max);
    if (next.length > lines.length) break;
    lines = next;
  }
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * s * 1.35));
}
