export interface ContactInfo {
  hotline: string;
  workingHours: string;
  zaloPhone: string;
  zaloButtonLabel: string;
  email: string;
  addressMain: string;
  addressBranch: string;
  footerAddress: string;
}

export const DEFAULT_CONTACT_INFO: ContactInfo = {
  hotline: '0908 686 999',
  workingHours: '8:00 – 20:00 mỗi ngày',
  zaloPhone: '0908686999',
  zaloButtonLabel: 'Chat Zalo',
  email: 'cskh@anvuisolar.vn',
  addressMain: 'Trụ sở chính: TP. Thủ Đức, TP. Hồ Chí Minh',
  addressBranch: 'Chi nhánh miền Bắc: Quận Long Biên, Hà Nội',
  footerAddress: 'Showroom AN VUI SOLAR · TP. Thủ Đức, TP. Hồ Chí Minh & Chi nhánh Hà Nội',
};

export type LeadSource = 'quote' | 'contact' | 'order';
export type LeadStatus = 'new' | 'contacted' | 'quoted' | 'closed';

export interface LeadSubmission {
  id: string;
  source: LeadSource;
  status: LeadStatus;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  roofType?: string;
  title: string;
  subtitle?: string;
  message?: string;
  monthlyBillVnd?: number;
  requiredKwp?: number;
  installedKwp?: number;
  estimatedPriceVnd?: number;
  recommendedEquipment?: string;
  adminNote?: string;
}

export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '').slice(0, 15);
}

export function buildZaloUrl(phone: string): string {
  const digits = sanitizePhoneDigits(phone);
  return digits ? `https://zalo.me/${digits}` : 'https://zalo.me';
}

export function buildTelUrl(phone: string): string {
  const digits = sanitizePhoneDigits(phone);
  return digits ? `tel:${digits}` : '#';
}

export interface SolarPumpSystem {
  id: string;
  name: string;
  powerHp: string;
  panelCapacity: string;
  dailyWaterFlow: string;
  maxHead: string;
  inverterSpec: string;
  panelSpec: string;
  priceVnd: number;
  application: string;
  highlights: string[];
}

export interface ProjectCase {
  id: string;
  title: string;
  category: 'residential' | 'villa' | 'commercial';
  categoryLabel: string;
  location: string;
  capacityKwp: string;
  equipment: string;
  beforeBill: string;
  afterBill: string;
  completedDate: string;
  image: string;
  summary: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: 'guide' | 'solax' | 'savings';
  categoryLabel: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  sections: { heading: string; content: string }[];
}

export const SOLAR_PUMP_SYSTEMS: SolarPumpSystem[] = [
  {
    id: 'pump-2hp',
    name: 'Hệ Solar Pump 2HP (1.5 kW)',
    powerHp: '2 HP (1.5 kW)',
    panelCapacity: '2.4 kWp (4 tấm 600Wp)',
    dailyWaterFlow: '35 – 55 m³/ngày',
    maxHead: 'Cột áp tối đa 45 m',
    inverterSpec: 'Biến tần bơm năng lượng mặt trời 2.2kW MPPT',
    panelSpec: '4 tấm AE Solar / Astronergy 600Wp',
    priceVnd: 24_500_000,
    application: 'Vườn cây ăn trái 1–2 ha, hồ chứa nông nghiệp, giếng khoan hộ gia đình',
    highlights: [
      'Chạy trực tiếp từ nắng không cần ắc quy lưu trữ',
      'Tự động khởi động khi có nắng, bảo vệ chống cạn giếng',
      'Hỗ trợ bù lưới điện 220V khi trời mưa kéo dài',
    ],
  },
  {
    id: 'pump-5hp',
    name: 'Hệ Solar Pump 5HP (3.7 kW)',
    powerHp: '5 HP (3.7 kW)',
    panelCapacity: '5.4 kWp (9 tấm 600Wp)',
    dailyWaterFlow: '85 – 130 m³/ngày',
    maxHead: 'Cột áp tối đa 80 m',
    inverterSpec: 'Biến tần bơm năng lượng mặt trời 5.5kW 3 pha',
    panelSpec: '9 tấm AE Solar / Astronergy 600Wp',
    priceVnd: 49_800_000,
    application: 'Trang trại sầu riêng, cà phê, hồ tiêu 3–5 ha tại Tây Nguyên & Đông Nam Bộ',
    highlights: [
      'Cắt hoàn toàn chi phí dầu diesel máy nổ tưới tiêu',
      'Tương thích bơm hỏa tiễn 3 pha & bơm ly tâm hiện có',
      'Hoàn vốn nhanh dưới 1,5 năm nhờ tiết kiệm nhiên liệu',
    ],
  },
  {
    id: 'pump-10hp',
    name: 'Hệ Solar Pump 10HP (7.5 kW)',
    powerHp: '10 HP (7.5 kW)',
    panelCapacity: '10.8 kWp (18 tấm 600Wp)',
    dailyWaterFlow: '180 – 260 m³/ngày',
    maxHead: 'Cột áp tối đa 120 m',
    inverterSpec: 'Biến tần bơm công nghiệp 11kW IP54 + Tủ chống sét',
    panelSpec: '18 tấm AE Solar / Astronergy 600Wp',
    priceVnd: 96_000_000,
    application: 'Trang trại quy mô lớn 6–15 ha, đồi dốc cao, hệ thống tưới nhỏ giọt tự động',
    highlights: [
      'Cấp nước lưu lượng lớn liên tục từ 7h30 đến 16h30',
      'Tích hợp cảm biến mực nước bể chứa & giám sát từ xa',
      'Khung giàn thép mạ kẽm nhúng nóng bền bỉ ngoài trời',
    ],
  },
];

export const COMPLETED_PROJECTS: ProjectCase[] = [
  {
    id: 'proj-thuduc',
    title: 'Biệt thự sân vườn Thảo Điền · Hệ Hybrid 8.4 kWp',
    category: 'villa',
    categoryLabel: 'Biệt thự',
    location: 'TP. Thủ Đức, TP.HCM',
    capacityKwp: '8.4 kWp',
    equipment: 'SolaX X1-Hybrid 8.0kW G4 · Pin SolaX T-BAT 9.2 kWh · 14 tấm AE Solar 600Wp',
    beforeBill: '3,250,000 đ/tháng',
    afterBill: '310,000 đ/tháng',
    completedDate: 'Tháng 05/2026',
    image: '/src/assets/images/hero_solar_villa_1795829399195.jpg',
    summary:
      'Lắp áp mái phẳng thẩm mỹ, cấp điện dự phòng tự động cho toàn bộ tủ lạnh, wifi, chiếu sáng và 3 máy lạnh ban đêm.',
  },
  {
    id: 'proj-danang',
    title: 'Nhà phố kết hợp văn phòng · Hệ Hòa lưới bám tải 6.0 kWp',
    category: 'residential',
    categoryLabel: 'Hộ gia đình',
    location: 'Quận Sơn Trà, Đà Nẵng',
    capacityKwp: '6.0 kWp',
    equipment: 'SolaX X1-Boost 5.0kW G4 · Smart Meter · 10 tấm Astronergy 600Wp',
    beforeBill: '2,400,000 đ/tháng',
    afterBill: '680,000 đ/tháng',
    completedDate: 'Tháng 07/2026',
    image: '/src/assets/images/product_solax_ongrid_1795829401103.jpg',
    summary:
      'Giải pháp không lưu trữ tối ưu vốn đầu tư cho văn phòng tiêu thụ 80% điện vào khung giờ hành chính.',
  },
  {
    id: 'proj-hanoi',
    title: 'Biệt thự Vinhomes Riverside · Hệ 3 Pha 12.0 kWp',
    category: 'villa',
    categoryLabel: 'Biệt thự',
    location: 'Long Biên, Hà Nội',
    capacityKwp: '12.0 kWp',
    equipment: 'SolaX X3-Hybrid 12.0kW G4 · Pin Dyness 10.24 kWh · 20 tấm AE Solar 600Wp',
    beforeBill: '5,100,000 đ/tháng',
    afterBill: '790,000 đ/tháng',
    completedDate: 'Tháng 09/2026',
    image: '/src/assets/images/product_solax_x3_hybrid_1795829401204.jpg',
    summary:
      'Hỗ trợ tải lệch pha thông minh cho thang máy gia đình, bếp từ và hệ thống điều hòa trung tâm.',
  },
  {
    id: 'proj-daklak',
    title: 'Trang trại sầu riêng & cà phê · Solar Pump 5HP',
    category: 'commercial',
    categoryLabel: 'Kinh doanh & Nông nghiệp',
    location: 'Krông Pắc, Đắk Lắk',
    capacityKwp: '5.4 kWp',
    equipment: 'Biến tần bơm 5.5kW MPPT · 9 tấm Astronergy 600Wp · Khung giàn kẽm nóng',
    beforeBill: '4,800,000 đ dầu/tháng',
    afterBill: '0 đ nhiên liệu',
    completedDate: 'Tháng 08/2026',
    image: '/src/assets/images/product_solar_panel_1795829403681.jpg',
    summary:
      'Cung cấp trung bình 110 m³ nước tưới mỗi ngày trực tiếp từ năng lượng mặt trời, thay thế hoàn toàn máy nổ dầu.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'nen-lap-dien-mat-troi-co-luu-tru-hay-khong-luu-tru',
    category: 'guide',
    categoryLabel: 'Kinh nghiệm lắp đặt',
    title: 'Hóa đơn 3 triệu/tháng nên lắp hệ lưu trữ hay không lưu trữ?',
    excerpt:
      'Phân tích chi tiết mức đầu tư 126 triệu so với 75,6 triệu, thời gian hoàn vốn và thói quen dùng điện ngày – đêm để chọn đúng hệ thống.',
    publishedAt: '18/10/2026',
    readTime: '4 phút đọc',
    sections: [
      {
        heading: '1. Khi nào nên chọn hệ không lưu trữ (bám tải SolaX)?',
        content:
          'Nếu gia đình có người ở nhà ban ngày, kinh doanh tại nhà hoặc mở văn phòng làm việc từ 8h đến 17h, hệ thống hòa lưới bám tải (khoảng 75,6 triệu cho mức hóa đơn 3 triệu/tháng) là phương án hoàn vốn nhanh nhất chỉ khoảng 2,1 năm.',
      },
      {
        heading: '2. Khi nào nên đầu tư hệ có lưu trữ (SolaX Hybrid)?',
        content:
          'Với gia đình đi làm cả ngày, chủ yếu bật điều hòa và bếp từ từ 18h đến sáng hôm sau, hệ Hybrid SolaX kèm pin lưu trữ (khoảng 126 triệu) giúp tích trữ điện nắng ban ngày để sử dụng ban đêm, đồng thời cấp điện dự phòng tức thì dưới 10ms khi mất điện lưới.',
      },
      {
        heading: '3. Mẹo tối ưu chi phí từ kỹ sư AN VUI SOLAR',
        content:
          'Bạn hoàn toàn có thể chọn biến tần SolaX Hybrid trước và lắp dung lượng pin lưu trữ vừa đủ (5–6 kWh), sau này có nhu cầu mở rộng chỉ cần xếp chồng thêm module pin T-BAT hoặc Dyness mà không cần thay Inverter.',
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'vi-sao-inverter-solax-g4-duoc-ua-chuong-tai-viet-nam',
    category: 'solax',
    categoryLabel: 'Kỹ thuật SolaX',
    title: '5 ưu điểm kỹ thuật nổi bật của biến tần SolaX X1/X3-Hybrid G4',
    excerpt:
      'Từ chuẩn chống bụi nước IP65, khả năng chịu quá tải PV 150% cho tới hệ sinh thái giám sát SolaX Cloud cập nhật theo thời gian thực.',
    publishedAt: '05/10/2026',
    readTime: '5 phút đọc',
    sections: [
      {
        heading: 'Chuyển mạch dự phòng UPS dưới 10ms',
        content:
          'Khi điện lưới gặp sự cố đột ngột, SolaX G4 chuyển sang nguồn pin lưu trữ trong chưa tới 10 mili-giây. Máy tính làm việc, modem WiFi và các thiết bị nhạy cảm trong nhà không bị khởi động lại.',
      },
      {
        heading: 'Thiết kế tản nhiệt tự nhiên không ồn & chuẩn IP65',
        content:
          'Vỏ nhôm đúc nguyên khối giúp biến tần SolaX vận hành êm ái ở mức dưới 30 dB, lắp đặt an toàn ở hiên nhà hoặc hành lang kỹ thuật mà không gây tiếng ồn khó chịu.',
      },
      {
        heading: 'Giám sát minh bạch trên SolaX Cloud',
        content:
          'Ứng dụng SolaX Cloud hiển thị rõ lượng điện mặt trời tạo ra, lượng điện nạp/xả pin và điện lấy từ lưới EVN từng 10 giây, giúp gia chủ kiểm soát hóa đơn hàng tháng dễ dàng.',
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'so-sanh-tam-pin-ae-solar-va-astronergy-topcon',
    category: 'guide',
    categoryLabel: 'Kinh nghiệm lắp đặt',
    title: 'So sánh tấm pin N-Type TOPCon AE Solar và Astronergy 600Wp',
    excerpt:
      'Đánh giá hiệu suất quang điện, khả năng chống bóng che và độ bền 2 mặt kính của hai thương hiệu tấm pin được lắp đặt nhiều nhất hiện nay.',
    publishedAt: '22/09/2026',
    readTime: '4 phút đọc',
    sections: [
      {
        heading: 'AE Solar Meteor: Công nghệ Đức chống điểm nóng',
        content:
          'AE Solar nổi bật với công nghệ Hot-Spot Free giúp bảo vệ cell pin khi một góc mái bị bóng cây hoặc bồn nước che khuất, duy trì tuổi thọ và hiệu suất cao ổn định trong 30 năm.',
      },
      {
        heading: 'Astronergy ASTRO N7: Hiệu năng vượt trội trên giá thành',
        content:
          'Thuộc tập đoàn Chint danh tiếng, dòng ASTRO N7 TOPCon 4.0 có hệ số nhiệt độ thấp (-0,29%/°C), rất phù hợp với khí hậu nắng nóng cao độ tại miền Nam và miền Trung Việt Nam.',
      },
    ],
  },
  {
    id: 'blog-4',
    slug: 'cach-doc-bieu-gia-dien-bac-thang-de-tinh-cong-suat-kwp',
    category: 'savings',
    categoryLabel: 'Tối ưu tiền điện',
    title: 'Cách cắt sạch tiền điện bậc 5 và bậc 6 nhờ điện mặt trời áp mái',
    excerpt:
      'Hiểu đúng cơ chế tính điện bậc thang EVN để đầu tư công suất kWp vừa đủ, rút ngắn thời gian hoàn vốn chỉ còn 2–3 năm.',
    publishedAt: '10/09/2026',
    readTime: '3 phút đọc',
    sections: [
      {
        heading: 'Tiền điện bậc cao chiếm phần lớn hóa đơn mùa nắng',
        content:
          'Khi hộ gia đình dùng trên 400 kWh/tháng, mỗi số điện vượt định mức sẽ chịu đơn giá bậc 6 cao hơn gấp đôi bậc 1. Chỉ cần hệ mặt trời gánh phần tiêu thụ bậc cao, số tiền tiết kiệm được sẽ lớn hơn rất nhiều so với đơn giá bình quân.',
      },
      {
        heading: 'Dùng công cụ dự toán AN VUI SOLAR trước khi lắp',
        content:
          'Bạn chỉ cần nhập số tiền điện trung bình hàng tháng tại trang Dự toán chi phí để biết chính xác số kWh tiêu thụ, công suất kWp tối ưu và ngân sách cho từng phương án.',
      },
    ],
  },
];
