import type { CategoryMenuBranch, SolarProduct } from './solarData.ts';

export const IMPORTED_CATEGORY_TREE: CategoryMenuBranch[] = [
  {
    "id": "solar-panel",
    "label": "Tấm Pin Mặt Trời",
    "description": "Tấm pin N-Type TOPCon & Mono hiệu suất cao",
    "brands": [
      "Longi",
      "Canadian Solar",
      "JA Solar",
      "AE Solar",
      "Astronergy",
      "GCL",
      "AIKO",
      "TCL"
    ]
  },
  {
    "id": "inverter",
    "label": "Biến Tần Inverter",
    "description": "Biến tần Hybrid, Hòa lưới & Công nghiệp chính hãng",
    "brands": [
      "SolaX",
      "Deye",
      "Solis",
      "Sungrow",
      "BEVE",
      "Senergy",
      "Luxpower",
      "GoodWe",
      "SVE"
    ]
  },
  {
    "id": "energy-storage",
    "label": "Pin Lưu Trữ ESS",
    "description": "Pin Lithium LiFePO4 áp cao & áp thấp an toàn",
    "brands": [
      "SolaX",
      "Dyness",
      "Pylontech",
      "YJC Power",
      "Voris",
      "GoodWe",
      "Solis"
    ]
  },
  {
    "id": "tu-dien-solar",
    "label": "Tủ điện Solar",
    "description": "Tủ điện AC/DC, ATS, CB & chống sét lan truyền",
    "brands": [
      "AN VUI SOLAR",
      "CHINT",
      "SOL-ES",
      "KINEE",
      "Leader",
      "LW",
      "Mitsubishi"
    ]
  },
  {
    "id": "vat-tu-solar",
    "label": "Vật tư Solar",
    "description": "Cáp DC/AC, khung rail nhôm, kẹp pin & phụ kiện",
    "brands": [
      "SolaX",
      "Leader",
      "Cadivi",
      "Tiến Phát",
      "AN VUI SOLAR",
      "GoodWe",
      "Eastron"
    ]
  }
];

export const IMPORTED_PRODUCTS: SolarProduct[] = [
  {
    "id": "prod-1793858097840",
    "sku": "HYB6LV",
    "name": "Inverter Hybrid Solax 6kW X1-HYB-6.0-LV",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Solax Power một trong những nhà sản xuất Inverter năng lượng mặt trời lớn nhất thế giới vừa giới thiệu đến thị trường Việt Nam, biến tần Hybrid Solax 6kW. Đây là thiết bị thuộc dòn",
    "description": "Solax Power một trong những nhà sản xuất Inverter năng lượng mặt trời lớn nhất thế giới vừa giới thiệu đến thị trường Việt Nam, biến tần Hybrid Solax 6kW. Đây là thiết bị thuộc dòng X1 nổi tiếng, với nhiều cải tiến về thông số, chức năng bảo vệ, hứa hẹn đây là một sự lựa chọn đáng giá cho các hệ thống điện mặt trời có lưu trữ mà không thể bỏ qua.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/f59a886c21.png",
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/f59a886c21.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/e1978f6700.png"
    ],
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất đầu vào PV tối đa",
        "value": "12 000 W"
      },
      {
        "label": "Điện áp đầu vào tối đa",
        "value": "550 V"
      },
      {
        "label": "Điện áp danh định đầu vào",
        "value": "360 V"
      },
      {
        "label": "Dải điện áp MPPT",
        "value": "80 -520 V"
      },
      {
        "label": "Số lượng MPPT/số chuỗi đầu vào tối đa",
        "value": "2 / 1:1"
      },
      {
        "label": "Dòng điện đầu vào tối đa",
        "value": "16 A /16 A"
      },
      {
        "label": "Dòng điện ngắn mạch tối đa",
        "value": "20 A / 20 A"
      },
      {
        "label": "Công suất đầu ra định mức",
        "value": "6.000W"
      },
      {
        "label": "Công suất biểu kiến đầu ra tối đa",
        "value": "6.000W"
      }
    ],
    "variants": [
      {
        "id": "prod-1793858097840-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898404018-109",
    "sku": "SOLAX-LD160",
    "name": "Pin Lưu Trữ SolaX LD160 16kWh (TSYS-LD160 51.2V)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ SolaX Power TSYS-LD160 16kWh (khả dụng 15.2kWh @ 95% DoD), công nghệ Cell-to-Pack, tích hợp bình dập lửa Aerosol + cảm biến CO, bảo hành 10 năm.",
    "description": "SolaX T-BAT-SYS-LV LD160 (16.0kWh) sử dụng công nghệ Cell-to-Pack (CTP) giúp tối ưu không gian, trang bị sẵn bánh xe chịu lực và màn hình trực quan. Điểm vượt trội của SolaX là hệ thống bảo vệ đa tầng gồm bình dập lửa khí dung Aerosol, cảm biến phát hiện khí CO sớm và cầu dao DC phản hồi nhanh.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkAmiB44tRK1ZpfL5OqCnx8_LawxojBSscOCi9VFhvy7dLQ3SsOufzA2Y&s=10",
    "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkAmiB44tRK1ZpfL5OqCnx8_LawxojBSscOCi9VFhvy7dLQ3SsOufzA2Y&s=10"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Model",
        "value": "SolaX TSYS-LD160 (TB-LD160)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) - Cell-to-Pack"
      },
      {
        "label": "Năng lượng danh định / Khả dụng",
        "value": "16.0 kWh / 15.2 kWh (95% DoD)"
      },
      {
        "label": "Điện áp danh định",
        "value": "51.2 VDC (42.4 – 57.6V)"
      },
      {
        "label": "Dòng sạc/xả khuyến nghị / Tối đa",
        "value": "155A / 210A (Đỉnh 32.1kW/3s)"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "> 8.000 chu kỳ (95% DoD)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP40 (Đặt sàn có bánh xe)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "356 × 953 × 289 mm / ~118.5 kg"
      },
      {
        "label": "An toàn & Mở rộng",
        "value": "Aerosol + Cảm biến CO, ghép tối đa 16 bộ (256kWh)"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm (khi đồng bộ hệ SolaX)"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898404018-109-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898405418-110",
    "sku": "SOLAX-LD16S-IP65",
    "name": "Pin Lưu Trữ SolaX LD16-S-IP65 16kWh (Ngoài Trời)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ SolaX LD16-S-IP65 16kWh (51.2V - 95% DoD) phiên bản vỏ kín IP65 lắp đặt ngoài trời, bình dập lửa Aerosol + cảm biến CO, bảo hành 10 năm.",
    "description": "SolaX LD16-S-IP65 là biến thể cao cấp chuẩn chống nước bụi IP65 của dòng LD160 16kWh, cho phép lắp đặt bền bỉ cả trong nhà lẫn ngoài trời. Sở hữu 95% DoD (15.2kWh khả dụng), dòng xả tối đa 210A, tích hợp màn hình LCD cảm ứng tùy chọn, Aerosol dập lửa tự động và mở rộng song song tới 16 thiết bị (256kWh).",
    "image": "https://solarmienbac.vn/wp-content/uploads/2026/10/LD16-2-700x700.png",
    "images": [
      "https://solarmienbac.vn/wp-content/uploads/2026/10/LD16-2-700x700.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Model",
        "value": "SolaX LD16-S-IP65 (TSYS-LD16S)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) - Cell-to-Pack"
      },
      {
        "label": "Năng lượng danh định / Khả dụng",
        "value": "16.0 kWh / 15.2 kWh (95% DoD)"
      },
      {
        "label": "Điện áp danh định",
        "value": "51.2 VDC (42.4 – 57.6V)"
      },
      {
        "label": "Dòng sạc/xả khuyến nghị / Tối đa",
        "value": "155A / 210A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "> 8.000 chu kỳ (95% DoD)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Chống nước & bụi ngoài trời)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "406 × 1008 × 281 mm / ~118 kg"
      },
      {
        "label": "An toàn & Giao tiếp",
        "value": "Aerosol + CO, CAN 2.0 / RS485"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898405418-110-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-solax-1794900083046-1",
    "sku": "SOLAX-X1-HYB-5.0-LV",
    "name": "Inverter Hybrid SolaX 5kW X1-HYB-5.0-LV (Áp Thấp 1 Pha)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 5kW hỗ trợ PV 200% (10kWp), 2 MPPT, chuẩn IP65, kèm Wifi & CT bám tải.",
    "description": "SolaX X1-HYB-5.0-LV thuộc thế hệ biến tần Hybrid áp thấp 1 pha mới nhất đạt chuẩn Châu Âu của SolaX Power. Hỗ trợ tỷ lệ quá tải PV tới 200% (10.000W PV đầu vào & chuyển đổi), Backup AC 5.500W, tích hợp sẵn DC Switch, chống sét SPD AC/DC và CT bám tải + Pocket Wifi. Bảo hành lên đến 10 năm khi lắp đồng bộ pin lưu trữ SolaX.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/f59a886c21.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "5.000 W"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "5.500 W"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "10.000 W / 10.000 W"
      },
      {
        "label": "Số MPPT / Điện áp PV tối đa",
        "value": "2 MPPT / 550V"
      },
      {
        "label": "Tích hợp bảo vệ",
        "value": "DC Switch, SPD AC/DC, Wifi + CT bám tải"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Lắp trong nhà & ngoài trời)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083046-1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/f59a886c21.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/e1978f6700.png"
    ]
  },
  {
    "id": "prod-solax-1794900083046-2",
    "sku": "SOLAX-X1-HYB-6.0-LV-EU",
    "name": "Inverter Hybrid SolaX 6kW X1-HYB-6.0-LV-EU (Bản Đa Màu EU)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Phiên bản chuẩn Châu Âu 6kW nhiều tùy chọn màu sắc, PV tối đa 12kWp, Backup 6.6kW, IP65.",
    "description": "SolaX X1-HYB-6.0-LV-EU là biến tần Hybrid áp thấp 1 pha phiên bản tiêu chuẩn EU với nhiều tùy chọn màu sắc thẩm mỹ cao. Đạt công suất hòa lưới 6.000W, Backup AC 6.600W, hỗ trợ tối đa 12.000W PV đầu vào và chuyển đổi, tích hợp sẵn DC Switch, SPD AC/DC, Wifi và CT bám tải.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/e1978f6700.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "6.000 W"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "6.600 W"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "12.000 W / 12.000 W"
      },
      {
        "label": "Số MPPT / Điện áp PV tối đa",
        "value": "2 MPPT / 550V"
      },
      {
        "label": "Phiên bản",
        "value": "Chuẩn EU (Nhiều tùy chọn màu sắc)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083046-2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/e1978f6700.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/a0f5d0f285.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/f59a886c21.png"
    ]
  },
  {
    "id": "prod-solax-1794900083046-3",
    "sku": "SOLAX-X1-RENO-8.0-LV",
    "name": "Inverter Hybrid SolaX 8kW X1-RENO-8.0-LV (Áp Thấp 1 Pha)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Model thế hệ mới 8kW AC, PV tối đa 16kWp (2 MPPT / 4 String, 600V), Backup 8.8kW, chạy song song đến 5 máy.",
    "description": "SolaX X1-RENO-8.0-LV là dòng Inverter Hybrid 1 pha áp thấp thế hệ mới (NEW), hỗ trợ tối đa 5 máy hoạt động song song cho cả chế độ nối lưới và độc lập. Hỗ trợ 16.000W PV đầu vào (2 MPPT / 4 String, 600V), công suất hòa lưới 8.000W và Backup 8.800W.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202508/cc1dae493e.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "8.000 W"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "8.800 W"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "16.000 W / 16.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 4 String / 600V"
      },
      {
        "label": "Tích hợp bảo vệ",
        "value": "DC Switch, SPD AC/DC, Wifi + CT bám tải"
      },
      {
        "label": "Mở rộng song song",
        "value": "Hỗ trợ tới 5 thiết bị song song"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083046-3-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202508/cc1dae493e.png",
      "https://vn.solaxpower.com/uploadfile/30/202508/3991a2f176.png"
    ]
  },
  {
    "id": "prod-solax-1794900083046-4",
    "sku": "SOLAX-X1-LITE-10-LV",
    "name": "Inverter Hybrid SolaX 10kW X1-LITE-10-LV (Áp Thấp 1 Pha)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 1 pha 10kW, PV 20kWp (2 MPPT / 4 String, 600V), Backup 11kW, tích hợp DC Switch & SPD.",
    "description": "SolaX X1-LITE-10-LV mang lại giải pháp Hybrid 1 pha công suất lớn 10kW AC (Backup 11kW), hỗ trợ hệ PV lên đến 20.000Wp với 2 MPPT / 4 String, dải điện áp PV lên đến 600V. Phù hợp các hộ gia đình và cơ sở kinh doanh dùng điện 1 pha công suất cao.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/2656fff320.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "10.000 W"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "11.000 W"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "20.000 W / 20.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 4 String / 600V"
      },
      {
        "label": "Tích hợp sẵn",
        "value": "DC Switch, SPD AC/DC, Wifi"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083046-4-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/2656fff320.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/e3a1b8240e.png"
    ]
  },
  {
    "id": "prod-solax-1794900083046-5",
    "sku": "SOLAX-X1-LITE-12-LV",
    "name": "Inverter Hybrid SolaX 12kW X1-LITE-12-LV (Áp Thấp 1 Pha)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 1 pha đỉnh cao 12kW, 3 MPPT / 6 String (PV tối đa 24kWp), Backup 13.2kW.",
    "description": "SolaX X1-LITE-12-LV là model đầu bảng dòng Hybrid 1 pha áp thấp với 3 MPPT độc lập (6 String), đáp ứng hệ PV lên tới 24.000Wp cho mái phức tạp đa hướng. Công suất hòa lưới 12.000W, Backup AC 13.200W, đi kèm DC Switch, Wifi + CT bám tải và SPD AC/DC.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/2656fff320.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "12.000 W"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "13.200 W"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "24.000 W / 24.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "3 MPPT / 6 String / 600V"
      },
      {
        "label": "Tích hợp bảo vệ",
        "value": "DC Switch, SPD AC/DC, Wifi + CT bám tải"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083046-5-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/2656fff320.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/e3a1b8240e.png"
    ]
  },
  {
    "id": "prod-solax-1794900083046-6",
    "sku": "SOLAX-X3-NEO-10K-LV",
    "name": "Inverter Hybrid 3 Pha Áp Thấp SolaX 10kW X3-NEO-10K-LV",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 3 pha áp thấp 10kW xuất pha không cân bằng 100%, PV tối đa 20kWp (1000V), kèm Wifi & CT.",
    "description": "SolaX X3-NEO-10K-LV là biến tần Hybrid 3 pha sử dụng pin lưu trữ áp thấp (48V/51.2V), hỗ trợ xuất công suất không cân bằng 3 pha 100%. Hỗ trợ 20.000W PV đầu vào (2 MPPT / 3 String, Max PV 1000V), hòa lưới AC 10.000W và Backup 11.000W.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "10.000 W (3 Pha)"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "11.000 W (Không cân bằng pha 100%)"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "20.000 W / 20.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 3 String / 1000V"
      },
      {
        "label": "Hệ lưu trữ tương thích",
        "value": "Áp thấp LV (48V / 51.2V)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083046-6-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/efebec5638.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-7",
    "sku": "SOLAX-X3-NEO-12K-LV",
    "name": "Inverter Hybrid 3 Pha Áp Thấp SolaX 12kW X3-NEO-12K-LV",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 3 pha áp thấp 12kW không cân bằng pha 100%, PV 24kWp (2 MPPT / 4 String, 1000V), Backup 13kW.",
    "description": "SolaX X3-NEO-12K-LV công suất 12kW 3 pha áp thấp (Backup 13.000W), trang bị 2 MPPT / 4 String cho phép đấu nối tới 24.000Wp PV (tối đa 1000V). Khả năng cấp tải lệch pha 100% giúp tận dụng tối đa năng lượng lưu trữ trên từng pha.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "12.000 W (3 Pha)"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "13.000 W (Không cân bằng pha 100%)"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "24.000 W / 24.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 4 String / 1000V"
      },
      {
        "label": "Hệ lưu trữ tương thích",
        "value": "Áp thấp LV (48V / 51.2V)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-7-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/efebec5638.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-8",
    "sku": "SOLAX-X3-NEO-15K-LV",
    "name": "Inverter Hybrid 3 Pha Áp Thấp SolaX 15kW X3-NEO-15K-LV",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 3 pha áp thấp 15kW không cân bằng pha 100%, PV 30kWp (2 MPPT / 4 String, 1000V), Backup 16.5kW.",
    "description": "SolaX X3-NEO-15K-LV đáp ứng nhu cầu điện 3 pha thương mại vừa và biệt thự cao cấp với 15.000W AC hòa lưới, 16.500W Backup và 30.000W PV tối đa (1000V). Tương thích hoàn hảo pin lưu trữ áp thấp dung lượng lớn.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "15.000 W (3 Pha)"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "16.500 W (Không cân bằng pha 100%)"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "30.000 W / 30.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 4 String / 1000V"
      },
      {
        "label": "Hệ lưu trữ tương thích",
        "value": "Áp thấp LV (48V / 51.2V)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-8-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/efebec5638.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-9",
    "sku": "SOLAX-X3-NEO-20K-LV",
    "name": "Inverter Hybrid 3 Pha Áp Thấp SolaX 20kW X3-NEO-20K-LV",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 3 pha áp thấp công suất lớn 20kW, PV 40kWp (2 MPPT / 4 String, 1000V), Backup 24.2kW.",
    "description": "SolaX X3-NEO-20K-LV là mẫu biến tần Hybrid 3 pha áp thấp công suất mạnh nhất dòng NEO: 20.000W hòa lưới AC, Backup đỉnh 24.200W, hỗ trợ tối đa 40.000Wp tấm pin mặt trời (1000V) và xuất pha không cân bằng 100%.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "20.000 W (3 Pha)"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "24.200 W (Không cân bằng pha 100%)"
      },
      {
        "label": "Max PV đầu vào / chuyển đổi",
        "value": "40.000 W / 40.000 W"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 4 String / 1000V"
      },
      {
        "label": "Hệ lưu trữ tương thích",
        "value": "Áp thấp LV (48V / 51.2V)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-9-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/6d4741df1c.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/efebec5638.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-10",
    "sku": "SOLAX-X3-AELIO-49.9K",
    "name": "Inverter Hybrid 3 Pha Áp Cao SolaX 49.9kW (X3-AELIO)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 3 pha áp cao 49.9kW không cân bằng 100%, Max DC 100kWp (5 MPPT 40A), sạc/xả 160A.",
    "description": "Inverter Hybrid 3 pha áp cao công suất công nghiệp 49.9kW của SolaX Power (dòng X3-AELIO / HV). Trang bị 5 MPPT (10 String, 40A/MPPT) nhận tới 100kWp DC, Backup 49.9kW không cân bằng 100%, ghép hoàn hảo với hệ pin Rack áp cao TB-HR140 (180–820V, sạc xả 160A).",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/5e14b1bce8.png",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất Hybrid / Backup",
        "value": "49.9 kW / 49.9 kW (3 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "100 kWp"
      },
      {
        "label": "MPPT / String / Dòng max",
        "value": "5 MPPT × 2 String / 40A mỗi MPPT"
      },
      {
        "label": "Dải MPPT / Tối ưu",
        "value": "160 – 950V (Tối ưu 650V)"
      },
      {
        "label": "Dải điện áp Pin / Sạc xả max",
        "value": "180 – 820V / 160A (80A × 2)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "820 × 670 × 257 mm / < 100 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/5e14b1bce8.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/0f6fbcbaff.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-11",
    "sku": "SOLAX-X3-AELIO-60K",
    "name": "Inverter Hybrid 3 Pha Áp Cao SolaX 60kW (X3-AELIO)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hybrid 3 pha áp cao 60kW không cân bằng 100%, Max DC 120kWp (6 MPPT 40A), sạc/xả 160A.",
    "description": "Inverter Hybrid 3 pha áp cao 60kW (X3-AELIO) chuyên dụng cho hệ thống lưu trữ C&I công suất lớn. Hỗ trợ tới 120kWp PV (6 MPPT × 2 String, 40A/MPPT), Backup 60kW không cân bằng pha 100%, 2 kênh pin áp cao 180–820V dòng 160A (80A×2).",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/5e14b1bce8.png",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất Hybrid / Backup",
        "value": "60 kW / 60 kW (3 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "120 kWp"
      },
      {
        "label": "MPPT / String / Dòng max",
        "value": "6 MPPT × 2 String / 40A mỗi MPPT"
      },
      {
        "label": "Dải MPPT / Tối ưu",
        "value": "160 – 950V (Tối ưu 650V)"
      },
      {
        "label": "Dải điện áp Pin / Sạc xả max",
        "value": "180 – 820V / 160A (80A × 2)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "820 × 670 × 257 mm / < 105 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-11-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/5e14b1bce8.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/0f6fbcbaff.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-12",
    "sku": "SOLAX-X1-BOOST-5K-G4",
    "name": "Inverter Hòa Lưới 1 Pha SolaX 5kW X1-BOOST-5.0-G4",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hòa lưới 1 pha 5kW siêu gọn nhẹ 11.5kg, Max DC 10kWp (2 MPPT 16A), dải 35–600V, IP66.",
    "description": "Inverter hòa lưới 1 pha SolaX X1-BOOST G4 5kW thiết kế gọn nhẹ chỉ 11.5kg với chuẩn chống nước bụi IP66. Hỗ trợ 2 MPPT (1:1) dòng tối đa 16A/MPPT, quá tải PV đầu vào tới 10kWp và điện áp khởi động siêu thấp chỉ 35V giúp phát điện sớm hơn.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/941872ee6a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "5 kW (1 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "10 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "2 MPPT (1:1) / 16A mỗi MPPT"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "35 – 600V / 40–560V"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "404 × 274 × 146 mm / 11.5 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-12-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/941872ee6a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/d122560795.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-13",
    "sku": "SOLAX-X1-BOOST-6K-G4",
    "name": "Inverter Hòa Lưới 1 Pha SolaX 6kW X1-BOOST-6.0-G4",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hòa lưới 1 pha 6kW Max DC 12kWp (2 MPPT 16A), dải MPPT 35–600V, chuẩn IP66, 11.5kg.",
    "description": "Inverter hòa lưới 1 pha SolaX X1-BOOST G4 6kW tối ưu chi phí đầu tư cho hộ gia đình lắp bám tải ban ngày. Công suất 6kW AC, nhận tới 12kWp PV qua 2 MPPT độc lập 16A, dải MPPT rộng 35–600V và bảo vệ ngoài trời IP66.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/941872ee6a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "6 kW (1 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "12 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "2 MPPT (1:1) / 16A mỗi MPPT"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "35 – 600V / 40–560V"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "404 × 274 × 146 mm / 11.5 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-13-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/941872ee6a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/d122560795.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-14",
    "sku": "SOLAX-X1-SMART-8K-G2",
    "name": "Inverter Hòa Lưới 1 Pha SolaX 8kW (3 MPPT, IP66)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hòa lưới 1 pha 8kW Max DC 16kWp, trang bị 3 MPPT dòng 20A/MPPT, IP66, 19.5kg.",
    "description": "Inverter hòa lưới 1 pha công suất 8kW của SolaX Power (X1-SMART G2 / BOOST-8K) trang bị tới 3 MPPT độc lập dòng lớn 20A mỗi MPPT, hỗ trợ nhận tới 16kWp DC. Đạt chuẩn chống nước bụi IP66, hoạt động ổn định trong môi trường khí hậu nóng ẩm.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/4c008824c2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "8 kW (1 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "16 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "3 MPPT (1:1:1) / 20A mỗi MPPT"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "35 – 600V / 40–560V"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "515 × 370 × 170 mm / 19.5 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-14-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/4c008824c2.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/9a9825c278.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-15",
    "sku": "SOLAX-X1-SMART-10K-G2",
    "name": "Inverter Hòa Lưới 1 Pha SolaX 10kW (3 MPPT, IP66)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hòa lưới 1 pha 10kW Max DC 20kWp, 3 MPPT dòng 20A/MPPT, IP66, 19.5kg, BH 5 năm.",
    "description": "Inverter hòa lưới 1 pha công suất 10kW SolaX mang lại khả năng đấu nối đến 20kWp DC qua 3 MPPT độc lập (20A/MPPT), dải điện áp MPPT rộng 35–600V. Giải pháp hoàn hảo cho hệ 1 pha tải ban ngày lớn.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/4c008824c2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "10 kW (1 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "20 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "3 MPPT (1:1:1) / 20A mỗi MPPT"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "35 – 600V / 40–560V"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "515 × 370 × 170 mm / 19.5 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-15-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/4c008824c2.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/9a9825c278.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-16",
    "sku": "SOLAX-X3-MIC-8K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 8kW X3-MIC-8-G2",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter 3 pha String 8kW, 2 MPPT, hiệu suất max 98.3%, kèm Wifi, IP66, BH 5 năm.",
    "description": "SolaX X3-MIC-8K-G2 thuộc dòng biến tần hòa lưới 3 pha dân dụng và thương mại nhỏ. Trang bị 2 MPPT độc lập, hiệu suất chuyển đổi tới 98.3%, chuẩn IP66 ngoài trời, nhỏ gọn ~17kg kèm Pocket Wifi giám sát.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/2be9504a62.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "8 kW (3 Pha)"
      },
      {
        "label": "Số MPPT / Điện áp PV tối đa",
        "value": "2 MPPT (1/1) / 1000V"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.3%"
      },
      {
        "label": "Kết nối giám sát",
        "value": "With Wifi (SolaX Cloud) & RS485"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "342 × 434 × 144.5 mm / ~17 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-16-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/2be9504a62.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/d384bbedde.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-17",
    "sku": "SOLAX-X3-MIC-10K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 10kW X3-MIC-10-G2",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter 3 pha String 10kW, 2 MPPT, quá tải AC 110%, kèm Wifi, IP66, BH 5 năm.",
    "description": "SolaX X3-MIC-10K-G2 công suất 10kW 3 pha, hỗ trợ 2 MPPT độc lập với điện áp PV tối đa 1000V (quá tải PV tới 20kWp), tích hợp sẵn Wifi giám sát và hỗ trợ bám tải Zero Export 3 pha qua Meter/CT.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/2be9504a62.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "10 kW (3 Pha)"
      },
      {
        "label": "Số MPPT / Điện áp PV tối đa",
        "value": "2 MPPT (1/1) / 1000V"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.3%"
      },
      {
        "label": "Kết nối giám sát",
        "value": "With Wifi & RS485"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "342 × 434 × 144.5 mm / ~17 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-17-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/2be9504a62.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/d384bbedde.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-18",
    "sku": "SOLAX-X3-MIC-15K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 15kW X3-MIC-15-G2",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter 3 pha String 15kW, 2 MPPT 3 String (32A/16A), kèm Wifi, IP66, 18kg.",
    "description": "SolaX X3-MIC-15K-G2 công suất 15kW 3 pha được nâng cấp 2 MPPT với 3 String đầu vào (32A / 16A), cho phép gắn tối đa tới 30kWp PV. Tích hợp sẵn Wifi giám sát và bảo vệ IP66 ngoài trời.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/2be9504a62.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "15 kW (3 Pha)"
      },
      {
        "label": "MPPT / String / PV Max",
        "value": "2 MPPT / 3 String / 1000V"
      },
      {
        "label": "Dòng vào tối đa mỗi MPPT",
        "value": "32 A / 16 A"
      },
      {
        "label": "Kết nối giám sát",
        "value": "With Wifi & RS485"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "342 × 434 × 144.5 mm / ~18 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-18-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/2be9504a62.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/d384bbedde.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-19",
    "sku": "SOLAX-X3-PRO-20K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 20kW X3-PRO-20-G2",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần 3 pha 20kW (2 MPPT 4 String, 32A/MPPT), Max PV 1100V, hiệu suất 98.5%, Wifi, IP66.",
    "description": "SolaX X3-PRO-20K-G2 là dòng inverter hòa lưới 3 pha chuyên nghiệp cho áp mái thương mại vừa và nhà xưởng. Trang bị 2 MPPT / 4 String dòng lớn 32A mỗi MPPT, dải PV tối đa 1100V, hiệu suất 98.5% kèm sẵn Wifi & SPD.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/1476b1a49a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "20 kW (3 Pha)"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "2 MPPT / 4 String / 32A mỗi MPPT"
      },
      {
        "label": "Max PV đầu vào / Áp max",
        "value": "30 kWp / 1100 V"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.5%"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "482 × 417 × 186 mm / 24.5 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-19-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/1476b1a49a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/461e9932e1.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-20",
    "sku": "SOLAX-X3-PRO-30K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 30kW X3-PRO-30-G2",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần 3 pha 30kW (3 MPPT 6 String, 32A/MPPT), Max PV 45kWp, hiệu suất 98.5%, IP66.",
    "description": "SolaX X3-PRO-30K-G2 công suất 30kW 3 pha trang bị 3 MPPT / 6 String (32A mỗi MPPT), hỗ trợ lắp tới 45kWp pin mặt trời. Hiệu suất đỉnh 98.5%, vỏ IP66, trọng lượng gọn nhẹ 28kg kèm sẵn Pocket Wifi.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/1476b1a49a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "30 kW (3 Pha)"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "3 MPPT / 6 String / 32A mỗi MPPT"
      },
      {
        "label": "Max PV đầu vào / Áp max",
        "value": "45 kWp / 1100 V"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.5%"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "482 × 417 × 186 mm / 28 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-20-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/1476b1a49a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/461e9932e1.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-21",
    "sku": "SOLAX-X3-MEGA-50K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 50kW X3-MEGA-50-G2",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter C&I 3 pha 50kW, 5 MPPT 10 String (32A/MPPT), Max PV 75kWp, kèm Wifi, IP66.",
    "description": "SolaX X3-MEGA-50K-G2 là biến tần chuỗi 3 pha công suất 50kW chuyên cho dự án C&I. Sở hữu 5 MPPT (10 String), hiệu suất 98.4%, làm mát khí thông minh và chống nước bụi IP66. Kèm sẵn Wifi và hỗ trợ RS485 nối DataHub.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/dec865e588.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "50 kW (55 kVA Max)"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "5 MPPT / 10 String / 32A"
      },
      {
        "label": "Max PV đầu vào / Áp max",
        "value": "75 kWp / 1100 V"
      },
      {
        "label": "Hiệu suất tối đa / EU",
        "value": "98.4% / 98.1%"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "630 × 521 × 286 mm / 44 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-21-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/dec865e588.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/2c8cfa8878.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-22",
    "sku": "SOLAX-X3-MEGA-60K-G2",
    "name": "Inverter Hòa Lưới 3 Pha SolaX 60kW X3-MEGA-G2-60",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter C&I 3 pha 60kW, 6 MPPT 12 String (32A/MPPT), Max PV 90kWp, Wifi, IP66.",
    "description": "SolaX X3-MEGA-G2-60 công suất 60kW AC (66kVA Max) với 6 MPPT / 12 String, đáp ứng hệ thống áp mái doanh nghiệp quy mô từ 60kW tới hàng MWp. Trang bị chuẩn bảo vệ IP66, SPD Type II AC/DC và giám sát từng chuỗi.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/dec865e588.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "60 kW (66 kVA Max)"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "6 MPPT / 12 String / 32A"
      },
      {
        "label": "Max PV đầu vào / Áp max",
        "value": "90 kWp / 1100 V"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.4%"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "630 × 521 × 286 mm / 45.5 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-22-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/dec865e588.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/2c8cfa8878.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-23",
    "sku": "SOLAX-X3-FORTH-80K-G2",
    "name": "Inverter Hòa Lưới Công Nghiệp SolaX 80kW X3-FORTH-G2-80",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter C&I 80kW (8 MPPT, hiệu suất 98.6%), Max PV 1100V, IP66, kèm Wifi.",
    "description": "SolaX X3-FORTH-G2-80 công suất 80kW 3 pha, trang bị 8 MPPT độc lập, hiệu suất chuyển đổi đỉnh 98.6% và cấp bảo vệ IP66. Thiết kế tối ưu chi phí BOS cho các dự án điện mặt trời nhà xưởng và trang trại quy mô vừa và lớn.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "80 kW (88 kVA Max)"
      },
      {
        "label": "Số MPPT / Dải điện áp",
        "value": "8 MPPT / 180 – 1000V (Max 1100V)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Kết nối giám sát",
        "value": "With Wifi, RS485, hỗ trợ DataHub"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "985 × 660 × 327.5 mm / ~83 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-23-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/2bbbf6cba0.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-24",
    "sku": "SOLAX-X3-FORTH-99.9K",
    "name": "Inverter Hòa Lưới Công Nghiệp SolaX 99.9kW X3-FORTH-99.9",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter C&I 99.9kW (9 MPPT, hiệu suất 98.6%), Max PV 150kWp, kèm Wifi (Hàng đang về).",
    "description": "SolaX X3-FORTH-99.9 được thiết kế tối ưu cho giới hạn công suất 100kW trạm biến áp và dự án mái nhà xưởng C&I. Sở hữu 9 MPPT, hiệu suất 98.6%, chuẩn chống bụi nước IP66 và hỗ trợ quét lỗi chuỗi thông minh.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "99.9 kW (3 Pha)"
      },
      {
        "label": "Số MPPT / Dòng mỗi MPPT",
        "value": "9 MPPT / 32 A"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Kết nối",
        "value": "With Wifi, RS485"
      },
      {
        "label": "Tình trạng kho",
        "value": "Hàng đang về (Nhận đặt trước)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-24-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/2bbbf6cba0.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-25",
    "sku": "SOLAX-X3-FORTH-110K",
    "name": "Inverter Hòa Lưới Công Nghiệp SolaX 110kW X3-FORTH-110",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter C&I 110kW (9 MPPT, 121kVA Max, hiệu suất 98.6%), chuẩn IP66, kèm Wifi.",
    "description": "SolaX X3-FORTH-110 công suất 110kW (121kVA Max) với 9 MPPT (18 String), hỗ trợ quá tải DC 165kWp, hiệu suất chuyển đổi 98.6% và bảo vệ ngoài trời IP66.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "110 kW (121 kVA Max)"
      },
      {
        "label": "Số MPPT / Chuỗi",
        "value": "9 MPPT / 18 String"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Kết nối",
        "value": "With Wifi, RS485"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "985 × 660 × 327.5 mm / 83 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-25-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/2bbbf6cba0.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-26",
    "sku": "SOLAX-X3-FTH-125K-P",
    "name": "Inverter Hòa Lưới Công Nghiệp SolaX 125kW X3-FTH-125K-P (Plus)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Phiên bản Plus 125kW, Max DC 188kWp, 12 MPPT × 2 String (32A/MPPT), IP66, 87kg.",
    "description": "SolaX X3-FTH-125K-P (Plus) là biến tần C&I thế hệ mới công suất 125kW, nâng cấp mạnh mẽ lên 12 MPPT độc lập (24 String, 32A/MPPT), công suất DC đầu vào tới 188kWp. Kích thước gọn 985×660×327.5mm, trọng lượng 87kg, chuẩn IP66.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/3e92eb9e9e.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "125 kW (3 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "188 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "12 MPPT × 2 String / 32 A"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "180 – 1000V / 580–600V"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "985 × 660 × 327.5 mm / 87 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-26-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/3e92eb9e9e.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/9ec252bff6.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-27",
    "sku": "SOLAX-X3-FTH-150K-P",
    "name": "Inverter Hòa Lưới Công Nghiệp SolaX 150kW X3-FTH-150K-P (Plus)",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter C&I 150kW bản Plus, Max DC 300kWp, 6 MPPT 65A (4 String/MPPT), IP66, 99.8kg.",
    "description": "SolaX X3-FTH-150K-P (Plus) công suất 150kW sở hữu khả năng tiếp nhận PV kỷ lục lên tới 300kWp DC nhờ 6 MPPT chịu dòng 65A mỗi MPPT (4 String/MPPT). Phù hợp hoàn hảo cho các tổ hợp nhà máy tiêu thụ điện lớn ban ngày.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/3e92eb9e9e.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "150 kW (3 Pha)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "300 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "6 MPPT × 4 String / 65 A"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "200 – 1000V / 540–600V"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1082 × 724 × 373 mm / 99.8 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-27-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/3e92eb9e9e.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/9ec252bff6.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-28",
    "sku": "SOLAX-X3-FORTH-350K",
    "name": "Inverter Hòa Lưới Trạm Phát Điện SolaX 350kW X3-FORTH-350",
    "brand": "SolaX",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Utility 350kW, Max DC 525kWp, 6 MPPT 75A (1500Vdc), chuẩn IP66, 130kg.",
    "description": "SolaX X3-FORTH-350 là biến tần hòa lưới công suất siêu lớn 350kW chuẩn 1500Vdc cho nhà máy điện mặt trời quy mô lớn (Utility & Mega C&I). Hỗ trợ đầu vào DC lên đến 525kWp qua 6 MPPT × 4 String dòng 75A/MPPT.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất hòa lưới AC",
        "value": "350 kW (3 Pha Utility)"
      },
      {
        "label": "Max DC đầu vào",
        "value": "525 kWp"
      },
      {
        "label": "MPPT / String / Dòng MPPT",
        "value": "6 MPPT × 4 String / 75 A"
      },
      {
        "label": "Dải MPPT / Điện áp tối ưu",
        "value": "500 – 1500 Vdc / 540–600V"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1082 × 724 × 373 mm / 130 kg"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-28-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/138c458005.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/2bbbf6cba0.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-29",
    "sku": "SOLAX-TSYS-D53",
    "name": "Pin Lưu Trữ SolaX 5.3kWh T-BAT TSYS-D53 (Áp Thấp IP65)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin LiFePO4 không Coban 5.3kWh chuẩn IP65, 6000 cycles, bảo hành 10 năm + Bảo hiểm PVI 10 năm.",
    "description": "Pin lưu trữ Lithium SolaX T-BAT TSYS-D53 (Triple Power LD53) dung lượng 5.3kWh công nghệ LiFePO4 không Coban an toàn tuyệt đối. Đạt chuẩn chống nước bụi IP65 lắp được ngoài trời, tuổi thọ 6000 chu kỳ, bảo hành 10 năm kèm Bảo hiểm cháy nổ PVI 10 năm.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/432f39464c.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Dung lượng lưu trữ",
        "value": "5.3 kWh (Áp thấp LV)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (Không Coban)"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "6.000 Cycles"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Lắp trong nhà & ngoài trời)"
      },
      {
        "label": "Kích thước",
        "value": "645 × 150 × 430 mm"
      },
      {
        "label": "Bảo hành & Bảo hiểm",
        "value": "BH 10 năm + Bảo hiểm cháy nổ PVI 10 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-29-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/432f39464c.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/9ba8de5079.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-30",
    "sku": "SOLAX-LV-D150-PRO",
    "name": "Pin Lưu Trữ SolaX 15kWh T-BAT-SYS-LV D150 Pro (IP65)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ 15kWh áp thấp IP65 treo tường/đặt sàn, DOD 90%, mở rộng 16 bộ/dãy, Bảo hiểm PVI 10 năm.",
    "description": "SolaX T-BAT-SYS-LV D150 Pro dung lượng lớn 15kWh thiết kế linh hoạt treo tường hoặc đặt dưới sàn với chuẩn bảo vệ ngoài trời IP65. Hỗ trợ xả sâu DOD 90%, tốc độ sạc/xả 0.5C, mở rộng tới 16 bộ song song cùng Bảo hiểm cháy nổ PVI 10 năm.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/bd98612e40.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Dung lượng lưu trữ",
        "value": "15 kWh (Áp thấp LV)"
      },
      {
        "label": "Kiểu lắp đặt",
        "value": "Treo tường / Đặt dưới sàn (Mở rộng tới 16 bộ/dãy)"
      },
      {
        "label": "Độ xả sâu / Tốc độ sạc xả",
        "value": "DOD 90% / Tối đa 0.5C"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "900 × 540 × 220 mm / 125 kg"
      },
      {
        "label": "Bảo hành & Bảo hiểm",
        "value": "5 năm / 10 năm full combo + Bảo hiểm PVI 10 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-30-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/bd98612e40.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/1054f2912c.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-31",
    "sku": "SOLAX-TB-HR140",
    "name": "Bộ Pin Lưu Trữ Áp Cao Dạng Rack SolaX TB-HR140 (14.3kWh)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Module pin Rack áp cao 14.3kWh IP20, mở rộng đến 14 bộ/dãy (tối thiểu 7 module), DOD 90%, BH 10 năm.",
    "description": "Bộ pin lưu trữ công nghiệp áp cao SolaX TB-HR140 dung lượng 14.3kWh dạng rack chuẩn công nghiệp. Cho phép mở rộng từ 7 đến 14 bộ pin trên một dãy (100kWh – 200kWh/tủ), độ xả sâu DOD 90%, tốc độ sạc xả 0.5C, đồng bộ trực tiếp với Inverter Hybrid 49.9kW / 60kW SolaX.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202506/5daecbf25f.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Điện năng lưu trữ / Module",
        "value": "14.3 kWh"
      },
      {
        "label": "Cấu hình hệ",
        "value": "Dạng Rack (Tối thiểu 7 pcs, mở rộng tối đa 14 bộ/dãy)"
      },
      {
        "label": "Độ xả sâu / Tốc độ sạc xả",
        "value": "DOD 90% / 0.5C / 0.5C"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP20 (Lắp phòng kỹ thuật / tủ rack)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "461 × 228 × 778 mm / 115 kg"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm full combo SolaX"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-31-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202506/5daecbf25f.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/be6deef723.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-32",
    "sku": "SOLAX-TBMS-R15",
    "name": "Bộ Quản Lý Pin Áp Cao BMS SolaX TBMS-R15 (Cho Pin Rack 14.3kWh IP20)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Bộ điều khiển trung tâm BMS gắn rack cho chuỗi pin TB-HR140 14.3kWh IP20.",
    "description": "Bộ quản lý pin BMS chuyên dụng (TBMS-R15) dành cho hệ thống pin lưu trữ dạng Rack TB-HR140 14.3kWh của SolaX Power. Đảm nhiệm giám sát điện áp, nhiệt độ từng cell, cân bằng chuỗi và giao tiếp tốc độ cao với Inverter Hybrid 49.9kW / 60kW SolaX.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/be6deef723.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Model tương thích",
        "value": "Module pin Rack TB-HR140 (14.3kWh)"
      },
      {
        "label": "Số lượng quản lý / dãy",
        "value": "7 đến 14 Module Pin Rack"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP20"
      },
      {
        "label": "Chức năng bảo vệ",
        "value": "Ngắt DC, quá áp/dòng/nhiệt, cân bằng Cell"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-32-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/be6deef723.png",
      "https://vn.solaxpower.com/uploadfile/30/202506/5daecbf25f.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-33",
    "sku": "SOLAX-ESS-TRENE-125K-261K",
    "name": "Tủ Lưu Trữ C&I All-In-One SolaX ESS-TRENE 125kW / 261kWh (IP66)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ ESS công nghiệp 125kW / 261kWh hiệu suất 98%, sạc xả 202A, quá tải 120%, IP66 ngoài trời.",
    "description": "SolaX ESS-TRENE 125kW/261kWh là hệ thống tủ lưu trữ năng lượng công nghiệp All-in-One ngoài trời đạt chuẩn chống bụi nước IP66. Công suất 125kW, hiệu suất 98%, dải pin 650–936V, dòng sạc xả 202A và chịu quá tải 120% trong 1 phút.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202602/6bb9edbe4d.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Công suất / Dung lượng",
        "value": "125 kW / 261 kWh"
      },
      {
        "label": "Hiệu suất hệ thống",
        "value": "98%"
      },
      {
        "label": "Điện áp AC 3 Pha / Dòng max",
        "value": "220/380V – 230/400V / ~189 A"
      },
      {
        "label": "Dải áp Pin / Sạc xả",
        "value": "650 – 936V / 202 A"
      },
      {
        "label": "Khả năng quá tải",
        "value": "120% (trong 1 phút)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66 (Vận hành ngoài trời)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-33-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202602/6bb9edbe4d.png",
      "https://vn.solaxpower.com/uploadfile/30/202606/1d4fb0e2e0.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-34",
    "sku": "SOLAX-TRENE-P100B215-I",
    "name": "Tủ ESS Công Nghiệp SolaX TRENE-P100B215-I (100kW / 215kWh Làm Mát Khí)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ AC-couple C&I 100kW PCS + 215kWh (280Ah), tích hợp EMS, chống cháy 4 cấp, làm mát khí.",
    "description": "SolaX TRENE-P100B215-I thuộc hệ thống tủ lưu trữ AC-couple cho C&I gồm 100kW PCS và 215kWh pin LFP 280Ah. Tích hợp sẵn bộ điều khiển EMS thông minh, hệ thống phòng cháy chữa cháy 4 cấp độ đạt chuẩn lắp đặt ngoài trời, làm mát bằng khí cưỡng bức.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/7dc9868b3d.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cấu hình hệ AC-couple",
        "value": "100 kW PCS + 215 kWh Battery (Cell 280Ah)"
      },
      {
        "label": "Công nghệ tản nhiệt",
        "value": "Làm mát bằng khí (Air Cooling)"
      },
      {
        "label": "Hệ thống điều khiển",
        "value": "EMS Included (Tích hợp sẵn)"
      },
      {
        "label": "An toàn cháy nổ",
        "value": "Chống cháy 4 cấp độ"
      },
      {
        "label": "Môi trường lắp đặt",
        "value": "Tiêu chuẩn ngoài trời (Outdoor Cabinet)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-34-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/7dc9868b3d.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/8bb25ad9d9.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-35",
    "sku": "SOLAX-TRENE-P125B261L",
    "name": "Tủ ESS Công Nghiệp SolaX TRENE-P125B261L (125kW / 261kWh Làm Mát Lỏng)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ AC-couple C&I 125kW PCS + 261kWh (314Ah), EMS tích hợp, chống cháy 4 cấp, làm mát chất lỏng.",
    "description": "SolaX TRENE-P125B261L sử dụng công nghệ làm mát bằng chất lỏng (Liquid Cooling) tiên tiến kết hợp cell LFP 314Ah cho mật độ năng lượng 261kWh và PCS 125kW. Tích hợp sẵn EMS, chống cháy 4 cấp độ, giữ đồng đều nhiệt độ cell giúp kéo dài tối đa tuổi thọ pin.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202607/fde3fb8148.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cấu hình hệ AC-couple",
        "value": "125 kW PCS + 261 kWh Battery (Cell 314Ah)"
      },
      {
        "label": "Công nghệ tản nhiệt",
        "value": "Làm mát bằng chất lỏng (Liquid Cooling)"
      },
      {
        "label": "Hệ thống điều khiển",
        "value": "EMS Included (Tích hợp sẵn)"
      },
      {
        "label": "An toàn cháy nổ",
        "value": "Chống cháy 4 cấp độ"
      },
      {
        "label": "Môi trường lắp đặt",
        "value": "Tiêu chuẩn ngoài trời"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-35-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202607/fde3fb8148.png",
      "https://vn.solaxpower.com/uploadfile/30/202607/f01f29f366.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-36",
    "sku": "SOLAX-AELIO-P50B100",
    "name": "Tủ Hybrid ESS Công Nghiệp SolaX AELIO P50B100 (50kW + 100kWh)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ Hybrid C&I All-in-One 50kW Hybrid + 100kWh LFP (280Ah), tích hợp EMS, chống cháy 4 cấp.",
    "description": "SolaX AELIO P50B100 tích hợp sẵn Inverter Hybrid 50kW cùng khối pin lưu trữ LFP 100kWh (Cell 280Ah) và bộ điều khiển EMS trong một tủ ngoài trời chống cháy 4 cấp độ. Đấu nối trực tiếp tấm pin PV không cần Inverter rời.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cấu hình Hybrid All-in-One",
        "value": "50 kW Hybrid Inverter + 100 kWh LFP (280Ah)"
      },
      {
        "label": "Hệ thống quản lý",
        "value": "EMS Included"
      },
      {
        "label": "An toàn cháy nổ",
        "value": "Chống cháy 4 cấp độ"
      },
      {
        "label": "Môi trường lắp đặt",
        "value": "Tiêu chuẩn ngoài trời (IP55)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-36-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/169eea1e11.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-37",
    "sku": "SOLAX-AELIO-P50B200",
    "name": "Tủ Hybrid ESS Công Nghiệp SolaX AELIO P50B200 (50kW + 200kWh)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ Hybrid C&I 50kW Hybrid + 200kWh LFP (280Ah), EMS tích hợp, chống cháy 4 cấp.",
    "description": "SolaX AELIO P50B200 kết hợp Inverter Hybrid 50kW với dung lượng lưu trữ lớn 200kWh LFP (Cell 280Ah) cho thời gian dự phòng và phát điện giờ cao điểm lên tới 4 giờ liên tục. Tích hợp EMS & chống cháy 4 cấp ngoài trời.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cấu hình Hybrid All-in-One",
        "value": "50 kW Hybrid Inverter + 200 kWh LFP (280Ah)"
      },
      {
        "label": "Hệ thống quản lý",
        "value": "EMS Included"
      },
      {
        "label": "An toàn cháy nổ",
        "value": "Chống cháy 4 cấp độ"
      },
      {
        "label": "Môi trường lắp đặt",
        "value": "Tiêu chuẩn ngoài trời"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-37-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/169eea1e11.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-38",
    "sku": "SOLAX-AELIO-P60B100",
    "name": "Tủ Hybrid ESS Công Nghiệp SolaX AELIO P60B100 (60kW + 100kWh)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ Hybrid C&I 60kW Hybrid + 100kWh LFP (280Ah), tích hợp EMS, chuẩn ngoài trời.",
    "description": "SolaX AELIO P60B100 nâng cấp công suất Hybrid lên 60kW đi kèm 100kWh pin LFP 280Ah và bộ EMS tích hợp. Giải pháp trọn gói cho doanh nghiệp lắp mới hệ mặt trời có lưu trữ C&I.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cấu hình Hybrid All-in-One",
        "value": "60 kW Hybrid Inverter + 100 kWh LFP (280Ah)"
      },
      {
        "label": "Hệ thống quản lý",
        "value": "EMS Included"
      },
      {
        "label": "Môi trường lắp đặt",
        "value": "Tủ ngoài trời chống cháy 4 cấp độ"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-38-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/169eea1e11.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-39",
    "sku": "SOLAX-AELIO-P60B200",
    "name": "Tủ Hybrid ESS Công Nghiệp SolaX AELIO P60B200 (60kW + 200kWh)",
    "brand": "SolaX",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ Hybrid C&I đỉnh cao 60kW Hybrid + 200kWh LFP (280Ah), EMS tích hợp, chống cháy 4 cấp.",
    "description": "SolaX AELIO P60B200 là phiên bản cấu hình tối đa của dòng AELIO: Hybrid 60kW kết hợp 200kWh pin LFP 280Ah, EMS tích hợp và hệ thống phòng cháy 4 cấp độ chuẩn ngoài trời.",
    "image": "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cấu hình Hybrid All-in-One",
        "value": "60 kW Hybrid Inverter + 200 kWh LFP (280Ah)"
      },
      {
        "label": "Hệ thống quản lý",
        "value": "EMS Included"
      },
      {
        "label": "An toàn cháy nổ",
        "value": "Chống cháy 4 cấp độ"
      },
      {
        "label": "Môi trường lắp đặt",
        "value": "Tiêu chuẩn ngoài trời"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-39-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202505/01964b504a.png",
      "https://vn.solaxpower.com/uploadfile/30/202505/169eea1e11.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-40",
    "sku": "SOLAX-RACK-7MOD",
    "name": "Khung Giàn Pin Chính Hãng SolaX (Battery Rack 7 Module)",
    "brand": "SolaX",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Hệ khung tủ Rack thép sơn tĩnh điện chính hãng SolaX lắp 7 module pin TB-HR140 & 1 BMS.",
    "description": "Battery Rack for 7 Battery Module là hệ giàn khung thép chịu lực chính hãng do SolaX Power sản xuất đồng bộ cho cụm pin áp cao TB-HR140 (7 tầng pin 14.3kWh + tầng BMS đáy), đảm bảo tải trọng gần 1 tấn và thông gió an toàn.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Sức chứa thiết kế",
        "value": "7 Module Pin TB-HR140 + 1 BMS TBMS-R15"
      },
      {
        "label": "Kết cấu vật liệu",
        "value": "Thép chịu lực sơn tĩnh điện chính hãng SolaX"
      },
      {
        "label": "Ứng dụng",
        "value": "Hệ lưu trữ áp cao 100kWh"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-40-std",
        "label": "Khung",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "image": "https://vn.solaxpower.com/uploadfile/30/202506/8016137930.png",
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202506/8016137930.png",
      "https://vn.solaxpower.com/uploadfile/30/202506/5daecbf25f.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-41",
    "sku": "SOLAX-METER-1P",
    "name": "Đồng Hồ Bám Tải 1 Phase Chính Hãng SolaX (Smart Meter + CT)",
    "brand": "SolaX",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ thông minh 1 pha (CHNT DDSU666 / SolaX Meter) đo đếm & bám tải Zero Export chính xác.",
    "description": "Bộ đồng hồ đo đếm 1 pha chính hãng cung cấp cho biến tần SolaX (CHNT DDSU666 / M1-40), kết nối trực tiếp RS485 giúp thực hiện chức năng bám tải không phát ngược lưới (Zero Export) và theo dõi phụ tải tiêu thụ theo thời gian thực trên SolaX Cloud.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Loại pha / Điện áp",
        "value": "1 Pha 220V–240V / 50–60Hz"
      },
      {
        "label": "Giao tiếp",
        "value": "RS485 Modbus RTU (Tương thích Inverter SolaX)"
      },
      {
        "label": "Chức năng",
        "value": "Bám tải Zero Export & đo điện năng 2 chiều"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-41-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "image": "https://vn.solaxpower.com/uploadfile/30/202506/7f7c6b7803.png",
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202506/7f7c6b7803.png",
      "https://vn.solaxpower.com/uploadfile/30/202506/adddb9033a.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-42",
    "sku": "SOLAX-METER-3P-100A",
    "name": "Đồng Hồ Meter 3 Phase + CT 100A Chính Hãng SolaX",
    "brand": "SolaX",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ Meter 3 pha kèm 3 kẹp dòng CT 100A SolaX cho hệ hòa lưới bám tải & Hybrid 3 pha.",
    "description": "Bộ đồng hồ 3 pha kèm biến dòng CT 100A chính hãng SolaX giúp đo đếm công suất từng pha và điều khiển bám tải 3 pha chính xác cho các dòng X3-MIC, X3-PRO và X3-NEO.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Loại pha / Điện áp",
        "value": "3 Pha 3×220/380V – 230/400V"
      },
      {
        "label": "Biến dòng đi kèm",
        "value": "3 × CT 100A chính hãng"
      },
      {
        "label": "Giao tiếp",
        "value": "RS485"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-42-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "image": "https://vn.solaxpower.com/uploadfile/30/202506/adddb9033a.png",
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202506/adddb9033a.png",
      "https://vn.solaxpower.com/uploadfile/30/202506/a3b220a442.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-43",
    "sku": "SOLAX-METER-3P-200A",
    "name": "Đồng Hồ Meter 3 Phase + CT 200A (CHINT) SolaX",
    "brand": "SolaX",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ Meter 3 pha CHINT DTSU666-CT kèm 3 biến dòng CT 200A cho hệ 3 pha công suất lớn.",
    "description": "Bộ đồng hồ 3 pha CHINT DTSU666-CT kèm 3 biến dòng CT 200A dùng cho các hệ thống điện mặt trời 3 pha dòng tổng lớn từ 50kW đến 120kW+, đảm bảo bám tải Zero Export ổn định và tin cậy cao.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Model đồng hồ",
        "value": "CHINT DTSU666-CT 3 Pha"
      },
      {
        "label": "Biến dòng đi kèm",
        "value": "3 × CT 200A"
      },
      {
        "label": "Giao tiếp",
        "value": "RS485 Modbus RTU"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-43-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "image": "https://vn.solaxpower.com/uploadfile/30/202506/a3b220a442.png",
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202506/a3b220a442.png",
      "https://vn.solaxpower.com/uploadfile/30/202506/adddb9033a.png"
    ]
  },
  {
    "id": "prod-solax-1794900083047-44",
    "sku": "SOLAX-EMS1000-PRO",
    "name": "Bộ Điều Khiển Tập Trung DataHub / EMS 1000 Pro SolaX",
    "brand": "SolaX",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ thu thập dữ liệu & quản lý năng lượng C&I SolaX EMS 1000 Pro (8×RS485, CAN-FD, LAN/4G).",
    "description": "SolaX DataHub / EMS 1000 Pro là bộ não quản lý năng lượng và giám sát tập trung cho dự án điện mặt trời & ESS thương mại công nghiệp (C&I). Hỗ trợ tối đa 8 cổng RS485, CAN-FD, LAN và 4G giúp điều khiển Zero Export đa inverter, giới hạn phát lưới EVN và phối hợp hệ lưu trữ lớn.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SolaX"
      },
      {
        "label": "Cổng truyền thông",
        "value": "8 × RS485, 2 × CAN-FD, 1 × CAN 2.0, LAN & 4G"
      },
      {
        "label": "Khả năng quản lý",
        "value": "Lên tới 120+ Inverter / Thiết bị C&I"
      },
      {
        "label": "Chức năng cốt lõi",
        "value": "Zero Export đa máy, điều độ ESS & giám sát SolaX Cloud"
      },
      {
        "label": "Ngõ I/O điều khiển",
        "value": "Digital Input/Output (DRM, Relay bảo vệ công suất ngược)"
      }
    ],
    "variants": [
      {
        "id": "prod-solax-1794900083047-44-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Trung Quốc / Chuẩn Châu Âu (SolaX Power)"
      }
    ],
    "image": "https://vn.solaxpower.com/uploadfile/30/202506/2beb847408.png",
    "images": [
      "https://vn.solaxpower.com/uploadfile/30/202506/2beb847408.png",
      "https://vn.solaxpower.com/uploadfile/30/202506/8914f1f3e4.png"
    ]
  },
  {
    "id": "prod-1794911093009",
    "sku": "SEN12K",
    "name": "Inverter hybrid 12kW 1 pha Senergy SE 12K PRO G2",
    "brand": "Senergy",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Senergy, thuộc tập đoàn APD danh tiếng, là chuyên gia hàng đầu về Inverter Hybrid với hơn 400 kỹ sư R&D đẳng cấp quốc tế. Các sản phẩm của Senergy đạt chuẩn công nghiệp châu Âu, tối ưu hiệu suất và rút ngắn thời gian hoàn vốn cho hệ thống điện mặt trời.",
    "description": "Senergy, thuộc tập đoàn APD danh tiếng, là chuyên gia hàng đầu về Inverter Hybrid với hơn 400 kỹ sư R&D đẳng cấp quốc tế. Các sản phẩm của Senergy đạt chuẩn công nghiệp châu Âu, tối ưu hiệu suất và rút ngắn thời gian hoàn vốn cho hệ thống điện mặt trời. AN VUI SOLAR hân hạnh giới thiệu Inverter 12kW 1 pha Hybrid Senergy 12K PRO G2 12kW – siêu phẩm hội tụ công nghệ vượt trội, hiệu quả đầu tư cao và độ bền ấn tượng. Dải điện áp rộng.\nHiệu suất tối đa 97.6%\nDòng sạc/xả pin lưu trữ tối đa 250A.\nDòng điện PV lớn, tương thích với các tấm pin mặt trời công suất cao.\nBiến tần 12kW 1 pha này tương thích pin Lithium/Lead-acid hoặc các loại pin lưu trữ khác.",
    "image": "https://thienhasolar.com/anh/sp/senergy-se-12k-pro-g2-1.jpg",
    "images": [
      "https://thienhasolar.com/anh/sp/senergy-se-12k-pro-g2-1.jpg",
      "https://gwsolar.vn/wp-content/uploads/2026/01/Inverter-hybrid-12kW-1-pha-Senergy-SE-12K-PRO-G2-768x768.jpg"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Senergy"
      },
      {
        "label": "Model",
        "value": "SE-12K-PRO-G2"
      },
      {
        "label": "Công suất",
        "value": "12kW"
      },
      {
        "label": "Công suất PV lắp đặt tối đa",
        "value": "24000W"
      },
      {
        "label": "Công suất PV khả dụng",
        "value": "19200W"
      },
      {
        "label": "Điện áp PV Max",
        "value": "500V"
      },
      {
        "label": "Dòng điện đầu vào tối đa",
        "value": "20A"
      },
      {
        "label": "Số MPPT/String",
        "value": "3/2"
      },
      {
        "label": "Dòng sạc/ xả tối đa",
        "value": "250A/250A"
      },
      {
        "label": "Hiệu suất",
        "value": "98.0%"
      },
      {
        "label": "Cấp chống nước",
        "value": "IP66"
      },
      {
        "label": "Kích thước",
        "value": "443*679*210 mm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794911093009-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794817629833",
    "sku": "AE580",
    "name": "Tấm pin năng lượng mặt trời AE 580W | AE Solar N-type",
    "brand": "AE Solar",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin năng lượng mặt trời AE Solar 580W bảo hành 15 năm vật lý và bảo hành 30 năm hiệu suất trên 87.4% theo chính sánh từ nhà sản xuất AE Solar và AN VUI SOLAR. Pin AE Solar có thể quét mã vạch trên tấm pin để kiểm tra thời gian bảo hành cũng như check hàng giả, hàng nhá",
    "description": "Tấm pin AE 580W – AE CMD-144BDS-580W đến từ thương hiệu AE Solar cùng công nghệ N-type TOPCon tiên tiến, hai mặt kính cường lực, công suất 580W mạnh mẽ. Một lựa chọn tối ưu cho các dự án năng lượng mặt trời dân dụng và công nghiệp nhỏ, mang lại hiệu quả kinh tế vượt trội. Pin AE 580W là tấm pin mặt trời được sử dụng phổ biến hiện nay cho Điện mặt trời dân dụng và công nghiệp. AN VUI SOLAR là nhà phân phối chính hãng tấm pin AE Solar tại Việt Nam",
    "image": "https://dmtsolar.com/uploads/102tech/images/lap_dien_nang_luong_mat_troi/tam-pin-panel/aesolar/580w/Tam-pin-nang-luong-mat-troi-ae-580w-h1.jpg",
    "images": [
      "https://dmtsolar.com/uploads/102tech/images/lap_dien_nang_luong_mat_troi/tam-pin-panel/aesolar/580w/Tam-pin-nang-luong-mat-troi-ae-580w-h1.jpg"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AE Solar"
      },
      {
        "label": "Model",
        "value": "AE CMD-144BDS-580W"
      },
      {
        "label": "Công suất",
        "value": "580W"
      },
      {
        "label": "Loại cell",
        "value": "Mono-crystalline"
      },
      {
        "label": "Hiệu suất",
        "value": "22.47%"
      },
      {
        "label": "Kích thước",
        "value": "2278 x 11133 x 30 mm"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm"
      },
      {
        "label": "Bảo hành hiệu suất",
        "value": "30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794817629833-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794813275303",
    "sku": "CANA710",
    "name": "Pin năng lượng mặt trời Canadian 710W – 715W",
    "brand": "Canadian Solar",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Canadian Solar là 1 trong 5 nhà sản xuất tấm pin năng lượng mặt trời lớn nhất thế giới, tấm pin Canadian 710W, 715W TOPBiHiKu 7",
    "description": "Canadian Solar là 1 trong 5 nhà sản xuất tấm pin năng lượng mặt trời lớn nhất thế giới, tấm pin Canadian 710W, 715W TOPBiHiKu 7 mang đến cho khách hàng những đỉnh cao công nghệ PV nhất như cell pin N-type, 2 mặt kính tăng hiệu suất và sản lượng điện thêm 30%. Tấm pin Canadian 710W, 715W công suất lớn phù hợp cho các công trình áp mái dân dụng và công nghiệp, giúp tiết kiệm chi phí vật tư và nhân công.",
    "image": "https://japangreenpower.com.vn/wp-content/uploads/2025/02/22-768x768.png",
    "images": [
      "https://japangreenpower.com.vn/wp-content/uploads/2025/02/22-768x768.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2025/02/24-768x768.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2025/02/12-2-768x768.png"
    ],
    "warranty": "Bảo hành chính hãng 12 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Canadian Solar"
      },
      {
        "label": "Model",
        "value": "CS7N-710TB-AG"
      },
      {
        "label": "Công suất",
        "value": "710W"
      },
      {
        "label": "Loại cell",
        "value": "Mono-crystalline"
      },
      {
        "label": "Hiệu suất",
        "value": "22.9%"
      },
      {
        "label": "Kích thước",
        "value": "2384 x 1303 x 33 mm"
      },
      {
        "label": "Bảo hành",
        "value": "12 năm"
      },
      {
        "label": "Bảo hành hiệu suất",
        "value": "30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794813275303-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794811175777",
    "sku": "ASTRO625",
    "name": "Tấm Pin Năng Lượng Mặt Trời Astronergy 625W 2 Mặt Kính",
    "brand": "Astronergy",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm Pin Năng Lượng Mặt Trời Astronergy 625W 2 Mặt Kính thuộc dòng CHSM66RN(DG)/F-BH – Bifacial Series, ứng dụng công nghệ N-type TOPCon 4.0 thế hệ mới.",
    "description": "Tấm Pin Năng Lượng Mặt Trời Astronergy 625W 2 Mặt Kính thuộc dòng CHSM66RN(DG)/F-BH – Bifacial Series, ứng dụng công nghệ N-type TOPCon 4.0 thế hệ mới. Thiết kế 2 mặt kính (Bifacial Double-Glass) giúp khai thác thêm điện năng từ mặt sau, gia tăng sản lượng điện thực tế lên đến 5–25% tùy điều kiện lắp đặt.Với công suất 625W, hiệu suất cao và suy hao thấp, sản phẩm phù hợp cho các dự án điện mặt trời công nghiệp và trang trại quy mô lớn.",
    "image": "https://prosolar.vn/storage/uploads/2026-04-21/img804.jpg",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-04-21/img804.jpg"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Astronergy (CHINT Group – Trung Quốc)"
      },
      {
        "label": "Công suất",
        "value": "625 W"
      },
      {
        "label": "Loại tấm pin",
        "value": "2 mặt kính (Double-Glass Bifacial)"
      },
      {
        "label": "Điện áp mạch hở (Voc)",
        "value": "49.19 V"
      },
      {
        "label": "Trọng lượng",
        "value": "32.8 kg"
      },
      {
        "label": "Hiệu suất module",
        "value": "23.1%"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm sản phẩm, 30 năm hiệu suất tuyến tính"
      }
    ],
    "variants": [
      {
        "id": "prod-1794811175777-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794811035355",
    "sku": "ASTRO620",
    "name": "Tấm Pin Năng Lượng Mặt Trời Astronergy 620W 2 Mặt Kính",
    "brand": "Astronergy",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm Pin Năng Lượng Mặt Trời Astronergy 620W 2 Mặt Kính N-Type TOPCon – CHSM66RN(DG)/F-BH là dòng module thế hệ mới thuộc series N7 của Astronergy, ứng dụng công nghệ n-type TOPCon 4.0 kết hợp thiết kế 2 mặt kính Bifacial Double Glass, mang lại hiệu suất chuyển đổi lên tới 23.0% và khả năng tăng sản lượng điện từ mặt sau lên đến 25%",
    "description": "Tấm Pin Năng Lượng Mặt Trời Astronergy 620W 2 Mặt Kính N-Type TOPCon – CHSM66RN(DG)/F-BH là dòng module thế hệ mới thuộc series N7 của Astronergy, ứng dụng công nghệ n-type TOPCon 4.0 kết hợp thiết kế 2 mặt kính Bifacial Double Glass, mang lại hiệu suất chuyển đổi lên tới 23.0% và khả năng tăng sản lượng điện từ mặt sau lên đến 25%. Sản phẩm được tối ưu cho các dự án điện mặt trời dân dụng, thương mại và công nghiệp quy mô lớn, giúp giảm chi phí BOS nhờ thiết kế điện áp thấp (Low Voc Design), đồng thời tăng số lượng tấm pin năng lượng mặt trời trên mỗi chuỗi, từ đó tối ưu hóa chi phí đầu tư hệ thống. Với công nghệ TOPCon thế hệ mới, khả năng chống PID vượt trội, độ suy giảm thấp cùng chế độ bảo hành lên đến 30 năm, đây là một trong những dòng tấm pin mặt trời hiệu suất cao được nhiều chủ đầu tư lựa chọn hiện nay.",
    "image": "https://solarmienbac.vn/wp-content/uploads/2025/11/1-2025-11-03T100631.691.png",
    "images": [
      "https://solarmienbac.vn/wp-content/uploads/2025/11/1-2025-11-03T100631.691.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Astronergy (CHINT Group)"
      },
      {
        "label": "Công suất",
        "value": "620 W"
      },
      {
        "label": "Loại tấm pin",
        "value": "2 mặt kính Bifacial"
      },
      {
        "label": "Điện áp mạch hở (Voc)",
        "value": "49.04 V"
      },
      {
        "label": "Kích thước (L x W x H)",
        "value": "2382 × 1134 × 30 mm"
      },
      {
        "label": "Trọng lượng",
        "value": "32.8 kg"
      },
      {
        "label": "Hiệu suất module",
        "value": "23.0%"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794811035355-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794810801906",
    "sku": "ASTRO610",
    "name": "Tấm Pin Năng Lượng Mặt Trời Astronergy Solar 610W 2 Mặt Kính",
    "brand": "Astronergy",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm Pin Năng Lượng Mặt Trời Astronergy Solar 610W 2 Mặt Kính (ASTRO N7 610W) thuộc dòng Bifacial Series, ứng dụng công nghệ N-Type TOPCon 4.0 tiên tiến. Với thiết kế Double-Glass, sản phẩm đạt hiệu suất module đến 22.6%, suy hao công suất thấp ≤0.4%/năm và bảo hành hiệu suất 30 năm. Đây là lựa chọn lý tưởng cho các dự án thương mại, công nghiệp và trang trại điện mặt trời cần sản lượng điện ổn định, lâu dài.",
    "description": "Tấm Pin Năng Lượng Mặt Trời Astronergy Solar 610W 2 Mặt Kính mang đến giải pháp điện mặt trời hiện đại\nvới công nghệ TOPCon 4.0, hiệu suất 22.6% và thiết kế Double-Glass. Đây là lựa chọn lý tưởng cho\ncác dự án cần sản lượng ổn định, độ bền vượt trội và chi phí đầu tư hiệu quả.\nTấm Pin Năng Lượng Mặt Trời Astronergy Solar 610W 2 Mặt Kính (ASTRO N7 610W) thuộc dòng Bifacial Series, ứng dụng công nghệ N-Type TOPCon 4.0 tiên tiến. Với thiết kế Double-Glass, sản phẩm đạt hiệu suất module đến 22.6%, suy hao công suất thấp ≤0.4%/năm và bảo hành hiệu suất 30 năm. Đây là lựa chọn lý tưởng cho các dự án thương mại, công nghiệp và trang trại điện mặt trời cần sản lượng điện ổn định, lâu dài.",
    "image": "https://prosolar.vn/storage///uploads/2025-12-17/1-2025-11-19T144006.439-2048x2048.png",
    "images": [
      "https://prosolar.vn/storage///uploads/2025-12-17/1-2025-11-19T144006.439-2048x2048.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Astronergy (Chint Group – Trung Quốc)"
      },
      {
        "label": "Công suất",
        "value": "610 W"
      },
      {
        "label": "Loại tấm pin",
        "value": "2 mặt kính (Double-Glass Bifacial)"
      },
      {
        "label": "Điện áp mạch hở (Voc)",
        "value": "48.62 V"
      },
      {
        "label": "Kích thước (L x W x H)",
        "value": "2382 × 1134 × 30 mm"
      },
      {
        "label": "Trọng lượng",
        "value": "32.8 kg"
      },
      {
        "label": "Hiệu suất module",
        "value": "22.6%"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm sản phẩm, 30 năm hiệu suất tuyến tính"
      }
    ],
    "variants": [
      {
        "id": "prod-1794810801906-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794810424805",
    "sku": "ASTRO595",
    "name": "Tấm Pin Năng Lượng Mặt Trời Astronergy 595W 2 Mặt Kính",
    "brand": "Astronergy",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm Pin Năng Lượng Mặt Trời Astronergy 595W 2 Mặt Kính N-Type TOPCon – CHSM72N(DG)/F-BH là dòng module công suất cao thuộc thế hệ N5 mới nhất của Astronergy, được phát triển trên nền tảng công nghệ n-type TOPCon 4.0.",
    "description": "Tấm Pin Năng Lượng Mặt Trời Astronergy 595W 2 Mặt Kính N-Type TOPCon – CHSM72N(DG)/F-BH là dòng module công suất cao thuộc thế hệ N5 mới nhất của Astronergy, được phát triển trên nền tảng công nghệ n-type TOPCon 4.0. Sản phẩm sở hữu công suất danh định lên đến 595W, hiệu suất chuyển đổi đạt 23.0%, kết hợp thiết kế 2 mặt kính (Bifacial Double Glass) giúp tăng sản lượng điện từ 5% đến 25% nhờ khả năng hấp thụ bức xạ phản xạ từ mặt sau. Với cấu trúc kính kép bền bỉ, khả năng chống suy giảm PID, hiệu suất ổn định trong môi trường nhiệt độ cao và bảo hành hiệu suất lên đến 30 năm, đây là lựa chọn lý tưởng cho các hệ thống tấm pin năng lượng mặt trời dân dụng, thương mại và điện mặt trời công nghiệp quy mô lớn. Sản phẩm được thiết kế nhằm tối ưu hóa chi phí đầu tư trên mỗi kWp, giảm số lượng module cần lắp đặt và gia tăng sản lượng điện trong suốt vòng đời hệ thống. Đây là một trong những dòng tấm pin mặt trời hiệu suất cao đang được ứng dụng rộng rãi trong các dự án điện mặt trời mái nhà và điện mặt trời trang trại.",
    "image": "https://hacuco.com/wp-content/uploads/2026/03/Ta%CC%82%CC%81m-pin-na%CC%86ng-lu%CC%9Bo%CC%9B%CC%A3ng-ma%CC%A3%CC%86t-tro%CC%9B%CC%80i-Astronergy-595W-N5.webp",
    "images": [
      "https://hacuco.com/wp-content/uploads/2026/03/Ta%CC%82%CC%81m-pin-na%CC%86ng-lu%CC%9Bo%CC%9B%CC%A3ng-ma%CC%A3%CC%86t-tro%CC%9B%CC%80i-Astronergy-595W-N5.webp"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Astronergy (CHINT Group)"
      },
      {
        "label": "Công suất",
        "value": "595 W"
      },
      {
        "label": "Loại tấm pin",
        "value": "2 mặt kính Bifacial Double Glass"
      },
      {
        "label": "Điện áp mạch hở (Voc)",
        "value": "51.90 V"
      },
      {
        "label": "Kích thước (L x W x H)",
        "value": "2278 × 1134 × 30 mm"
      },
      {
        "label": "Trọng lượng",
        "value": "32.1 kg"
      },
      {
        "label": "Hiệu suất module",
        "value": "23.0 %"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794810424805-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794806244967",
    "sku": "AIKO640",
    "name": "Tấm pin năng lượng mặt trời AIKO 640W",
    "brand": "AIKO",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Công nghệ mới đến từ AIKO mang đến hiệu suất cao hơn 2 – 3% so với tấm pin PERC và TOPCon, tạo ra sản lượng điện lớn hơn. Hoạt động hiểu qua ngay cả những khoảng thời gian sáng sớm và chiều muộn.",
    "description": "Tấm pin năng lượng mặt trời AIKO 640W thuộc seri COMET phân khúc PV cao cấp cho hệ thống dân dụng và công nghiệp. Tấm pin AIKO 640W sở hữu các công nghệ độc quyền hàng đầu hiện nay N-Type ABC (All-Back-Contact), mang đến hiệu suất vượt trội 23.7%, tạo ra nhiều điện hơn, tối ưu chi phí và lợi ích lâu dài cho người dùng.",
    "image": "https://powertech.vn/upload/product/aiko-seo-9815-2954-2515.png",
    "images": [
      "https://powertech.vn/upload/product/aiko-seo-9815-2954-2515.png",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3Lqm3L1MoPj9kFHxRhf3zSkT8T8M_PUK80fyrwT5T-rgXD8kug1qe2jL1&s=10"
    ],
    "warranty": "Bảo hành chính hãng 3 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AIKO"
      },
      {
        "label": "Model",
        "value": "AIKO-G640-MCH72Mw"
      },
      {
        "label": "Công suất",
        "value": "640Wp"
      },
      {
        "label": "Công nghệ",
        "value": "N-type ABC"
      },
      {
        "label": "Hiệu suất",
        "value": "23.7%"
      },
      {
        "label": "Kích thước",
        "value": "2382*1134×30 mm"
      },
      {
        "label": "Trọng lượng",
        "value": "28.1 kg"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm"
      },
      {
        "label": "Bảo hành hiệu suất",
        "value": "30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794806244967-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794797277144",
    "sku": "GCL625",
    "name": "Tấm pin năng lượng mặt trời GCL 625W",
    "brand": "GCL",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin năng lượng mặt trời GCL 625W là một trong những dòng module công suất lớn được nhiều chủ đầu tư lựa chọn cho các hệ thống điện mặt trời dân dụng và thương mại quy mô nhỏ. Sản phẩm được áp dụng công nghệ N-Type TOPCon mới, mang đến hiệu suất chuyển đổi cao trên 23%, khả năng vận hành ổn định và tuổi thọ dài lâu",
    "description": "Tấm pin năng lượng mặt trời GCL 625W là một trong những dòng module công suất lớn được nhiều chủ đầu tư lựa chọn cho các hệ thống điện mặt trời dân dụng và thương mại quy mô nhỏ. Sản phẩm được áp dụng công nghệ N-Type TOPCon mới, mang đến hiệu suất chuyển đổi cao trên 23%, khả năng vận hành ổn định và tuổi thọ dài lâu. Với thiết kế hai mặt kính (Dual Glass) kết hợp khung nhôm anodized cao cấp, GCL 625W không chỉ giúp tăng độ bền mà còn nâng cao khả năng chống chịu trước các điều kiện môi trường khắc nghiệt như nhiệt độ cao, độ ẩm lớn và môi trường ven biển. Tấm pin GCL NT12R/66GDF625W hoàn toàn là một lựa chọn đáng giá cho hộ gia đình mong muốn lắp điện mặt trời hiện nay.",
    "image": "https://pv.market/_next/image?url=https%3A%2F%2Fpub-c46f51510b1244d48727848c45cd8ceb.r2.dev%2Fproduct-listings%2F3b455183-5e0f-4fcc-a099-011e1367534a.webp&w=640&q=75",
    "images": [
      "https://pv.market/_next/image?url=https%3A%2F%2Fpub-c46f51510b1244d48727848c45cd8ceb.r2.dev%2Fproduct-listings%2F3b455183-5e0f-4fcc-a099-011e1367534a.webp&w=640&q=75"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GCL"
      },
      {
        "label": "Model",
        "value": "NT12R/66GDF-625W"
      },
      {
        "label": "Công suất",
        "value": "625Wp"
      },
      {
        "label": "Công nghệ",
        "value": "N-type TOPCon"
      },
      {
        "label": "Hiệu suất",
        "value": "23.1%"
      },
      {
        "label": "Kích thước",
        "value": "2382*1134*30 mm"
      },
      {
        "label": "Trọng lượng",
        "value": "32.5 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-1794797277144-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794796560481",
    "sku": "JA625",
    "name": "Tấm Pin Năng Lượng Mặt Trời JA Solar 625W 2 Mặt Kính",
    "brand": "JA Solar",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin năng lượng mặt trời JA Solar 625W 2 mặt kính là module bifacial sử dụng tế bào quang điện Mono n-type Bycium+, cấu hình MBB Half-Cell 16BB. Sản phẩm có công suất danh định 625W, hiệu suất module 22.4%, kính đôi 2.0 mm và độ song mặt 80% ±5%.",
    "description": "Tấm pin năng lượng mặt trời JA Solar 625W 2 mặt kính là module bifacial sử dụng tế bào quang điện Mono n-type Bycium+, cấu hình MBB Half-Cell 16BB. Sản phẩm có công suất danh định 625W, hiệu suất module 22.4%, kính đôi 2.0 mm và độ song mặt 80% ±5%. Nếu bạn đang tìm tấm pin năng lượng mặt trời cho dự án dân dụng, thương mại hoặc công nghiệp, JA Solar 625W là lựa chọn công suất cao để cân nhắc. Khi thiết kế hệ thống, cần kiểm tra điện áp và dòng điện của chuỗi pin theo điều kiện nhiệt độ thực tế và giới hạn đầu vào inverter.",
    "image": "https://japangreenpower.com.vn/wp-content/uploads/2026/01/89-4-768x768.png",
    "images": [
      "https://japangreenpower.com.vn/wp-content/uploads/2026/01/89-4-768x768.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2026/01/90-4-768x768.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2026/01/91-4-768x768.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "JA Solar"
      },
      {
        "label": "Loại tấm pin",
        "value": "Hai mặt kính (Double Glass), bifacial"
      },
      {
        "label": "Điện áp mạch hở (Voc)",
        "value": "52.27 V"
      },
      {
        "label": "Trọng lượng",
        "value": "34.6 kg"
      },
      {
        "label": "Hiệu suất module",
        "value": "22.4%"
      }
    ],
    "variants": [
      {
        "id": "prod-1794796560481-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1793773719033",
    "sku": "Longi650",
    "name": "Tấm pin năng lượng mặt trời Longi 650W, mã LR8-66HVD-650M, 2 mặt kính",
    "brand": "Longi",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin năng lượng mặt trời LONGi Hi-MO X10 Scientist LR8-66HVD-650M công suất 650W, hiệu suất 24,06%, sử dụng công nghệ N-type TaiRay, HPBC2.0+ 0BB, thiết kế hai mặt kính và khả năng phát điện hai mặt. Sản phẩm phù hợp cho hệ thống điện mặt trời dân dụng, thương mại và nhà xưởng cần tối ưu diện tích mái, tăng sản lượng và vận hành ổn định lâu dài.",
    "description": "Trong thiết kế một hệ thống điện mặt trời LONGi, tấm pin chính là thành phần then chốt trực tiếp chuyển đổi quang năng thành điện năng. Việc chọn đúng module có công suất cao, suy giảm công suất thấp và độ bền vượt trội sẽ quyết định trực tiếp đến sản lượng điện thu được cũng như thời gian hoàn vốn (ROI) của chủ đầu tư. Nổi bật trong phân khúc công suất lớn hiện nay, tấm pin năng lượng mặt trời LONGi 650W thuộc dòng LONGi Hi-MO X10 Scientist (Mã sản phẩm: LONGi LR8-66HVD 650M) đang là giải pháp được nhiều kỹ sư ưu tiên cho các dự án đòi hỏi khắt khe về hiệu suất và diện tích.",
    "image": "https://bizweb.dktcdn.net/thumb/grande/100/506/403/products/x10-lr8-66hvd-640-2.png?v=1767773600100",
    "images": [
      "https://bizweb.dktcdn.net/thumb/grande/100/506/403/products/x10-lr8-66hvd-640-2.png?v=1767773600100",
      "https://bizweb.dktcdn.net/thumb/large/100/506/403/products/tam-pin-longi-hi-mo-x10-1.png?v=1754384908020"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Longi"
      },
      {
        "label": "Model",
        "value": "LR8-66HVD-650M"
      },
      {
        "label": "Công suất tối đa (Pmax)",
        "value": "650W"
      },
      {
        "label": "Hiệu suất module",
        "value": "24,06%"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-type TaiRay Wafer, HPBC2.0+ 0BB"
      },
      {
        "label": "Cấu trúc",
        "value": "Tấm pin LONGi 2 mặt kính (Dual Glass 2.0 + 2.0mm)"
      },
      {
        "label": "Độ phản hồi mặt sau (Bifaciality)",
        "value": "70 ± 5%"
      },
      {
        "label": "Điện áp hở mạch (Voc)",
        "value": "54,22V"
      },
      {
        "label": "òng điện ngắn mạch (Isc)",
        "value": "15,14A"
      },
      {
        "label": "Điện áp tại $P_{max}$ (Vmp)",
        "value": "44,87V"
      },
      {
        "label": "Dòng điện tại $P_{max}$ (Imp)",
        "value": "14,49A"
      },
      {
        "label": "Kích thước & Trọng lượng",
        "value": "2382 × 1134 × 30 mm"
      }
    ],
    "variants": [
      {
        "id": "prod-1793773719033-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898393374-100",
    "sku": "PYL-16KWH-314A",
    "name": "Pin Lưu Trữ Pylontech 16kWh - 314Ah (51.2V IP65)",
    "brand": "Pylontech",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ Lithium LiFePO4 áp thấp Pylontech 16.07kWh (51.2V - 314Ah) chuẩn IP65 chống bụi nước, dòng xả mạnh mẽ 200A, tích hợp dập lửa Aerosol, bảo hành chính hãng 10 năm.",
    "description": "Pin lưu trữ năng lượng mặt trời Pylontech 16kWh (Fidus Plus FB-L-16 / 51.2V - 314Ah) là dòng pin áp thấp cao cấp sử dụng cell LFP 314Ah thế hệ mới, đạt tuổi thọ trên 8.000 chu kỳ sạc/xả (DoD 95–100%). Vỏ máy đạt chuẩn IP65 chống ăn mòn C5-M giúp lắp đặt linh hoạt trong nhà và ngoài trời có mái che, tích hợp hệ thống chữa cháy tự động Aerosol an toàn tuyệt đối và giao tiếp CAN/RS485 tương thích hầu hết biến tần Hybrid.",
    "image": "https://prosolar.vn/storage/uploads/2026-03-17/Untitled.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-03-17/Untitled.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Pylontech"
      },
      {
        "label": "Model",
        "value": "Pylontech 16kWh - 314Ah (Fidus Plus)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 314Ah"
      },
      {
        "label": "Dung lượng danh định",
        "value": "16.076 kWh (51.2V - 314Ah)"
      },
      {
        "label": "Độ sâu xả (DoD)",
        "value": "95% – 100%"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "200A (Đỉnh 300A trong 15s)"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 8.000 chu kỳ (25°C)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Lắp trong nhà & ngoài trời)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "435 × 240 × 900 mm / ~130 kg"
      },
      {
        "label": "Giao tiếp & An toàn",
        "value": "CAN / RS485, tích hợp dập lửa Aerosol"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898393374-100-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898394943-101",
    "sku": "DYN-16KWH-314A",
    "name": "Pin Lưu Trữ Dyness 16kWh - 314Ah (PowerBrick 51.2V)",
    "brand": "Dyness",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ điện mặt trời Dyness PowerBrick 16.07kWh (51.2V - 314Ah) chuẩn LFP, dòng xả max 200A, tích hợp WiFi giám sát và dập lửa Aerosol, bảo hành 7 năm.",
    "description": "Dyness PowerBrick 16kWh (51.2V - 314Ah) là dòng pin lưu trữ điện áp thấp dung lượng lớn nổi bật với thiết kế gọn gàng, mật độ năng lượng cao (15.27kWh khả dụng ở 95% DoD). Tích hợp BMS thông minh hỗ trợ ghép song song lên đến 50 bộ, giám sát qua WiFi/App điện thoại và tích hợp dập lửa khí dung Aerosol bảo vệ toàn diện.",
    "image": "https://codienhaiau.com/wp-content/uploads/2026/05/pin-luu-tru-lithium-Dyness-16kwh-Power-Brick-SC.jpg",
    "images": [
      "https://codienhaiau.com/wp-content/uploads/2026/05/pin-luu-tru-lithium-Dyness-16kwh-Power-Brick-SC.jpg"
    ],
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Dyness"
      },
      {
        "label": "Model",
        "value": "Dyness PowerBrick 16kWh (314Ah)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 314Ah"
      },
      {
        "label": "Năng lượng danh định / Khả dụng",
        "value": "16.076 kWh / 15.272 kWh (95% DoD)"
      },
      {
        "label": "Điện áp danh định",
        "value": "51.2V (44.8V – 57.6V)"
      },
      {
        "label": "Dòng sạc/xả khuyến nghị / Tối đa",
        "value": "140A / 200A (Đỉnh 300A/2 phút)"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Khả năng ghép song song",
        "value": "Lên đến 50 bộ (>800 kWh)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "435 × 233 × 857 mm / ~118 kg"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485 / WiFi App + LCD"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898394943-101-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898396117-102",
    "sku": "YJC-20KWH-IP65",
    "name": "Pin Lưu Trữ YJC Power 20kWh - IP65 (20.07kWh - 392Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ YJC Power 20.07kWh (51.2V - 392Ah) chuẩn chống nước IP65 cao cấp, tuổi thọ ≥ 8.000 chu kỳ, tối ưu chi phí/kWh, bảo hành chính hãng 10 năm.",
    "description": "Pin lưu trữ YJC Power 20kWh (20.07kWh - 51.2V 392Ah) phiên bản IP65 chống nước bụi được trang bị cell LiFePO4 dung lượng cao, cho phép lưu trữ lượng điện lớn trong một tủ đơn nhỏ gọn có bánh xe di chuyển. Giải pháp lý tưởng cho biệt thự, nhà xưởng nhỏ hoặc hộ gia đình sử dụng điều hòa nhiều vào ban đêm.",
    "image": "https://prosolar.vn/storage/uploads/2026-03-27/abcxyz.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-03-27/abcxyz.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-S-20.07KWH (IP65)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 392Ah"
      },
      {
        "label": "Dung lượng danh định",
        "value": "20.07 kWh (51.2V - 392Ah)"
      },
      {
        "label": "Dải điện áp hoạt động",
        "value": "44.8V – 58.4V"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "150A – 200A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 8.000 chu kỳ (90% DoD)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Chống bụi & chống nước)"
      },
      {
        "label": "Giao tiếp & Mở rộng",
        "value": "CAN / RS485, ghép song song tối đa 16 bộ"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898396117-102-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898397103-103",
    "sku": "YJC-16KWH-IP65",
    "name": "Pin Lưu Trữ YJC Power 16kWh - IP65 (16.08kWh - 314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ YJC Power 16.08kWh (51.2V - 314Ah) bản cao cấp IP65 chống nước, có màn hình LCD, cell REPT 314Ah, bảo hành 10 năm.",
    "description": "Phiên bản YJC Power 16kWh IP65 (YJC-HES-L-S-16.08KWH) sử dụng cell LiFePO4 314Ah chất lượng cao, thiết kế vỏ kín chuẩn IP65 chống ẩm, chống bụi và tia nước phun. Trang bị màn hình LCD hiển thị thông số trực quan, dòng xả mạnh mẽ đáp ứng tốt tải khởi động cao và tương thích mượt mà với mọi inverter hybrid phổ biến.",
    "image": "https://prosolar.vn/storage/uploads/2026-03-27/abcxyz.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-03-27/abcxyz.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-S-16.08KWH (IP65)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 314Ah"
      },
      {
        "label": "Dung lượng danh định",
        "value": "16.08 kWh (51.2V - 314Ah)"
      },
      {
        "label": "Dải điện áp hoạt động",
        "value": "44V – 58.4V"
      },
      {
        "label": "Dòng sạc/xả khuyến nghị / Tối đa",
        "value": "150A / 200A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Màn hình LCD)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "413 × 233 × 837 mm / ~128 kg"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485 (Ghép song song 16 bộ)"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898397103-103-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898397764-104",
    "sku": "YJC-16KWH-IP20-7Y",
    "name": "Pin Lưu Trữ YJC Power 16kWh - IP20 (BH 7 Năm, Có LCD)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ YJC Power 16.08kWh (51.2V - 314Ah) chuẩn IP20 lắp trong nhà, có màn hình LCD và bánh xe di chuyển, bảo hành 7 năm.",
    "description": "YJC Power 16kWh IP20 (bản bảo hành 7 năm) trang bị cell LiFePO4 314Ah đồng đều, mạch BMS dòng xả cao ổn định và màn hình LCD trực quan. Thiết kế tủ đứng kèm bánh xe giúp tối ưu chi phí đầu tư cho các hệ thống lắp đặt trong phòng kỹ thuật hoặc không gian trong nhà khô ráo.",
    "image": "https://solarmienbac.vn/wp-content/uploads/2025/07/1-73-700x700.png",
    "images": [
      "https://solarmienbac.vn/wp-content/uploads/2025/07/1-73-700x700.png"
    ],
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-S-16.08KWH (IP20 - 7Y)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 314Ah"
      },
      {
        "label": "Dung lượng danh định",
        "value": "16.08 kWh (51.2V - 314Ah)"
      },
      {
        "label": "Dải điện áp hoạt động",
        "value": "44V – 58.4V"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "157A / 200A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP20 (Lắp đặt trong nhà)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "435 × 233 × 882 mm / ~117 kg"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898397764-104-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898398618-105",
    "sku": "YJC-16KWH-IP20-5Y",
    "name": "Pin Lưu Trữ YJC Power 16kWh - IP20 Bản SE (BH 5 Năm)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ YJC Power 16.08kWh (51.2V - 314Ah) bản kinh tế SE chuẩn IP20 lắp trong nhà, cell LFP 314Ah, tối ưu chi phí đầu tư, bảo hành 5 năm.",
    "description": "Phiên bản YJC Power 16kWh IP20 SE (bảo hành 5 năm) giữ nguyên lõi cell LiFePO4 314Ah chất lượng cao và BMS thông minh chuẩn giao tiếp CAN/RS485 nhưng tối ưu cấu trúc vỏ để mang lại mức giá dễ tiếp cận nhất trong phân khúc lưu trữ 16kWh.",
    "image": "https://prosolar.vn/storage/uploads/2026-03-27/abcxyz.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-03-27/abcxyz.png"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-S-16.08KWH-SE (IP20)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 314Ah"
      },
      {
        "label": "Dung lượng danh định",
        "value": "16.08 kWh (51.2V - 314Ah)"
      },
      {
        "label": "Dải điện áp hoạt động",
        "value": "44V – 58.4V"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "150A / 157A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 6.000 – 8.000 chu kỳ"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP20 (Lắp đặt trong nhà)"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898398618-105-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898400626-106",
    "sku": "YJC-12KWH-IP20",
    "name": "Pin Lưu Trữ YJC Power 12kWh - IP20 (12.8kWh - 250Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ YJC Power / ElecEnergy 12.8kWh (51.2V - 250Ah) chuẩn IP20 có bánh xe, thiết kế gọn gàng cho hệ Hybrid 5-8kW, bảo hành 5 năm.",
    "description": "Pin lưu trữ YJC Power 12kWh (12.8kWh - 51.2V 250Ah) là lựa chọn cân bằng giữa dung lượng và chi phí cho hộ gia đình sử dụng 2-3 máy lạnh vào ban đêm. Thiết kế dạng khối đứng kèm bánh xe linh hoạt, tích hợp BMS bảo vệ đa lớp và giao tiếp CAN/RS485 ổn định.",
    "image": "https://prosolar.vn/storage/product/pin-luu-tru/pin-luu-tru-12.8kw.jpg",
    "images": [
      "https://prosolar.vn/storage/product/pin-luu-tru/pin-luu-tru-12.8kw.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcCkqO4taNCQXXYUgJdQGvTos3lxJ0Njuqs-G3foDbECmkq-BqbfHTyE7j&s=10"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC / E-HES-L-R-51.2V250Ah"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 1P16S"
      },
      {
        "label": "Dung lượng danh định",
        "value": "12.8 kWh (51.2V - 250Ah)"
      },
      {
        "label": "Dòng sạc/xả khuyến nghị / Tối đa",
        "value": "100A / 150A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 6.000 chu kỳ (80–90% DoD)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP20 (Đặt sàn có bánh xe)"
      },
      {
        "label": "Khả năng ghép song song",
        "value": "Tối đa 15 – 16 bộ"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485 / WiFi"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898400626-106-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898401421-107",
    "sku": "YJC-5KWH-IP20",
    "name": "Pin Lưu Trữ YJC Power 5.12kWh - IP20 (51.2V - 100Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ treo tường YJC Power 5.12kWh (51.2V - 100Ah) chuẩn IP20 nhỏ gọn, dòng xả 100A, tuổi thọ ≥ 6.000 chu kỳ, bảo hành 5 năm.",
    "description": "YJC Power 5.12kWh (YJC-HES-L-W-51.2V100Ah-SE) là bộ pin lưu trữ LiFePO4 thiết kế treo tường siêu gọn nhẹ, trọng lượng chỉ khoảng 45kg. Phù hợp lắp đặt cho các hệ điện mặt trời hybrid quy mô nhỏ hoặc backup thiết bị thiết yếu (đèn, quạt, tủ lạnh, camera, wifi) khi mất điện.",
    "image": "https://prosolar.vn/storage/uploads/yjc/1788509131465_5068331104268961877_5068331104268961877_6b43e036044d0a93b2fe7cca2635b3e6.jpg",
    "images": [
      "https://prosolar.vn/storage/uploads/yjc/1788509131465_5068331104268961877_5068331104268961877_6b43e036044d0a93b2fe7cca2635b3e6.jpg"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-W-51.2V100Ah-SE"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 16S1P"
      },
      {
        "label": "Dung lượng danh định",
        "value": "5.12 kWh (51.2V - 100Ah)"
      },
      {
        "label": "Dải điện áp hoạt động",
        "value": "40V – 58.4V"
      },
      {
        "label": "Dòng sạc/xả khuyến nghị / Tối đa",
        "value": "50A / 100A (Đỉnh 150A)"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 6.000 chu kỳ"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP20 (Treo tường trong nhà)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "420 × 550 × 160 mm / ~45 kg"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898401421-107-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898402324-108",
    "sku": "VORIS-16KWH-IP65",
    "name": "Pin Lưu Trữ Voris IP65 16kWh (VR-B16Plus-LV 314Ah)",
    "brand": "Voris",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ Voris 16.08kWh (VR-B16Plus-LV, 51.2V - 314Ah) chuẩn chống nước IP65 ngoài trời, tuổi thọ ≥ 10.000 chu kỳ, bảo hành 10 năm.",
    "description": "Voris VR-B16Plus-LV là dòng pin lưu trữ LiFePO4 51.2V 314Ah (16.08kWh) thế hệ mới đạt chuẩn bảo vệ IP65 chống bụi và chống nước vượt trội. Sở hữu tuổi thọ ấn tượng ≥ 10.000 chu kỳ, dòng xả tối đa 200A cùng đầy đủ cổng kết nối CAN, RS485, WiFi/LAN giúp đồng bộ mượt mà với đa số Inverter Hybrid trên thị trường.",
    "image": "https://posotec.vn/wp-content/uploads/2026/05/Pin-luu-tru-VORIS-VR-B16Plus-LV.webp",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Voris"
      },
      {
        "label": "Model",
        "value": "VORIS VR-B16Plus-LV (IP65)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) 314Ah"
      },
      {
        "label": "Dung lượng danh định",
        "value": "16.08 kWh (51.2V - 314Ah)"
      },
      {
        "label": "Độ sâu xả (DoD)",
        "value": "90% – 95%"
      },
      {
        "label": "Dòng sạc/xả định mức / Tối đa",
        "value": "100A / 200A"
      },
      {
        "label": "Tuổi thọ chu kỳ",
        "value": "≥ 10.000 chu kỳ"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Lắp trong nhà & ngoài trời)"
      },
      {
        "label": "Giao tiếp",
        "value": "CAN / RS485 / WiFi / LAN / USB"
      },
      {
        "label": "Bảo hành",
        "value": "10 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898402324-108-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ],
    "images": [
      "https://posotec.vn/wp-content/uploads/2026/05/Pin-luu-tru-VORIS-VR-B16Plus-LV.webp"
    ]
  },
  {
    "id": "prod-1794898408325-111",
    "sku": "BEVE-6KW-ECO",
    "name": "Inverter Hybrid BEVE 6kW (POWER MEGA-6KW-ECO 1 Pha)",
    "brand": "BEVE",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha BEVE POWER MEGA 6kW ECO chuẩn IP65, 2 MPPT hỗ trợ PV 9.000Wp, sạc/xả pin 48V tới 135A, màn hình cảm ứng LCD & WiFi.",
    "description": "Inverter Hybrid BEVE 6kW (MEGA-6KW-L1PE-ECO) là dòng biến tần hybrid 1 pha áp thấp tối ưu chi phí nhưng đầy đủ tính năng: 2 kênh MPPT độc lập nhận tối đa 9.000Wp pin mặt trời, sạc xả pin lưu trữ 48V/51.2V lên tới 135A, chuyển mạch UPS tự động khi mất điện, hỗ trợ Dual Load và ghép song song tối đa 6-9 máy.",
    "image": "https://www.bevepower.com/wp-content/uploads/2025/05/MEGA-6KW-L1PE-ECO.747_adjusted.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "BEVE"
      },
      {
        "label": "Model",
        "value": "BEVE MEGA-6KW-L1PE-ECO"
      },
      {
        "label": "Công suất AC định mức",
        "value": "6.000W (1 pha 220/230V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "9.000Wp (2 MPPT × 18A)"
      },
      {
        "label": "Dải điện áp MPPT / Max Voc",
        "value": "50 – 450V DC / 520V DC"
      },
      {
        "label": "Điện áp Pin lưu trữ",
        "value": "48V / 51.2V (Lithium & Axit-chì)"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "125A – 135A"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "97.0%"
      },
      {
        "label": "Cấp bảo vệ & Màn hình",
        "value": "IP65 / Màn hình cảm ứng LCD + WiFi"
      },
      {
        "label": "Kích thước",
        "value": "521 × 470 × 236 mm"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898408325-111-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ],
    "images": [
      "https://www.bevepower.com/wp-content/uploads/2025/05/MEGA-6KW-L1PE-ECO.747_adjusted.png"
    ]
  },
  {
    "id": "prod-1794898409705-112",
    "sku": "SE-6K-ECO-II",
    "name": "Inverter Hybrid Senergy 6kW Eco 2 (SE-6K-ECO II / Sennergy)",
    "brand": "Senergy",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid Senergy 6kW Eco 2 (SE-6K-ECO II) nâng cấp PV đầu vào tới 12.000Wp, 2 MPPT 20A/20A, sạc/xả 140A, IP66 chống nước, chuyển mạch EPS <10ms.",
    "description": "Inverter Hybrid Senergy 6kW Eco 2 (còn gọi Sennergy SE-6K-ECO II) là phiên bản nâng cấp mạnh mẽ hỗ trợ công suất PV lên đến 12kWp với dòng mỗi MPPT đạt 20A, tương thích hoàn hảo các tấm pin công suất lớn 580W–730W. Máy đạt chuẩn chống bụi nước IP66 cao cấp, chuyển mạch EPS <10ms và hỗ trợ ghép song song tới 9 máy.",
    "image": "https://gwsolar.vn/wp-content/uploads/2025/05/Inverter-Hybrid-Senergy-6K-ECO-II-nhan-12kWp.webp",
    "images": [
      "https://gwsolar.vn/wp-content/uploads/2025/05/Inverter-Hybrid-Senergy-6K-ECO-II-nhan-12kWp.webp"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Senergy"
      },
      {
        "label": "Model",
        "value": "Senergy SE-6K-ECO II (Eco 2)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6.000W (Max 6.600VA)"
      },
      {
        "label": "Công suất PV lắp đặt tối đa",
        "value": "12.000Wp (2 MPPT × 20A)"
      },
      {
        "label": "Dải điện áp MPPT / Max PV",
        "value": "70 – 480V DC / 500V DC"
      },
      {
        "label": "Hệ Pin lưu trữ",
        "value": "48V / 51.2V (40 – 60V DC)"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "140A (6.600W)"
      },
      {
        "label": "Backup / EPS Peak",
        "value": "6.000W (Đỉnh 9.000VA, chuyển mạch <10ms)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "97.6%"
      },
      {
        "label": "Cấp bảo vệ & Trọng lượng",
        "value": "IP66 / ~15.5 kg, LCD 4.3\" + WiFi"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898409705-112-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898410534-113",
    "sku": "LUX-SNA-PRO-6.5K",
    "name": "Inverter Hybrid Luxpower 6.5kW (SNA PRO-EU 6.5K IP65)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid Luxpower SNA PRO 6.5kW bản IP65 thế hệ mới, hỗ trợ PV tới 15kWp (2 MPPT 20A), sạc xả 140A, quá tải 13kW/5s, bảo hành 6 năm.",
    "description": "Luxpower SNA PRO 6.5kW (SNA PRO-EU 6.5K) là dòng biến tần hybrid thế hệ mới trang bị chuẩn IP65 lắp được ngoài trời. Máy cho phép lắp đặt dàn pin lên đến 15kWp (12kW chuyển đổi DC liên tục), 2 kênh MPPT 20A/20A, dòng sạc/xả 140A, chịu xung quá tải lên tới 13.000W trong 5 giây và hỗ trợ ghép song song tối đa 16 máy.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2026/06/sna-pro-6-1.jpg",
    "warranty": "Bảo hành chính hãng 6 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Luxpower"
      },
      {
        "label": "Model",
        "value": "Luxpower SNA PRO-EU 6.5K"
      },
      {
        "label": "Công suất AC định mức",
        "value": "6.500W (1 pha 230V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "15.000Wp (2 MPPT × 20A)"
      },
      {
        "label": "Dải điện áp MPPT / Max PV",
        "value": "80 – 400V DC / 500V DC"
      },
      {
        "label": "Hệ Pin lưu trữ",
        "value": "48V / 51.2V (40 – 60V DC)"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "135A – 140A (6.500W)"
      },
      {
        "label": "Công suất quá tải Backup",
        "value": "13.000W trong 5 giây (<10ms)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 (Tản nhiệt nhôm nguyên khối)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "434 × 384 × 187 mm / 16.95 kg"
      },
      {
        "label": "Bảo hành",
        "value": "6 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898410534-113-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ],
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2026/06/sna-pro-6-1.jpg"
    ]
  },
  {
    "id": "prod-1794898412616-114",
    "sku": "AE630",
    "name": "Tấm Pin Năng Lượng Mặt Trời AE Solar 630W 2 Mặt Kính (CMER-132BDS)",
    "brand": "AE Solar",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin AE Solar 630Wp 2 mặt kính công nghệ N-Type TOPCon (Meteor Series), hiệu suất 23.34%, bảo hành 15 năm vật lý và 30 năm hiệu suất.",
    "description": "Tấm pin năng lượng mặt trời AE Solar 630W (Model AE CMER-132BDS-630W) đến từ thương hiệu Đức, sử dụng 132 cell N-Type TOPCon Half-cut kết hợp 2 mặt kính cường lực 2.0mm cho hiệu suất đạt 23.34%. Khả năng chống suy hao PID/LID, kháng muối biển, amoniac và phát điện mặt sau thêm 5-25%.",
    "image": "https://prosolar.vn/storage/uploads/2026-06-18/09_46_58_2026.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-06-18/09_46_58_2026.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AE Solar"
      },
      {
        "label": "Model",
        "value": "AE CMER-132BDS-630W"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "630Wp (0 ~ +5W)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-Type TOPCon 132 Half-cut, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.34%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "42.00V / 15.00A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "50.20V / 16.09A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2383 × 1133 × 30 mm / 33.7 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm (>87.4%)"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898412616-114-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898414888-115",
    "sku": "AE720",
    "name": "Tấm Pin Năng Lượng Mặt Trời AE Solar 720W 2 Mặt Kính (CME-132BDS)",
    "brand": "AE Solar",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin công suất siêu lớn AE Solar 720Wp 2 mặt kính N-Type TOPCon, hiệu suất 23.21%, tối ưu chi phí khung giá đỡ, bảo hành 15/30 năm.",
    "description": "AE Solar 720W (AE CME-132BDS-720W) là dòng tấm pin công suất siêu lớn thuộc Meteor Series dành cho nhà xưởng, trang trại điện mặt trời và dự án C&I. Sử dụng 132 cell N-Type kích thước lớn với kính cường lực kép 2.0mm, giúp giảm đáng kể chi phí nhân công và kết cấu khung giàn trên mỗi kWp.",
    "image": "https://prosolar.vn/storage/uploads/2026-06-18/09_46_58_2026.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-06-18/09_46_58_2026.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AE Solar"
      },
      {
        "label": "Model",
        "value": "AE CME-132BDS-720W"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "720Wp (0 ~ +5W)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-Type TOPCon 132 Half-cut, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.21%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "41.30V / 17.43A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "49.10V / 18.43A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2383 × 1302 × 30 mm / 37.0 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898414888-115-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898417626-116",
    "sku": "AE730",
    "name": "Tấm Pin Năng Lượng Mặt Trời AE Solar 730W 2 Mặt Kính (CME-132BDS)",
    "brand": "AE Solar",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin flagship AE Solar 730Wp 2 mặt kính N-Type TOPCon (CME-132BDS), hiệu suất lên tới 23.53%, bảo hành 15 năm vật lý & 30 năm hiệu suất.",
    "description": "AE Solar 730W (AE CME-132BDS-730W) là mức công suất hàng đầu trong dòng Meteor Series với hiệu suất module lên tới 23.53%. Kết cấu 2 mặt kính cường lực 2.0mm + khung nhôm Anodized 30mm chuẩn IP68, hệ số nhiệt độ tối ưu -0.29%/°C, tối đa hóa sản lượng điện trên cùng diện tích mái.",
    "image": "https://prosolar.vn/storage/uploads/2026-06-18/09_46_58_2026.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-06-18/09_46_58_2026.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AE Solar"
      },
      {
        "label": "Model",
        "value": "AE CME-132BDS-730W"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "730Wp (0 ~ +5W)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-Type TOPCon 132 Half-cut, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.53%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "41.70V / 17.51A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "49.50V / 18.49A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2383 × 1302 × 30 mm / 37.0 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm (>87.4%)"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898417626-116-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898419741-117",
    "sku": "TCL625",
    "name": "Tấm Pin Năng Lượng Mặt Trời TCL 625W 2 Mặt Kính (N-Type TOPCon)",
    "brand": "TCL",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin TCL Solar 625Wp 2 mặt kính (HSM-ND66-GR625) công nghệ N-Type TOPCon hiệu suất 23.1%, bảo hành 15 năm vật lý & 30 năm hiệu suất.",
    "description": "Tấm pin năng lượng mặt trời TCL 625W (Model HSM-ND66-GR625) đến từ tập đoàn công nghệ TCL Solar, sử dụng 132 cell N-Type TOPCon kết hợp thiết kế 2 mặt kính cường lực giúp tăng thêm 5–25% sản lượng từ ánh sáng phản xạ mặt sau. Vận hành bền bỉ trong điều kiện nắng nóng với hệ số nhiệt độ thấp.",
    "image": "https://bizweb.dktcdn.net/thumb/grande/100/506/403/products/tam-pin-tcl-hsm-nd66-gr610-635-hai-mat-kinh.png?v=1774838356540",
    "images": [
      "https://bizweb.dktcdn.net/thumb/grande/100/506/403/products/tam-pin-tcl-hsm-nd66-gr610-635-hai-mat-kinh.png?v=1774838356540"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "TCL"
      },
      {
        "label": "Model",
        "value": "TCL HSM-ND66-GR625"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "625Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-Type TOPCon 132 cell, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.1%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "41.18V / 15.18A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "49.16V / 16.10A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2382 × 1134 × 30 mm / 32.6 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898419741-117-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898420642-118",
    "sku": "TCL630",
    "name": "Tấm Pin Năng Lượng Mặt Trời TCL 630W 2 Mặt Kính (N-Type Bifacial)",
    "brand": "TCL",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin TCL Solar 630Wp 2 mặt kính công nghệ G12R N-Type TOPCon, hiệu suất ~23.3%, kính cường lực kép bền bỉ, bảo hành 15/30 năm.",
    "description": "Tấm pin TCL 630W thế hệ mới ứng dụng cell G12R N-Type TOPCon tiên tiến cùng kết cấu 2 mặt kính cường lực chống ẩm, chống sương muối và amoniac hiệu quả. Đạt hiệu suất ~23.3%, điện áp ổn định 41.40V phù hợp tối ưu chuỗi string cho cả inverter hybrid dân dụng và hòa lưới 3 pha.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/solar-panel/TCL/Tam-Pin-Nang-Luong-Mat-Troi-TCL-630W-2-Mat-Kinh.png",
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "TCL"
      },
      {
        "label": "Model",
        "value": "TCL 630W N-Type Bifacial"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "630Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-Type G12R-TOPCon, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.3%"
      },
      {
        "label": "Vmp / Voc (STC)",
        "value": "41.40V / 49.38V"
      },
      {
        "label": "Isc (STC)",
        "value": "16.14A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2382 × 1134 × 30 mm / ~33 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898420642-118-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ],
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/solar-panel/TCL/Tam-Pin-Nang-Luong-Mat-Troi-TCL-630W-2-Mat-Kinh.png"
    ]
  },
  {
    "id": "prod-1794898422505-119",
    "sku": "TCL720",
    "name": "Tấm Pin Năng Lượng Mặt Trời TCL 720W 2 Mặt Kính (HSM-ND66-GK720)",
    "brand": "TCL",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin công suất lớn TCL Solar 720Wp 2 mặt kính (HSM-ND66-GK720) wafer 210mm N-Type TOPCon, hiệu suất 23.2%, bảo hành 15/30 năm.",
    "description": "TCL 720W (HSM-ND66-GK720) sử dụng tấm wafer kích thước lớn 210mm (G12-66P) với 132 cell N-Type TOPCon và kính cường lực kép 2 mặt, mang lại công suất 720Wp và hiệu suất 23.2%. Giải pháp tối ưu chi phí đầu tư trên mỗi kWp cho hệ thống thương mại, nhà xưởng và solar farm.",
    "image": "https://bizweb.dktcdn.net/thumb/grande/100/506/403/products/tam-pin-tcl-hsm-nd66-gr610-635-hai-mat-kinh.png?v=1774838356540",
    "images": [
      "https://bizweb.dktcdn.net/thumb/grande/100/506/403/products/tam-pin-tcl-hsm-nd66-gr610-635-hai-mat-kinh.png?v=1774838356540"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "TCL"
      },
      {
        "label": "Model",
        "value": "TCL HSM-ND66-GK720"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "720Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "N-Type TOPCon (G12 210mm), 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.2%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "41.08V / 17.53A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "49.14V / 18.56A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2384 × 1303 × 33 mm / 38.2 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898422505-119-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898423637-120",
    "sku": "LONGI-615-HIMO7",
    "name": "Tấm Pin Năng Lượng Mặt Trời LONGi 615W Hi-MO 7 (2 Mặt Kính)",
    "brand": "Longi",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin LONGi Hi-MO 7 615Wp 2 mặt kính công nghệ HPDC N-Type (Tier 1 hàng đầu thế giới), hiệu suất 22.8%, bảo hành hiệu suất 30 năm.",
    "description": "LONGi Hi-MO 7 615W (LR8-66HGD-615M / LR7-72HGD-615M) ứng dụng công nghệ tế bào HPDC N-Type độc quyền của LONGi cùng kết cấu 2 mặt kính cường lực. Sản phẩm nổi tiếng với độ suy hao năm đầu cực thấp (<1%), khả năng vận hành bền bỉ dưới bức xạ nhiệt cao và hiệu suất hấp thụ mặt sau vượt trội.",
    "image": "https://vietnamsolar.vn/wp-content/uploads/2025/12/Tam-Pin-Nang-Luong-Mat-Troi-Longi-Solar-625Wp-himo-7-2-mat-kinh-1.png",
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Longi"
      },
      {
        "label": "Model",
        "value": "LONGi Hi-MO 7 615M (2 Mặt Kính)"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "615Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "HPDC N-Type 132 Half-cut, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "22.8%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "40.71V / 15.11A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "48.58V / 16.00A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2382 × 1134 × 30 mm / 33.5 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "12 – 15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898423637-120-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ],
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2025/12/Tam-Pin-Nang-Luong-Mat-Troi-Longi-Solar-625Wp-himo-7-2-mat-kinh-1.png"
    ]
  },
  {
    "id": "prod-1794898427292-121",
    "sku": "LONGI-620-HIMO7",
    "name": "Tấm Pin Năng Lượng Mặt Trời LONGi 620W Hi-MO 7 (2 Mặt Kính)",
    "brand": "Longi",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin LONGi Hi-MO 7 620Wp 2 mặt kính công nghệ HPDC N-Type, hiệu suất 23.0%, kính cường lực kép bền bỉ, bảo hành 30 năm hiệu suất.",
    "description": "LONGi Hi-MO 7 620W (LR8-66HGD-620M) là phiên bản hiệu suất cao 23.0% thuộc thế hệ Hi-MO 7 chuyên dụng cho các công trình dân dụng cao cấp và nhà xưởng công nghiệp. Sử dụng công nghệ HPDC kết hợp wafer chuẩn chất lượng cao giúp sản lượng điện ổn định vượt trội qua 30 năm khai thác.",
    "image": "https://solarmienbac.vn/wp-content/uploads/2025/09/1-2025-10-27T141721.617.png",
    "images": [
      "https://solarmienbac.vn/wp-content/uploads/2025/09/1-2025-10-27T141721.617.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Longi"
      },
      {
        "label": "Model",
        "value": "LONGi Hi-MO 7 LR8-66HGD-620M"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "620Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "HPDC N-Type 132 Half-cut, 2 mặt kính"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.0%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "40.95V / 15.14A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "48.80V / 16.05A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2382 × 1134 × 30 mm / 33.5 kg"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "12 – 15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898427292-121-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898428758-122",
    "sku": "LONGI-650-X10-1MK",
    "name": "Tấm Pin Năng Lượng Mặt Trời LONGi 650W Hi-MO X10 (1 Mặt Kính Tràn Viền)",
    "brand": "Longi",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin LONGi Hi-MO X10 650Wp 1 mặt kính tràn viền (LR7-72HVH-650M), công nghệ HPBC 2.0 không thanh cái mặt trước, hiệu suất 24.1%, chống đọng bụi.",
    "description": "LONGi Hi-MO X10 650W bản 1 mặt kính tràn viền (LR7-72HVH-650M) sử dụng công nghệ HPBC 2.0 trên nền silicon TaiRay siêu tinh khiết, mặt trước hoàn toàn không có đường hàn (0BB) đạt thẩm mỹ đen tuyền sang trọng và hiệu suất lên tới 24.1%. Thiết kế khung tràn viền giúp nước mưa dễ dàng rửa trôi bụi bẩn ở mép dưới tấm pin, đặc biệt hiệu quả cho mái độ dốc thấp.",
    "image": "https://solarmienbac.vn/wp-content/uploads/2025/10/1-2025-10-27T140507.732.png",
    "images": [
      "https://solarmienbac.vn/wp-content/uploads/2025/10/1-2025-10-27T140507.732.png"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Longi"
      },
      {
        "label": "Model",
        "value": "LONGi Hi-MO X10 LR7-72HVH-650M (1MK Tràn viền)"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "650Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "HPBC 2.0 Back-Contact (0BB), 1 mặt kính tràn viền"
      },
      {
        "label": "Hiệu suất Module",
        "value": "24.1%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "44.56V / 14.59A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "53.90V / 15.29A"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "2382 × 1134 × 30 mm / 28.5 kg"
      },
      {
        "label": "Hệ số nhiệt độ Pmax",
        "value": "-0.26%/°C"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898428758-122-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ]
  },
  {
    "id": "prod-1794898429900-123",
    "sku": "LONGI-540-X10-LIGHT",
    "name": "Tấm Pin Năng Lượng Mặt Trời LONGi Hi-MO X10 Siêu Nhẹ 540W (1 Mặt Kính 16.3kg)",
    "brand": "Longi",
    "category": "solar-panel",
    "categoryLabel": "Tấm Pin Mặt Trời",
    "shortDesc": "Tấm pin siêu nhẹ LONGi Hi-MO X10 Light Design 540Wp (LR7-60HVHL-540M) chỉ nặng 16.3kg (~7.2kg/m²), công nghệ HPBC 2.0 hiệu suất 23.9%, bảo hành 15/30 năm.",
    "description": "LONGi Hi-MO X10 Light Design 540W (LR7-60HVHL-540M) được thiết kế chuyên biệt cho mái tôn nhà xưởng kết cấu yếu hoặc mái nhà dân dụng hạn chế tải trọng. Nhờ ứng dụng kính cường lực siêu mỏng kết hợp cell HPBC 2.0, tấm pin chỉ nặng vỏn vẹn 16.3kg (giảm ~40% trọng lượng so với pin thông thường) nhưng vẫn đạt hiệu suất cao 23.9% và tải trọng bền bỉ.",
    "image": "https://vietnamsolar.vn/wp-content/uploads/2025/12/Tam-Pin-Nang-Luong-Mat-Troi-Longi-Solar-640Wp-himo-x10-1-mat-kinh-1.png",
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Longi"
      },
      {
        "label": "Model",
        "value": "LONGi Hi-MO X10 LR7-60HVHL-540M (Siêu nhẹ)"
      },
      {
        "label": "Công suất danh định (Pmax)",
        "value": "540Wp"
      },
      {
        "label": "Công nghệ Cell",
        "value": "HPBC 2.0, 1 mặt kính siêu nhẹ"
      },
      {
        "label": "Hiệu suất Module",
        "value": "23.9%"
      },
      {
        "label": "Vmp / Imp (STC)",
        "value": "37.11V / 14.55A"
      },
      {
        "label": "Voc / Isc (STC)",
        "value": "44.88V / 15.25A"
      },
      {
        "label": "Kích thước",
        "value": "1990 × 1134 × 30 mm"
      },
      {
        "label": "Trọng lượng siêu nhẹ",
        "value": "16.3 kg (~7.2 kg/m²)"
      },
      {
        "label": "Bảo hành vật lý / Hiệu suất",
        "value": "15 năm / 30 năm"
      }
    ],
    "variants": [
      {
        "id": "prod-1794898429900-123-std",
        "label": "tấm",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng (Có CO/CQ)"
      }
    ],
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2025/12/Tam-Pin-Nang-Luong-Mat-Troi-Longi-Solar-640Wp-himo-x10-1-mat-kinh-1.png"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-1",
    "sku": "YJC-HES-L-R-32.15KWH",
    "name": "Pin Lưu Trữ YJC Power 32.15kWh (51.2V-628Ah) IP65",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ áp thấp 51.2V-628Ah dung lượng lớn 32.15kWh, chuẩn IP65 bánh xe đẩy, >8.000-10.000 chu kỳ, Wifi & App, bảo hành 10 năm.",
    "description": "YJC-HES-L-R-32.15KWH sử dụng cell LiFePO4 314Ah (2P16S) cho dung lượng danh định 32.15kWh trên hệ 51.2V. Trang bị BMS dòng xả liên tục 300A (15.36kW), vỏ chống bụi nước IP65 gắn bánh xe di động, kết nối Wifi/App giám sát từ xa và giao tiếp CAN/RS485 tương thích Deye, SolaX, LuxPower, Solis, Growatt.",
    "image": "https://mtsolar.vn/assets/images/san-pham-mts/902.webp?v=1792056370",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-R-32.15KWH"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "51.2V - 628Ah (32.15kWh)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 (LFP) Class A"
      },
      {
        "label": "Dòng sạc/xả tối đa",
        "value": "300A / 300A (15.36kW)"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 - 10.000 chu kỳ (80% DoD)"
      },
      {
        "label": "Chuẩn bảo vệ & Giám sát",
        "value": "IP65 · Tích hợp Wifi & App từ xa"
      },
      {
        "label": "Giao tiếp Inverter",
        "value": "CAN / RS485 (Deye, SolaX, LuxPower, Solis, Growatt)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1000 × 245 × 730 mm · ~220 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://mtsolar.vn/assets/images/san-pham-mts/902.webp?v=1792056370"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-2",
    "sku": "YJC-HES-L-R-10.24KWH-SE",
    "name": "Pin Lưu Trữ YJC Power 10.5kWh / 10.24kWh (51.2V-206Ah) IP65",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ áp thấp 51.2V-206Ah (10.5kWh) dáng đứng gọn gàng, chuẩn IP65, DoD 95%, >6.000 chu kỳ, Wifi & App, bảo hành 7 năm.",
    "description": "Pin lưu trữ YJC-HES-L-R-10.24KWH-SE (phiên bản YJC-LV10.5) thiết kế dáng tủ đứng siêu mỏng 350×860×233mm nặng ~75kg có bánh xe tiện lợi. Sử dụng cell LFP 206Ah, độ xả sâu DoD 95%, dòng xả tối đa 150A, chuẩn chống nước bụi IP65 và kết nối Wifi theo dõi qua App.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-L-R-10.24KWH-SE.png",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-R-10.24KWH-SE (LV10.5)"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "51.2V - 206Ah (10.5kWh)"
      },
      {
        "label": "Độ xả sâu (DoD)",
        "value": "95% · Cell LiFePO4"
      },
      {
        "label": "Dòng sạc/xả",
        "value": "103A khuyến nghị / 150A tối đa"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 6.000 chu kỳ"
      },
      {
        "label": "Chuẩn bảo vệ & Giám sát",
        "value": "IP65 · Tích hợp Wifi & App từ xa"
      },
      {
        "label": "Giao tiếp Inverter",
        "value": "CAN / RS485 (Deye, SolaX, Solis, Growatt, LuxPower)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "350 × 860 × 233 mm · 75 kg ± 2 kg"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-L-R-10.24KWH-SE.png"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-3",
    "sku": "YJC-HES-L-A-6KW/16KWH",
    "name": "Hệ Lưu Trữ All-in-One YJC Power 6kW Inverter + 16kWh Pin IP65",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ thống tích hợp Inverter Hybrid 6kW và Pin lưu trữ LFP 16kWh (314Ah), chuẩn IP65, >8.000 chu kỳ, Wifi & App, bảo hành 7 năm.",
    "description": "YJC-HES-L-A-6kW/16kWh là hệ lưu trữ All-in-One thế hệ mới kết hợp sẵn Inverter Hybrid 6kW (hỗ trợ tối đa 9.000Wp PV qua 2 kênh MPPT 100~500VDC) và khối pin LFP 51.2V-314Ah (16.07kWh) trong một thân vỏ đồng bộ chuẩn IP65. Rút ngắn tối đa thời gian thi công và dây dẫn DC.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-L-A-6kW-16kWh-01.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-L-A-6kW/16kWh"
      },
      {
        "label": "Cấu hình tích hợp",
        "value": "Inverter Hybrid 6kW + Pin 16.07kWh (51.2V-314Ah)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "9.000Wp (2 MPPT · 100~500VDC · Max 600V)"
      },
      {
        "label": "Đầu ra AC định mức",
        "value": "6.000W · 230VAC (1 pha, 50/60Hz)"
      },
      {
        "label": "Dòng sạc/xả pin",
        "value": "100A liên tục (cấu hình 1P16S)"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Chuẩn bảo vệ & Giám sát",
        "value": "IP65 · Tích hợp Wifi & App từ xa"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-3-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-L-A-6kW-16kWh-01.jpg",
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-L-A-6kW-16kWh.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-4",
    "sku": "YJC-HES-H-S-64.3KWH",
    "name": "Pin Lưu Trữ Áp Cao YJC Power 64.3kWh (204.8V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ pin lưu trữ áp cao 204.8V-314Ah (64.3kWh) gồm 4 module 16kWh xếp tầng, >8.000 chu kỳ, Wifi & App, bảo hành 7 năm.",
    "description": "YJC-HES-H-S-64.3kWh ghép nối 4 module pin LFP 51.2V-314Ah thành khối áp cao 204.8V danh định, giúp giảm dòng dây dẫn và tăng hiệu suất chu trình. Đấu sẵn tủ rack pre-wired, hỗ trợ tương thích Inverter Hybrid áp cao 30-50kW (Deye, Solis, Growatt), giám sát Wifi/App.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-2.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-H-S-64.3kWh"
      },
      {
        "label": "Cấu hình module",
        "value": "4 module 16.08kWh (51.2V-314Ah) xếp tầng"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "204.8V - 314Ah (64.3kWh)"
      },
      {
        "label": "Dòng sạc/xả liên tục",
        "value": "157A / 157A"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Tương thích Inverter",
        "value": "Inverter áp cao 30-50kW (Deye, Solis, Growatt...)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1180 × 850 × 1140 mm · 840 kg · IP20"
      },
      {
        "label": "Giám sát từ xa",
        "value": "Wifi & App theo dõi từ xa · CAN / RS485"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-4-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-2.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-5",
    "sku": "YJC-HES-H-S-80.3KWH",
    "name": "Pin Lưu Trữ Áp Cao YJC Power 80.3kWh (256V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ pin lưu trữ áp cao 256V-314Ah (80.3kWh) gồm 5 module 16kWh xếp tầng, >8.000 chu kỳ, Wifi & App, bảo hành 7 năm.",
    "description": "YJC-HES-H-S-80.3kWh ghép nối 5 module LFP 314Ah cho điện áp danh định 256V và tổng dung lượng 80.3kWh. Thiết kế dạng tủ ghép tầng pre-wired giúp rút ngắn thời gian đấu nối tại công trình, vận hành ổn định cùng Inverter áp cao 30-50kW.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-H-S-80.3kWh"
      },
      {
        "label": "Cấu hình module",
        "value": "5 module 16.08kWh (51.2V-314Ah) xếp tầng"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "256V - 314Ah (80.3kWh)"
      },
      {
        "label": "Dòng sạc/xả liên tục",
        "value": "157A / 157A"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Tương thích Inverter",
        "value": "Inverter áp cao 30-50kW (Deye, Solis, Growatt...)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1180 × 850 × 1140 mm · 960 kg · IP20"
      },
      {
        "label": "Giám sát từ xa",
        "value": "Wifi & App theo dõi từ xa · CAN / RS485"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-5-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-1.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-6",
    "sku": "YJC-HES-H-S-96.4KWH",
    "name": "Pin Lưu Trữ Áp Cao YJC Power 96.4kWh (307.2V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ pin lưu trữ áp cao 307.2V-314Ah (96.4kWh) gồm 6 module 16kWh xếp tầng, >8.000 chu kỳ, Wifi & App, bảo hành 7 năm.",
    "description": "YJC-HES-H-S-96.4kWh sử dụng 6 module LFP 314Ah tạo điện áp danh định 307.2V với năng lượng tích trữ 96.4kWh. Tích hợp BMS thông minh cân bằng cell và hỗ trợ chuyển đổi giá điện cao điểm/thấp điểm hiệu quả cho doanh nghiệp.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-H-S-96.4kWh"
      },
      {
        "label": "Cấu hình module",
        "value": "6 module 16.08kWh (51.2V-314Ah) xếp tầng"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "307.2V - 314Ah (96.4kWh)"
      },
      {
        "label": "Dòng sạc/xả liên tục",
        "value": "157A / 157A"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Tương thích Inverter",
        "value": "Inverter áp cao 30-50kW (Deye, Solis, Growatt...)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1180 × 850 × 1140 mm · 1.080 kg · IP20"
      },
      {
        "label": "Giám sát từ xa",
        "value": "Wifi & App theo dõi từ xa · CAN / RS485"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-6-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-7",
    "sku": "YJC-HES-H-S-112.5KWH",
    "name": "Pin Lưu Trữ Áp Cao YJC Power 112.53kWh (358.4V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ pin lưu trữ áp cao 358.4V-314Ah (112.53kWh) gồm 7 module 16kWh xếp tầng, >8.000 chu kỳ, Wifi & App, bảo hành 7 năm.",
    "description": "YJC-HES-H-S-112.5kWh cấu thành từ 7 module LFP 314Ah cho mức áp danh định 358.4V và dung lượng lưu trữ 112.53kWh. Đáp ứng tốt các dự án C&I cần dung lượng >100kWh với dòng xả ổn định 157A và tuổi thọ thiết kế 10 năm.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-H-S-112.5kWh"
      },
      {
        "label": "Cấu hình module",
        "value": "7 module 16.08kWh (51.2V-314Ah) xếp tầng"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "358.4V - 314Ah (112.53kWh)"
      },
      {
        "label": "Dòng sạc/xả liên tục",
        "value": "157A / 157A"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Tương thích Inverter",
        "value": "Inverter áp cao 50kW - 80kW (Deye, Solis, Growatt)"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1180 × 850 × 1140 mm · 1.200 kg · IP20"
      },
      {
        "label": "Giám sát từ xa",
        "value": "Wifi & App theo dõi từ xa · CAN / RS485"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-7-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-8",
    "sku": "YJC-HES-HV-S-60120",
    "name": "Pin Lưu Trữ Áp Cao YJC Power 120.576kWh (384V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ thống pin lưu trữ áp cao C&I 384V-314Ah (120.576kWh) dòng YJC-HES-HV-S-120.5kWh, >8.000 chu kỳ, bảo hành 7 năm.",
    "description": "YJC-HES-HV-S-60120 (YJC-HES-HV-S-120.5kWh) sử dụng cell LFP 314Ah thế hệ mới với điện áp hệ thống 384V (120S) mang lại dung lượng 120.576kWh. Thiết kế dạng tháp module xếp tầng kết hợp hộp điều khiển HV BMS chuyên dụng cho các hệ Hybrid/ESS thương mại.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-HV-S-60120 (YJC-HES-HV-S-120.5kWh)"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "384V - 314Ah (120.576kWh)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 314Ah Class A (120S)"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Quản lý & Bảo vệ",
        "value": "HV BMS đa tầng · Cân bằng cell chủ động"
      },
      {
        "label": "Giao tiếp & Giám sát",
        "value": "CAN / RS485 · Chẩn đoán từ xa qua App"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-8-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-1.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-9",
    "sku": "YJC-HES-HV-S-70144",
    "name": "Pin Lưu Trữ Áp Cao YJC Power 144.7kWh / 129kWh (460.8V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ thống pin lưu trữ áp cao C&I 460.8V-314Ah (144.7kWh / 129kWh) dòng YJC-HES-HV-S-144.7kWh, >8.000 chu kỳ, bảo hành 7 năm.",
    "description": "YJC-HES-HV-S-70144 (YJC-HES-HV-S-144.7kWh) đạt mức điện áp danh định 460.8V với cell LFP 314Ah dung lượng danh định đến 144.7kWh (cấu hình thực dụng 129kWh C&I). Phù hợp triển khai hệ lưu trữ công nghiệp kết hợp Inverter áp cao công suất 60kW - 100kW.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-2.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-HV-S-70144 (YJC-HES-HV-S-144.7kWh)"
      },
      {
        "label": "Điện áp / Dung lượng",
        "value": "460.8V - 314Ah (144.7kWh danh định / 129kWh)"
      },
      {
        "label": "Công nghệ Cell",
        "value": "LiFePO4 314Ah Class A (144S)"
      },
      {
        "label": "Chu kỳ sạc xả",
        "value": "≥ 8.000 chu kỳ"
      },
      {
        "label": "Quản lý & Bảo vệ",
        "value": "HV BMS đa cấp · Bảo vệ quá dòng/quá áp/nhiệt"
      },
      {
        "label": "Giao tiếp & Giám sát",
        "value": "CAN / RS485 · Kết nối EMS & theo dõi từ xa"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-9-std",
        "label": "Hệ thống",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/YJC-HES-H-S-64.3kWh-2.jpg"
    ]
  },
  {
    "id": "prod-yjc-1794900857626-10",
    "sku": "YJC-HES-HV-S-80261",
    "name": "Tủ Lưu Trữ C&I Làm Mát Dung Dịch YJC Power 125kW / 261kWh (832V-314Ah)",
    "brand": "YJC Power",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ lưu trữ All-in-One C&I tích hợp PCS 125kW + Pin 261kWh (832V-314Ah), làm mát dung dịch chênh lệch ≤3°C, >8.000 chu kỳ, BH 5 năm.",
    "description": "YJC-HES-HV-S-80261 (mã hãng YJC-EES-H-A-125kW/261kWh) là tủ lưu trữ năng lượng công nghiệp All-in-One tích hợp sẵn PCS 125kW (tối đa 137.5kW), pin LFP 314Ah (832V - 261kWh), hệ thống làm mát bằng dung dịch giữ chênh lệch nhiệt độ giữa các cell ≤3°C cùng hệ thống chữa cháy 3 cấp Perfluorohexanone.",
    "image": "https://image.made-in-china.com/202f0j00ZJKhWQsAcwYF/125kw-PCS-261kwh-Liquid-Cooling-Lithium-Batterie-C-I-Ess-Cabinet.webp",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "YJC Power"
      },
      {
        "label": "Model",
        "value": "YJC-HES-HV-S-80261 (YJC-EES-H-A-125kW/261kWh)"
      },
      {
        "label": "Công suất PCS tích hợp",
        "value": "125kW định mức (tối đa 137.5kW · 380/400/415VAC)"
      },
      {
        "label": "Dung lượng / Điện áp Pin",
        "value": "261kWh · 832VDC (650~949V) · LFP 314Ah (1P260S)"
      },
      {
        "label": "Công nghệ tản nhiệt",
        "value": "Làm mát bằng dung dịch (chênh nhiệt cell ≤ 3°C)"
      },
      {
        "label": "Hiệu suất & Chu kỳ",
        "value": "PCS ≥ 98.5% · Hệ thống ≥ 88% · ≥ 8.000 chu kỳ"
      },
      {
        "label": "Phòng cháy chữa cháy",
        "value": "3 cấp: cảm biến nhiệt/khói + aerosol + Perfluorohexanone"
      },
      {
        "label": "Kích thước / Trọng lượng",
        "value": "1100 × 1390 × 2380 mm · 2.700 kg · Chống ăn mòn C5"
      },
      {
        "label": "Giám sát & Tiêu chuẩn",
        "value": "BMS + EMS · Wifi/App · RS485/CAN/Ethernet · IEC62619"
      }
    ],
    "variants": [
      {
        "id": "prod-yjc-1794900857626-10-std",
        "label": "Tủ C&I",
        "priceVnd": 0,
        "specHighlight": "YJC Power (Chính hãng)"
      }
    ],
    "images": [
      "https://image.made-in-china.com/202f0j00ZJKhWQsAcwYF/125kw-PCS-261kwh-Liquid-Cooling-Lithium-Batterie-C-I-Ess-Cabinet.webp"
    ]
  },
  {
    "id": "prod-sungrow-mg6rl",
    "sku": "MG6RL",
    "name": "Biến Tần Hybrid Sungrow 6kW 1 Pha Áp Thấp (MG6RL)",
    "brand": "Sungrow",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha áp thấp 48V/51.2V công suất 6kW, 2 MPPT hỗ trợ PV tối đa 12kWp (200%), chuyển mạch dự phòng < 4ms, tích hợp DC Switch & Wi-Fi.",
    "description": "Sungrow MG6RL là dòng biến tần lưu trữ Hybrid 1 pha áp thấp (LV 40V–60V) thế hệ mới của Sungrow, thiết kế tối ưu cho hộ gia đình và biệt thự sử dụng pin Lithium 48V/51.2V. Thiết bị sở hữu 2 MPPT độc lập với dòng vào lên tới 20A/chuỗi tương thích tấm pin công suất lớn, khả năng vượt công suất PV lên tới 200% (12kWp), chuyển mạch Backup siêu nhanh dưới 4ms cùng màn hình LCD 4.3 inch trực quan, chuẩn chống bụi nước IP65 và bảo hành chính hãng 10 năm.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-6KW-MG6RL-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Sungrow"
      },
      {
        "label": "Model",
        "value": "MG6RL"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp (LV)"
      },
      {
        "label": "Công suất AC định mức",
        "value": "6.0 kW"
      },
      {
        "label": "Công suất AC tối đa",
        "value": "6.6 kVA / 27.3 A"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "6.6 kVA (chuyển mạch < 4 ms)"
      },
      {
        "label": "Công suất PV tối đa (200%)",
        "value": "12 kWp"
      },
      {
        "label": "Số lượng MPPT / Chuỗi",
        "value": "2 MPPT (1 chuỗi / MPPT)"
      },
      {
        "label": "Điện áp PV tối đa / Dải MPPT",
        "value": "500 VDC / 40 – 425 VDC"
      },
      {
        "label": "Dòng điện PV tối đa",
        "value": "20 A / chuỗi"
      },
      {
        "label": "Pin lưu trữ tương thích",
        "value": "Lithium-ion áp thấp 40 – 60 V (Sạc/Xả 135 A)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "97.6%"
      }
    ],
    "variants": [
      {
        "id": "prod-sungrow-mg6rl-std",
        "label": "bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng Sungrow (Tier 1)"
      }
    ],
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-6KW-MG6RL-1.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2026/01/85-1.png"
    ]
  },
  {
    "id": "prod-sungrow-mg8rl",
    "sku": "MG8RL",
    "name": "Biến Tần Hybrid Sungrow 8kW 1 Pha Áp Thấp (MG8RL)",
    "brand": "Sungrow",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha áp thấp 48V/51.2V công suất 8kW, 3 MPPT hỗ trợ PV tối đa 16kWp (200%), Backup tối đa 8.5kW, tích hợp DC Switch & Wi-Fi.",
    "description": "Sungrow MG8RL là biến tần Hybrid 1 pha áp thấp công suất 8kW với 3 MPPT độc lập, cho phép lắp đặt tấm pin trên nhiều hướng mái phức tạp với công suất PV đầu vào lên đến 16kWp (200%). Máy hỗ trợ dòng sạc/xả lớn với pin Lithium 48V/51.2V, ngõ ra AC tối đa 8.8kW và cổng Backup tối đa 8.5kW chuyển mạch dưới 4ms, tích hợp cổng Smart Load / máy phát điện cùng bảo hành chính hãng 10 năm.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-8KW-MG8RL-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Sungrow"
      },
      {
        "label": "Model",
        "value": "MG8RL"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp (LV)"
      },
      {
        "label": "Công suất AC định mức",
        "value": "8.0 kW"
      },
      {
        "label": "Công suất AC tối đa",
        "value": "8.8 kVA / 36.4 A"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "8.5 kVA (chuyển mạch < 4 ms)"
      },
      {
        "label": "Công suất PV tối đa (200%)",
        "value": "16 kWp"
      },
      {
        "label": "Số lượng MPPT / Chuỗi",
        "value": "3 MPPT (1 chuỗi / MPPT)"
      },
      {
        "label": "Điện áp PV tối đa / Dải MPPT",
        "value": "500 VDC / 40 – 425 VDC"
      },
      {
        "label": "Dòng điện PV tối đa",
        "value": "20 A / chuỗi"
      },
      {
        "label": "Pin lưu trữ tương thích",
        "value": "Lithium-ion áp thấp 40 – 60 V (Nominal 48V/51.2V)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "97.6%"
      }
    ],
    "variants": [
      {
        "id": "prod-sungrow-mg8rl-std",
        "label": "bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng Sungrow (Tier 1)"
      }
    ],
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-8KW-MG8RL-1.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2026/01/85-2.png"
    ]
  },
  {
    "id": "prod-sungrow-mg10rl",
    "sku": "MG10RL",
    "name": "Biến Tần Hybrid Sungrow 10kW 1 Pha Áp Thấp (MG10RL)",
    "brand": "Sungrow",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha áp thấp 48V/51.2V công suất 10kW, 3 MPPT hỗ trợ PV tối đa 20kWp (200%), Backup 10kW, tích hợp DC Switch & Wi-Fi.",
    "description": "Sungrow MG10RL là giải pháp biến tần lưu trữ Hybrid 1 pha áp thấp công suất lớn 10kW dành cho biệt thự, nhà vườn hoặc cơ sở kinh doanh sử dụng lưới điện 1 pha. Với 3 MPPT chịu dòng 20A/chuỗi, tổng PV đầu vào hỗ trợ tối đa 20kWp (200%), công suất phát AC tối đa 10.5kW và Backup lên tới 10kW chuyển mạch < 4ms, MG10RL đảm bảo vận hành êm ái mọi tải nặng ngay cả khi mất điện lưới.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-10KW-MG10RL-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Sungrow"
      },
      {
        "label": "Model",
        "value": "MG10RL"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp (LV)"
      },
      {
        "label": "Công suất AC định mức",
        "value": "10.0 kW"
      },
      {
        "label": "Công suất AC tối đa",
        "value": "10.5 kVA / 45.5 A"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "10.0 kVA (chuyển mạch < 4 ms)"
      },
      {
        "label": "Công suất PV tối đa (200%)",
        "value": "20 kWp"
      },
      {
        "label": "Số lượng MPPT / Chuỗi",
        "value": "3 MPPT (1 chuỗi / MPPT)"
      },
      {
        "label": "Điện áp PV tối đa / Dải MPPT",
        "value": "500 VDC / 40 – 425 VDC"
      },
      {
        "label": "Dòng điện PV tối đa",
        "value": "20 A / chuỗi"
      },
      {
        "label": "Pin lưu trữ tương thích",
        "value": "Lithium-ion áp thấp 40 – 60 V (Nominal 48V/51.2V)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "97.6%"
      }
    ],
    "variants": [
      {
        "id": "prod-sungrow-mg10rl-std",
        "label": "bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng Sungrow (Tier 1)"
      }
    ],
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-10KW-MG10RL-1.png",
      "https://japangreenpower.com.vn/wp-content/uploads/2026/01/85-3.png"
    ]
  },
  {
    "id": "prod-sungrow-mg12rl",
    "sku": "MG12RL",
    "name": "Biến Tần Hybrid Sungrow 12kW 1 Pha Áp Thấp (MG12RL)",
    "brand": "Sungrow",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha áp thấp công suất cực đại 12kW, 3 MPPT hỗ trợ PV 24kWp (200%), AC max 12.5kW, Backup 12kW, sạc/xả pin tới 240A.",
    "description": "Sungrow MG12RL là model công suất đầu bảng 12kW thuộc dòng Hybrid 1 pha áp thấp MG-RL của Sungrow. Sở hữu 3 MPPT hỗ trợ công suất PV tối đa tới 24kWp (200%), công suất AC tối đa 12.5kW (54.5A), Backup 12kW với khả năng sạc/xả pin áp thấp lên tới 240A và công tắc bypass 63A tích hợp, MG12RL mang lại sức mạnh vượt trội cho các công trình 1 pha đòi hỏi công suất dự phòng và lưu trữ cực đại.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-12KW-MG12RL-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Sungrow"
      },
      {
        "label": "Model",
        "value": "MG12RL"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp (LV)"
      },
      {
        "label": "Công suất AC định mức",
        "value": "12.0 kW"
      },
      {
        "label": "Công suất AC tối đa",
        "value": "12.5 kVA / 54.5 A"
      },
      {
        "label": "Công suất Backup tối đa",
        "value": "12.0 kVA (Bypass 63 A, < 4 ms)"
      },
      {
        "label": "Công suất PV tối đa (200%)",
        "value": "24 kWp"
      },
      {
        "label": "Số lượng MPPT / Chuỗi",
        "value": "3 MPPT (1 chuỗi / MPPT)"
      },
      {
        "label": "Điện áp PV tối đa / Dải MPPT",
        "value": "500 VDC / 40 – 425 VDC"
      },
      {
        "label": "Dòng điện PV tối đa",
        "value": "20 A / chuỗi"
      },
      {
        "label": "Pin lưu trữ tương thích",
        "value": "Lithium-ion áp thấp 40 – 60 V (Sạc/Xả tới 240 A)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "97.6%"
      }
    ],
    "variants": [
      {
        "id": "prod-sungrow-mg12rl-std",
        "label": "bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng Sungrow (Tier 1)"
      }
    ],
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2026/08/INVERTER-SUNGROW-12KW-MG12RL-1.png",
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/SUNGROW-1-1.png"
    ]
  },
  {
    "id": "prod-dv-acc-001",
    "sku": "LD-DC4-1000M",
    "name": "Dây Cáp DC Leader 4.0mm (Cuộn 1000m)",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp điện mặt trời DC 4.0mm² hãng Leader chịu tải 1500VDC, quy cách cuộn nguyên 1000m chuyên dự án.",
    "description": "Dây cáp năng lượng mặt trời DC Leader tiết diện 1x4.0mm² quy cách cuộn lớn 1000m, lõi đồng mạ thiếc chống oxy hóa, vỏ cách điện XLPO chống tia UV và chịu nhiệt đến 120°C theo chuẩn EN 50618 / IEC 62930.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 4.0 mm²"
      },
      {
        "label": "Điện áp định mức",
        "value": "1500VDC"
      },
      {
        "label": "Quy cách đóng cuộn",
        "value": "1000 m / cuộn"
      },
      {
        "label": "Tiêu chuẩn",
        "value": "IEC / UL / TUV 1500VDC"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-001-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-002",
    "sku": "LD-DC4-ROLL",
    "name": "Dây Cáp DC Leader 4.0mm (Cuộn 100m / 250m / 500m)",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp solar DC 4.0mm² hãng Leader quy cách cuộn linh hoạt 100m, 250m, 500m cho hộ gia đình & công trình vừa.",
    "description": "Dây cáp DC Leader 1x4.0mm² chuẩn 1500VDC với tùy chọn cuộn 100m, 250m và 500m giúp tối ưu chi phí vật tư và giảm hao hụt cắt dây cho công trình dân dụng và thương mại.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 4.0 mm²"
      },
      {
        "label": "Điện áp định mức",
        "value": "1500VDC"
      },
      {
        "label": "Quy cách đóng cuộn",
        "value": "100m / 250m / 500m"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-002-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-003",
    "sku": "LD-DC6-1500V",
    "name": "Dây Cáp DC Leader 6.0mm",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp điện mặt trời DC 6.0mm² hãng Leader công suất lớn, giảm sụt áp cho tuyến dây dài.",
    "description": "Dây cáp DC Solar Leader 1x6.0mm² lõi đồng tinh khiết mạ thiếc chịu tải dòng DC cao 1500VDC, vỏ bọc đôi XLPO chống cháy, chống tia cực tím và chống mối mọt.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 6.0 mm²"
      },
      {
        "label": "Điện áp định mức",
        "value": "1500VDC"
      },
      {
        "label": "Vỏ bọc",
        "value": "XLPO 2 lớp chống UV"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-003-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-004",
    "sku": "LD-MC4-1500V",
    "name": "Đầu Nối MC4 1500VDC Hãng Leader",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cặp giắc kết nối MC4 đực/cái chính hãng Leader chuẩn 1500VDC chống nước IP68.",
    "description": "Bộ đầu nối nhanh năng lượng mặt trời MC4 (1 cặp đực - cái) hãng Leader đạt chuẩn 1500VDC, lõi tiếp xúc đồng mạ bạc cho điện trở tiếp xúc cực thấp, ron cao su kín nước IP68.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Điện áp tối đa",
        "value": "1500VDC"
      },
      {
        "label": "Dòng định mức",
        "value": "30A – 50A"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP68 (chống nước, chống bụi)"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-004-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Jack-MC-4-Dien-Ap-1500VDC-SY-MC4-15.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Jack-MC-4-Dien-Ap-1500VDC-SY-MC4-15.png"
    ]
  },
  {
    "id": "prod-dv-acc-005",
    "sku": "LD-DC10-RB",
    "name": "Dây Cáp DC Leader 1x10mm (Màu Đỏ & Màu Đen)",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp DC Leader tiết diện 1x10mm² chuyên dụng nối ắc quy / pin lưu trữ và tuyến DC công suất cao.",
    "description": "Cáp điện một chiều Leader tiết diện lớn 1x10mm² (tùy chọn màu Đỏ cực dương và màu Đen cực âm), vỏ mềm dẻo dễ đi trong máng và tủ điện, chịu dòng xả lớn ổn định.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 10 mm²"
      },
      {
        "label": "Màu sắc",
        "value": "Đỏ (+) / Đen (-)"
      },
      {
        "label": "Điện áp định mức",
        "value": "1500VDC"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-005-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-006",
    "sku": "LD-DC16-RB",
    "name": "Dây Cáp DC Lưu Trữ Leader 1x16mm (Màu Đỏ & Màu Đen)",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp pin lưu trữ DC Leader 1x16mm² truyền dòng nạp/xả ổn định giữa pin và inverter hybrid.",
    "description": "Cáp DC chuyên dùng cho hệ lưu trữ năng lượng Leader 1x16mm² cấu trúc nhiều sợi đồng mảnh mạ thiếc siêu dẻo, tối ưu bấm đầu cos và luồn tủ điện.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 16 mm²"
      },
      {
        "label": "Màu sắc",
        "value": "Đỏ (+) / Đen (-)"
      },
      {
        "label": "Ứng dụng",
        "value": "Pin lưu trữ & Inverter Hybrid"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-006-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-007",
    "sku": "LD-DC25-RB",
    "name": "Dây Cáp DC Lưu Trữ Leader 1x25mm (Màu Đỏ & Màu Đen)",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp DC lưu trữ hạng nặng Leader 1x25mm² chịu dòng sạc xả cao 100A–150A.",
    "description": "Dây cáp DC lưu trữ Leader 1x25mm² đáp ứng dòng nạp/xả lớn cho các hệ inverter hybrid 10kW–15kW và song song nhiều pack pin LiFePO4.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 25 mm²"
      },
      {
        "label": "Màu sắc",
        "value": "Đỏ (+) / Đen (-)"
      },
      {
        "label": "Dòng tải khuyến nghị",
        "value": "Lên đến 135A+"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-007-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-008",
    "sku": "LD-DC35-RB",
    "name": "Dây Cáp DC Lưu Trữ Leader 1x35mm (Màu Đỏ & Màu Đen)",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp DC lưu trữ cỡ đại Leader 1x35mm² cho tủ pin busbar và hệ thống công suất lớn.",
    "description": "Cáp nguồn DC lưu trữ Leader tiết diện 1x35mm² chuyên dùng cho trục chính pin lưu trữ nhiều module hoặc inverter hybrid dòng xả lớn 150A–250A.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện",
        "value": "1 x 35 mm²"
      },
      {
        "label": "Màu sắc",
        "value": "Đỏ (+) / Đen (-)"
      },
      {
        "label": "Ứng dụng",
        "value": "Trục chính Busbar Pin / Inverter"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-008-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Day-Cap-Dien-Solar-4mm2-1500VDC-Do-Den-.png"
    ]
  },
  {
    "id": "prod-dv-acc-009",
    "sku": "DV-RS485-CT",
    "name": "Dây Tín Hiệu Gia Cường Cho CT / Smart Meter (Đi Xa 100–150m)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp tín hiệu chống nhiễu có sợi gia cường truyền dữ liệu CT/Meter đi xa 100m–150m ổn định.",
    "description": "Dây tín hiệu truyền thông RS485 chuyên dụng cho biến dòng CT và đồng hồ Smart Meter bám tải, trang bị sợi thép/dù gia cường chịu lực kéo và lớp chống nhiễu ổn định tín hiệu ở khoảng cách 100–150m.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Cự ly truyền dẫn ổn định",
        "value": "100m – 150m"
      },
      {
        "label": "Cấu trúc",
        "value": "Xoắn đôi có lớp chống nhiễu & sợi gia cường"
      },
      {
        "label": "Ứng dụng",
        "value": "CT kẹp dòng & Smart Meter bám tải"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-009-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ],
    "image": "https://www.sieuthivienthong.com/imgs/artnew/38768/p_38768_rs-485-24awg-2-pair-altek-kabel.jpg",
    "images": [
      "https://www.sieuthivienthong.com/imgs/artnew/38768/p_38768_rs-485-24awg-2-pair-altek-kabel.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-010",
    "sku": "DV-MID-LOM",
    "name": "Kẹp Giữa Mẫu Lõm (Kèm Bulông + Long Đền + Con Chạy)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ kẹp giữa (Mid Clamp) mẫu lõm đã lắp sẵn bulông inox, long đền và con chạy.",
    "description": "Kẹp giữa tấm pin năng lượng mặt trời dạng lõm bằng hợp kim nhôm Anode 6005-T5 chống ăn mòn, đi kèm đầy đủ bulông lục giác inox 304, long đền vênh và con chạy cài rail lắp sẵn tiện lợi.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2023/02/kep-giua-tam-pin-mat-troi-khanganh.com_.vn_.png",
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2023/02/kep-giua-tam-pin-mat-troi-khanganh.com_.vn_.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Vật liệu kẹp",
        "value": "Nhôm định hình Anodized AL6005-T5"
      },
      {
        "label": "Phụ kiện kèm theo",
        "value": "Bulông Inox 304 + Long đền + Con chạy (đã lắp sẵn)"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-010-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-011",
    "sku": "DV-MID-T",
    "name": "Kẹp Giữa Mẫu Đặc Chữ T (Kèm Bulông + Long Đền + Con Chạy)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Kẹp giữa chữ T bản đặc dày dặn kèm sẵn bulông, long đền & con chạy nhập khẩu.",
    "description": "Bộ kẹp giữa tấm pin mặt trời mẫu đặc chữ T gia công dày chắc chắn, lực ép đều lên khung nhôm tấm pin, lắp sẵn bulông inox 304, long đền và con chạy chuẩn rail nhôm.",
    "image": "https://pvshine.com/wp-content/uploads/2020/05/kep-giua.jpg",
    "images": [
      "https://pvshine.com/wp-content/uploads/2020/05/kep-giua.jpg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kiểu dáng",
        "value": "Chữ T đặc chịu lực cao"
      },
      {
        "label": "Vật liệu",
        "value": "Nhôm AL6005-T5 & Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-011-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-012",
    "sku": "DV-END-3035",
    "name": "Kẹp Biên 30mm / 35mm (Kèm Bulông + Long Đền + Con Chạy)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Kẹp biên đầu cuối cho khung pin dày 30mm hoặc 35mm, đã lắp sẵn bulông + con chạy.",
    "description": "Kẹp biên (End Clamp) cố định mép ngoài cùng của dãy tấm pin năng lượng mặt trời chuẩn độ dày khung 30mm và 35mm, kèm bulông inox 304, long đền và con chạy sẵn sàng lắp đặt.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Tương thích khung pin",
        "value": "30mm / 35mm"
      },
      {
        "label": "Vật liệu",
        "value": "Nhôm Anodized AL6005-T5 + Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-012-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ],
    "image": "https://www.dhcsolar.com/wp-content/uploads/2020/07/kep-bien-tam-pin-nang-luong-mat-troi-e1596187546867.jpg",
    "images": [
      "https://www.dhcsolar.com/wp-content/uploads/2020/07/kep-bien-tam-pin-nang-luong-mat-troi-e1596187546867.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-013",
    "sku": "DV-RAIL-42M",
    "name": "Thanh Rail Nhôm 4.2m Nhập Khẩu",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Thanh rail nhôm định hình dài 4.2m tiêu chuẩn công trình solar nhập khẩu dày dặn.",
    "description": "Thanh Rail nhôm 6005-T5 dài 4.2m mạ Anode bề mặt chống ăn mòn cao cấp, rãnh trượt chuẩn cài con chạy và chân L chắc chắn cho mọi địa hình mái.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 12 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài tiêu chuẩn",
        "value": "4.2 mét / cây"
      },
      {
        "label": "Vật liệu",
        "value": "Hợp kim nhôm AL6005-T5 Anodized"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cây"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-013-std",
        "label": "Cây",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ],
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/rail4200/thanh-rail-nhom-lap-pin-mat-troi-4200mm-26x50-1.png",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/rail4200/thanh-rail-nhom-lap-pin-mat-troi-4200mm-26x50-1.png"
    ]
  },
  {
    "id": "prod-dv-acc-014",
    "sku": "DV-LF-8040",
    "name": "Chân L 80x40 (Kèm Bulông + Long Đền + Con Chạy)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ chân L nhôm 80x40 gắn mái tôn kèm đầy đủ bulông, long đền và con chạy sẵn sàng lắp.",
    "description": "Chân L kích thước tiêu chuẩn 80x40mm bằng nhôm AL6005-T5 Anode hóa có gân chống trượt, đã vào sẵn bulông inox + long đền + con chạy giúp bắt nhanh thanh rail lên sóng tôn.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX_TDOZzDQ8JWZ4Ytg8HPjAeb4KDX39jkGAiXZTCXRFLbZ_K3HZC_pQrw&s=10",
    "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX_TDOZzDQ8JWZ4Ytg8HPjAeb4KDX39jkGAiXZTCXRFLbZ_K3HZC_pQrw&s=10"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước",
        "value": "80 x 40 mm"
      },
      {
        "label": "Phụ kiện kèm",
        "value": "Bulông + Long đền + Con chạy (đã lắp sẵn)"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-014-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-015",
    "sku": "DV-LF-12540",
    "name": "Chân L Dài 125x40 (Kèm Bulông + Long Đền + Con Chạy)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Chân L bản cao 125x40mm giúp nâng khoảng hở thông gió dưới pin cho mái tôn nóng hoặc sóng cao.",
    "description": "Bộ chân L kích thước lớn 125x40mm dành cho các công trình cần nâng cao khoảng hở giải nhiệt tấm pin hoặc vượt sóng tôn cao, đi kèm sẵn bulông inox + long đền + con chạy.",
    "image": "https://quangdien.com.vn/wp-content/uploads/2021/11/Chan-L-co-dinh-vao-mai-ton-01.jpg",
    "images": [
      "https://quangdien.com.vn/wp-content/uploads/2021/11/Chan-L-co-dinh-vao-mai-ton-01.jpg",
      "https://bizweb.dktcdn.net/thumb/grande/100/341/995/products/chan-ga-l-001-167d9bc7-b8ab-44d3-a0d7-f24519e8bd06-1aa67bac-24eb-4787-a115-4e6ffa183608-384716d6-7282-4b73-a234-74ce466accfc.jpg?v=1613922245023"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước",
        "value": "125 x 40 mm"
      },
      {
        "label": "Vật liệu",
        "value": "Nhôm AL6005-T5 Anodized & Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-015-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-016",
    "sku": "DV-LF-8040-NGOI",
    "name": "Chân L 80x40 + Vít Bắn Gỗ Mái Ngói Dài 15cm",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ chân L 80x40 kèm sẵn bulông, con chạy và vít bắn gỗ chuyên dụng dài 15cm cho mái ngói.",
    "description": "Combo phụ kiện lắp mái ngói xà gồ gỗ gồm chân L 80x40 đã vào ốc + con chạy đi kèm vít bắn gỗ ren thô dài 15cm kèm ron EPDM chống dột hiệu quả.",
    "image": "https://scontent.fsgn8-3.fna.fbcdn.net/v/t39.30808-6/893187485_1662792532014833_9086531942709166350_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF0P-Ymxgo2lkkIF4PtBFsFuNGHpiw5SrS40YemLDlKtNJpSdVHHDivaOYzQiWlDZ6nMhI-hYiEAeMOFoPWr0EZ&_nc_ohc=N9JY0hTxy3cQ7kNvwFB1ySB&_nc_oc=AdoybqAF75Q5NId79zvtklJFd1SVjD2rbSM7XvXz6vswYy5mzKT6iMG5nhA5vsi5vLg&_nc_zt=23&_nc_ht=scontent.fsgn8-3.fna&_nc_gid=MPVgmDTCinulwq3Iar5iNw&_nc_ss=7b2a8&oh=00_AQQK-4g3yNTHG3hNixAHtQGHDy7oCqmwtoHclbOfipXQZA&oe=6B01E524",
    "images": [
      "https://scontent.fsgn8-3.fna.fbcdn.net/v/t39.30808-6/893187485_1662792532014833_9086531942709166350_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF0P-Ymxgo2lkkIF4PtBFsFuNGHpiw5SrS40YemLDlKtNJpSdVHHDivaOYzQiWlDZ6nMhI-hYiEAeMOFoPWr0EZ&_nc_ohc=N9JY0hTxy3cQ7kNvwFB1ySB&_nc_oc=AdoybqAF75Q5NId79zvtklJFd1SVjD2rbSM7XvXz6vswYy5mzKT6iMG5nhA5vsi5vLg&_nc_zt=23&_nc_ht=scontent.fsgn8-3.fna&_nc_gid=MPVgmDTCinulwq3Iar5iNw&_nc_ss=7b2a8&oh=00_AQQK-4g3yNTHG3hNixAHtQGHDy7oCqmwtoHclbOfipXQZA&oe=6B01E524"
    ],
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chân L",
        "value": "80 x 40 mm + Bulông + Con chạy"
      },
      {
        "label": "Vít gỗ đi kèm",
        "value": "Vít bắn gỗ lớn dài 15cm + Long đền cao su"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-016-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-017",
    "sku": "DV-KXG-G3060",
    "name": "Kẹp Giữa Tấm Pin Xà Gồ 30x60",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ kẹp giữa bắt trực tiếp tấm pin lên thanh xà gồ thép hộp 30x60 không cần rail nhôm.",
    "description": "Giải pháp tiết kiệm chi phí không dùng rail nhôm: kẹp giữa thiết kế kẹp thẳng vào hộp thép xà gồ 30x60, kèm bulông inox giữ chắc khoảng giữa hai tấm pin.",
    "image": "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mett3yz56g3o70",
    "images": [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mett3yz56g3o70"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Quy cách xà gồ",
        "value": "Hộp 30 x 60 mm"
      },
      {
        "label": "Vị trí kẹp",
        "value": "Kẹp giữa tấm pin"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-017-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-018",
    "sku": "DV-KXG-B3060",
    "name": "Kẹp Biên Tấm Pin Xà Gồ 30x60",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ kẹp biên khóa mép ngoài tấm pin bắt trực tiếp lên xà gồ hộp 30x60.",
    "description": "Kẹp biên dùng đồng bộ với hệ xà gồ thép hộp 30x60, giữ cố định đầu ngoài hàng tấm pin chắc chắn mà không cần thanh rail trung gian.",
    "image": "https://solardh.com.vn/upload/filemanager/files/kep-xa-go-cum-u-kep-bien%20(6).jpg",
    "images": [
      "https://solardh.com.vn/upload/filemanager/files/kep-xa-go-cum-u-kep-bien%20(6).jpg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Quy cách xà gồ",
        "value": "Hộp 30 x 60 mm"
      },
      {
        "label": "Vị trí kẹp",
        "value": "Kẹp biên tấm pin"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-018-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-019",
    "sku": "DV-KXG-G4080",
    "name": "Kẹp Giữa Tấm Pin Xà Gồ 40x80",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ kẹp giữa bắt trực tiếp tấm pin lên xà gồ thép hộp 40x80 chịu lực lớn.",
    "description": "Bộ kẹp giữa chuyên dùng cho hệ xà gồ khung thép hộp 40x80 thường gặp ở giàn pergola, bãi xe, mái nhà xưởng dùng hộp 40x80 không cần rail.",
    "image": "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mett3yz56g3o70",
    "images": [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mett3yz56g3o70"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Quy cách xà gồ",
        "value": "Hộp 40 x 80 mm"
      },
      {
        "label": "Vị trí kẹp",
        "value": "Kẹp giữa tấm pin"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-019-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-020",
    "sku": "DV-KXG-B4080",
    "name": "Kẹp Biên Tấm Pin Xà Gồ 40x80",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ kẹp biên cố định mép cuối tấm pin trực tiếp lên xà gồ thép hộp 40x80.",
    "description": "Kẹp biên đồng bộ xà gồ 40x80 hoàn thiện điểm chốt cuối mỗi dãy pin trên kết cấu khung thép hộp 40x80.",
    "image": "https://solardh.com.vn/upload/filemanager/files/kep-xa-go-cum-u-kep-bien%20(6).jpg",
    "images": [
      "https://solardh.com.vn/upload/filemanager/files/kep-xa-go-cum-u-kep-bien%20(6).jpg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Quy cách xà gồ",
        "value": "Hộp 40 x 80 mm"
      },
      {
        "label": "Vị trí kẹp",
        "value": "Kẹp biên tấm pin"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-020-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-021",
    "sku": "DV-U3060",
    "name": "Kẹp U30x60 (Đã Vào Bulông & Ốc)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cùm kẹp U30x60 ôm xà gồ hộp 30x60 đã vào sẵn bulông và tán ốc lắp nhanh.",
    "description": "Kẹp chữ U kích thước 30x60mm kèm đầy đủ đai ốc, tán khóa giúp kẹp chặt bát hoặc rail lên xà gồ hộp 30x60 mà không cần khoan thủng thép hộp.",
    "image": "https://prosolar.vn/storage/uploads/2026-07-28/14_24_19%2029_2026.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-07-28/14_24_19%2029_2026.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước",
        "value": "30 x 60 mm"
      },
      {
        "label": "Phụ kiện",
        "value": "Đã vào bulông và đai ốc đầy đủ"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-021-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-022",
    "sku": "DV-U4080",
    "name": "Kẹp U40x80 (Đã Vào Bulông & Ốc)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cùm kẹp U40x80 ôm xà gồ hộp 40x80 đã vào sẵn bulông và đai ốc.",
    "description": "Bộ cùm U40x80 bằng thép mạ chống rỉ / inox đi kèm sẵn ốc vít để bắt liên kết thanh rail hoặc phụ kiện vào xà gồ 40x80.",
    "image": "https://prosolar.vn/storage/uploads/2026-07-28/14_24_19%2029_2026.png",
    "images": [
      "https://prosolar.vn/storage/uploads/2026-07-28/14_24_19%2029_2026.png"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước",
        "value": "40 x 80 mm"
      },
      {
        "label": "Phụ kiện",
        "value": "Đã vào bulông và đai ốc đầy đủ"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-022-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-023",
    "sku": "DV-SPLICE-20",
    "name": "Nối Rail Nhôm 20cm (Bản Đặc Cầm Nặng Tay, Đã Vào Ốc)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Thanh nối rail nhôm đặc dài 20cm cầm nặng tay chắc chắn, kèm sẵn 2 bulông định vị.",
    "description": "Phụ kiện nối dài hai thanh rail nhôm 4.2m chuẩn xác, phôi nhôm đặc đúc dày 20cm cầm cực đầm tay giúp mối nối thẳng hàng và chịu lực ngang như thanh liền, đã lắp sẵn ốc.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/noi-rail-20cm-nhom-kem-oc-phu-kien-day-du.jpg",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/noi-rail-20cm-nhom-kem-oc-phu-kien-day-du.jpg"
    ],
    "warranty": "Bảo hành chính hãng 12 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài",
        "value": "20 cm"
      },
      {
        "label": "Loại phôi",
        "value": "Nhôm đặc Anode cầm nặng tay + ốc sẵn"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-023-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-024",
    "sku": "DV-GLUG",
    "name": "Kẹp Tiếp Địa (Đã Vào Ốc Đầy Đủ)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Kẹp tiếp địa rail nhôm và khung pin bằng inox/nhôm đã vào sẵn ốc kẹp dây đồng tiếp địa.",
    "description": "Bộ kẹp tiếp địa dùng bắt vào rãnh thanh rail nhôm để thu dây đồng tiếp địa 4mm–6mm toàn hệ thống giàn pin xuống cọc tiếp địa, đã lắp sẵn toàn bộ ốc inox 304.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAX3OHehQU9G5yHS5XNkkMLeirmPaQ04MCuWjVGY1MAf-aX6JgcEF3om0O&s=10",
    "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAX3OHehQU9G5yHS5XNkkMLeirmPaQ04MCuWjVGY1MAf-aX6JgcEF3om0O&s=10"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Tương thích dây",
        "value": "Dây tiếp địa 1x4mm² / 1x6mm² / 1x10mm²"
      },
      {
        "label": "Vật liệu",
        "value": "Nhôm AL6005-T5 & Bulông Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-024-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-025",
    "sku": "DV-MINIRAIL-BARE",
    "name": "Mini Rail U 20cm (Không Ốc & Không Đệm)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Thanh Mini Rail chữ U dài 20cm bản trần (không kèm vít bắn tôn và đệm cao su).",
    "description": "Thanh nhôm Mini Rail U dài 20cm gắn trực tiếp trên sóng tôn dương thay thế thanh rail dài giúp tối ưu chi phí cho mái tôn phẳng đẹp, tùy chọn tự phối ốc và keo theo nhu cầu thợ.",
    "image": "https://vietsunsolar.com/data/uploads/2025/140820250934-1755138844-2-thanh-mini-rail-u45-20cm.jpg",
    "images": [
      "https://vietsunsolar.com/data/uploads/2025/140820250934-1755138844-2-thanh-mini-rail-u45-20cm.jpg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài",
        "value": "20 cm"
      },
      {
        "label": "Cấu hình",
        "value": "Thanh Mini Rail trần (chưa kèm vít & đệm)"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-025-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-026",
    "sku": "DV-MINIRAIL-FULL",
    "name": "Mini Rail U 20cm (Kèm Đầy Đủ Ốc Bắn Tôn & Đệm EPDM)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ Mini Rail U 20cm trọn bộ gồm lớp đệm cao su EPDM dán sẵn đáy và vít bắn tôn chống dột.",
    "description": "Bộ Mini Rail U dài 20cm sẵn sàng thi công gồm thanh nhôm định hình Anode, lớp đệm cao su EPDM chống thấm nước dưới đáy và bộ 4 vít bắn tôn có long đền cao su.",
    "image": "https://vietsunsolar.com/data/uploads/2025/140820250934-1755138844-2-thanh-mini-rail-u45-20cm.jpg",
    "images": [
      "https://vietsunsolar.com/data/uploads/2025/140820250934-1755138844-2-thanh-mini-rail-u45-20cm.jpg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài",
        "value": "20 cm"
      },
      {
        "label": "Phụ kiện trọn bộ",
        "value": "Đệm EPDM chống dột + 4 Vít bắn tôn"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-026-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-027",
    "sku": "DV-BATZ-ZAM200",
    "name": "Bát Z Thép Zam Không Rỉ 200mm (Bảo Hành 15 Năm)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bát Z thép phủ hợp kim ZAM không rỉ dài 200mm độ bền vượt trội bảo hành 15 năm.",
    "description": "Bát đỡ chữ Z chiều dài 200mm chế tạo từ thép hợp kim ZAM (Kẽm-Nhôm-Magie) có khả năng tự phục hồi lớp bảo vệ vết cắt, chống ăn mòn gấp 10 lần thép mạ kẽm thường, bảo hành 15 năm.",
    "image": "https://halesenergy.vn/watermark/product/566x540x1/upload/product/bat-z-8-scaled-1493.jpg",
    "images": [
      "https://halesenergy.vn/watermark/product/566x540x1/upload/product/bat-z-8-scaled-1493.jpg"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài",
        "value": "200 mm"
      },
      {
        "label": "Vật liệu",
        "value": "Thép ZAM không rỉ"
      },
      {
        "label": "Bảo hành",
        "value": "15 năm"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-027-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-028",
    "sku": "DV-BATZ-GALV300",
    "name": "Bát Z Thép Mạ Kẽm 300mm",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bát chữ Z thép mạ kẽm bản dài 300mm tăng khoảng hở nâng nghiêng hoặc vượt xà gồ cao.",
    "description": "Bát Z chiều dài 300mm bằng thép mạ kẽm dày chắc chắn, phù hợp kê nâng cao hệ khung pin, vượt chướng ngại vật trên mái hoặc cân độ dốc.",
    "image": "https://daigiaphat.com.vn/upload/files/sanpham/bat-z-100x200.jpg",
    "images": [
      "https://daigiaphat.com.vn/upload/files/sanpham/bat-z-100x200.jpg"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài",
        "value": "300 mm"
      },
      {
        "label": "Vật liệu",
        "value": "Thép mạ kẽm chịu lực"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-028-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-029",
    "sku": "DV-BATXG-10030",
    "name": "Bát Xà Gồ 100x30 Dày 1.2 Ly",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bát kẹp xà gồ kích thước 100x30mm thép dày 1.2mm cứng cáp bắt giữ liên kết mái.",
    "description": "Bát xà gồ thép kích thước chuẩn 100x30mm độ dày 1.2 ly dập chính xác các lỗ chờ bắt bulông, giúp liên kết thanh đỡ và xà gồ nhanh gọn.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQylDqxAA0wjX0v__gX_l-IcIYmu4NmddOEOu5aaOAY_58n2FBUrXhklKM&s=10",
    "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQylDqxAA0wjX0v__gX_l-IcIYmu4NmddOEOu5aaOAY_58n2FBUrXhklKM&s=10"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước",
        "value": "100 x 30 mm"
      },
      {
        "label": "Độ dày",
        "value": "1.2 mm"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-029-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-030",
    "sku": "DV-LATD",
    "name": "Lá Tiếp Địa Tấm Pin (Inox 304 Chống Sét)",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Lá tiếp địa Inox 304 có răng cưa xuyên lớp Anode kết nối đồng bộ khung pin xuống rail.",
    "description": "Lá tiếp địa (Grounding Clip) bằng Inox 304 dập răng nhọn giúp xuyên thấu lớp sơn Anode cách điện của khung nhôm tấm pin khi siết kẹp giữa, liên thông toàn bộ dãy pin về thanh rail và kẹp tiếp địa.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/la-tiep-dia-tam-pin-2.jpg",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/la-tiep-dia-tam-pin-2.jpg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Vật liệu",
        "value": "Thép không rỉ SUS 304"
      },
      {
        "label": "Chức năng",
        "value": "Liên thông tiếp địa khung pin & rail nhôm"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-030-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-031",
    "sku": "DV-DRAIN-CLIP",
    "name": "Kẹp Thoát Nước Tấm Pin Mặt Trời",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Kẹp thoát nước cạnh dưới tấm pin chống đọng nước bẩn & bùn đất gây suy giảm hiệu suất.",
    "description": "Kẹp dẫn thoát nước đọng gắn trực tiếp vào cạnh dưới khung tấm pin (khung 30mm / 35mm), dẫn dòng nước mưa & sương đọng chảy hết ra khỏi mép dưới, ngăn ngừa đóng rêu bụi làm che bóng pin (hotspot).",
    "image": "https://lapdienmattroi.com/wp-content/uploads/2024/07/Kep-thoat-nuoc-pin-mat-troi-800x800.jpg",
    "images": [
      "https://lapdienmattroi.com/wp-content/uploads/2024/07/Kep-thoat-nuoc-pin-mat-troi-800x800.jpg"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Công dụng",
        "value": "Thoát nước đọng & bùn ở mép dưới tấm pin"
      },
      {
        "label": "Lắp đặt",
        "value": "Cài nhanh không cần dụng cụ"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-031-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-032",
    "sku": "DV-KLIP-SET",
    "name": "Bộ Kẹp Sóng Tôn Cliplock Hoàn Chỉnh",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ kẹp sóng tôn Cliplock không khoan tôn kèm sẵn bulông & con chạy cài rail.",
    "description": "Bộ kẹp sóng Cliplock (Klip-Lok 406 / 700) kẹp ôm chặt sóng tôn không cần khoan đục bề mặt tôn, chống dột tuyệt đối 100%, phù hợp mái tôn nhà xưởng hiện đại.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/kep-song-ton-cliplock2.png",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/kep-song-ton-cliplock2.png"
    ],
    "warranty": "Bảo hành chính hãng 12 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Loại sóng tôn",
        "value": "Cliplock 406 / 700 / tôn khóa đai không vít"
      },
      {
        "label": "Vật liệu",
        "value": "Nhôm AL6005-T5 + Bulông Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-032-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-033",
    "sku": "DV-KLIP-RAW",
    "name": "Kẹp Kliplok Mái Tôn Nhập Khẩu",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Kẹp Kliplok mái tôn hợp kim nhôm phay CNC chính xác ôm khít sóng tôn.",
    "description": "Chân kẹp Kliplok chuyên dụng mái tôn công nghiệp không bắn vít, lực siết bám cực chắc chắn giúp lắp đặt trực tiếp rail hoặc tấm pin an toàn trước gió bão.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/kep-song-ton-cliplock2.png",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/kep-song-ton-cliplock2.png"
    ],
    "warranty": "Bảo hành chính hãng 12 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kiểu kẹp",
        "value": "Kliplok kẹp khóa sóng đứng"
      },
      {
        "label": "Vật liệu",
        "value": "Hợp kim nhôm Anodized + Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-033-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-034",
    "sku": "DV-SEAM-CLAMP",
    "name": "Kẹp Sóng Tôn Seamlock Nhập Khẩu",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Kẹp sóng tôn Seamlock / Standing Seam giữ rail không khoan tôn kèm bulông Inox 304.",
    "description": "Kẹp sóng Seamlock chuyên dùng cho mái tôn mí đứng (Standing Seam) ở khu công nghiệp, nhà thép tiền chế cao cấp. Cơ chế kẹp ma sát 2 má nhôm dày ép chặt gờ tôn không gây rách mí hay rò nước.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/kep-song-ton-cliplock2.png",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/Thietbidien/kep-song-ton-cliplock2.png"
    ],
    "warranty": "Bảo hành chính hãng 12 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Tương thích",
        "value": "Mái tôn Seamlock (Standing Seam)"
      },
      {
        "label": "Vật liệu",
        "value": "Nhôm AL6005-T5 & Bulông Inox 304"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-034-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-035",
    "sku": "DV-HOOK-INOX",
    "name": "Chân L Gắn Mái Ngói Inox 304 Nhập Khẩu",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bát móc chữ L/J Inox 304 nguyên khối luồn dưới ngói không cắt phá ngói lợp.",
    "description": "Chân móc mái ngói làm bằng thép không rỉ Inox 304 nhập khẩu, thiết kế dẹt luồn êm dưới khe ngói bắt thẳng vào xà gồ, hạn chế tối đa việc cắt gọt ngói và chống thấm lâu dài 25 năm.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2023/02/image7-400x377-1.jpeg",
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2023/02/image7-400x377-1.jpeg"
    ],
    "warranty": "Bảo hành chính hãng 15 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Vật liệu",
        "value": "Inox SUS 304 nguyên chất"
      },
      {
        "label": "Loại mái",
        "value": "Mái ngói sóng / Ngói phẳng"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-035-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-036",
    "sku": "DV-HOOK-GALV",
    "name": "Chân L Gắn Mái Ngói Kẽm Nhúng Nóng",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Chân L móc mái ngói thép dày mạ kẽm nhúng nóng chịu lực nặng, giá kinh tế.",
    "description": "Bộ móc đỡ rail cho mái ngói thép cường lực mạ kẽm nhúng nóng chống gỉ, kèm sẵn lỗ điều chỉnh độ cao và phụ kiện bắt rail đồng bộ.",
    "image": "https://khanganh.com.vn/wp-content/uploads/2023/02/image7-400x377-1.jpeg",
    "images": [
      "https://khanganh.com.vn/wp-content/uploads/2023/02/image7-400x377-1.jpeg"
    ],
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Vật liệu",
        "value": "Thép mạ kẽm nhúng nóng"
      },
      {
        "label": "Loại mái",
        "value": "Mái ngói lợp xà gồ gỗ / thép"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-036-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-037",
    "sku": "LD-TOOL-MC4",
    "name": "Bộ Kìm Tuốt Dây & Bấm Cos MC4 Hãng Leader",
    "brand": "Leader",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Hộp dụng cụ thi công MC4 chính hãng Leader gồm kìm bấm cos, kìm tuốt vỏ cáp và cờ lê siết MC4.",
    "description": "Bộ đồ nghề thi công cáp Solar đồng bộ đựng trong vali nhựa chống sốc hãng Leader gồm: kìm bấm cos MC4 có lực ép bánh cóc chuẩn xác (2.5/4/6mm²), kìm tuốt dây không phạm lõi và 2 cờ lê vặn khóa MC4.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 1 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Leader"
      },
      {
        "label": "Tiết diện bấm cos",
        "value": "2.5 / 4.0 / 6.0 mm²"
      },
      {
        "label": "Đóng gói",
        "value": "Vali nhựa chuyên dụng đầy đủ phụ kiện"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-037-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://vietnamsolar.vn/wp-content/uploads/2023/08/Bo-Dung-Cu-Dau-Noi-Cap-Dien-Solar-Loai-TS002.png",
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2023/08/Bo-Dung-Cu-Dau-Noi-Cap-Dien-Solar-Loai-TS002.png"
    ]
  },
  {
    "id": "prod-dv-acc-040",
    "sku": "DV-PAD-EPDM",
    "name": "Đệm Cao Su EPDM Cho Chân L / Mini Rail",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Miếng đệm cao su EPDM chịu UV chèn dưới chân L và Mini Rail chống dột mái tôn.",
    "description": "Đệm cao su EPDM chuyên dụng ngoài trời không bị chai cứng hay nứt nẻ dưới nắng nóng, lót dưới chân L hoặc đáy Mini Rail để bịt kín hoàn toàn lỗ vít trên tôn.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/accessories/demcaosu/dem-cao-su-2.jpg",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/accessories/demcaosu/dem-cao-su-2.jpg"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chất liệu",
        "value": "Cao su kỹ thuật EPDM kháng UV"
      },
      {
        "label": "Tương thích",
        "value": "Chân L & Mini Rail các loại"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-040-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-041",
    "sku": "DV-SCREW-75",
    "name": "Ốc Bắn Tôn Đầu Lục Giác Dài 7.5cm",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Vít bắn tôn tự khoan dài 7.5cm mũi khoan sắc kèm long đền EPDM chống thấm.",
    "description": "Ốc bắn tôn chuyên dụng dài 7.5cm (75mm) có thể xuyên qua sóng tôn dương và xà gồ thép dày, đi kèm vòng đệm cao su EPDM chống dột hiệu quả.",
    "image": "https://fdc-vn.com/wp-content/uploads/sh-class-roofing12-14-110-1-600x-1.webp",
    "images": [
      "https://fdc-vn.com/wp-content/uploads/sh-class-roofing12-14-110-1-600x-1.webp"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài",
        "value": "7.5 cm (75 mm)"
      },
      {
        "label": "Loại vít",
        "value": "Tự khoan đầu lục giác + Long đền EPDM"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-041-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-063",
    "sku": "CDV-GROUND-YE",
    "name": "Dây Cáp Tiếp Địa Vàng Xanh Cadivi (1x4 / 1x6 / 1x16mm)",
    "brand": "Cadivi",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Dây cáp đồng nối đất sọc vàng xanh chính hãng Cadivi đa dạng tiết diện 4mm², 6mm², 16mm².",
    "description": "Dây cáp tiếp địa bọc PVC sọc vàng xanh tiêu chuẩn an toàn điện Việt Nam của thương hiệu Cadivi, lõi đồng 99.99% dẫn truyền dòng sét và dòng rò xuống hệ thống tiếp địa cực nhanh.",
    "image": "https://img.vietmro.com/wp-content/uploads/product/c14/bl038900-day-cap-tiep-dia-cv-16mm2-0-6-1kv-te-cadivi-430x430.webp",
    "images": [
      "https://img.vietmro.com/wp-content/uploads/product/c14/bl038900-day-cap-tiep-dia-cv-16mm2-0-6-1kv-te-cadivi-430x430.webp"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Cadivi"
      },
      {
        "label": "Tiết diện",
        "value": "1x4mm² / 1x6mm² / 1x16mm²"
      },
      {
        "label": "Màu nhận diện",
        "value": "Vàng - Xanh lá (Chuẩn tiếp địa PE)"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-063-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Việt Nam (Cadivi Chính Hãng)"
      }
    ]
  },
  {
    "id": "prod-dv-acc-064",
    "sku": "CDV-AC-4CORE",
    "name": "Dây Cáp Điện AC Cadivi 4 Lõi (4x10mm / 4x16mm...)",
    "brand": "Cadivi",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cáp điện lực AC 3 pha 4 lõi chính hãng Cadivi tiết diện 4x10mm², 4x16mm² dẫn công suất lớn.",
    "description": "Cáp điện hạ thế 3 pha 4 lõi vỏ PVC/XLPE chính hãng Cadivi ruột đồng tinh khiết, truyền tải điện AC từ tủ solar 3 pha hoặc Inverter hòa lưới lớn về tủ điện tổng.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Cadivi"
      },
      {
        "label": "Cấu trúc lõi",
        "value": "4 lõi (4x10mm², 4x16mm²...)"
      },
      {
        "label": "Điện áp",
        "value": "0.6 / 1 kV"
      },
      {
        "label": "Đơn vị tính",
        "value": "m"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-064-std",
        "label": "m",
        "priceVnd": 0,
        "specHighlight": "Việt Nam (Cadivi Chính Hãng)"
      }
    ],
    "image": "https://codienhaiau.com/wp-content/uploads/2021/10/Cap-dien-Cadivi-CVV-4.jpg",
    "images": [
      "https://codienhaiau.com/wp-content/uploads/2021/10/Cap-dien-Cadivi-CVV-4.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-065",
    "sku": "DV-ROD-25M",
    "name": "Cọc Tiếp Địa Đồng 2.5m + Nhẫn Kẹp Dây Tiếp Địa",
    "brand": "AN VUI SOLAR",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Cọc tiếp địa dài 2.5m kèm sẵn cóc/nhẫn kẹp đồng siết dây nối đất chắc chắn.",
    "description": "Bộ cọc tiếp địa dài 2.5m mạ đồng chống ăn mòn trong lòng đất đi kèm nhẫn kẹp dây đồng nguyên khối giúp bắt chặt dây tiếp địa Cadivi đạt điện trở đất < 4 Ohm.",
    "image": "https://banhay.com/image/coc-tiep-dia-ma-dong-d20-1393.gif",
    "images": [
      "https://banhay.com/image/coc-tiep-dia-ma-dong-d20-1393.gif"
    ],
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Chiều dài cọc",
        "value": "2.5 mét"
      },
      {
        "label": "Phụ kiện kèm",
        "value": "Nhẫn / Cóc kẹp đồng siết dây tiếp địa"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cây"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-065-std",
        "label": "Cây",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-066",
    "sku": "TP-TRUNK-50100",
    "name": "Nẹp Vuông Nhựa Trắng Tiến Phát 50x100mm (Dài 2m)",
    "brand": "Tiến Phát",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Máng/nẹp vuông nhựa PVC trắng Tiến Phát 50x100mm dài 2m chống cháy đi dây gọn gàng.",
    "description": "Nẹp/máng vuông nhựa PVC nguyên sinh hãng Tiến Phát tiết diện lớn 50x100mm dài 2m có nắp gài khít, đi gọn toàn bộ dây cáp DC, cáp AC và dây tín hiệu từ mái xuống tủ điện thẩm mỹ.",
    "image": "https://npower.com.vn/cdn/shop/files/NEPVUONG_TIENPHAT.jpg?v=1789694869&width=800",
    "images": [
      "https://npower.com.vn/cdn/shop/files/NEPVUONG_TIENPHAT.jpg?v=1789694869&width=800"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Tiến Phát"
      },
      {
        "label": "Kích thước",
        "value": "50 x 100 mm x dài 2m"
      },
      {
        "label": "Chất liệu",
        "value": "Nhựa PVC chống cháy cách điện"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cây"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-066-std",
        "label": "Cây",
        "priceVnd": 0,
        "specHighlight": "Việt Nam (Tiến Phát)"
      }
    ]
  },
  {
    "id": "prod-dv-acc-038",
    "sku": "DV-CAB-HYB1P",
    "name": "Tủ Điện Trọn Bộ 400x600x200 (Lưu Trữ 5kW–12kW) Đấu Sẵn",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Tủ điện Hybrid trọn bộ 400x600x200 đấu sẵn theo yêu cầu 5–12kW: ATS 125A-3P, 4 CB AC Chint 63A, 3 CB DC 32A.",
    "description": "Tủ điện năng lượng mặt trời lưu trữ đấu sẵn hoàn chỉnh trên vỏ tủ thép sơn tĩnh điện 400x600x200mm: trang bị sẵn ATS 125A 3 pha chuyển nguồn tự động, 4 CB AC CHINT 63A và 3 CB DC 32A cùng hệ thanh cái cầu đấu gọn đẹp, test tải kỹ trước khi xuất xưởng.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước vỏ tủ",
        "value": "400 x 600 x 200 mm"
      },
      {
        "label": "Công suất đáp ứng",
        "value": "Hệ lưu trữ Hybrid 5kW – 12kW"
      },
      {
        "label": "Thiết bị bên trong",
        "value": "ATS 125A 3P + 4 CB AC CHINT 63A + 3 CB DC 32A"
      },
      {
        "label": "Đơn vị tính",
        "value": "Tủ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-038-std",
        "label": "Tủ",
        "priceVnd": 0,
        "specHighlight": "Lắp ráp hoàn thiện AN VUI SOLAR"
      }
    ],
    "image": "https://inverterdeye.vn/wp-content/uploads/2025/10/tu-dien-hybrid-20kw-3-pha-nang-luong-mat-troi-2.jpg",
    "images": [
      "https://inverterdeye.vn/wp-content/uploads/2025/10/tu-dien-hybrid-20kw-3-pha-nang-luong-mat-troi-2.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-039",
    "sku": "DV-CAB-HYB3P",
    "name": "Tủ Điện Trọn Bộ 500x700x200 (Hybrid 3 Pha 10–30kW) Đấu Sẵn",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Tủ điện lưu trữ Hybrid 3 Pha công suất 10–30kW vỏ 500x700x200mm đấu nối hoàn chỉnh theo yêu cầu.",
    "description": "Tủ điện tổng điều khiển & bảo vệ hệ thống Hybrid 3 pha dải công suất 10kW đến 30kW lắp sẵn trên vỏ thép 500x700x200mm, tích hợp đầy đủ đóng cắt DC đa string, ATS/đảo nguồn dự phòng, bảo vệ AC 3 pha & chống sét lan truyền.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước vỏ tủ",
        "value": "500 x 700 x 200 mm"
      },
      {
        "label": "Công suất đáp ứng",
        "value": "Hybrid 3 Pha 10kW – 30kW"
      },
      {
        "label": "Cấu hình",
        "value": "Đấu sẵn đầy đủ DC / AC / Bảo vệ theo yêu cầu"
      },
      {
        "label": "Đơn vị tính",
        "value": "Tủ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-039-std",
        "label": "Tủ",
        "priceVnd": 0,
        "specHighlight": "Lắp ráp hoàn thiện AN VUI SOLAR"
      }
    ],
    "image": "https://inverterdeye.vn/wp-content/uploads/2025/10/tu-dien-hybrid-20kw-3-pha-nang-luong-mat-troi-2.jpg",
    "images": [
      "https://inverterdeye.vn/wp-content/uploads/2025/10/tu-dien-hybrid-20kw-3-pha-nang-luong-mat-troi-2.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-070",
    "sku": "DV-CAB-ONGRID1P",
    "name": "Tủ Điện Hòa Lưới 1 Pha 5–12kW (Đấu Sẵn 2 String DC + Chống Sét AC/DC)",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Tủ hòa lưới 1 pha 5–12kW đấu sẵn 2 String DC kèm đầy đủ chống sét lan truyền AC & DC.",
    "description": "Tủ điện hòa lưới 1 pha lắp ráp sẵn đồng bộ cho Inverter 5kW–12kW (2 MPPT / 2 String DC), trang bị đầy đủ CB DC, chống sét DC 1000V, CB AC tổng và chống sét AC bảo vệ toàn diện hệ thống.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Công suất hệ",
        "value": "Hòa lưới 1 Pha 5kW – 12kW"
      },
      {
        "label": "Số nhánh PV",
        "value": "2 String DC độc lập"
      },
      {
        "label": "Chống sét tích hợp",
        "value": "Có sẵn SPD DC & SPD AC"
      },
      {
        "label": "Đơn vị tính",
        "value": "Tủ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-070-std",
        "label": "Tủ",
        "priceVnd": 0,
        "specHighlight": "Lắp ráp hoàn thiện AN VUI SOLAR"
      }
    ],
    "image": "https://inverterdeye.vn/wp-content/uploads/2025/10/tu-dien-hybrid-20kw-3-pha-nang-luong-mat-troi-2.jpg",
    "images": [
      "https://inverterdeye.vn/wp-content/uploads/2025/10/tu-dien-hybrid-20kw-3-pha-nang-luong-mat-troi-2.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-042",
    "sku": "KN-ATS4P-250A",
    "name": "Bộ Chuyển Nguồn Tự Động ATS 4P-250A KINEE",
    "brand": "KINEE",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "ATS chuyển nguồn tự động 4 pha (4P) dòng định mức 250A thương hiệu KINEE chuyển mạch siêu nhanh.",
    "description": "Bộ chuyển nguồn tự động ATS 4P dòng tải lớn 250A hãng KINEE chuyển mạch mượt mà giữa nguồn điện lưới và nguồn dự phòng Hybrid/máy phát, tiếp điểm chịu dòng cao bền bỉ cho tủ tổng 3 pha.",
    "image": "https://sc04.alicdn.com/kf/Hc6bcd92f14ee46de93a39c93a4358c05E.jpg",
    "images": [
      "https://sc04.alicdn.com/kf/Hc6bcd92f14ee46de93a39c93a4358c05E.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "4P (3 Pha + Trung tính)"
      },
      {
        "label": "Dòng định mức",
        "value": "250A"
      },
      {
        "label": "Thương hiệu",
        "value": "KINEE"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-042-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng KINEE"
      }
    ]
  },
  {
    "id": "prod-dv-acc-043",
    "sku": "KN-ATS4P-160A",
    "name": "Bộ Chuyển Nguồn Tự Động ATS 4P-160A KINEE",
    "brand": "KINEE",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "ATS tự động 4P 160A hãng KINEE đáp ứng chuyển nguồn tải vừa & lớn ổn định.",
    "description": "Bộ chuyển nguồn tự động ATS 4P-160A thương hiệu KINEE bảo vệ mất pha/chuyển nguồn linh hoạt cho hệ thống điện mặt trời 3 pha có lưu trữ hoặc kết hợp máy phát điện.",
    "image": "https://sc04.alicdn.com/kf/Hc6bcd92f14ee46de93a39c93a4358c05E.jpg",
    "images": [
      "https://sc04.alicdn.com/kf/Hc6bcd92f14ee46de93a39c93a4358c05E.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "4P"
      },
      {
        "label": "Dòng định mức",
        "value": "160A"
      },
      {
        "label": "Thương hiệu",
        "value": "KINEE"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-043-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng KINEE"
      }
    ]
  },
  {
    "id": "prod-dv-acc-044",
    "sku": "SE-ATS4P-100A",
    "name": "Bộ Chuyển Nguồn Tự Động ATS 4P-100A SOL-ES",
    "brand": "SOL-ES",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "ATS DIN rail 4P-100A hãng SOL-ES nhỏ gọn gắn trực tiếp thanh DIN tủ solar 3 pha.",
    "description": "Bộ chuyển mạch nguồn tự động ATS 4P dòng định mức 100A hãng SOL-ES thiết kế dạng module cài thanh DIN tiện lợi trong tủ điện gia đình và thương mại 3 pha.",
    "image": "https://vattudienpower.com/upload/images_product/full_images/na111_20251105094254.jpg",
    "images": [
      "https://vattudienpower.com/upload/images_product/full_images/na111_20251105094254.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SOL-ES"
      },
      {
        "label": "Số cực",
        "value": "4P (3P+N)"
      },
      {
        "label": "Dòng định mức",
        "value": "100A"
      },
      {
        "label": "Kiểu lắp",
        "value": "Gắn thanh DIN 35mm"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-044-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng SOL-ES"
      }
    ]
  },
  {
    "id": "prod-dv-acc-045",
    "sku": "SE-ATS4P-125A",
    "name": "Bộ Chuyển Nguồn Tự Động ATS 4P-125A SOL-ES",
    "brand": "SOL-ES",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "ATS 4P-125A SOL-ES dòng chuyển tải lớn lắp gọn thanh DIN chuyên dùng cho tủ Hybrid.",
    "description": "Bộ chuyển nguồn tự động 4 pha 125A hãng SOL-ES chịu dòng tải liên tục cao đến 125A, chuyển đổi êm ái giữa cổng Grid và Backup Inverter Hybrid.",
    "image": "https://vattudienpower.com/upload/images_product/full_images/na111_20251105094254.jpg",
    "images": [
      "https://vattudienpower.com/upload/images_product/full_images/na111_20251105094254.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "4P (3P+N)"
      },
      {
        "label": "Dòng định mức",
        "value": "125A"
      },
      {
        "label": "Thương hiệu",
        "value": "SOL-ES"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-045-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng SOL-ES"
      }
    ]
  },
  {
    "id": "prod-dv-acc-047",
    "sku": "SE-ATS4P-63A",
    "name": "Bộ Chuyển Nguồn Tự Động ATS 4P-63A SOL-ES",
    "brand": "SOL-ES",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "ATS 4P-63A SOL-ES gắn thanh DIN kinh tế cho hệ Hybrid 3 pha công suất vừa.",
    "description": "Bộ chuyển nguồn tự động ATS 4P-63A thương hiệu SOL-ES đảm bảo chuyển tải tức thời cho nhánh phụ tải ưu tiên 3 pha dưới 63A.",
    "image": "https://vattudienpower.com/upload/images_product/full_images/na111_20251105094254.jpg",
    "images": [
      "https://vattudienpower.com/upload/images_product/full_images/na111_20251105094254.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "4P (3P+N)"
      },
      {
        "label": "Dòng định mức",
        "value": "63A"
      },
      {
        "label": "Thương hiệu",
        "value": "SOL-ES"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-047-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hãng SOL-ES"
      }
    ]
  },
  {
    "id": "prod-dv-acc-048",
    "sku": "DV-ATS2P-125A",
    "name": "Bộ Chuyển Nguồn Tự Động ATS 2P-125A",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "ATS 1 pha (2P) dòng lớn 125A chuyên dùng cho tủ điện Solar Hybrid 1 pha.",
    "description": "Bộ chuyển nguồn tự động 2 cực (1P+N) dòng tải cực lớn 125A thiết kế lắp thanh DIN, giúp bypass hoặc chuyển nguồn tự động an toàn cho hệ Inverter Hybrid 1 pha 5kW–12kW.",
    "image": "https://lh3.googleusercontent.com/d/1gPHT5DQwgXp5l-q38hwuCeiVLSIRvVq_=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1gPHT5DQwgXp5l-q38hwuCeiVLSIRvVq_=w1600",
      "https://lh3.googleusercontent.com/d/1u5XrDhunCZr6shc0u8AbJUY_1tplgn0Q=w1600",
      "https://lh3.googleusercontent.com/d/1MwXXBxo_U8SXCcN6lNgvUTLlrJvEL6p6=w1600",
      "https://lh3.googleusercontent.com/d/1nftbcN7QWGGuzNVQKo4vuZHiFvxL3Irs=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Số cực",
        "value": "2P (1 Pha 220V)"
      },
      {
        "label": "Dòng định mức",
        "value": "125A"
      },
      {
        "label": "Kiểu lắp",
        "value": "Gắn thanh DIN 35mm"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-048-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-049",
    "sku": "LD-CBDC-2P32A-500V",
    "name": "CB DC 2P-32A-500V Leader",
    "brand": "Leader",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat DC 2 cực dòng 32A điện áp 500VDC hãng Leader bảo vệ string tấm pin áp trung bình.",
    "description": "CB bảo vệ quá tải & ngắn mạch dòng một chiều DC 2P-32A điện áp 500VDC chính hãng Leader, buồng dập hồ quang DC chuyên dụng đảm bảo an toàn đóng cắt nhánh pin.",
    "image": "https://image.made-in-china.com/2f0j00rliklAncZVgE/Leader-2p-10A-63A-500V-DC-Mini-Circuit-Breaker-MCB-for-House-Electric-Solar-System.jpg",
    "images": [
      "https://image.made-in-china.com/2f0j00rliklAncZVgE/Leader-2p-10A-63A-500V-DC-Mini-Circuit-Breaker-MCB-for-House-Electric-Solar-System.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực / Dòng",
        "value": "2P / 32A"
      },
      {
        "label": "Điện áp DC",
        "value": "500VDC"
      },
      {
        "label": "Thương hiệu",
        "value": "Leader"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-049-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ]
  },
  {
    "id": "prod-dv-acc-050",
    "sku": "LD-CBDC-4P63A-1000V",
    "name": "CB DC 4P-63A-1000V Leader",
    "brand": "Leader",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "CB DC 4P-63A áp cao 1000VDC hãng Leader cho hệ Inverter 3 pha & combiner string dòng lớn.",
    "description": "Aptomat một chiều DC 4 cực dòng lớn 63A điện áp cách điện đến 1000VDC thương hiệu Leader, đáp ứng yêu cầu đóng cắt an toàn cho 1 hoặc 2 string DC điện áp cao trên hệ 3 pha.",
    "image": "https://image.made-in-china.com/2f0j00MnOhvWPyEzYQ/4p-1000V-MCB-DC-Mini-Circuit-Breaker-Solar-Energy-Photovoltaic.webp",
    "images": [
      "https://image.made-in-china.com/2f0j00MnOhvWPyEzYQ/4p-1000V-MCB-DC-Mini-Circuit-Breaker-Solar-Energy-Photovoltaic.webp"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực / Dòng",
        "value": "4P / 63A"
      },
      {
        "label": "Điện áp DC",
        "value": "1000VDC"
      },
      {
        "label": "Thương hiệu",
        "value": "Leader"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-050-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ]
  },
  {
    "id": "prod-dv-acc-051",
    "sku": "CH-MCCB-4P125",
    "name": "MCCB 3 Pha 4P CHINT 100A / 125A",
    "brand": "CHINT",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat khối MCCB 4 cực 3 pha hãng CHINT dòng 100A / 125A đóng cắt tổng cực bền.",
    "description": "CB khối MCCB 4P (3 Pha + N) chính hãng CHINT dòng định mức 100A / 125A khả năng cắt ngắn mạch cao Icu 25kA–36kA, làm cầu dao tổng đầu ra AC bảo vệ hệ thống điện mặt trời 3 pha.",
    "image": "https://lh3.googleusercontent.com/d/1GLpcYG9pT-BPVr4XWFKooSWoOeI6OB7h=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1GLpcYG9pT-BPVr4XWFKooSWoOeI6OB7h=w1600",
      "https://lh3.googleusercontent.com/d/1-o5YBXUrJydQg4zlUJTZaSO2lDJcM0PN=w1600",
      "https://lh3.googleusercontent.com/d/1WZ5GOOPxQKlpapl9LZdcEm1oV2I40ULS=w1600",
      "https://lh3.googleusercontent.com/d/1V4q48CJw_FcOnWrT4j_n_3BXOA85hAA5=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "4P (3 Pha + N)"
      },
      {
        "label": "Dòng định mức",
        "value": "100A / 125A"
      },
      {
        "label": "Thương hiệu",
        "value": "CHINT NXM Series"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-051-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "CHINT Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-052",
    "sku": "CH-MCCB-3P63",
    "name": "MCCB 3 Pha 3P CHINT 63A",
    "brand": "CHINT",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "CB khối MCCB 3P 63A hãng CHINT chuyên dùng cho tủ phân phối hòa lưới 3 pha 20–30kW.",
    "description": "Aptomat khối MCCB 3P dòng 63A chính hãng CHINT thiết kế nhỏ gọn, khả năng chịu dòng sự cố cao hơn hẳn MCB thông thường, phù hợp làm CB tổng 3 pha vừa.",
    "image": "https://lh3.googleusercontent.com/d/1oa990krTJ08IAyJwftQZ-CQL2hK5vWYh=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1oa990krTJ08IAyJwftQZ-CQL2hK5vWYh=w1600",
      "https://lh3.googleusercontent.com/d/1aSqFzeOfIKHsZ7aShfw-VQFpU7pyldln=w1600",
      "https://lh3.googleusercontent.com/d/1Y-j--_MjnU2o2QMG_4xxhSN3lRIGOGMh=w1600",
      "https://lh3.googleusercontent.com/d/1O5kMn9WoECc_wYEW9uwTScGipoK76jFd=w1600",
      "https://lh3.googleusercontent.com/d/1gVBY8vdQY5INXCN19IvjApmcipFkAvtg=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "3P (3 Pha)"
      },
      {
        "label": "Dòng định mức",
        "value": "63A"
      },
      {
        "label": "Thương hiệu",
        "value": "CHINT"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-052-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "CHINT Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-053",
    "sku": "CH-MCCB-3P100",
    "name": "MCCB 3 Pha 3P CHINT 100A",
    "brand": "CHINT",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "CB khối MCCB 3P 100A chính hãng CHINT bảo vệ đầu ra AC công suất 40–50kW.",
    "description": "MCCB 3P dòng 100A CHINT NXM chịu nhiệt tốt khi hoạt động liên tục ban ngày ở hệ thống điện mặt trời áp mái nhà xưởng công suất lớn.",
    "image": "https://lh3.googleusercontent.com/d/1q2ulW4_ai86j7IVaSPz3QNwuyCY3MDGD=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1q2ulW4_ai86j7IVaSPz3QNwuyCY3MDGD=w1600",
      "https://lh3.googleusercontent.com/d/1AQhIiOdTv4u-eQuzbXrlDorv2PmQPrc3=w1600",
      "https://lh3.googleusercontent.com/d/1zVNE_UdGnT5-lt-aJAQhhdKpH85JpieU=w1600",
      "https://lh3.googleusercontent.com/d/19A7v3OXXaJ__DhayIDcN6kJ9vQHYBOOa=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "3P (3 Pha)"
      },
      {
        "label": "Dòng định mức",
        "value": "100A"
      },
      {
        "label": "Thương hiệu",
        "value": "CHINT"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-053-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "CHINT Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-054",
    "sku": "CH-MCB-2P125",
    "name": "CB AC 1 Pha 2P CHINT 100A / 125A",
    "brand": "CHINT",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat tép MCB AC 2P CHINT dòng lớn 100A / 125A (NXB-125) cài DIN tiện lợi.",
    "description": "CB tép dòng cao NXB-125 2P (100A / 125A) hãng CHINT vừa đảm bảo dòng chịu tải cực lớn lên tới 125A vừa gắn gọn trên thanh DIN thông thường trong tủ điện Solar 1 pha.",
    "image": "https://lh3.googleusercontent.com/d/1tmdkH16RBvLpUzIdwbL3YWCwvS9t12ye=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1tmdkH16RBvLpUzIdwbL3YWCwvS9t12ye=w1600",
      "https://lh3.googleusercontent.com/d/1gHssPMx2GMImT15un9Q0l2ubtP7lDF5d=w1600",
      "https://lh3.googleusercontent.com/d/1ySR6vEXpYrkOnIisKBMFEOorKzY2swdh=w1600",
      "https://lh3.googleusercontent.com/d/1gX0A2M9MY64UoiuTdvB1Sd0cFLOfxbrN=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "CHINT"
      },
      {
        "label": "Số cực",
        "value": "2P (1 Pha)"
      },
      {
        "label": "Dòng định mức",
        "value": "100A / 125A"
      },
      {
        "label": "Dòng cắt",
        "value": "10kA (IEC 60947-2)"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-054-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "CHINT Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-055",
    "sku": "CH-MCB-2P63",
    "name": "CB AC 1 Pha 2P CHINT 63A",
    "brand": "CHINT",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat tép MCB 2P 63A chính hãng CHINT (NXB-63) đóng cắt tải AC 1 pha phổ thông.",
    "description": "MCB 2P 63A hãng CHINT NXB-63 đạt chuẩn IEC 60898-1 với độ bền và độ chính xác cao, bảo vệ nhánh hòa lưới và phụ tải backup 1 pha 3kW–10kW.",
    "image": "https://lh3.googleusercontent.com/d/1hghyLe4BAHDPUlLXTrFX1_g7WAzPK3YI=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1hghyLe4BAHDPUlLXTrFX1_g7WAzPK3YI=w1600",
      "https://lh3.googleusercontent.com/d/1hNRBm52m0gRjkDjHrSC7roKmnv9n3cFs=w1600",
      "https://lh3.googleusercontent.com/d/1xSCtGMFePPijw_bElDrm5fl81mewbJhg=w1600",
      "https://lh3.googleusercontent.com/d/1wWZO2gKskmbUAiwjk9--9SecGEpvve-0=w1600",
      "https://lh3.googleusercontent.com/d/1xPgI5qROTtmUUSo7LA074hGINDW3j1Um=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "2P (1 Pha)"
      },
      {
        "label": "Dòng định mức",
        "value": "63A"
      },
      {
        "label": "Thương hiệu",
        "value": "CHINT"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-055-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "CHINT Chính Hãng"
      }
    ]
  },
  {
    "id": "prod-dv-acc-056",
    "sku": "LD-MCB-2P63",
    "name": "CB AC 1 Pha 2P Leader 63A",
    "brand": "Leader",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "MCB AC 2P 63A chính hãng Leader thiết kế chuyên cho tủ điện năng lượng mặt trời.",
    "description": "CB tép AC 2 cực 63A hãng Leader đóng cắt nguồn xoay chiều 230/415VAC cho nhánh inverter và phụ tải, kiểu dáng đồng bộ thẩm mỹ cùng các thiết bị DC Leader.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "2P (1 Pha)"
      },
      {
        "label": "Dòng định mức",
        "value": "63A"
      },
      {
        "label": "Thương hiệu",
        "value": "Leader"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-056-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ],
    "image": "https://down-vn.img.susercontent.com/file/vn-11134216-81ztc-mp3fgsdven7m9c",
    "images": [
      "https://down-vn.img.susercontent.com/file/vn-11134216-81ztc-mp3fgsdven7m9c"
    ]
  },
  {
    "id": "prod-dv-acc-057",
    "sku": "SE-CBDC-2P32-1000",
    "name": "CB DC 2P-32A-1000V Hãng SOL-ES",
    "brand": "SOL-ES",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat DC 2P-32A điện áp cao 1000VDC hãng SOL-ES bảo vệ string pin áp cao.",
    "description": "CB bảo vệ mạch điện một chiều DC 2P-32A chịu điện áp lên tới 1000VDC hãng SOL-ES, phù hợp cho chuỗi pin nối tiếp áp cao (800–1000VDC) trên các biến tần hòa lưới & hybrid thế hệ mới.",
    "image": "https://lh3.googleusercontent.com/d/1Wocg8u8S43J_LYkaaNuG3Is7NILDZYCg=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1Wocg8u8S43J_LYkaaNuG3Is7NILDZYCg=w1600",
      "https://lh3.googleusercontent.com/d/1_VBTKj4QnG6NmoPa9oSWOatfxlpz5ndL=w1600",
      "https://lh3.googleusercontent.com/d/1FeaE51pto5LKDEfJKC8VkQO1mTIZlUQ7=w1600",
      "https://lh3.googleusercontent.com/d/1mW_3MBoWvY39TUgufB2_PpjMZCyjLJB0=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực / Dòng",
        "value": "2P / 32A"
      },
      {
        "label": "Điện áp tối đa",
        "value": "1000VDC"
      },
      {
        "label": "Thương hiệu",
        "value": "SOL-ES"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-057-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hãng SOL-ES"
      }
    ]
  },
  {
    "id": "prod-dv-acc-058",
    "sku": "SE-SPDC-2P1000",
    "name": "Chống Sét Lan Truyền SPDC 2P 1000VDC SOL-ES",
    "brand": "SOL-ES",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Thiết bị chống sét lan truyền DC 2P 1000VDC hãng SOL-ES bảo vệ MPPT Inverter.",
    "description": "Thiết bị cắt lọc sét lan truyền một chiều DC 2P 1000VDC (Ucpv 1000V, Imax 40kA) có cửa sổ hiển thị trạng thái lõi chống sét dạng cartridge rút thay thế nhanh.",
    "image": "https://lh3.googleusercontent.com/d/16d3bWl0NLYxKbZzFeRJ2vA4VkW8aLelB=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/16d3bWl0NLYxKbZzFeRJ2vA4VkW8aLelB=w1600",
      "https://lh3.googleusercontent.com/d/1eYzffqr4gt7BA-SODijd-fbjqggTVm6v=w1600",
      "https://lh3.googleusercontent.com/d/10tbKZeosrMzoAxaiFlfpSZyv3GwqSWor=w1600",
      "https://lh3.googleusercontent.com/d/1H2q3WBcLn5vzpYVs50uEhUtAKPKPwpRv=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SOL-ES"
      },
      {
        "label": "Số cực",
        "value": "2P"
      },
      {
        "label": "Điện áp DC",
        "value": "1000VDC"
      },
      {
        "label": "Dòng xả sét (Imax)",
        "value": "40kA (8/20µs)"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-058-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Hãng SOL-ES"
      }
    ]
  },
  {
    "id": "prod-dv-acc-059",
    "sku": "LD-SPDC-2P60KA",
    "name": "Chống Sét Lan Truyền SPDC 2P 60kA 1000V Leader",
    "brand": "Leader",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Chống sét DC 2P dòng xả cực đại 60kA áp 1000VDC chính hãng Leader.",
    "description": "Thiết bị chống sét lan truyền DC Leader 2P điện áp 1000VDC với khả năng cắt xung sét lên đến 60kA (In 20kA/30kA), phản ứng siêu nhanh nano-giây bảo vệ an toàn tuyệt đối cho hệ PV.",
    "image": "https://lh3.googleusercontent.com/d/1pdh0b9IByJnQ9Qng5cs-_qZ5La8P6sZc=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1pdh0b9IByJnQ9Qng5cs-_qZ5La8P6sZc=w1600",
      "https://lh3.googleusercontent.com/d/1F8INYx3jtQAfMnTlW1_fP2ssJfcZbhc9=w1600",
      "https://lh3.googleusercontent.com/d/1F6EBqlp4dK7TM5Bum31Mq41tRtuzAV04=w1600",
      "https://lh3.googleusercontent.com/d/1J7MptLB-P1bKZ4UltfPkf6gSIhBL-idx=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Leader"
      },
      {
        "label": "Điện áp DC",
        "value": "1000VDC"
      },
      {
        "label": "Dòng xả tối đa",
        "value": "60kA"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-059-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hãng Leader"
      }
    ]
  },
  {
    "id": "prod-dv-acc-060",
    "sku": "LW-SPAC-4P385",
    "name": "Chống Sét Lan Truyền AC 4P 385V 60kA Hãng LW",
    "brand": "LW",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "SPD chống sét lan truyền xoay chiều 3 pha 4P 385V 60kA hãng LW bảo vệ tủ tổng AC.",
    "description": "Thiết bị chống sét lan truyền nguồn AC 3 pha 4 cực (L1-L2-L3-N / PE) điện áp Uc 385VAC dòng cắt sét 60kA hãng LW, ngăn xung sét từ lưới điện đánh ngược làm hỏng biến tần & tải trong nhà.",
    "image": "https://lh3.googleusercontent.com/d/1c47CA_p8R0p3oJgghs4cLvr-7dWEIkPM=w1600",
    "images": [
      "https://lh3.googleusercontent.com/d/1c47CA_p8R0p3oJgghs4cLvr-7dWEIkPM=w1600",
      "https://lh3.googleusercontent.com/d/1IQK45vDMjZQBus2Tuf8xSC2yoPNhRqfW=w1600",
      "https://lh3.googleusercontent.com/d/1y_xN31-4y8XYLbydTjDP5VYaETRC3mAY=w1600",
      "https://lh3.googleusercontent.com/d/1N6dv3Mof9SuguYMw8PABLz9p-h12WXGV=w1600"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Số cực",
        "value": "4P (3 Pha + Trung tính)"
      },
      {
        "label": "Điện áp Uc / Imax",
        "value": "385VAC / 60kA"
      },
      {
        "label": "Thương hiệu",
        "value": "LW"
      },
      {
        "label": "Đơn vị tính",
        "value": "cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-060-std",
        "label": "cái",
        "priceVnd": 0,
        "specHighlight": "Hãng LW"
      }
    ]
  },
  {
    "id": "prod-dv-acc-061",
    "sku": "MIT-MCCB-4P150",
    "name": "MCCB AC 4P-150A Khối Mitsubishi Chính Hãng",
    "brand": "Mitsubishi",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat khối MCCB 4P 150A thương hiệu Nhật Bản Mitsubishi Electric chất lượng cao.",
    "description": "MCCB khối 4 pha dòng 150A chính hãng Mitsubishi Electric nổi tiếng toàn cầu về độ chính xác bảo vệ quá tải, cắt ngắn mạch siêu nhanh và độ bền vận hành công nghiệp hàng đầu.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "Mitsubishi Electric"
      },
      {
        "label": "Số cực",
        "value": "4P"
      },
      {
        "label": "Dòng định mức",
        "value": "150A"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-061-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Mitsubishi Electric"
      }
    ],
    "image": "https://mitsubishi-electric-eshop.mee.com/medias/4914aaf4-b0eb-4f70-bb5e-4cb87ccdb30e-productDetailsImage?context=bWFzdGVyfHJvb3R8MTUwNTExfGltYWdlL2pwZWd8YURCa0wyaGtOQzg0T0Rrek9USTJPVGs0TURRMkxtcHdad3xiYjNlYjAyYTYyYjkwOGE1NDJjMTllZmMwYmJjYjhiODk2Y2UyOGYzZjIyZTJiODQ0ZDhhZTU0YzhhMWM2MjJk",
    "images": [
      "https://mitsubishi-electric-eshop.mee.com/medias/4914aaf4-b0eb-4f70-bb5e-4cb87ccdb30e-productDetailsImage?context=bWFzdGVyfHJvb3R8MTUwNTExfGltYWdlL2pwZWd8YURCa0wyaGtOQzg0T0Rrek9USTJPVGs0TURRMkxtcHdad3xiYjNlYjAyYTYyYjkwOGE1NDJjMTllZmMwYmJjYjhiODk2Y2UyOGYzZjIyZTJiODQ0ZDhhZTU0YzhhMWM2MjJk"
    ]
  },
  {
    "id": "prod-dv-acc-062",
    "sku": "CH-MCCB-4P160",
    "name": "MCCB AC 4P-160A Khối CHINT",
    "brand": "CHINT",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Aptomat khối MCCB 4P dòng lớn 160A chính hãng CHINT cho tủ điện 3 pha.",
    "description": "MCCB khối 4 cực dòng định mức 160A thương hiệu CHINT đóng cắt tổng cho tủ phân phối Solar 3 pha công suất 60kW–100kW với chi phí tối ưu và chứng từ CO/CQ đầy đủ.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Thương hiệu",
        "value": "CHINT"
      },
      {
        "label": "Số cực",
        "value": "4P"
      },
      {
        "label": "Dòng định mức",
        "value": "160A"
      },
      {
        "label": "Đơn vị tính",
        "value": "Bộ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-062-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "CHINT Chính Hãng"
      }
    ],
    "image": "https://codienhaiau.com/wp-content/uploads/2025/10/MCCB-Chint-NXM-160S-4P.jpg",
    "images": [
      "https://codienhaiau.com/wp-content/uploads/2025/10/MCCB-Chint-NXM-160S-4P.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-067",
    "sku": "DV-BOX-24W",
    "name": "Vỏ Tủ Điện Nhựa 24 Way Chống Nước",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ điện nhựa ABS cao cấp 24 đường (24 tép MCB), nắp mica khói quan sát bên trong.",
    "description": "Vỏ tủ điện phân phối bằng nhựa ABS/PC chống cháy chứa tối đa 24 module (24 way DIN rail), thiết kế nắp che trong suốt màu khói có ron kín chống bụi nước cho tủ DC/AC ngoài trời mái hiên.",
    "image": "https://gwsolar.vn/wp-content/uploads/2024/04/Vo-tu-dien-cao-cap-chong-nuoc-ETEK-HT-24WAY-.jpg",
    "images": [
      "https://gwsolar.vn/wp-content/uploads/2024/04/Vo-tu-dien-cao-cap-chong-nuoc-ETEK-HT-24WAY-.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Sức chứa",
        "value": "24 Way (24 module tép DIN)"
      },
      {
        "label": "Chất liệu",
        "value": "Nhựa ABS/PC chống tia UV & chống cháy"
      },
      {
        "label": "Đơn vị tính",
        "value": "Tủ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-067-std",
        "label": "Tủ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-068",
    "sku": "DV-BOX-18W",
    "name": "Vỏ Tủ Điện Nhựa 18 Way Chống Nước",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ điện nhựa 18 way kích thước vừa vặn cho tủ Solar 2–3 String gọn gàng.",
    "description": "Vỏ tủ điện nhựa 18 module (18 way) trang bị sẵn thanh cài DIN rail và thanh đấu nối N/PE bên trong, thiết kế kín bụi/nước IP65 tiện lợi cho lắp đặt tường ngoài trời có mái che.",
    "image": "https://gwsolar.vn/wp-content/uploads/2024/04/Vo-tu-dien-cao-cap-chong-nuoc-ETEK-HT-18WAY-.jpg",
    "images": [
      "https://gwsolar.vn/wp-content/uploads/2024/04/Vo-tu-dien-cao-cap-chong-nuoc-ETEK-HT-18WAY-.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Sức chứa",
        "value": "18 Way (18 module tép DIN)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65 chống nước & bụi"
      },
      {
        "label": "Đơn vị tính",
        "value": "Tủ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-068-std",
        "label": "Tủ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-069",
    "sku": "DV-BOX-12W",
    "name": "Vỏ Tủ Điện Nhựa 12 Way Chống Nước",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ điện nhựa 12 way nhỏ gọn tiện lợi cho hệ thống 1–2 String DC hoặc nhánh phụ tải.",
    "description": "Vỏ tủ điện nhựa 12 way nhỏ gọn lắp nổi tường với cửa nhựa trong suốt dễ quan sát aptomat, phù hợp làm tủ DC nhánh hoặc tủ hòa lưới công suất nhỏ 3kW–5kW.",
    "image": "https://gwsolar.vn/wp-content/uploads/2024/04/Vo-tu-dien-cao-cap-chong-nuoc-ETEK-HT-12WAY-1-1.jpg",
    "images": [
      "https://gwsolar.vn/wp-content/uploads/2024/04/Vo-tu-dien-cao-cap-chong-nuoc-ETEK-HT-12WAY-1-1.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Sức chứa",
        "value": "12 Way (12 module tép DIN)"
      },
      {
        "label": "Kiểu lắp",
        "value": "Lắp nổi tường"
      },
      {
        "label": "Đơn vị tính",
        "value": "Tủ"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-069-std",
        "label": "Tủ",
        "priceVnd": 0,
        "specHighlight": "Hàng Nhập Khẩu"
      }
    ]
  },
  {
    "id": "prod-dv-acc-071",
    "sku": "DV-VOT-3055",
    "name": "Vỏ Tủ Điện Sắt 300x550x200 (Tủ Biến Tần Bơm)",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ sắt sơn tĩnh điện 300x550x200mm chuyên dụng lắp biến tần bơm nước năng lượng mặt trời.",
    "description": "Vỏ tủ điện thép sơn tĩnh điện chống trầy xước kích thước 300x550x200mm thiết kế chuyên dụng cho biến tần bơm năng lượng mặt trời, có khoang thoáng tản nhiệt & tấm panel lắp thiết bị chắc chắn.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/san-pham/thiet-bi-dien/vo-tu-bom.jpg",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/san-pham/thiet-bi-dien/vo-tu-bom.jpg"
    ],
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước (RxCxS)",
        "value": "300 x 550 x 200 mm"
      },
      {
        "label": "Ứng dụng chuyên biệt",
        "value": "Tủ Biến tần bơm năng lượng mặt trời"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-071-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Việt Nam"
      }
    ]
  },
  {
    "id": "prod-dv-acc-072",
    "sku": "DV-VOT-3565",
    "name": "Vỏ Tủ Điện Sắt 350x650x250 (Tủ Biến Tần Bơm Lớn)",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ sắt 350x650x250mm lòng sâu 250mm cho biến tần bơm công suất lớn 5.5HP–15HP.",
    "description": "Vỏ tủ biến tần bơm cỡ lớn kích thước 350x650x250mm chiều sâu 250mm giúp tản nhiệt tốt và đủ không gian bố trí CB DC, chống sét cùng biến tần bơm 3 pha công suất cao.",
    "image": "https://cdn.tcenergy.vn/wp-content/uploads/san-pham/thiet-bi-dien/vo-tu-bom.jpg",
    "images": [
      "https://cdn.tcenergy.vn/wp-content/uploads/san-pham/thiet-bi-dien/vo-tu-bom.jpg"
    ],
    "warranty": "Bảo hành chính hãng 1 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước (RxCxS)",
        "value": "350 x 650 x 250 mm"
      },
      {
        "label": "Chất liệu",
        "value": "Thép sơn tĩnh điện"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-072-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Việt Nam"
      }
    ]
  },
  {
    "id": "prod-dv-acc-073",
    "sku": "DV-VOT-4060",
    "name": "Vỏ Tủ Điện Sắt 400x600x200 Dày 1.2mm",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ sắt tiêu chuẩn 400x600x200mm tôn dày 1.2mm chắc chắn lắp tủ hòa lưới / Hybrid 1 pha.",
    "description": "Vỏ tủ điện thép sơn tĩnh điện 400x600x200mm độ dày tôn chuẩn 1.2mm siêu cứng cáp, kèm sẵn tấm đỡ thiết bị rời dễ dàng gia công lắp thanh DIN & ATS trên bàn trước khi lắp lên vỏ.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước (RxCxS)",
        "value": "400 x 600 x 200 mm"
      },
      {
        "label": "Độ dày thép",
        "value": "1.2 mm"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-073-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Việt Nam"
      }
    ],
    "image": "https://product.hstatic.net/200000949262/product/ta400x600x200.1_5a578fe768df4b5ea0cf64a3710bdfe3_master.png",
    "images": [
      "https://product.hstatic.net/200000949262/product/ta400x600x200.1_5a578fe768df4b5ea0cf64a3710bdfe3_master.png"
    ]
  },
  {
    "id": "prod-dv-acc-074",
    "sku": "DV-VOT-5070-MICA",
    "name": "Vỏ Tủ Điện Sắt 500x700x250 Cửa Mica Lớn",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ sắt 500x700x250mm có ô cửa kính Mica lớn giúp quan sát trực tiếp đồng hồ & đèn báo bên trong.",
    "description": "Vỏ tủ điện 500x700x250mm thiết kế ô cửa sổ mica lớn trong suốt ở cánh cửa, thuận tiện quan sát trạng thái nhảy CB, màn hình Smart Meter và chỉ thị chống sét mà không cần mở khóa tủ.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước (RxCxS)",
        "value": "500 x 700 x 250 mm"
      },
      {
        "label": "Thiết kế cửa",
        "value": "Cửa Mica quan sát khổ lớn"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-074-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Việt Nam"
      }
    ],
    "image": "https://codienhaiau.com/wp-content/uploads/2026/06/tu-dien-mica.jpg",
    "images": [
      "https://codienhaiau.com/wp-content/uploads/2026/06/tu-dien-mica.jpg"
    ]
  },
  {
    "id": "prod-dv-acc-075",
    "sku": "DV-VOT-6080",
    "name": "Vỏ Tủ Điện Sắt 600x800x300 Dày 1.2mm",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ công nghiệp cỡ lớn 600x800x300mm thép dày 1.2mm cho hệ thống Solar 3 pha nhà xưởng.",
    "description": "Vỏ tủ điện công nghiệp 600x800x300mm tôn dày 1.2mm sơn tĩnh điện hoàn thiện sắc nét, kích thước rộng và sâu 300mm chuyên dùng lắp đặt nhiều MCCB khối 3 pha, thanh cái đồng và ATS công suất lớn.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước (RxCxS)",
        "value": "600 x 800 x 300 mm"
      },
      {
        "label": "Độ dày thép",
        "value": "1.2 mm"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-075-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Việt Nam"
      }
    ],
    "image": "https://product.hstatic.net/200000949262/product/ta400x600x200.1_5a578fe768df4b5ea0cf64a3710bdfe3_master.png",
    "images": [
      "https://product.hstatic.net/200000949262/product/ta400x600x200.1_5a578fe768df4b5ea0cf64a3710bdfe3_master.png"
    ]
  },
  {
    "id": "prod-dv-acc-076",
    "sku": "DV-VOT-80100",
    "name": "Vỏ Tủ Điện Sắt 800x1000x200 Công Nghiệp",
    "brand": "AN VUI SOLAR",
    "category": "tu-dien-solar",
    "categoryLabel": "Tủ điện Solar",
    "shortDesc": "Vỏ tủ điện kích thước cực lớn 800x1000x200mm cho tủ combiner tổng & hệ điện mặt trời >100kW.",
    "description": "Vỏ tủ điện kích thước lớn 800x1000x200mm chế tạo từ thép tấm sơn tĩnh điện chất lượng cao, chứa được nhiều dãy thiết bị đóng cắt đa string, đồng hồ đo đếm và hệ thanh đồng phân phối tổng.",
    "customIllustration": "ac-dc-box",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "AN VUI SOLAR"
      },
      {
        "label": "Kích thước (RxCxS)",
        "value": "800 x 1000 x 200 mm"
      },
      {
        "label": "Vật liệu",
        "value": "Thép tấm sơn tĩnh điện"
      },
      {
        "label": "Đơn vị tính",
        "value": "Cái"
      }
    ],
    "variants": [
      {
        "id": "prod-dv-acc-076-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Việt Nam"
      }
    ],
    "image": "https://product.hstatic.net/200000949262/product/ta400x600x200.1_5a578fe768df4b5ea0cf64a3710bdfe3_master.png",
    "images": [
      "https://product.hstatic.net/200000949262/product/ta400x600x200.1_5a578fe768df4b5ea0cf64a3710bdfe3_master.png"
    ]
  },
  {
    "id": "goodwe-gw10k-sdt-30",
    "sku": "GW10K-SDT-30",
    "name": "Biến Tần Hòa Lưới 3 Pha GoodWe 10kW (GW10K-SDT-30)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới 3 pha 10kW dòng SDT G3, 2 MPPT (22/27.5A), PV Max 150%, hiệu suất 98.6%, IP66 êm <30dB, kèm WiFi Stick.",
    "description": "Biến tần hòa lưới 3 pha GoodWe GW10K-SDT-30 thuộc thế hệ SDT G3 siêu êm (<30dB) với thiết kế nhỏ gọn, hiện đại. Hỗ trợ PV đầu vào vượt tải 150%, 2 MPPT độc lập hiệu suất tối đa 98.6%, chuẩn chống bụi nước IP66 lắp đặt linh hoạt trong nhà và ngoài trời, tích hợp sẵn WiFi Stick theo dõi qua GoodWe SEMS.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240422/(Venus)SDTG38-15kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới (On-grid) SDT G3"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT (22A / 27.5A) — 1 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "150% (15 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<30 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw10k-sdt-30-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240422/(Venus)SDTG38-15kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw20k-sdt-30",
    "sku": "GW20K-SDT-30",
    "name": "Biến Tần Hòa Lưới 3 Pha GoodWe 20kW (GW20K-SDT-30)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới 3 pha 20kW dòng SDT G3, 2 MPPT (32/22A), 2 chuỗi/MPPT, PV Max 150%, hiệu suất 98.6%, IP66, kèm WiFi Stick.",
    "description": "Biến tần hòa lưới 3 pha GoodWe GW20K-SDT-30 công suất 20kW tối ưu cho hệ mái 3 pha công suất trung bình. Sở hữu 2 MPPT (32A/22A) tương thích tấm pin công suất lớn, PV Max input 150%, hiệu suất đỉnh 98.6%, bảo vệ IP66 và vận hành êm <45dB.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240422/(Venus)SDTG38-15kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới (On-grid) SDT G3"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "20 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT (32A / 22A) — 2 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "150% (30 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<45 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw20k-sdt-30-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240422/(Venus)SDTG38-15kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw30k-sdt-c30",
    "sku": "GW30K-SDT-C30",
    "name": "Biến Tần Hòa Lưới 3 Pha GoodWe 30kW (GW30K-SDT-C30)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới 3 pha 30kW dòng SDT G3, 2 MPPT (42/32A), 2 chuỗi/MPPT, PV Max 150%, hiệu suất 98.6%, IP66, kèm WiFi Stick.",
    "description": "GoodWe GW30K-SDT-C30 là model 30kW 3 pha hòa lưới dòng SDT G3 với dòng vào MPPT cao (42A/32A), cho phép ghép nối các dòng tấm pin 550W–700W+ hiệu quả. Hiệu suất đạt 98.6%, chuẩn chống bụi nước IP66, độ ồn <45dB, kèm WiFi Stick.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250630/SDTG350kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới (On-grid) SDT G3"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "30 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT (42A / 32A) — 2 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "150% (45 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<45 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw30k-sdt-c30-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250630/SDTG350kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw50k-sdt-c30",
    "sku": "GW50K-SDT-C30",
    "name": "Biến Tần Hòa Lưới 3 Pha GoodWe 50kW (GW50K-SDT-C30)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới 3 pha 50kW SDT G3, 4 MPPT (40/27.5A), 2 chuỗi/MPPT, PV Max 180%, hiệu suất 98.7%, IP66, kèm WiFi Stick.",
    "description": "GoodWe GW50K-SDT-C30 thuộc dòng SDT G3 công suất 50kW tối ưu cho doanh nghiệp và nhà xưởng. Trang bị 4 MPPT độc lập (40/27.5A) hỗ trợ oversizing PV lên đến 180%, hiệu suất tối đa 98.7%, bảo vệ IP66 chống bụi nước toàn diện và độ ồn <50dB.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250630/SDTG350kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới (On-grid) SDT G3"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "50 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT (40A / 27.5A) — 2 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "180% (90 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.7%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<50 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw50k-sdt-c30-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250630/SDTG350kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw80k-smt",
    "sku": "GW80K-SMT",
    "name": "Biến Tần Hòa Lưới 3 Pha GoodWe 80kW (GW80K-SMT)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới 3 pha 80kW dòng SMT, 6 MPPT (52.5/42A), 2 chuỗi/MPPT, PV Max 180%, hiệu suất 98.6%, IP66, kèm WiFi Stick.",
    "description": "GoodWe GW80K-SMT là dòng biến tần hòa lưới công nghiệp 80kW với 6 MPPT hiệu năng cao (52.5A/42A), tối đa hóa sản lượng trên các mái nhiều hướng. Hỗ trợ DC input 180%, hiệu suất tối đa 98.6%, cấp bảo vệ IP66, vận hành ổn định <50dB.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251103/SMTG260kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới C&I (On-grid) SMT"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "80 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "6 MPPT (52.5A / 42A) — 2 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "180% (144 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "98.6%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<50 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw80k-smt-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251103/SMTG260kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw125k-gt",
    "sku": "GW125K-GT",
    "name": "Biến Tần Hòa Lưới Bám Tải C&I GoodWe 125kW (GW125K-GT)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải C&I 3 pha 125kW dòng GT, 10 MPPT (42A), 2 chuỗi/MPPT, PV Max 150%, hiệu suất 99%, IP66.",
    "description": "GoodWe GW125K-GT thuộc dòng GT Series chuyên biệt cho dự án C&I hòa lưới bám tải công suất lớn. Sở hữu 10 MPPT (42A mỗi MPPT, 2 chuỗi/MPPT) tương thích tấm pin dòng cao thế hệ mới, hiệu suất tối đa đạt 99.0%, bảo vệ IP66 và hỗ trợ giải pháp bám tải thông minh khi kết hợp SEC3000C.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250903/GT125-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới bám tải C&I (GT Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "125 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "10 MPPT (42A) — 2 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "150% (187.5 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.0%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<50 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw125k-gt-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250903/GT125-1.png"
    ]
  },
  {
    "id": "goodwe-gw150k-gt-g10",
    "sku": "GW150K-GT-G10",
    "name": "Biến Tần Hòa Lưới Bám Tải C&I GoodWe 150kW (GW150K-GT-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải C&I 3 pha 150kW dòng GT, 10 MPPT (42A), 2 chuỗi/MPPT, hiệu suất cao nhất 99%, kèm WiFi Stick.",
    "description": "Biến tần C&I GoodWe GW150K-GT-G10 công suất 150kW mang lại mật độ công suất vượt trội giúp tiết kiệm chi phí BOS cho hệ thống áp mái doanh nghiệp. Trang bị 10 MPPT dòng 42A (2 chuỗi/MPPT), hiệu suất đạt 99.0%, chuẩn công nghiệp IP66 và giám sát thông minh qua WiFi Stick.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251021/GT150kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa lưới bám tải C&I (GT Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "150 kW"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "10 MPPT (42A) — 2 chuỗi/MPPT"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "150% (225 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.0%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "<55 dB"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw150k-gt-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251021/GT150kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw5000-es-c10",
    "sku": "GW5000-ES-C10",
    "name": "Biến Tần Hybrid 1 Pha Áp Thấp GoodWe 5kW (GW5000-ES-C10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha áp thấp GoodWe ES Uniq 5kW, màn hình LCD, kèm CT & WiFi Stick, 2 MPPT, 2 chuỗi, PV Max 10 kW (200%), hiệu suất 99.9%, IP66 cực êm.",
    "description": "GoodWe GW5000-ES-C10 thuộc dòng ES Uniq Hybrid 1 pha áp thấp (48V/51.2V) thế hệ mới, tích hợp màn hình hiển thị trực quan, đi kèm biến dòng CT bám tải và WiFi Stick. Hỗ trợ công suất PV đầu vào lên đến 10 kW (200%), vận hành ổn định ngay cả khi nắng yếu, công suất hòa lưới 5kW và backup 5kW chuyển mạch siêu nhanh, chuẩn IP66 tản nhiệt tự nhiên không gây tiếng ồn.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250611/ESUniq3-6kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid áp thấp (ES Uniq Series)"
      },
      {
        "label": "Số pha",
        "value": "1 Pha (220/230V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "5 kW (Hòa lưới: 5kW / Backup: 5kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT, 2 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "10 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm (tản nhiệt tự nhiên)"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw5000-es-c10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250611/ESUniq3-6kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw6000-es-c10",
    "sku": "GW6000-ES-C10",
    "name": "Biến Tần Hybrid 1 Pha Áp Thấp GoodWe 6kW (GW6000-ES-C10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha áp thấp GoodWe ES Uniq 6kW, màn hình LCD, kèm CT & WiFi Stick, 2 MPPT, 2 chuỗi, PV Max 12 kW (200%), hiệu suất 99.9%, IP66 cực êm.",
    "description": "GoodWe GW6000-ES-C10 thuộc dòng ES Uniq Hybrid 1 pha áp thấp (48V/51.2V) thế hệ mới, tích hợp màn hình hiển thị trực quan, đi kèm biến dòng CT bám tải và WiFi Stick. Hỗ trợ công suất PV đầu vào lên đến 12 kW (200%), vận hành ổn định ngay cả khi nắng yếu, công suất hòa lưới 6kW và backup 6kW chuyển mạch siêu nhanh, chuẩn IP66 tản nhiệt tự nhiên không gây tiếng ồn.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250611/ESUniq3-6kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid áp thấp (ES Uniq Series)"
      },
      {
        "label": "Số pha",
        "value": "1 Pha (220/230V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6 kW (Hòa lưới: 6kW / Backup: 6kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT, 2 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "12 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm (tản nhiệt tự nhiên)"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw6000-es-c10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250611/ESUniq3-6kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw8000-es-c10",
    "sku": "GW8000-ES-C10",
    "name": "Biến Tần Hybrid 1 Pha Áp Thấp GoodWe 8kW (GW8000-ES-C10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha áp thấp GoodWe ES Uniq 8kW, màn hình LCD, kèm CT & WiFi Stick, 2 MPPT, 2 chuỗi, PV Max 16 kW (200%), hiệu suất 99.9%, IP66 cực êm.",
    "description": "GoodWe GW8000-ES-C10 thuộc dòng ES Uniq Hybrid 1 pha áp thấp (48V/51.2V) thế hệ mới, tích hợp màn hình hiển thị trực quan, đi kèm biến dòng CT bám tải và WiFi Stick. Hỗ trợ công suất PV đầu vào lên đến 16 kW (200%), vận hành ổn định ngay cả khi nắng yếu, công suất hòa lưới 8kW và backup 8kW chuyển mạch siêu nhanh, chuẩn IP66 tản nhiệt tự nhiên không gây tiếng ồn.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251210/ESLD-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid áp thấp (ES Uniq Series)"
      },
      {
        "label": "Số pha",
        "value": "1 Pha (220/230V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (Hòa lưới: 8kW / Backup: 8kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT, 2 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "16 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm (tản nhiệt tự nhiên)"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw8000-es-c10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251210/ESLD-1.png"
    ]
  },
  {
    "id": "goodwe-gw10k-es-c10",
    "sku": "GW10K-ES-C10",
    "name": "Biến Tần Hybrid 1 Pha Áp Thấp GoodWe 10kW (GW10K-ES-C10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha áp thấp GoodWe ES Uniq 10kW, màn hình LCD, kèm CT & WiFi Stick, 2 MPPT, 4 chuỗi, PV Max 20 kW (200%), hiệu suất 99.9%, IP66 cực êm.",
    "description": "GoodWe GW10K-ES-C10 thuộc dòng ES Uniq Hybrid 1 pha áp thấp (48V/51.2V) thế hệ mới, tích hợp màn hình hiển thị trực quan, đi kèm biến dòng CT bám tải và WiFi Stick. Hỗ trợ công suất PV đầu vào lên đến 20 kW (200%), vận hành ổn định ngay cả khi nắng yếu, công suất hòa lưới 10kW và backup 10kW chuyển mạch siêu nhanh, chuẩn IP66 tản nhiệt tự nhiên không gây tiếng ồn.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251210/ESLD-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid áp thấp (ES Uniq Series)"
      },
      {
        "label": "Số pha",
        "value": "1 Pha (220/230V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (Hòa lưới: 10kW / Backup: 10kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT, 4 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "20 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm (tản nhiệt tự nhiên)"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw10k-es-c10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251210/ESLD-1.png"
    ]
  },
  {
    "id": "goodwe-gw12k-es-c10",
    "sku": "GW12K-ES-C10",
    "name": "Biến Tần Hybrid 1 Pha Áp Thấp GoodWe 12kW (GW12K-ES-C10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha áp thấp GoodWe ES Uniq 12kW, màn hình LCD, kèm CT & WiFi Stick, 2 MPPT, 4 chuỗi, PV Max 24 kW (200%), hiệu suất 99.9%, IP66 cực êm.",
    "description": "GoodWe GW12K-ES-C10 thuộc dòng ES Uniq Hybrid 1 pha áp thấp (48V/51.2V) thế hệ mới, tích hợp màn hình hiển thị trực quan, đi kèm biến dòng CT bám tải và WiFi Stick. Hỗ trợ công suất PV đầu vào lên đến 24 kW (200%), vận hành ổn định ngay cả khi nắng yếu, công suất hòa lưới 12kW và backup 12kW chuyển mạch siêu nhanh, chuẩn IP66 tản nhiệt tự nhiên không gây tiếng ồn.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251210/ESLD-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid áp thấp (ES Uniq Series)"
      },
      {
        "label": "Số pha",
        "value": "1 Pha (220/230V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (Hòa lưới: 12kW / Backup: 12kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT, 4 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "24 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm (tản nhiệt tự nhiên)"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw12k-es-c10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251210/ESLD-1.png"
    ]
  },
  {
    "id": "goodwe-gw8k-et-l-g10",
    "sku": "GW8K-ET-L-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp GoodWe 8kW (GW8K-ET-L-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp GoodWe ET-LV 8kW, màn hình LCD, kèm CT & WiFi Stick, 3 MPPT, 3 chuỗi, PV Max 16 kW (200%), lệch tải 3 pha 150%, IP66.",
    "description": "GoodWe GW8K-ET-L-G10 thuộc dòng ET-LV Hybrid 3 pha sử dụng pin lưu trữ áp thấp 48V/51.2V cực kỳ kinh tế. Trang bị 3 MPPT, 3 chuỗi, hỗ trợ PV đầu vào tới 16 kW (200%), hoạt động hiệu quả ngay khi nắng yếu. Nổi bật với khả năng cân bằng khi dùng lệch tải 3 pha lên đến 150%, công suất hòa lưới & backup 8kW, chuẩn bảo vệ IP66 vận hành cực êm.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp thấp (ET-LV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (Hòa lưới: 8kW / Backup: 8kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT, 3 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "16 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 150%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm không gây tiếng ồn"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw8k-et-l-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png"
    ]
  },
  {
    "id": "goodwe-gw10k-et-l-g10",
    "sku": "GW10K-ET-L-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp GoodWe 10kW (GW10K-ET-L-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp GoodWe ET-LV 10kW, màn hình LCD, kèm CT & WiFi Stick, 3 MPPT, 3 chuỗi, PV Max 20 kW (200%), lệch tải 3 pha 150%, IP66.",
    "description": "GoodWe GW10K-ET-L-G10 thuộc dòng ET-LV Hybrid 3 pha sử dụng pin lưu trữ áp thấp 48V/51.2V cực kỳ kinh tế. Trang bị 3 MPPT, 3 chuỗi, hỗ trợ PV đầu vào tới 20 kW (200%), hoạt động hiệu quả ngay khi nắng yếu. Nổi bật với khả năng cân bằng khi dùng lệch tải 3 pha lên đến 150%, công suất hòa lưới & backup 10kW, chuẩn bảo vệ IP66 vận hành cực êm.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp thấp (ET-LV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (Hòa lưới: 10kW / Backup: 10kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT, 3 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "20 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 150%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm không gây tiếng ồn"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw10k-et-l-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png"
    ]
  },
  {
    "id": "goodwe-gw12k-et-l-g10",
    "sku": "GW12K-ET-L-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp GoodWe 12kW (GW12K-ET-L-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp GoodWe ET-LV 12kW, màn hình LCD, kèm CT & WiFi Stick, 3 MPPT, 3 chuỗi, PV Max 24 kW (200%), lệch tải 3 pha 150%, IP66.",
    "description": "GoodWe GW12K-ET-L-G10 thuộc dòng ET-LV Hybrid 3 pha sử dụng pin lưu trữ áp thấp 48V/51.2V cực kỳ kinh tế. Trang bị 3 MPPT, 3 chuỗi, hỗ trợ PV đầu vào tới 24 kW (200%), hoạt động hiệu quả ngay khi nắng yếu. Nổi bật với khả năng cân bằng khi dùng lệch tải 3 pha lên đến 150%, công suất hòa lưới & backup 12kW, chuẩn bảo vệ IP66 vận hành cực êm.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp thấp (ET-LV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (Hòa lưới: 12kW / Backup: 12kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT, 3 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "24 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 150%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm không gây tiếng ồn"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw12k-et-l-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png"
    ]
  },
  {
    "id": "goodwe-gw15k-et-l-g10",
    "sku": "GW15K-ET-L-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp GoodWe 15kW (GW15K-ET-L-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp GoodWe ET-LV 15kW, màn hình LCD, kèm CT & WiFi Stick, 4 MPPT, 4 chuỗi, PV Max 30 kW (200%), lệch tải 3 pha 150%, IP66.",
    "description": "GoodWe GW15K-ET-L-G10 thuộc dòng ET-LV Hybrid 3 pha sử dụng pin lưu trữ áp thấp 48V/51.2V cực kỳ kinh tế. Trang bị 4 MPPT, 4 chuỗi, hỗ trợ PV đầu vào tới 30 kW (200%), hoạt động hiệu quả ngay khi nắng yếu. Nổi bật với khả năng cân bằng khi dùng lệch tải 3 pha lên đến 150%, công suất hòa lưới & backup 15kW, chuẩn bảo vệ IP66 vận hành cực êm.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp thấp (ET-LV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "15 kW (Hòa lưới: 15kW / Backup: 15kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT, 4 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "30 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 150%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm không gây tiếng ồn"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw15k-et-l-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png"
    ]
  },
  {
    "id": "goodwe-gw20k-et-l-g10",
    "sku": "GW20K-ET-L-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp GoodWe 20kW (GW20K-ET-L-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp GoodWe ET-LV 20kW, màn hình LCD, kèm CT & WiFi Stick, 4 MPPT, 4 chuỗi, PV Max 40 kW (200%), lệch tải 3 pha 150%, IP66.",
    "description": "GoodWe GW20K-ET-L-G10 thuộc dòng ET-LV Hybrid 3 pha sử dụng pin lưu trữ áp thấp 48V/51.2V cực kỳ kinh tế. Trang bị 4 MPPT, 4 chuỗi, hỗ trợ PV đầu vào tới 40 kW (200%), hoạt động hiệu quả ngay khi nắng yếu. Nổi bật với khả năng cân bằng khi dùng lệch tải 3 pha lên đến 150%, công suất hòa lưới & backup 20kW, chuẩn bảo vệ IP66 vận hành cực êm.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp thấp (ET-LV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "20 kW (Hòa lưới: 20kW / Backup: 20kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT, 4 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "40 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 150%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm không gây tiếng ồn"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw20k-et-l-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250729/ETLV6-20K-1.png"
    ]
  },
  {
    "id": "goodwe-gw30k-et-10",
    "sku": "GW30K-ET-10",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao GoodWe 30kW (GW30K-ET-10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp cao GoodWe ET HV 30kW, 3 MPPT 6 chuỗi, PV Max 150%, lệch tải 3 pha 110%, IP66, kèm CT & WiFi Stick.",
    "description": "GoodWe GW30K-ET-10 là dòng biến tần Hybrid 3 pha áp cao (HV) công suất 30kW cho biệt thự lớn và doanh nghiệp nhỏ. Sở hữu 3 MPPT 6 chuỗi, hỗ trợ PV đầu vào vượt tải 150% (45kWp), cân bằng lệch tải 3 pha lên tới 110%, vận hành êm ái chuẩn IP66, đi kèm CT và WiFi Stick.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240823/ET-50kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp cao (ET HV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "30 kW (Hòa lưới: 30kW / Backup: 30kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT — 6 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "150% (45 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 110%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw30k-et-10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240823/ET-50kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw40k-et-10",
    "sku": "GW40K-ET-10",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao GoodWe 40kW (GW40K-ET-10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp cao GoodWe ET HV 40kW, 3 MPPT 6 chuỗi, PV Max 60kW (150%), cân bằng lệch tải 110%, IP66.",
    "description": "Biến tần Hybrid 3 pha áp cao GoodWe GW40K-ET-10 công suất 40kW được thiết kế cho hệ thống lưu trữ C&I và thương mại. Hỗ trợ 3 MPPT 6 chuỗi với công suất PV Max input 60kW (150%), hỗ trợ backup tải nặng khi kết hợp bộ chuyển mạch tĩnh STS200-80-10, cân bằng lệch tải 110%, IP66.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240823/ET-50kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp cao (ET HV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "40 kW (Hòa lưới: 40kW / Backup: 40kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT — 6 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "60 kW (150%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 110%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw40k-et-10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240823/ET-50kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw50k-et-10",
    "sku": "GW50K-ET-10",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao GoodWe 50kW (GW50K-ET-10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp cao GoodWe ET HV 50kW, 3 MPPT 6 chuỗi, PV Max 75kW (150%), lệch tải 110%, IP66, kèm CT & WiFi Stick.",
    "description": "GoodWe GW50K-ET-10 là dòng biến tần Hybrid 3 pha áp cao 50kW chủ lực cho phân khúc thương mại và công nghiệp (C&I). Trang bị 3 MPPT 6 chuỗi (PV Max 75kW / 150%), hiệu suất MPPT 99.9%, hỗ trợ cân bằng lệch tải 3 pha 110%, dễ dàng kết nối cùng STS200-80-10 và tủ pin 51.2kWh–112.6kWh.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240823/ET-50kW-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 pha áp cao (ET HV Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "50 kW (Hòa lưới: 50kW / Backup: 50kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT — 6 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "75 kW (150%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 110%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw50k-et-10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240823/ET-50kW-1.png"
    ]
  },
  {
    "id": "goodwe-gw80kw-et-g10",
    "sku": "GW80KW-ET-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao C&I GoodWe 80kW (GW80KW-ET-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp cao C&I GoodWe 80kW, 8 MPPT 16 chuỗi, PV Max 200%, lệch tải 110%, IP66, kèm CT & WiFi Stick.",
    "description": "GoodWe GW80KW-ET-G10 thuộc dòng Hybrid 3 pha áp cao C&I thế hệ mới công suất 80kW với 8 MPPT (16 chuỗi) giúp khai thác tối đa giàn pin lớn. Hỗ trợ kết nối bộ chuyển mạch tĩnh GW125K-STS-G10 và tủ pin lưu trữ công nghiệp BAT-C, cấp bảo vệ IP66.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251015/ET100K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I áp cao (ET 100K Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "80 kW (Hòa lưới: 80kW / Backup: 80kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "8 MPPT — 16 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "200% (160 kWp)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 110%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw80kw-et-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251015/ET100K-1.png"
    ]
  },
  {
    "id": "goodwe-gw99-99kw-et-g10",
    "sku": "GW99.99KW-ET-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao C&I GoodWe 99.99kW (GW99.99KW-ET-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp cao C&I GoodWe 99kW, 8 MPPT 16 chuỗi, PV Max 198kW (200%), lệch tải 110%, IP66, kèm CT & WiFi Stick.",
    "description": "Biến tần Hybrid C&I GoodWe GW99.99KW-ET-G10 đáp ứng hoàn hảo ngưỡng công suất <100kW với 8 MPPT 16 chuỗi, hỗ trợ PV Max input tới 198kW (200%). Tích hợp CT, WiFi Stick, hoạt động ổn định khi nắng yếu, cân bằng lệch tải 110% và đạt chuẩn IP66.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251015/ET100K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I áp cao (ET 100K Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "99.99 kW (Hòa lưới: 99kW / Backup: 99kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "8 MPPT — 16 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "198 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 110%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw99-99kw-et-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251015/ET100K-1.png"
    ]
  },
  {
    "id": "goodwe-gw100k-et-g10",
    "sku": "GW100K-ET-G10",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao C&I GoodWe 100kW (GW100K-ET-G10)",
    "brand": "GoodWe",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp cao C&I GoodWe 100kW, 8 MPPT 16 chuỗi, PV Max 200kW (200%), cân bằng lệch tải 110%, IP66.",
    "description": "GoodWe GW100K-ET-G10 là biến tần Hybrid 3 pha áp cao công suất 100kW mạnh mẽ nhất trong dòng ET Series, sở hữu 8 MPPT 16 chuỗi với PV Max input 200%, hiệu suất chuyển đổi đỉnh cao, hỗ trợ mở rộng song song nhiều máy và phối ghép mượt mà với tủ pin BAT-C 102.4kWh / 112.6kWh.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251015/ET100K-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe (Tier 1 BloombergNEF)"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I áp cao (ET 100K Series)"
      },
      {
        "label": "Số pha",
        "value": "3 Pha (380/400V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "100 kW (Hòa lưới: 100kW / Backup: 100kW)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "8 MPPT — 16 chuỗi"
      },
      {
        "label": "Công suất PV đầu vào tối đa",
        "value": "200 kW (200%)"
      },
      {
        "label": "Hiệu suất tối đa",
        "value": "99.9% (MPPT)"
      },
      {
        "label": "Cân bằng lệch tải 3 pha",
        "value": "Lên đến 110%"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP66"
      },
      {
        "label": "Độ ồn vận hành",
        "value": "Cực êm"
      },
      {
        "label": "Kết nối giám sát",
        "value": "WiFi Stick đi kèm (SEMS Portal)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw100k-et-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251015/ET100K-1.png"
    ]
  },
  {
    "id": "goodwe-lx-a5-0-30",
    "sku": "LX A5.0-30",
    "name": "Pin Lưu Trữ Áp Thấp GoodWe Lynx A 5.12kWh 51.2V 100Ah (LX A5.0-30)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ áp thấp 51.2V 100Ah (5.12kWh) dòng Lynx A G3, cell EVE AA+, 6000 chu kỳ DOD 96%, xả 100A/150A (1.5C), IP20, 44kg.",
    "description": "Pin lưu trữ áp thấp GoodWe LX A5.0-30 (Lynx A Series) dung lượng 5.12kWh (51.2V / 16S / 100Ah) sử dụng cell LFP EVE AA+ cao cấp cho tuổi thọ trên 6000 chu kỳ (DOD 96%). Dòng sạc liên tục/cực đại 60A/90A, dòng xả liên tục/cực đại 100A/150A (1.5C). Thiết kế siêu mỏng 133mm gắn tường hoặc đặt sàn linh hoạt.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250730/LynxAG3combination-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "Lynx A LV Series"
      },
      {
        "label": "Điện áp danh định",
        "value": "51.2V (16S)"
      },
      {
        "label": "Dung lượng",
        "value": "100Ah ~ 5.12 kWh"
      },
      {
        "label": "Công nghệ cell",
        "value": "LiFePO4 EVE AA+"
      },
      {
        "label": "Dòng sạc liên tục / cực đại",
        "value": "60A / 90A"
      },
      {
        "label": "Dòng xả liên tục / cực đại",
        "value": "100A / 150A (1.5C)"
      },
      {
        "label": "Tuổi thọ / DOD",
        "value": "6000 chu kỳ (DOD 96%)"
      },
      {
        "label": "Cấp bảo vệ & Lắp đặt",
        "value": "IP20 — Treo tường hoặc để đứng"
      },
      {
        "label": "Kích thước",
        "value": "442 × 133 × 520 mm (483 × 133 × 559 mm có giá)"
      },
      {
        "label": "Trọng lượng",
        "value": "44 kg"
      }
    ],
    "variants": [
      {
        "id": "goodwe-lx-a5-0-30-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250730/LynxAG3combination-1.png"
    ]
  },
  {
    "id": "goodwe-gw16-1-bat-lv-g10",
    "sku": "GW16.1-BAT-LV-G10",
    "name": "Pin Lưu Trữ Áp Thấp GoodWe 16.1kWh 51.2V 314Ah IP65 (GW16.1-BAT-LV-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Pin lưu trữ áp thấp 16.1kWh (51.2V / 314Ah) chuẩn IP65, 8000 chu kỳ DOD 96%, dòng sạc/xả 157A/200A, nặng 122kg.",
    "description": "Pin lưu trữ áp thấp GoodWe GW16.1-BAT-LV-G10 (Lynx A G4 16kWh) dung lượng lớn 16.1kWh (51.2V / 314Ah / 16S) đáp ứng nhu cầu lưu trữ cao cho biệt thự và hộ gia đình dùng điều hòa/xe điện. Đạt chuẩn chống bụi nước IP65, dòng sạc/xả lên tới 157A/200A, tuổi thọ 8000 chu kỳ (DOD 96%).",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20260416/20260416-141311.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "Lynx A G4 LV Series"
      },
      {
        "label": "Điện áp danh định",
        "value": "51.2V (16S)"
      },
      {
        "label": "Dung lượng",
        "value": "314Ah ~ 16.1 kWh"
      },
      {
        "label": "Dòng sạc / xả liên tục",
        "value": "157A (Sạc 0.5C / Xả 0.63C)"
      },
      {
        "label": "Dòng sạc / xả cực đại",
        "value": "200A"
      },
      {
        "label": "Tuổi thọ / DOD",
        "value": "8000 chu kỳ (DOD 96%)"
      },
      {
        "label": "Cấp bảo vệ & Lắp đặt",
        "value": "IP65 — Treo tường hoặc để đứng"
      },
      {
        "label": "Trọng lượng",
        "value": "122 kg"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw16-1-bat-lv-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20260416/20260416-141311.png"
    ]
  },
  {
    "id": "goodwe-gw110-750-pcu-i-g10",
    "sku": "GW110/750-PCU-I-G10",
    "name": "Bộ Quản Lý Pin Lưu Trữ Áp Cao GoodWe PCU (GW110/750-PCU-I-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Bộ quản lý pin áp cao GoodWe PCU (750V / 110A) quản lý từ 5 đến 11 pack pin 5.12kWh GW5.1-PACK-I-G10.",
    "description": "GW110/750-PCU-I-G10 là bộ điều khiển & quản lý cụm pin áp cao trung tâm (Power Control Unit) của hệ lưu trữ GoodWe BAT-S C&I. Có khả năng quản lý linh hoạt 5–11 pack pin GW5.1-PACK-I-G10 (25.6kWh đến 56.3kWh), kiểm soát dòng sạc xả 110A/750V, cân bằng cell và giao tiếp trực tiếp với biến tần Hybrid ET HV.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-F-G2.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Chức năng",
        "value": "Bộ điều khiển & quản lý pin áp cao (PCU/BMS)"
      },
      {
        "label": "Khả năng quản lý",
        "value": "5 – 11 pack pin GW5.1-PACK-I-G10 (25.6 – 56.3 kWh)"
      },
      {
        "label": "Dòng / Áp định mức",
        "value": "110A / 750V DC"
      },
      {
        "label": "Tương thích biến tần",
        "value": "GoodWe ET 15–50kW HV Series"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw110-750-pcu-i-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-F-G2.png"
    ]
  },
  {
    "id": "goodwe-gw5-1-pack-i-g10",
    "sku": "GW5.1-PACK-I-G10",
    "name": "Pack Pin Lưu Trữ Áp Cao GoodWe 5.12kWh (GW5.1-PACK-I-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Mô-đun pack pin lưu trữ áp cao C&I GoodWe 5.12kWh LFP an toàn, thiết kế dạng ngăn kéo tủ rack ghép nối linh hoạt 5–11 pack.",
    "description": "GW5.1-PACK-I-G10 là mô-đun pin lưu trữ công nghệ LiFePO4 (LFP) dung lượng 5.12kWh chuyên dụng cho hệ lưu trữ áp cao GoodWe C&I. Thiết kế chuẩn rack dạng thanh cắm nối tiếp nhanh bằng giắc cao áp chống cắm nhầm, kết hợp cùng bộ quản lý GW110/750-PCU-I-G10 và khung Rack để tùy biến dung lượng từ 25.6kWh đến 56.3kWh.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-F-G2.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dung lượng module",
        "value": "5.12 kWh"
      },
      {
        "label": "Công nghệ cell",
        "value": "LiFePO4 (LFP) độ bền cao"
      },
      {
        "label": "Cấu hình ghép nối",
        "value": "5 – 11 pack với PCU GW110/750-PCU-I-G10"
      },
      {
        "label": "Hình thức lắp đặt",
        "value": "Tủ Rack áp cao GoodWe"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw5-1-pack-i-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-F-G2.png"
    ]
  },
  {
    "id": "goodwe-gw51-2-bat-g10",
    "sku": "GW51.2-BAT-G10",
    "name": "Hệ Thống Pin Lưu Trữ Công Nghiệp GoodWe 51.2kWh (GW51.2-BAT-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Bộ pin lưu trữ công nghiệp áp cao GoodWe 51.2kWh cấu hình 10 pack 5.12kWh + PCU + Rack đồng bộ cho C&I.",
    "description": "GoodWe GW51.2-BAT-G10 là hệ thống pin lưu trữ điện áp cao 51.2kWh hoàn chỉnh dành cho thương mại và công nghiệp (gồm 10 pack pin GW5.1-PACK-I-G10, bộ quản lý PCU và khung Rack đồng bộ). Sử dụng cell LFP siêu bền, vận hành ổn định cùng dòng biến tần Hybrid 3 pha ET 30–50kW.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-C.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "BAT-S High Voltage Series"
      },
      {
        "label": "Tổng dung lượng",
        "value": "51.2 kWh"
      },
      {
        "label": "Cấu hình tiêu chuẩn",
        "value": "10 × Pack 5.12kWh + 1 × PCU + 1 × Rack"
      },
      {
        "label": "Công nghệ pin",
        "value": "LiFePO4 (LFP) áp cao"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw51-2-bat-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-C.png"
    ]
  },
  {
    "id": "goodwe-gw56-3-bat-g10",
    "sku": "GW56.3-BAT-G10",
    "name": "Hệ Thống Pin Lưu Trữ Công Nghiệp GoodWe 56.3kWh (GW56.3-BAT-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Bộ pin lưu trữ công nghiệp áp cao GoodWe 56.3kWh cấu hình full 11 pack 5.12kWh + PCU + Rack cho C&I.",
    "description": "GoodWe GW56.3-BAT-G10 là cấu hình dung lượng tối đa trên một tháp rack (56.3kWh = 11 pack 5.12kWh + PCU GW110/750 + Rack), tối ưu chi phí trên mỗi kWh lưu trữ cho dự án thương mại công nghiệp. Phối ghép hoàn hảo với biến tần Hybrid 3 pha ET 40–50kW.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-C.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "BAT-S High Voltage Series"
      },
      {
        "label": "Tổng dung lượng",
        "value": "56.3 kWh"
      },
      {
        "label": "Cấu hình tiêu chuẩn",
        "value": "11 × Pack 5.12kWh + 1 × PCU + 1 × Rack"
      },
      {
        "label": "Công nghệ pin",
        "value": "LiFePO4 (LFP) áp cao"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw56-3-bat-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-C.png"
    ]
  },
  {
    "id": "goodwe-gw102-4-bat-ac-g10",
    "sku": "GW102.4-BAT-AC-G10",
    "name": "Tủ Pin Lưu Trữ Công Nghiệp GoodWe 102.4kWh (GW102.4-BAT-AC-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ pin lưu trữ công nghiệp C&I ngoài trời GoodWe 102.4kWh dòng BAT-C Series, bảo vệ IP55, tích hợp làm mát & PCCC thông minh.",
    "description": "GoodWe GW102.4-BAT-AC-G10 là hệ thống tủ pin lưu trữ năng lượng mặt trời công nghiệp dung lượng 102.4kWh thuộc dòng BAT-C Series. Thiết kế tủ kín chuẩn ngoài trời IP55 tích hợp giám sát nhiệt ẩm, PCCC an toàn cao, ghép nối trực tiếp cùng biến tần Hybrid C&I GoodWe ET 50–100kW.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240206/Lynx-C-outdoor-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "BAT-C C&I Battery Cabinet"
      },
      {
        "label": "Dung lượng hệ thống",
        "value": "102.4 kWh"
      },
      {
        "label": "Công nghệ pin",
        "value": "LiFePO4 (LFP) công nghiệp"
      },
      {
        "label": "Cấp bảo vệ tủ",
        "value": "IP55 (Lắp đặt ngoài trời)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw102-4-bat-ac-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240206/Lynx-C-outdoor-1.png"
    ]
  },
  {
    "id": "goodwe-gw112-6-bat-ac-g10",
    "sku": "GW112.6-BAT-AC-G10",
    "name": "Tủ Pin Lưu Trữ Công Nghiệp GoodWe 112.6kWh (GW112.6-BAT-AC-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Tủ pin lưu trữ công nghiệp C&I ngoài trời GoodWe 112.6kWh dòng BAT-C Series, IP55, an toàn LFP, tối ưu hệ thống ET 80–100kW.",
    "description": "GoodWe GW112.6-BAT-AC-G10 nâng tổng dung lượng lưu trữ lên 112.6kWh trên thiết kế tủ ngoài trời chuẩn IP55. Giải pháp plug-and-play cho doanh nghiệp với hệ thống giám sát BMS thông minh, ổn định lâu dài cùng Inverter Hybrid GoodWe ET 80kW / 99.99kW / 100kW.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240206/Lynx-C-outdoor-1.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "BAT-C C&I Battery Cabinet"
      },
      {
        "label": "Dung lượng hệ thống",
        "value": "112.6 kWh"
      },
      {
        "label": "Công nghệ pin",
        "value": "LiFePO4 (LFP) công nghiệp"
      },
      {
        "label": "Cấp bảo vệ tủ",
        "value": "IP55 (Lắp đặt ngoài trời)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw112-6-bat-ac-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240206/Lynx-C-outdoor-1.png"
    ]
  },
  {
    "id": "goodwe-gw125-261-esa-lcn-g10",
    "sku": "GW125/261-ESA-LCN-G10",
    "name": "Hệ Thống Lưu Trữ All-in-One C&I GoodWe 125kW/261kWh (GW125/261-ESA-LCN-G10)",
    "brand": "GoodWe",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ thống BESS All-in-One công nghiệp GoodWe ESA 125kW / 261kWh, làm mát chất lỏng, IP54, tích hợp PCS + Pin + EMS + PCCC.",
    "description": "GoodWe GW125/261-ESA-LCN-G10 thuộc dòng ESA 125kW/261kWh All-in-One tích hợp trọn bộ PCS 125kW 3 pha, khối pin lưu trữ 261kWh làm mát bằng chất lỏng (Liquid Cooling), hệ thống EMS và phòng cháy chữa cháy đa cấp trong một tủ duy nhất đạt chuẩn IP54. Hỗ trợ ghép song song nhiều tủ cho dự án công nghiệp quy mô lớn.",
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250623/20250623-154051.png",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Dòng sản phẩm",
        "value": "ESA Series All-in-One BESS"
      },
      {
        "label": "Công suất PCS danh định",
        "value": "125 kW (3 Pha)"
      },
      {
        "label": "Dung lượng lưu trữ",
        "value": "261 kWh"
      },
      {
        "label": "Hệ thống tản nhiệt",
        "value": "Làm mát bằng chất lỏng (Liquid Cooling)"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP54 (All-in-One ngoài trời)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw125-261-esa-lcn-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250623/20250623-154051.png"
    ]
  },
  {
    "id": "goodwe-sts200-80-10",
    "sku": "STS200-80-10",
    "name": "Bộ Chuyển Mạch Tĩnh Static Transfer Switch GoodWe (STS200-80-10)",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ chuyển mạch tĩnh GoodWe STS200-80-10 dòng 200A tương thích Hybrid ET 40/50kW, chuyển mạch <10ms chuẩn UPS, IP65.",
    "description": "GoodWe STS200-80-10 là bộ chuyển mạch tĩnh (Static Transfer Switch) giúp kết hợp cùng biến tần Hybrid 3 pha áp cao GoodWe ET 40kW / 50kW để chuyển đổi tức thời (<10ms) giữa chế độ hòa lưới và backup toàn tải khi mất điện. Dòng relay AC tới 200A, hỗ trợ điều khiển máy phát điện diesel và đạt chuẩn IP65 ngoài trời.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Thiết bị",
        "value": "Static Transfer Switch (STS)"
      },
      {
        "label": "Tương thích Inverter",
        "value": "GoodWe ET 40kW / ET 50kW"
      },
      {
        "label": "Thời gian chuyển mạch",
        "value": "<10 ms"
      },
      {
        "label": "Dòng định mức AC Relay",
        "value": "200 A (Passthrough)"
      },
      {
        "label": "Cấp bảo vệ & Trọng lượng",
        "value": "IP65 — 17.5 kg"
      }
    ],
    "variants": [
      {
        "id": "goodwe-sts200-80-10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20260722/ResidentialSTS-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20260722/ResidentialSTS-1.png"
    ]
  },
  {
    "id": "goodwe-gw125k-sts-g10",
    "sku": "GW125K-STS-G10",
    "name": "Bộ Chuyển Mạch Tĩnh Static Transfer Switch 125kW GoodWe (GW125K-STS-G10)",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ chuyển mạch tĩnh 125kW GoodWe GW125K-STS-G10 chuyên dùng cho biến tần Hybrid áp cao ET 80kW–100kW, chuyển mạch êm <10ms.",
    "description": "GoodWe GW125K-STS-G10 là bộ chuyển mạch tĩnh công suất 125kW thiết kế đồng bộ cho dòng biến tần Hybrid C&I GoodWe ET 80kW / 99.99kW / 100kW. Đảm bảo chuyển mạch mượt mà dưới 10ms giữa chế độ nối lưới và chạy độc lập Off-grid bảo vệ thiết bị sản xuất, chuẩn bảo vệ IP65.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Thiết bị",
        "value": "Static Transfer Switch 125kW"
      },
      {
        "label": "Tương thích Inverter",
        "value": "GoodWe ET 80kW / 99.99kW / 100kW"
      },
      {
        "label": "Thời gian chuyển mạch",
        "value": "<10 ms"
      },
      {
        "label": "Cấp bảo vệ",
        "value": "IP65"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gw125k-sts-g10-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251021/ET100STS-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20251021/ET100STS-1.png"
    ]
  },
  {
    "id": "goodwe-rack",
    "sku": "Rack",
    "name": "Khung Giá Đỡ Tủ Pin Áp Cao GoodWe 5.12kWh (Battery Rack HV)",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Khung giá đỡ chính hãng GoodWe cho hệ pin lưu trữ áp cao 5.12kWh (GW5.1-PACK-I-G10 & GW110/750-PCU-I-G10).",
    "description": "Bộ khung giá đỡ chuyên dụng chính hãng GoodWe thiết kế chịu tải cao, sơn tĩnh điện chống ăn mòn với 4 chân đế điều chỉnh thăng bằng. Dùng để lắp đặt xếp tầng gọn gàng từ 5 đến 11 pack pin áp cao GW5.1-PACK-I-G10 cùng bộ điều khiển GW110/750-PCU-I-G10 tạo thành tháp lưu trữ 25.6–56.3kWh an toàn.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Loại phụ kiện",
        "value": "Khung giá đỡ tủ pin áp cao (Battery Rack)"
      },
      {
        "label": "Tương thích",
        "value": "GW5.1-PACK-I-G10 & GW110/750-PCU-I-G10"
      },
      {
        "label": "Sức chứa tối đa",
        "value": "Lên đến 11 pack pin + 1 PCU"
      }
    ],
    "variants": [
      {
        "id": "goodwe-rack-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-C.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231030/Lynx-C.png"
    ]
  },
  {
    "id": "goodwe-sec3000c",
    "sku": "SEC3000C",
    "name": "Bộ Điều Khiển Năng Lượng Thông Minh Đa Inverter GoodWe SEC3000C",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Thiết bị điều khiển năng lượng thông minh GoodWe SEC3000C quản lý, bám tải và giám sát nhiều biến tần Hybrid/hòa lưới C&I cùng lúc.",
    "description": "GoodWe SEC3000C (Smart Energy Controller) là thiết bị điều khiển trung tâm cho phép thu thập dữ liệu thời gian thực, điều khiển công suất phát/bám tải (Zero Export) và quản lý đồng thời nhiều biến tần GoodWe hòa lưới hoặc Hybrid trong hệ thống thương mại và công nghiệp.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Chức năng",
        "value": "Bộ điều khiển năng lượng thông minh đa inverter (SEC)"
      },
      {
        "label": "Kết nối",
        "value": "RS485 / Ethernet LAN / SEMS Portal"
      },
      {
        "label": "Ứng dụng",
        "value": "Bám tải Zero Export & quản lý trạm C&I"
      }
    ],
    "variants": [
      {
        "id": "goodwe-sec3000c-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20260529/SEC3000C-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20260529/SEC3000C-1.png"
    ]
  },
  {
    "id": "goodwe-ezlogger3000c",
    "sku": "EZlogger3000C",
    "name": "Thiết Bị Thu Truyền Dữ Liệu Thông Minh GoodWe EzLogger3000C",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Bộ ghi và truyền dữ liệu thông minh GoodWe EzLogger3000C hỗ trợ kết nối truyền thông đa inverter cho dự án C&I.",
    "description": "GoodWe EzLogger3000C là thiết bị Smart DataLogger thu thập, chuyển đổi giao thức và truyền dữ liệu cho các trạm điện mặt trời thương mại và công nghiệp. Hỗ trợ kết nối đồng thời nhiều biến tần qua RS485, điều khiển giới hạn phát lưới và đồng bộ dữ liệu lên SEMS Portal hoặc hệ thống SCADA.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Chức năng",
        "value": "Smart DataLogger cho dự án C&I"
      },
      {
        "label": "Giao tiếp",
        "value": "RS485 / LAN / WiFi / DI-DO"
      },
      {
        "label": "Tương thích",
        "value": "Biến tần hòa lưới GoodWe SDT / SMT / GT / HT"
      }
    ],
    "variants": [
      {
        "id": "goodwe-ezlogger3000c-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250120/Ezlogger3000C_oneantenna-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20250120/Ezlogger3000C_oneantenna-1.png"
    ]
  },
  {
    "id": "goodwe-gmk110",
    "sku": "GMK110",
    "name": "Đồng Hồ Đo Đếm Bám Tải 1 Pha GoodWe Smart Meter (GMK110)",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ đo điện năng 1 pha nhỏ gọn GoodWe GMK110 giám sát tiêu thụ, theo dõi tải và bám tải chính xác theo thời gian thực.",
    "description": "GoodWe GMK110 là đồng hồ đo lường điện năng 1 pha gắn thanh DIN nhỏ gọn, đo đạc chính xác công suất phát từ PV, điện lưới mua/bán và tải tiêu thụ theo thời gian thực để điều khiển bám tải (Export Control) cho biến tần GoodWe.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Loại đồng hồ",
        "value": "Smart Meter 1 Pha (DIN-rail)"
      },
      {
        "label": "Giao tiếp",
        "value": "RS485"
      },
      {
        "label": "Chức năng",
        "value": "Giám sát điện năng & điều khiển bám tải"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gmk110-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231010/Single-Meter-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20231010/Single-Meter-1.png"
    ]
  },
  {
    "id": "goodwe-gm330",
    "sku": "GM330",
    "name": "Đồng Hồ Đo Đếm Bám Tải 3 Pha C&I GoodWe Smart Meter (GM330)",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ đo đại lượng điện 3 pha thương mại & công nghiệp GoodWe GM330 độ chính xác cấp 0.5%, hỗ trợ CT ngoài linh hoạt.",
    "description": "GoodWe GM330 là đồng hồ thông minh 3 pha chuyên dụng cho hệ thống thương mại & công nghiệp (C&I), cho độ chính xác đo đếm cấp 0.5%. Hỗ trợ cấu hình tỷ số biến dòng CT linh hoạt qua ứng dụng và giao tiếp RS485 điều khiển bám tải chính xác với biến tần GoodWe 3 pha.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Loại đồng hồ",
        "value": "Smart Meter 3 Pha (C&I)"
      },
      {
        "label": "Cấp chính xác",
        "value": "Class 0.5"
      },
      {
        "label": "Giao tiếp",
        "value": "RS485 (hỗ trợ cài CT qua App)"
      }
    ],
    "variants": [
      {
        "id": "goodwe-gm330-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20230922/1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20230922/1.png"
    ]
  },
  {
    "id": "goodwe-ezlink3000",
    "sku": "EZLINK3000",
    "name": "Thiết Bị Giám Sát Inverter 1 Pha GoodWe EZLINK3000",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Thiết bị truyền thông giám sát thông minh GoodWe EZLINK3000 cho biến tần 1 pha dòng ES Series & hệ thống HEMS gia đình.",
    "description": "GoodWe EZLINK3000 là bộ kết nối & truyền thông thế hệ mới tích hợp WiFi, Bluetooth và kết nối LAN ổn định, tương thích biến tần 1 pha GoodWe ES Series. Hỗ trợ mã hóa bất đối xứng an toàn, ghi log vận hành và kết nối thông minh lên hệ thống giám sát năng lượng SEMS.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Chức năng",
        "value": "Thiết bị truyền thông & giám sát inverter ES Series"
      },
      {
        "label": "Kết nối hỗ trợ",
        "value": "WiFi / Bluetooth / Port truyền thông"
      },
      {
        "label": "Bảo vệ vỏ",
        "value": "IP65 nhỏ gọn cắm trực tiếp"
      }
    ],
    "variants": [
      {
        "id": "goodwe-ezlink3000-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240410/Ezlink3000-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20240410/Ezlink3000-1.png"
    ]
  },
  {
    "id": "goodwe-wifi-lan-kit-20",
    "sku": "WiFi/LAN-Kit-20",
    "name": "Mô-đun Giám Sát Kết Nối Kép GoodWe WiFi/LAN Kit-20",
    "brand": "GoodWe",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Mô-đun giám sát biến tần GoodWe WiFi/LAN Kit-20 hỗ trợ cả kết nối WiFi không dây lẫn dây mạng LAN Ethernet ổn định.",
    "description": "GoodWe WiFi/LAN Kit-20 là mô-đun truyền thông thế hệ 2.0 cho phép linh hoạt lựa chọn kết nối WiFi không dây hoặc cắm trực tiếp dây mạng LAN (RJ45) giúp đường truyền dữ liệu về GoodWe SEMS luôn ổn định kể cả tại khu vực sóng WiFi yếu hoặc phòng kỹ thuật kín.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "GoodWe"
      },
      {
        "label": "Chức năng",
        "value": "Mô-đun truyền thông giám sát WiFi & LAN"
      },
      {
        "label": "Giao thức",
        "value": "WiFi 2.4GHz + Ethernet RJ45 LAN"
      },
      {
        "label": "Lắp đặt",
        "value": "Plug & Play cổng USB/COM trên inverter GoodWe"
      }
    ],
    "variants": [
      {
        "id": "goodwe-wifi-lan-kit-20-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính hãng GoodWe (Tier 1)"
      }
    ],
    "image": "https://en.goodwe.com/Public/Uploads/uploadfile/images/20230901/WiFi-LAN-2.0-1.png",
    "images": [
      "https://en.goodwe.com/Public/Uploads/uploadfile/images/20230901/WiFi-LAN-2.0-1.png"
    ]
  },
  {
    "id": "solis-s6-eh1p5k-l-plus",
    "sku": "S6-EH1P5K-L-PLUS",
    "name": "Biến Tần Hybrid 1 Pha Solis 5kW Áp Thấp (S6-EH1P5K-L-PLUS — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 5kW dòng S6 L-PLUS thế hệ mới, 2 MPPT (16A/16A), PV vào tới 160%, hỗ trợ pin lưu trữ 40–60V dòng sạc/xả 112A, quá tải 200% (10s), kèm WiFi.",
    "description": "Solis S6-EH1P5K-L-PLUS là biến tần Hybrid 1 pha 5kW tối ưu cho hộ gia đình sử dụng pin lưu trữ áp thấp 48V (40–60V). Thiết bị hỗ trợ vượt tải PV 160% (khuyến nghị tới 10kWp), quá tải đầu ra dự phòng 200% trong 10 giây, thời gian chuyển mạch chuẩn UPS dưới 10ms, tương thích máy phát điện và ghép song song mở rộng công suất lên tới 6 máy. Tích hợp sẵn WiFi Stick giám sát qua SolisCloud.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P5K-L-PLUS"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "5 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2–4 Chuỗi (16A / 16A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "8 kW khả dụng (Khuyến nghị tới 10 kWp — 160%)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "90 – 435V (Max 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Li-ion / Axit-chì, Max 112A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up 200% trong 10s"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p5k-l-plus-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-1.png"
    ]
  },
  {
    "id": "solis-s6-eh1p6k-l-plus",
    "sku": "S6-EH1P6K-L-PLUS",
    "name": "Biến Tần Hybrid 1 Pha Solis 6kW Áp Thấp (S6-EH1P6K-L-PLUS — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 6kW dòng S6 L-PLUS, 2 MPPT hiệu suất cao, PV vượt tải 160%, pin 40–60V dòng 135A, quá tải 200% (10s), chuyển mạch <10ms, kèm WiFi.",
    "description": "Solis S6-EH1P6K-L-PLUS cung cấp công suất danh định 6kW 1 pha cùng khả năng vượt tải PV 160%, đáp ứng hoàn hảo nhu cầu sử dụng điện gia đình cỡ trung. Hỗ trợ dòng sạc/xả pin 48V lên đến 135A, thời gian chuyển mạch <10ms không gián đoạn thiết bị nhạy cảm, ghép song song tới 6 máy và trang bị sẵn bộ phát WiFi kết nối SolisCloud.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P6K-L-PLUS"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT (Hỗ trợ tấm pin công suất lớn 16–21A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "9.6 kW khả dụng (Khuyến nghị tới 12 kWp)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "90 – 435V (Max 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Li-ion / Axit-chì, Max 135A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up 200% trong 10s"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p6k-l-plus-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-2.png"
    ]
  },
  {
    "id": "solis-s6-eh1p8k-l-plus",
    "sku": "S6-EH1P8K-L-PLUS",
    "name": "Biến Tần Hybrid 1 Pha Solis 8kW Áp Thấp (S6-EH1P8K-L-PLUS — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 8kW dòng S6 L-PLUS dòng cao 21A/MPPT, PV vượt tải 160%, pin 40–60V dòng sạc/xả tới 190A, chuyển mạch <10ms, kèm WiFi.",
    "description": "Solis S6-EH1P8K-L-PLUS sở hữu công suất 8kW 1 pha với 2 MPPT hỗ trợ dòng DC đầu vào tới 21A tương thích các tấm pin 550W–700W+ thế hệ mới. Dòng sạc/xả pin áp thấp 40–60V đạt tới 190A giúp nạp đầy nhanh vào giờ nắng đỉnh và cấp tải mạnh mẽ khi mất lưới, hỗ trợ ghép song song tối đa 6 máy.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-3.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P8K-L-PLUS"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 4 Chuỗi (21A / 21A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "12.8 kW khả dụng (Khuyến nghị tới 16 kWp)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "90 – 435V (Max 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Li-ion / Axit-chì, Max 190A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up 200% trong 10s"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p8k-l-plus-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-3.png"
    ]
  },
  {
    "id": "solis-s6-eh1p10k-l-plus",
    "sku": "S6-EH1P10K-L-PLUS",
    "name": "Biến Tần Hybrid 1 Pha Solis 10kW Áp Thấp (S6-EH1P10K-L-PLUS — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 10kW dòng S6 L-PLUS mạnh mẽ nhất phân khúc, 2 MPPT 4 chuỗi (21A/21A), PV khuyến nghị 20kW, pin 40–60V dòng 210A, kèm WiFi.",
    "description": "Solis S6-EH1P10K-L-PLUS là biến tần Hybrid 1 pha 10kW hiệu năng cao hỗ trợ 2 MPPT / 4 chuỗi PV dòng 21A mỗi chuỗi, tổng PV khả dụng 16kW (khuyến nghị 20kWp). Dòng sạc/xả pin lưu trữ 40–60V đạt tới 210A, tích hợp quản lý năng lượng AI TOU, chuyển mạch <10ms và khả năng ghép song song tối đa 6 bộ cho cả hệ thống 1 pha hoặc 3 pha.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-4.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P10K-L-PLUS"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 4 Chuỗi (21A / 21A, Ngắn mạch 48A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "16 kW khả dụng (Khuyến nghị tới 20 kWp)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "90 – 435V (Max 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Li-ion / Axit-chì, Max 210A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up 200% trong 10s"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p10k-l-plus-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-4.png"
    ]
  },
  {
    "id": "solis-s6-eh1p12k03-nv-yd-l",
    "sku": "S6-EH1P12K03-NV-YD-L",
    "name": "Biến Tần Hybrid 1 Pha Solis 12kW Áp Thấp (S6-EH1P12K03-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha công suất lớn 12kW thế hệ NV-YD-L, 3 MPPT / 6 chuỗi, vượt tải PV gấp 2 lần (24kW), pin 40–60V dòng 250A, IP66, kèm WiFi.",
    "description": "Solis S6-EH1P12K03-NV-YD-L thuộc thế hệ Hybrid 1 pha công suất cao tích hợp 3 MPPT / 6 chuỗi PV (tới 40A/MPPT) cho phép lắp đặt dàn pin mặt trời gấp đôi công suất AC (24kWp). Trang bị dòng sạc/xả pin 48V đạt tới 250A, chuyển mạch UPS siêu tốc (<4–10ms), chịu tải khởi động động cơ bơm/điều hòa 200% và ghép song song tới 6 máy.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-5.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P12K03-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Công Suất Lớn Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 6 Chuỗi (40A mỗi MPPT / 20–21A mỗi chuỗi)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (Tới 24 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 250A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p12k03-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-5.png"
    ]
  },
  {
    "id": "solis-s6-eh1p14k03-nv-yd-l",
    "sku": "S6-EH1P14K03-NV-YD-L",
    "name": "Biến Tần Hybrid 1 Pha Solis 14kW Áp Thấp (S6-EH1P14K03-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 14kW thế hệ NV-YD-L, 3 MPPT / 6 chuỗi PV công suất lớn, PV Oversizing 2× (28kWp), pin 40–60V dòng 290A, IP66, kèm WiFi.",
    "description": "Solis S6-EH1P14K03-NV-YD-L mang lại công suất Hybrid 1 pha 14kW vượt trội với 3 MPPT độc lập (6 chuỗi PV đầu vào), cho phép cấu hình giàn pin mặt trời tới 28kWp. Dòng sạc/xả pin 48V lên đến 290A kết hợp cổng kết nối máy phát điện thông minh và chế độ chuyển mạch dự phòng <10ms, vận hành bền bỉ ngoài trời chuẩn IP66.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P14K03-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Công Suất Lớn Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "14 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 6 Chuỗi (40A mỗi MPPT)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (Tới 28 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 290A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p14k03-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e.png"
    ]
  },
  {
    "id": "solis-s6-eh1p16k03-nv-yd-l",
    "sku": "S6-EH1P16K03-NV-YD-L",
    "name": "Biến Tần Hybrid 1 Pha Solis 16kW Áp Thấp (S6-EH1P16K03-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 16kW thế hệ NV-YD-L, 3 MPPT / 6 chuỗi, hỗ trợ PV gấp đôi 32kWp, pin 40–60V dòng sạc/xả 290A, ghép song song 6 máy, kèm WiFi.",
    "description": "Solis S6-EH1P16K03-NV-YD-L đáp ứng phụ tải 1 pha lên đến 16kW mà không cần nâng cấp lưới 3 pha. Với 3 MPPT (6 ngõ vào chuỗi PV) hỗ trợ PV Oversizing gấp 2 lần (32kWp), dòng sạc/xả pin 48V 290A và khả năng hòa lưới bám tải / chạy độc lập linh hoạt, thiết bị là lựa chọn hàng đầu cho các công trình 1 pha tải nặng.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-6.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P16K03-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Công Suất Lớn Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "16 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 6 Chuỗi (40A mỗi MPPT)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (Tới 32 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 290A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p16k03-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/1752160774732_d66a7603-8eca-43c7-9bff-c793c1dc258e-6.png"
    ]
  },
  {
    "id": "solis-s6-eh1p18k03-nv-yd-l",
    "sku": "S6-EH1P18K03-NV-YD-L",
    "name": "Biến Tần Hybrid 1 Pha Solis 18kW Áp Thấp (S6-EH1P18K03-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha công suất khủng 18kW dòng NV-YD-L, 3 MPPT / 6 chuỗi, PV Oversizing tới 36kWp, pin 40–60V dòng sạc/xả 320A, IP66, kèm WiFi.",
    "description": "Solis S6-EH1P18K03-NV-YD-L là dòng Hybrid 1 pha đầu bảng công suất 18kW giúp giải quyết triệt để bài toán phụ tải lớn trên lưới 1 pha. Thiết bị sở hữu 3 MPPT (6 chuỗi) tiếp nhận giàn PV lên tới 36kWp, dòng sạc/xả pin áp thấp 40–60V đạt đỉnh 320A, thời gian chuyển mạch cấp UPS và hỗ trợ ghép song song tối đa 6 bộ.",
    "image": "https://vietnamsolar.vn/wp-content/uploads/2025/12/s6-eh1p18k03-nv-yd-l-inverter-hybrid-solis-18kw-1-pha-mat-truoc.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH1P18K03-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Công Suất Lớn Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "18 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 6 Chuỗi (40A mỗi MPPT)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (Tới 36 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 320A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh1p18k03-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2025/12/s6-eh1p18k03-nv-yd-l-inverter-hybrid-solis-18kw-1-pha-mat-truoc.png"
    ]
  },
  {
    "id": "solis-s6-eh3p8k02-nv-yd-l",
    "sku": "S6-EH3P8K02-NV-YD-L",
    "name": "Biến Tần Hybrid 3 Pha Solis 8kW Áp Thấp (S6-EH3P8K02-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 8kW dùng pin áp thấp 40–60V, xuất lệch pha 100%, quá tải 200%, 2 MPPT hỗ trợ PV 160%, chuyển mạch <10ms, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P8K02-NV-YD-L kết hợp ưu điểm lưới điện 3 pha 380/400V cùng khả năng sử dụng pin lưu trữ áp thấp 48V (40–60V) phổ thông, giúp tiết kiệm đáng kể chi phí đầu tư pin. Thiết bị hỗ trợ xuất công suất lệch pha 100% ở cả chế độ hòa lưới và dự phòng, chuyển mạch <10ms và ghép song song tới 6 máy.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/Bien-Tan-Inverter-Hybrid-Solis-8KW-3-Pha-S6-EH3P8K02-NV-YD-L.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P8K02-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V Low Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (3 Pha 380/400V — Hỗ trợ lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2–4 Chuỗi (Dải 200–850V, Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "12.8 kW khả dụng (Khuyến nghị tới 16 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng pin độc lập, CAN/RS485)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p8k02-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/Bien-Tan-Inverter-Hybrid-Solis-8KW-3-Pha-S6-EH3P8K02-NV-YD-L.png"
    ]
  },
  {
    "id": "solis-s6-eh3p10k02-nv-yd-l",
    "sku": "S6-EH3P10K02-NV-YD-L",
    "name": "Biến Tần Hybrid 3 Pha Solis 10kW Áp Thấp (S6-EH3P10K02-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 10kW pin áp thấp 40–60V, 2 MPPT, lệch pha 100%, PV vượt tải 160%, 2 cổng pin lưu trữ, IP66, ghép song song 6 máy, kèm WiFi.",
    "description": "Solis S6-EH3P10K02-NV-YD-L là dòng biến tần Hybrid 3 pha 10kW chạy pin lưu trữ áp thấp 48V (40–60V) thế hệ NV-YD-L. Trang bị 2 cổng kết nối pin độc lập, khả năng xuất lệch pha 100% cho từng pha 1 chiều tải gia đình, quá tải dự phòng lên tới 200% và kết nối thông minh với máy phát điện qua SolisCloud.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/Bien-Tan-Inverter-Hybrid-Solis-10KW-3-Pha-S6-EH3P10K02-NV-YD-L.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P10K02-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V Low Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (3 Pha 380/400V — Hỗ trợ lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT (Dải 200–850V, Max DC 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "16 kW khả dụng (Khuyến nghị tới 20 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng kết nối pin, CAN/RS485)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p10k02-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/Bien-Tan-Inverter-Hybrid-Solis-10KW-3-Pha-S6-EH3P10K02-NV-YD-L.png"
    ]
  },
  {
    "id": "solis-s6-eh3p12k02-nv-yd-l",
    "sku": "S6-EH3P12K02-NV-YD-L",
    "name": "Biến Tần Hybrid 3 Pha Solis 12kW Áp Thấp (S6-EH3P12K02-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 12kW áp thấp 40–60V, 2 MPPT / 4 chuỗi (40A/40A), pin sạc/xả 250A (2 cổng), lệch pha 100%, chuyển mạch <10ms, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P12K02-NV-YD-L sở hữu 2 MPPT / 4 chuỗi dòng lớn 40A/40A cùng công suất PV khả dụng 19.2kW (khuyến nghị tới 24kWp). Tích hợp 2 cổng pin áp thấp 40–60V tổng dòng sạc/xả tới 250A, hỗ trợ xuất lệch pha 100%, vận hành song song tối đa 6 máy và chuẩn bảo vệ IP66.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/Bien-Tan-Inverter-Hybrid-Solis-12KW-3-Pha-S6-EH3P12K02-NV-YD-L.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P12K02-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V Low Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (3 Pha 380/400V — Hỗ trợ lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 4 Chuỗi (40A / 40A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "19.2 kW khả dụng (Khuyến nghị tới 24 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng pin, dòng sạc/xả tối đa 250A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p12k02-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/Bien-Tan-Inverter-Hybrid-Solis-12KW-3-Pha-S6-EH3P12K02-NV-YD-L.png"
    ]
  },
  {
    "id": "solis-s6-eh3p15k02-nv-yd-l",
    "sku": "S6-EH3P15K02-NV-YD-L",
    "name": "Biến Tần Hybrid 3 Pha Solis 15kW Áp Thấp (S6-EH3P15K02-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 15kW áp thấp 40–60V, 2 MPPT / 4 chuỗi (40A/40A), PV 24kW–30kWp, 2 cổng pin 48V dòng lớn, lệch pha 100%, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P15K02-NV-YD-L mang đến sức mạnh Hybrid 3 pha 15kW tương thích hoàn toàn với các khối pin áp thấp 48V (40–60V) phổ biến trên thị trường. Hỗ trợ 2 MPPT / 4 chuỗi PV 40A/40A (tổng PV khả dụng 24kW, khuyến nghị tới 30kWp), cấp tải lệch pha 100%, chuyển mạch dự phòng <10ms và mở rộng song song lên tới 90kW.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/2024-05-28-150720_1716880040108-1-768x853-1-1.webp",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P15K02-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V Low Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "15 kW (3 Pha 380/400V — Hỗ trợ lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 4 Chuỗi (40A / 40A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "24 kW khả dụng (Khuyến nghị tới 30 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng pin độc lập, CAN/RS485)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p15k02-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/2024-05-28-150720_1716880040108-1-768x853-1-1.webp"
    ]
  },
  {
    "id": "solis-s6-eh3p18k02-nv-yd-l",
    "sku": "S6-EH3P18K02-NV-YD-L",
    "name": "Biến Tần Hybrid 3 Pha Solis 18kW Áp Thấp (S6-EH3P18K02-NV-YD-L — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp mạnh nhất 18kW, 2 MPPT / 4 chuỗi (40A/40A), PV max 28.8–36kWp, pin 40–60V dòng sạc/xả 320A (2 cổng), IP66, kèm WiFi.",
    "description": "Solis S6-EH3P18K02-NV-YD-L đạt công suất AC 18kW 3 pha trên nền tảng pin lưu trữ áp thấp 40–60V với dòng sạc/xả kỷ lục tới 320A qua 2 cổng pin. Hỗ trợ PV lắp đặt lên tới 36kWp (28.8kW khả dụng), xuất công suất lệch pha 100%, quá tải 200% và ghép song song tối đa 6 bộ tạo thành hệ microgrid lên tới 108kW.",
    "image": "https://vietnamsolar.vn/wp-content/uploads/2025/12/s6-eh3p18k02-nv-yd-l-inverter-hybrid-solis-18kw-3-pha-mat-truoc.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P18K02-NV-YD-L"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V Low Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "18 kW (3 Pha 380/400V — Hỗ trợ lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 4 Chuỗi (40A / 40A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "28.8 kW khả dụng (Khuyến nghị tới 36 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng pin, dòng sạc/xả tối đa 320A)"
      },
      {
        "label": "Chuyển mạch UPS / Quá tải",
        "value": "< 10ms / Quá tải Back-up tới 200%"
      },
      {
        "label": "Mở rộng song song & Bảo vệ",
        "value": "Ghép song song tối đa 6 máy — Chuẩn IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p18k02-nv-yd-l-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2025/12/s6-eh3p18k02-nv-yd-l-inverter-hybrid-solis-18kw-3-pha-mat-truoc.png"
    ]
  },
  {
    "id": "solis-s6-eh3p10k2-h",
    "sku": "S6-EH3P10K2-H",
    "name": "Biến Tần Hybrid 3 Pha Solis 10kW Áp Cao (S6-EH3P10K2-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 10kW áp cao (120–600V), 2 MPPT (16A/16A), PV tối đa 20kWp, pin sạc/xả 50A hiệu suất cao, chuyển mạch <10ms, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P10K2-H là dòng biến tần Hybrid 3 pha điện áp cao (120–600V) nhỏ gọn cho biệt thự và văn phòng. Kiến trúc pin áp cao giúp giảm suy hao dây dẫn, tối ưu hiệu suất nạp/xả tới 50A (10kW), hỗ trợ PV đầu vào tới 20kWp, chuyển mạch cấp UPS <10ms và giám sát thông minh qua WiFi Stick kèm theo.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h-2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P10K2-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Cao (High Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2 Chuỗi (16A / 16A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Khuyến nghị tối đa 20 kWp (Dải 200–850V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "120 – 600V HV Li-ion (Dòng sạc/xả 50A / 10kW)"
      },
      {
        "label": "Chuyển mạch UPS & Bảo vệ",
        "value": "< 10ms — Chuẩn chống nước IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p10k2-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h-2.png"
    ]
  },
  {
    "id": "solis-s6-eh3p12k2-h",
    "sku": "S6-EH3P12K2-H",
    "name": "Biến Tần Hybrid 3 Pha Solis 12kW Áp Cao (S6-EH3P12K2-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 12kW áp cao (120–800V), 4 MPPT dòng cao 4×20A, PV max 24kWp, pin HV 50A (12kW), chuyển mạch <10ms, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P12K2-H trang bị 4 MPPT độc lập dòng 20A/MPPT cho khả năng đón nắng linh hoạt trên mọi góc mái và tương thích tấm pin công suất lớn. Dải điện áp pin HV rộng 120–800V (dòng sạc/xả 50A), công suất PV khuyến nghị tới 24kWp, hỗ trợ ghép song song mở rộng và đi kèm WiFi Stick.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h-2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P12K2-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Cao (High Voltage)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 4 Chuỗi (4 × 20A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "19.2 kW khả dụng (Khuyến nghị tới 24 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "120 – 800V HV Li-ion (Dòng sạc/xả 50A / 12kW)"
      },
      {
        "label": "Chuyển mạch UPS & Bảo vệ",
        "value": "< 10ms — Chuẩn chống nước IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p12k2-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h-2.png"
    ]
  },
  {
    "id": "solis-s6-eh3p15k-h",
    "sku": "S6-EH3P15K-H",
    "name": "Biến Tần Hybrid 3 Pha Solis 15kW Áp Cao (S6-EH3P15K-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 15kW áp cao (120–800V), 4 MPPT × 20A, tích hợp AI TOU/VPP/EMS, PV vượt tải 160% (24kWp), chuyển mạch <10ms, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P15K-H tích hợp quản lý năng lượng AI tối ưu biểu giá theo giờ (TOU) & EMS thông minh. Thiết bị có 4 MPPT × 20A (PV khả dụng 24kW, khuyến nghị tới 30kWp), dải pin áp cao 120–800V dòng 50A, hỗ trợ lệch pha và chuyển mạch <10ms cực kỳ ổn định.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P15K-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Cao (High Voltage — AI EMS)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "15 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 4 Chuỗi (4 × 20A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "24 kW khả dụng (Vượt tải PV 160%–200%)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "120 – 800V HV Li-ion (Dòng sạc/xả 50A / 15kW)"
      },
      {
        "label": "Tính năng AI & Bảo vệ",
        "value": "AI TOU/VPP, Chuyển mạch <10ms, IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p15k-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h-1.png"
    ]
  },
  {
    "id": "solis-s6-eh3p20k-h",
    "sku": "S6-EH3P20K-H",
    "name": "Biến Tần Hybrid 3 Pha Solis 20kW Áp Cao (S6-EH3P20K-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 20kW áp cao (120–800V), 4 MPPT × 20A, PV max 32–40kWp, AI TOU/VPP, pin HV 50A (20kW), chuyển mạch <10ms, IP66, kèm WiFi.",
    "description": "Solis S6-EH3P20K-H nâng tầm công suất Hybrid 3 pha lên 20kW với 4 MPPT × 20A tiếp nhận giàn pin mặt trời tới 40kWp (32kW khả dụng). Trang bị nền tảng AI tối ưu hóa phụ tải & giờ cao điểm (TOU/EMS), hỗ trợ pin HV 120–800V (20kW), xuất lệch pha linh hoạt và chuẩn IP66 ngoài trời.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P20K-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Cao (High Voltage — AI EMS)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "20 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 4 Chuỗi (4 × 20A — Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "32 kW khả dụng (Khuyến nghị tới 40 kWp)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "120 – 800V HV Li-ion (Dòng sạc/xả 50A / 20kW)"
      },
      {
        "label": "Tính năng AI & Bảo vệ",
        "value": "AI TOU/VPP, Chuyển mạch <10ms, IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p20k-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-12-20k-h.png"
    ]
  },
  {
    "id": "solis-s6-eh3p30k-h",
    "sku": "S6-EH3P30K-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 30kW Áp Cao (S6-EH3P30K-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I 3 pha 30kW áp cao, 3 MPPT / 6 chuỗi (40A/MPPT), PV 2× (60kWp), 2 cổng pin HV tổng 140A (70A+70A), màn hình LCD 7 inch, kèm WiFi.",
    "description": "Solis S6-EH3P30K-H là biến tần Hybrid công nghiệp (C&I) 30kW được trang bị 2 cổng kết nối pin HV độc lập (150–800V) tổng dòng sạc/xả lên tới 140A (70A+70A, công suất pin 33kW). Hỗ trợ 3 MPPT / 6 chuỗi PV cho phép vượt tải DC gấp đôi (60kWp), chịu quá tải Back-up 160% trong 2s, màn hình LCD 7 inch trực quan và ghép song song tới 6–10 máy.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-30-50k-h-2.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P30K-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I 3 Pha Áp Cao (150–800V HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "30 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 6 Chuỗi (40A/MPPT — 20A/chuỗi, Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "60 kW (Hỗ trợ 2× PV Oversizing)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng pin độc lập 150–800V, tổng 140A (70A+70A / 33kW)"
      },
      {
        "label": "Quá tải & Chuyển mạch",
        "value": "Quá tải Back-up 160% (2s), Chuyển mạch <10ms"
      },
      {
        "label": "Hiển thị & Mở rộng",
        "value": "Màn hình LCD 7 inch, song song 6–10 máy, IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p30k-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-30-50k-h-2.jpg"
    ]
  },
  {
    "id": "solis-s6-eh3p40k-h",
    "sku": "S6-EH3P40K-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 40kW Áp Cao (S6-EH3P40K-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I 3 pha 40kW áp cao, 4 MPPT / 8 chuỗi (40A/MPPT), PV 2× (80kWp), 2 cổng pin HV tổng 140A, LCD 7 inch, song song 6–10 máy, kèm WiFi.",
    "description": "Solis S6-EH3P40K-H cung cấp giải pháp lưu trữ thương mại-công nghiệp 40kW với 4 MPPT / 8 chuỗi PV dòng 20A/chuỗi (40A/MPPT) cho phép lắp tới 80kWp pin mặt trời. Thiết bị tích hợp 2 cổng pin áp cao 150–800V tổng dòng sạc/xả 140A (70A+70A), màn hình LCD 7 inch trực quan, cắt đỉnh phụ tải thông minh và ghép song song mở rộng quy mô lớn.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-30-50k-h-1.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P40K-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I 3 Pha Áp Cao (150–800V HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "40 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 8 Chuỗi (40A/MPPT — 20A/chuỗi, Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "80 kW (Hỗ trợ 2× PV Oversizing)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng pin độc lập 150–800V, tổng 140A (70A+70A)"
      },
      {
        "label": "Quá tải & Chuyển mạch",
        "value": "Quá tải Back-up 160% (2s), Chuyển mạch <10ms"
      },
      {
        "label": "Hiển thị & Mở rộng",
        "value": "Màn hình LCD 7 inch, song song 6–10 máy, IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p40k-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-30-50k-h-1.jpg"
    ]
  },
  {
    "id": "solis-s6-eh3p50k-h",
    "sku": "S6-EH3P50K-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 50kW Áp Cao (S6-EH3P50K-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I 3 pha 50kW áp cao, 4 MPPT / 8 chuỗi (40A/MPPT), PV max 96–100kWp, 2 cổng pin HV tổng 140A (55kW), LCD 7 inch, kèm WiFi.",
    "description": "Solis S6-EH3P50K-H là dòng Hybrid 3 pha 50kW tiêu chuẩn vàng cho hệ thống điện mặt trời C&I có lưu trữ. Sở hữu 4 MPPT / 8 chuỗi (PV khả dụng 96kW / khuyến nghị 100kWp), 2 cổng pin áp cao 150–800V sạc/xả tới 140A (55kW), khả năng quá tải Back-up 160% (2s) và vận hành song song đa máy lên tới 500kW.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-30-50k-h.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P50K-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I 3 Pha Áp Cao (150–800V HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "50 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 8 Chuỗi (40A/MPPT — 20A/chuỗi, Max 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "96 kW khả dụng (Khuyến nghị tới 100 kWp)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng pin độc lập 150–800V, tổng 140A (70A+70A / 55kW)"
      },
      {
        "label": "Quá tải & Chuyển mạch",
        "value": "Quá tải Back-up 160% (2s), Chuyển mạch <10ms"
      },
      {
        "label": "Hiển thị & Mở rộng",
        "value": "Màn hình LCD 7 inch, song song 6–10 máy, IP66, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p50k-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-30-50k-h.jpg"
    ]
  },
  {
    "id": "solis-s6-eh3p60k-h",
    "sku": "S6-EH3P60K-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 60kW Áp Cao (S6-EH3P60K-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I 3 pha 60kW áp cao thế hệ nâng cấp, 4 MPPT / 8 chuỗi (21A/chuỗi), PV max 100–120kWp, 2 cổng pin HV 160A, bù cos phi động, kèm WiFi.",
    "description": "Solis S6-EH3P60K-H nâng công suất AC lên 60kW với khả năng hỗ trợ dòng 21A mỗi chuỗi trên 4 MPPT / 8 chuỗi (tổng PV tới 100–120kWp). Trang bị 2 cổng pin áp cao 150–800V tổng dòng sạc/xả tới 160A, tích hợp tính năng bù công suất phản kháng động giúp tối ưu hệ số công suất nhà máy và ghép song song mở rộng linh hoạt.",
    "image": "https://vietnamsolar.vn/wp-content/uploads/2026/05/s6-eh3p60k-h-21a%E2%80%93inverter-hybrid-solis-60kw-3-pha-ap-cao-mat-truoc.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P60K-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I 3 Pha Áp Cao (150–800V HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "60 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 8 Chuỗi (21A/chuỗi — Max DC 1000V)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "100 – 120 kWp (Hỗ trợ tấm pin công suất lớn)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng pin độc lập 150–800V, tổng dòng sạc/xả 160A"
      },
      {
        "label": "Tính năng lưới & Chuyển mạch",
        "value": "Bù công suất phản kháng động, Quá tải 160% (2s), <10ms"
      },
      {
        "label": "Bảo vệ & Kết nối",
        "value": "Chuẩn IP66, màn hình LCD lớn, song song đa máy, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p60k-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://vietnamsolar.vn/wp-content/uploads/2026/05/s6-eh3p60k-h-21a%E2%80%93inverter-hybrid-solis-60kw-3-pha-ap-cao-mat-truoc.png"
    ]
  },
  {
    "id": "solis-s6-eh3p80k10-nv-yd-h",
    "sku": "S6-EH3P80K10-NV-YD-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 80kW 10 MPPT (S6-EH3P80K10-NV-YD-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I công suất lớn 80kW với 10 MPPT / 20 chuỗi (21–42A), PV Oversizing 2×, 2 cổng pin HV 100A+100A (200A) tương thích cell 100–314Ah, AI TOU/VPP, kèm WiFi.",
    "description": "Solis S6-EH3P80K10-NV-YD-H là siêu phẩm Hybrid công nghiệp 80kW trang bị tới 10 MPPT độc lập (20 chuỗi PV đầu vào 21A–42A) hỗ trợ lắp đặt PV vượt tải gấp 2 lần (160kWp). Thiết kế 2 cổng pin HV độc lập 100A+100A (tổng 200A) tương thích đa dạng tủ pin cell 100Ah–314Ah, quá tải ngắn hạn 200% trong 200ms và tích hợp quản lý AI TOU/VPP.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-75-125k10-nv-yd-h-2.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P80K10-NV-YD-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I Công Suất Lớn 10 MPPT (HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "80 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "10 MPPT / 20 Chuỗi (21A/chuỗi — 42A/MPPT)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (Lên tới 160 kWp)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng HV độc lập 100A + 100A (Tổng 200A, cell 100–314Ah)"
      },
      {
        "label": "Quá tải & Quản lý AI",
        "value": "Quá tải 200% (200ms), AI TOU / VPP / Peak Shaving"
      },
      {
        "label": "Bảo vệ & Kết nối",
        "value": "Chuẩn công nghiệp IP66, song song đa máy, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p80k10-nv-yd-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-75-125k10-nv-yd-h-2.jpg"
    ]
  },
  {
    "id": "solis-s6-eh3p99-9k10-nv-yd-h",
    "sku": "S6-EH3P99.9K10-NV-YD-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 99.9kW 10 MPPT (S6-EH3P99.9K10-NV-YD-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I 99.9kW chuẩn ngưỡng dưới 100kW, 10 MPPT / 20 chuỗi (21–42A), PV 2× (~200kWp), 2 cổng pin HV 100A+100A (200A), AI TOU/VPP, kèm WiFi.",
    "description": "Solis S6-EH3P99.9K10-NV-YD-H đạt công suất 99.9kW tối ưu cho phân khúc dự án dưới 100kW AC, trang bị 10 MPPT / 20 chuỗi (21A–42A) hỗ trợ lắp đặt PV gấp đôi (~200kWp). Sở hữu 2 cổng pin HV độc lập 100A+100A (200A) tương thích mọi tủ pin 100–314Ah, quá tải 200% (200ms) và nền tảng AI TOU/VPP.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-75-125k10-nv-yd-h-1.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P99.9K10-NV-YD-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I Công Suất Lớn 10 MPPT (HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "99.9 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "10 MPPT / 20 Chuỗi (21A/chuỗi — 42A/MPPT)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (~200 kWp)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng HV độc lập 100A + 100A (Tổng 200A, cell 100–314Ah)"
      },
      {
        "label": "Quá tải & Quản lý AI",
        "value": "Quá tải 200% (200ms), AI TOU / VPP / EMS"
      },
      {
        "label": "Bảo vệ & Kết nối",
        "value": "Chuẩn công nghiệp IP66, song song đa máy, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p99-9k10-nv-yd-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-75-125k10-nv-yd-h-1.jpg"
    ]
  },
  {
    "id": "solis-s6-eh3p125k10-nv-yd-h",
    "sku": "S6-EH3P125K10-NV-YD-H",
    "name": "Biến Tần Hybrid 3 Pha Solis C&I 125kW 10 MPPT (S6-EH3P125K10-NV-YD-H — Kèm WiFi)",
    "brand": "Solis",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid C&I công suất đỉnh 125kW, 10 MPPT / 20 chuỗi (21–42A), PV 2× (250kWp), 2 cổng pin HV độc lập 100A+100A (200A) cho cell 100–314Ah, AI TOU/VPP, kèm WiFi.",
    "description": "Solis S6-EH3P125K10-NV-YD-H là biến tần Hybrid công nghiệp công suất lớn nhất dòng S6 đạt 125kW AC 3 pha, tích hợp 10 MPPT / 20 chuỗi (21A/chuỗi, 42A/MPPT) cho phép lắp đặt dàn PV lên tới 250kWp. Hệ thống hỗ trợ 2 cổng pin HV độc lập 100A+100A (200A) tương thích cell dung lượng lớn 100–314Ah, chịu quá tải 200% trong 200ms và tối ưu hóa vận hành AI TOU/VPP.",
    "image": "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-75-125k10-nv-yd-h.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "S6-EH3P125K10-NV-YD-H"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid C&I Công Suất Lớn 10 MPPT (HV)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "125 kW (3 Pha 380/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "10 MPPT / 20 Chuỗi (21A/chuỗi — 42A/MPPT)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "Hỗ trợ 2× PV Oversizing (Lên tới 250 kWp)"
      },
      {
        "label": "Cổng Pin lưu trữ HV",
        "value": "2 cổng HV độc lập 100A + 100A (Tổng 200A, cell 100–314Ah)"
      },
      {
        "label": "Quá tải & Quản lý AI",
        "value": "Quá tải 200% (200ms), AI TOU / VPP / Peak Shaving"
      },
      {
        "label": "Bảo vệ & Kết nối",
        "value": "Chuẩn công nghiệp IP66, song song đa máy, kèm WiFi"
      }
    ],
    "variants": [
      {
        "id": "solis-s6-eh3p125k10-nv-yd-h-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Solis (Tier 1)"
      }
    ],
    "images": [
      "https://nbenergy.com.vn/wp-content/uploads/2026/11/solis-s6-eh3p-75-125k10-nv-yd-h.jpg"
    ]
  },
  {
    "id": "solis-evercore-125kw-261kwh",
    "sku": "EVERCORE (125kw)",
    "name": "Tủ Lưu Trữ Năng Lượng All-in-One SolisStorage EverCore 125kW / 261kWh (Hybrid C&I Áp Cao)",
    "brand": "Solis",
    "category": "energy-storage",
    "categoryLabel": "Pin Lưu Trữ ESS",
    "shortDesc": "Hệ thống lưu trữ C&I All-in-One SolisStorage EverCore tích hợp sẵn Hybrid Inverter 3 pha 125kW & tủ pin LFP 261kWh (cell 314Ah), bảo vệ an toàn 15 lớp, PV 2×, AI TOU/VPP.",
    "description": "SolisStorage EverCore 125kW/261kWh là trạm lưu trữ năng lượng thương mại-công nghiệp (C&I BESS) thiết kế hợp nhất All-in-One kết hợp hoàn chỉnh biến tần Hybrid 3 pha Solis 125kW (2× PV Oversizing, 21A/chuỗi) và hệ pin LFP 261kWh sử dụng cell 314Ah mật độ cao. Trang bị hệ thống làm mát khí cưỡng bức tối ưu, cơ chế bảo vệ an toàn 15 lớp (dập cháy tự động, chống nhiệt lan), chuyển mạch <10ms và điều phối AI TOU/VPP qua SolisCloud.",
    "image": "https://storage-official-website.oss-eu-central-1.aliyuncs.com/solisstorage/products/EverCore-(100-261)kWh-(50-125)kW-NV/home-pc_20260209135309.jpg",
    "warranty": "Bảo hành chính hãng 10 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Solis / SolisStorage (Ginlong Technologies — Tier 1)"
      },
      {
        "label": "Model",
        "value": "EVERCORE (125kW / 261kWh)"
      },
      {
        "label": "Kiến trúc hệ thống",
        "value": "All-in-One Hybrid C&I (Tích hợp Inverter 125kW + Pin 261kWh HV)"
      },
      {
        "label": "Công suất Hybrid Inverter",
        "value": "125 kW 3 Pha (PV Oversizing 2×, dòng 21A/chuỗi)"
      },
      {
        "label": "Dung lượng Pin lưu trữ",
        "value": "261 kWh — Cell LFP 314Ah mật độ cao (Áp cao)"
      },
      {
        "label": "Hệ thống làm mát",
        "value": "Làm mát khí thông minh (Intelligent Air Cooling)"
      },
      {
        "label": "Bảo vệ an toàn",
        "value": "15 lớp bảo vệ toàn diện (Cell-to-System + PCCC tự động)"
      },
      {
        "label": "Chuyển mạch & AI",
        "value": "Chuyển mạch dự phòng < 10ms, SolisCloud AI TOU / VPP / Peak Shaving"
      }
    ],
    "variants": [
      {
        "id": "solis-evercore-125kw-261kwh-std",
        "label": "Hệ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng SolisStorage (Tier 1)"
      }
    ],
    "images": [
      "https://storage-official-website.oss-eu-central-1.aliyuncs.com/solisstorage/products/EverCore-(100-261)kWh-(50-125)kW-NV/home-pc_20260209135309.jpg"
    ]
  },
  {
    "id": "deye-sun-3k-sg04lp1-eu-sm1",
    "sku": "SUN-3K-SG04LP1-EU-SM1",
    "name": "Biến Tần Hybrid 1 Pha Deye 3kW Áp Thấp (SUN-3K-SG04LP1-EU-SM1)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 3kW dòng SG04LP1 gọn nhẹ, 1 MPPT (18A), pin lưu trữ 40–60V dòng sạc/xả 70A, màn hình cảm ứng màu, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-3K-SG04LP1-EU-SM1 là dòng biến tần Hybrid 1 pha 3kW áp thấp 48V (40–60V) lý tưởng cho hộ gia đình nhỏ và tải thiết yếu. Hỗ trợ 1 MPPT 18A, dòng sạc/xả pin 70A, màn hình LCD cảm ứng màu trực quan, chuẩn IP65 chống nước bụi, tích hợp cổng máy phát điện, cài đặt 6 khung giờ sạc/xả và ghép song song tới 16 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-3K-SG04LP1-EU-SM1"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "3 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "1 MPPT / 1 Chuỗi (Dòng tối đa 18A, Isc 27A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "150 – 425V (Max PV 500V, Khởi động 125V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 70A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-3k-sg04lp1-eu-sm1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM24.png"
    ]
  },
  {
    "id": "deye-sun-5k-sg04lp1-eu-sm2",
    "sku": "SUN-5K-SG04LP1-EU-SM2",
    "name": "Biến Tần Hybrid 1 Pha Deye 5kW Áp Thấp (SUN-5K-SG04LP1-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 5kW dòng SG04LP1 quốc dân, 2 MPPT (18A+18A), pin lưu trữ 40–60V dòng sạc/xả 120A, LCD cảm ứng, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-5K-SG04LP1-EU-SM2 là model Hybrid 1 pha 5kW bán chạy hàng đầu nhờ độ bền cao và khả năng tương thích pin 48V rộng rãi. Trang bị 2 MPPT độc lập (18A+18A), dòng sạc/xả pin đạt 120A, hỗ trợ AC Coupling, cổng Generator/Smart Load thông minh, ghép song song 16 máy và màn hình cảm ứng màu trực quan.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-5K-SG04LP1-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "5 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (18A + 18A, Isc 27A+27A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "150 – 425V (Max PV 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 120A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-5k-sg04lp1-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM24.png"
    ]
  },
  {
    "id": "deye-sun-5k-sg05lp1-eu-sm2-p",
    "sku": "SUN-5K-SG05LP1-EU-SM2-P",
    "name": "Biến Tần Hybrid 1 Pha Deye 5kW Thế Hệ Mới (SUN-5K-SG05LP1-EU-SM2-P)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 5kW dòng SG05LP1 thế hệ nâng cấp, 2 MPPT (18A+18A), pin 40–60V dòng 120A, tối ưu tản nhiệt & chống ồn, IP65, kèm WiFi.",
    "description": "Deye SUN-5K-SG05LP1-EU-SM2-P thuộc thế hệ SG05 mới với thiết kế tối ưu khả năng tản nhiệt, vận hành êm ái và bo mạch nâng cấp. Trang bị 2 MPPT (18A+18A, Isc 27A+27A), dòng sạc/xả pin 48V lên đến 120A, chuyển mạch UPS <4–10ms, cổng kết nối máy phát điện và ghép song song tới 16 thiết bị.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/06/30/518c56c84a8f431dbcb55ba62258c04a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-5K-SG05LP1-EU-SM2-P"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp Thế Hệ Mới (SG05)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "5 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (18A + 18A, Isc 27A+27A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "150 – 425V (Max PV 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 120A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, IP65, kèm WiFi & phụ kiện"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-5k-sg05lp1-eu-sm2-p-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/06/30/518c56c84a8f431dbcb55ba62258c04a.png",
      "https://www.deyeinverter.com/deyeinverter/2025/06/30/9f70db5fbd7848668383ac05e4a68a7d.png"
    ]
  },
  {
    "id": "deye-sun-6k-sg04lp1-eu-sm2",
    "sku": "SUN-6K-SG04LP1-EU-SM2",
    "name": "Biến Tần Hybrid 1 Pha Deye 6kW Áp Thấp (SUN-6K-SG04LP1-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 6kW dòng SG04LP1, 2 MPPT (18A+18A), pin lưu trữ 40–60V dòng sạc/xả lớn 135A, LCD cảm ứng màu, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-6K-SG04LP1-EU-SM2 nâng công suất AC danh định lên 6kW với 2 MPPT độc lập (18A+18A) và dòng sạc/xả pin áp thấp 48V lên tới 135A. Máy hỗ trợ lắp đặt PV tới 7.8–9kWp, tích hợp đầy đủ tính năng hòa lưới bám tải, chạy độc lập Off-grid, điều khiển Smart Load/Generator và kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-6K-SG04LP1-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid Lưu Trữ 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (18A + 18A, Isc 27A+27A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "150 – 425V (Max PV 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 135A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-6k-sg04lp1-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3.6-6K-SG04LP1-EU-SM24.png"
    ]
  },
  {
    "id": "deye-sun-6k-sg05lp1-eu-sm2-p",
    "sku": "SUN-6K-SG05LP1-EU-SM2-P",
    "name": "Biến Tần Hybrid 1 Pha Deye 6kW Thế Hệ Mới (SUN-6K-SG05LP1-EU-SM2-P)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 6kW thế hệ SG05 mới nhất, 2 MPPT dòng cao, pin lưu trữ 40–60V dòng sạc/xả 135A, tối ưu AC Coupling, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-6K-SG05LP1-EU-SM2-P thuộc dòng SG05 thế hệ mới sở hữu công suất 6kW 1 pha, 2 MPPT độc lập và dòng sạc/xả pin 48V đạt 135A. Thiết bị tích hợp màn hình cảm ứng màu, hỗ trợ ghép song song tối đa 16 máy cho phép mở rộng lên hệ 1 pha hoặc 3 pha dễ dàng, vận hành bền bỉ chuẩn IP65.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/06/30/518c56c84a8f431dbcb55ba62258c04a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-6K-SG05LP1-EU-SM2-P"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp Thế Hệ Mới (SG05)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (18A + 18A, Isc 27A+27A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "150 – 425V (Max PV 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 135A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-6k-sg05lp1-eu-sm2-p-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/06/30/518c56c84a8f431dbcb55ba62258c04a.png",
      "https://www.deyeinverter.com/deyeinverter/2025/06/30/9f70db5fbd7848668383ac05e4a68a7d.png"
    ]
  },
  {
    "id": "deye-sun-8k-sg05lp1-eu-sm2-p",
    "sku": "SUN-8K-SG05LP1-EU-SM2-P",
    "name": "Biến Tần Hybrid 1 Pha Deye 8kW Thế Hệ Mới (SUN-8K-SG05LP1-EU-SM2-P)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 8kW dòng SG05LP1 dòng PV cực lớn (32A+32A / 4 chuỗi), pin 40–60V dòng sạc/xả 190A, IP65, ghép song song 16 máy, kèm WiFi.",
    "description": "Deye SUN-8K-SG05LP1-EU-SM2-P mang lại công suất mạnh mẽ 8kW 1 pha với 2 MPPT hỗ trợ dòng PV tối đa 32A+32A (4 chuỗi đầu vào) cho phép lắp dàn pin lớn mà không bị nghẽn dòng. Dòng sạc/xả pin 48V lên đến 190A, hỗ trợ quá tải dự phòng cao, chuẩn IP65 ngoài trời và tích hợp sẵn WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/06/30/518c56c84a8f431dbcb55ba62258c04a.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-8K-SG05LP1-EU-SM2-P"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Áp Thấp Công Suất Cao (SG05)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2+2 Chuỗi (32A + 32A, Isc 48A+48A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "150 – 425V (Max PV 500V)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 190A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-8k-sg05lp1-eu-sm2-p-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/06/30/518c56c84a8f431dbcb55ba62258c04a.png",
      "https://www.deyeinverter.com/deyeinverter/2025/06/30/9f70db5fbd7848668383ac05e4a68a7d.png"
    ]
  },
  {
    "id": "deye-sun-12k-sg02lp1-eu-am3-p",
    "sku": "SUN-12K-SG02LP1-EU-AM3-P",
    "name": "Biến Tần Hybrid 1 Pha Deye 12kW 3 MPPT (SUN-12K-SG02LP1-EU-AM3-P)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha 12kW sở hữu 3 MPPT / 6 chuỗi (26A+26A+26A), pin 40–60V dòng sạc/xả 250A, LCD cảm ứng màu, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-12K-SG02LP1-EU-AM3-P là giải pháp Hybrid 1 pha 12kW cao cấp với tới 3 MPPT độc lập (6 chuỗi PV 26A/MPPT), đáp ứng hoàn hảo mái nhà phức tạp nhiều hướng nắng. Trang bị dòng sạc/xả pin lưu trữ 48V lên đến 250A, chuyển mạch dự phòng <4–10ms và khả năng ghép song song tối đa 16 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/07/21/12-18.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-12K-SG02LP1-EU-AM3-P"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha 3 MPPT Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 2+2+2 Chuỗi (26A+26A+26A, Isc 44A×3)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 250A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-12k-sg02lp1-eu-am3-p-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/07/21/12-18.png",
      "https://www.deyeinverter.com/deyeinverter/2025/07/21/13.png"
    ]
  },
  {
    "id": "deye-sun-16k-sg01lp1-eu-am3-p",
    "sku": "SUN-16K-SG01LP1-EU-AM3-P",
    "name": "Biến Tần Hybrid 1 Pha Deye 16kW 3 MPPT (SUN-16K-SG01LP1-EU-AM3-P)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 1 pha công suất khủng 16kW, 3 MPPT / 6 chuỗi (32A×3 = 96A), pin 40–60V dòng sạc/xả 290A, IP65, ghép song song 16 máy, kèm WiFi.",
    "description": "Deye SUN-16K-SG01LP1-EU-AM3-P là dòng Hybrid 1 pha áp thấp công suất đầu bảng 16kW trang bị 3 MPPT / 6 chuỗi (32A×3, tổng dòng PV tới 96A) và dòng sạc/xả pin 48V cực đại 290A. Thiết bị giải quyết trọn vẹn bài toán phụ tải nặng trên hệ lưới 1 pha, hỗ trợ AC Coupling và ghép song song tới 16 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/07/21/12-18.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-16K-SG01LP1-EU-AM3-P"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 1 Pha Công Suất Khủng 3 MPPT (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "16 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "3 MPPT / 2+2+2 Chuỗi (32A+32A+32A, Isc 60A×3)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 290A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 16 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-16k-sg01lp1-eu-am3-p-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/07/21/12-18.png",
      "https://www.deyeinverter.com/deyeinverter/2025/07/21/13.png"
    ]
  },
  {
    "id": "deye-sun-8k-sg05lp3-eu-sm2",
    "sku": "SUN-8K-SG05LP3-EU-SM2",
    "name": "Biến Tần Hybrid 3 Pha Deye 8kW Áp Thấp (SUN-8K-SG05LP3-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 8kW dòng SG05LP3 chạy pin áp thấp 40–60V (190A), xuất lệch pha 100%, 2 MPPT (20A+20A), LCD cảm ứng, IP65, kèm WiFi.",
    "description": "Deye SUN-8K-SG05LP3-EU-SM2 thuộc dòng SG05LP3 3 pha áp thấp thế hệ mới sử dụng pin 48V (40–60V) phổ biến với dòng sạc/xả tới 190A. Thiết bị hỗ trợ xuất công suất lệch pha 100% trên từng pha ở chế độ hòa lưới lẫn dự phòng, 2 MPPT 20A+20A, ghép song song tới 10 máy và chuẩn IP65 ngoài trời.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3-12K-SG05LP3-EU-SM2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-8K-SG05LP3-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V LV — Lệch Pha 100%)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (3 Pha 230/400V — Xuất lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (20A + 20A, Isc 30A+30A)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 190A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 10 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-8k-sg05lp3-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3-12K-SG05LP3-EU-SM2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/1.png"
    ]
  },
  {
    "id": "deye-sun-10k-sg05lp3-eu-sm2",
    "sku": "SUN-10K-SG05LP3-EU-SM2",
    "name": "Biến Tần Hybrid 3 Pha Deye 10kW Áp Thấp (SUN-10K-SG05LP3-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 10kW dòng SG05LP3 áp thấp 40–60V (210A), xuất lệch pha 100%, 2 MPPT 20A+20A, LCD cảm ứng màu, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-10K-SG05LP3-EU-SM2 cung cấp công suất Hybrid 3 pha 10kW với khả năng xuất lệch pha 100% linh hoạt và dòng sạc/xả pin 48V lên tới 210A. Thế hệ SG05LP3 nâng cấp khả năng tản nhiệt, 2 MPPT dòng 20A+20A (tối ưu tấm pin công suất cao), chuyển mạch dự phòng <4–10ms và ghép song song tới 10 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3-12K-SG05LP3-EU-SM2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-10K-SG05LP3-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V LV — Lệch Pha 100%)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (3 Pha 230/400V — Xuất lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (20A + 20A, Isc 30A+30A)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 210A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 10 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-10k-sg05lp3-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3-12K-SG05LP3-EU-SM2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/1.png"
    ]
  },
  {
    "id": "deye-sun-12k-sg05lp3-eu-sm2",
    "sku": "SUN-12K-SG05LP3-EU-SM2",
    "name": "Biến Tần Hybrid 3 Pha Deye 12kW Áp Thấp (SUN-12K-SG05LP3-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 12kW dòng SG05LP3 mới, pin 40–60V dòng sạc/xả 240A, lệch pha 100%, 2 MPPT 20A+20A, LCD cảm ứng màu, IP65, kèm WiFi.",
    "description": "Deye SUN-12K-SG05LP3-EU-SM2 là phiên bản nâng cấp của dòng 12kW 3 pha áp thấp trứ danh của Deye. Tích hợp 2 MPPT 20A+20A, dòng sạc/xả pin 48V đạt 240A, hỗ trợ xuất công suất lệch pha 100%, AC Coupling, cổng Generator/Smart Load và vận hành song song tới 10 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3-12K-SG05LP3-EU-SM2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-12K-SG05LP3-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp (48V LV — Lệch Pha 100%)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "12 kW (3 Pha 230/400V — Xuất lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (20A + 20A, Isc 30A+30A)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 240A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 10 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-12k-sg05lp3-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-3-12K-SG05LP3-EU-SM2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/1.png"
    ]
  },
  {
    "id": "deye-sun-16k-sg05lp3-eu-sm2",
    "sku": "SUN-16K-SG05LP3-EU-SM2",
    "name": "Biến Tần Hybrid 3 Pha Deye 16kW Áp Thấp (SUN-16K-SG05LP3-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha 16kW áp thấp dòng lớn, 2 MPPT / 4 chuỗi (36A+36A), 2 cổng pin 48V dòng tới 290A, lệch pha 100%, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-16K-SG05LP3-EU-SM2 là biến tần Hybrid 3 pha công suất lớn 16kW chạy pin áp thấp 40–60V với 2 cổng đấu nối pin độc lập (dòng sạc/xả tới 290A). Trang bị 2 MPPT / 4 chuỗi PV dòng cao 36A+36A (Isc 54A+54A), xuất tải lệch pha 100%, màn hình cảm ứng màu và ghép song song tới 10 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/01/16/14-20k-sg05lp3-eu-sm2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-16K-SG05LP3-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp Công Suất Lớn (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "16 kW (3 Pha 230/400V — Xuất lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2+2 Chuỗi (36A + 36A, Isc 54A+54A)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng pin độc lập, dòng tới 290A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 10 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-16k-sg05lp3-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/14-20k-sg05lp3-eu-sm2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/14-20k-sg05lp3-eu-sm2-2.png"
    ]
  },
  {
    "id": "deye-sun-20k-sg05lp3-eu-sm2",
    "sku": "SUN-20K-SG05LP3-EU-SM2",
    "name": "Biến Tần Hybrid 3 Pha Deye 20kW Áp Thấp (SUN-20K-SG05LP3-EU-SM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Hybrid 3 pha áp thấp mạnh nhất 20kW, 2 MPPT / 4 chuỗi (36A+36A), 2 cổng pin 48V dòng sạc/xả 350A, lệch pha 100%, IP65, kèm WiFi.",
    "description": "Deye SUN-20K-SG05LP3-EU-SM2 đạt công suất danh định 20kW 3 pha trên nền tảng pin 48V (40–60V) với dòng sạc/xả kỷ lục tới 350A qua 2 cổng pin riêng biệt. Hỗ trợ 2 MPPT / 4 chuỗi dòng 36A+36A, xuất công suất lệch pha 100%, AC Coupling, cổng máy phát điện và ghép song song tới 10 máy.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/01/16/14-20k-sg05lp3-eu-sm2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-20K-SG05LP3-EU-SM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hybrid 3 Pha Áp Thấp Công Suất Lớn (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "20 kW (3 Pha 230/400V — Xuất lệch pha 100%)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2+2 Chuỗi (36A + 36A, Isc 54A+54A)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (2 cổng pin độc lập, dòng tối đa 350A)"
      },
      {
        "label": "Giao tiếp & Bảo vệ",
        "value": "LCD cảm ứng màu, CAN/RS485, IP65, kèm WiFi"
      },
      {
        "label": "Mở rộng & Bảo hành",
        "value": "Ghép song song tối đa 10 máy — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-20k-sg05lp3-eu-sm2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/14-20k-sg05lp3-eu-sm2.png",
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/14-20k-sg05lp3-eu-sm2-2.png"
    ]
  },
  {
    "id": "deye-sun-6k-og02lp1-eu-am1",
    "sku": "SUN-6K-OG02LP1-EU-AM1",
    "name": "Biến Tần Độc Lập Off-Grid 1 Pha Deye 6kW (SUN-6K-OG02LP1-EU-AM1)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần Off-Grid 1 pha Deye 6kW (1 MPPT dòng cao 36A / Isc 54A), pin lưu trữ 40–60V dòng sạc/xả 135A, tối ưu chạy độc lập không nối lưới, kèm WiFi.",
    "description": "Deye SUN-6K-OG02LP1-EU-AM1 là biến tần độc lập Off-Grid 6kW chuyên dụng cho khu vực chưa có điện lưới hoặc cần hệ thống dự phòng hoàn toàn tách biệt lưới điện. Hỗ trợ MPPT điện áp rộng dòng lớn tới 36A (ngắn mạch 54A), dòng sạc/xả pin 48V mạnh mẽ 135A, cho phép kết hợp máy phát điện và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2026/05/11/6KW-OG03819-smeB.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-6K-OG02LP1-EU-AM1"
      },
      {
        "label": "Loại biến tần",
        "value": "Off-Grid Độc Lập 1 Pha Áp Thấp (48V)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6 kW (1 Pha 220/230V — Sóng sin chuẩn)"
      },
      {
        "label": "Cấu hình MPPT",
        "value": "1 MPPT dòng cao (Tối đa 36A / Ngắn mạch Isc 54A)"
      },
      {
        "label": "Dải điện áp Pin lưu trữ",
        "value": "40 – 60V (Dòng sạc/xả tối đa 135A)"
      },
      {
        "label": "Giám sát & Phụ kiện",
        "value": "Đi kèm WiFi Stick, phụ kiện lắp đặt, CO/CQ"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-6k-og02lp1-eu-am1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2026/05/11/6KW-OG03819-smeB.png",
      "https://www.deyeinverter.com/deyeinverter/2026/05/06/6KW-OG03779.png"
    ]
  },
  {
    "id": "deye-sun-3k-g04p1-eu-am1",
    "sku": "SUN-3K-G04P1-EU-AM1",
    "name": "Biến Tần Hòa Lưới Bám Tải 1 Pha Deye 3kW (SUN-3K-G04P1-EU-AM1)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 1 pha 3kW gọn nhẹ, 1 MPPT (20A), Max PV 550V, khởi động sớm 80V, hiệu suất 97.5%, hỗ trợ Zero-Export, IP65, kèm WiFi.",
    "description": "Deye SUN-3K-G04P1-EU-AM1 là biến tần hòa lưới bám tải 1 pha 3kW nhỏ gọn với ngưỡng điện áp khởi động siêu thấp chỉ 80V (dải MPPT 70–500V). Hỗ trợ 1 MPPT dòng cao 20A (tương thích tấm pin 550W–700W+), công suất PV đầu vào tới 3.9kWp, tích hợp chức năng Zero-Export chống phát ngược khi lắp cùng Meter/CT và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/01/18/1-4-g04p1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-3K-G04P1-EU-AM1"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải (On-Grid / Zero-Export Ready)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "3 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "1 MPPT / 1 Chuỗi (20A, Ngắn mạch 30A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "3.9 kWp (Dải MPPT 70–500V, Khởi động 80V, Max 550V)"
      },
      {
        "label": "Hiệu suất & Bảo vệ",
        "value": "Max 97.5% — IP65, chống PID & SPD Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-3k-g04p1-eu-am1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/01/18/1-4-g04p1.png",
      "https://www.deyeinverter.com/deyeinverter/2025/01/18/1-4-g04p1-2.png"
    ]
  },
  {
    "id": "deye-sun-5k-g05p1-eu-am2",
    "sku": "SUN-5K-G05P1-EU-AM2",
    "name": "Biến Tần Hòa Lưới Bám Tải 1 Pha Deye 5kW (SUN-5K-G05P1-EU-AM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 1 pha 5kW dòng G05 mới, 2 MPPT (18A+18A), Max PV 7.5kWp, khởi động 80V, hỗ trợ Zero-Export, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-5K-G05P1-EU-AM2 thuộc thế hệ G05 hòa lưới bám tải 1 pha 5kW với 2 MPPT độc lập (18A+18A), cho phép lắp giàn pin mặt trời lên tới 7.5kWp (150%). Khởi động từ điện áp 80V, hiệu suất cao, hỗ trợ chức năng bám tải Zero-Export qua đồng hồ Eastron SDM230/CT và đi kèm sẵn bộ phát WiFi.",
    "image": "https://www.deyeinverter.com/deyeinverter/2026/06/30/5KW-G05bip1011.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-5K-G05P1-EU-AM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 1 Pha Thế Hệ G05"
      },
      {
        "label": "Công suất AC danh định",
        "value": "5 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (18A + 18A, Isc 27A+27A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "7.5 kWp (Dải MPPT 70–500V, Max DC 550V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD DC/AC Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-5k-g05p1-eu-am2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2026/06/30/5KW-G05bip1011.png",
      "https://www.deyeinverter.com/deyeinverter/2026/06/30/5KW-G05bip1012.png"
    ]
  },
  {
    "id": "deye-sun-6k-g05p1-eu-am2",
    "sku": "SUN-6K-G05P1-EU-AM2",
    "name": "Biến Tần Hòa Lưới Bám Tải 1 Pha Deye 6kW (SUN-6K-G05P1-EU-AM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 1 pha 6kW dòng G05 mới, 2 MPPT (18A+18A), PV max 9kWp, khởi động 80V, hỗ trợ Zero-Export, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-6K-G05P1-EU-AM2 mang lại công suất 6kW 1 pha cùng khả năng tiếp nhận PV tới 9kWp trên 2 MPPT độc lập (18A+18A). Máy hoạt động êm ái không quạt ồn, chống nước bụi chuẩn IP65, hỗ trợ chống phát ngược Zero-Export chính xác và đi kèm sẵn WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2026/06/30/5KW-G05bip1011.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-6K-G05P1-EU-AM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 1 Pha Thế Hệ G05"
      },
      {
        "label": "Công suất AC danh định",
        "value": "6 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (18A + 18A, Isc 27A+27A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "9 kWp (Dải MPPT 70–500V, Max DC 550V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD DC/AC Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-6k-g05p1-eu-am2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2026/06/30/5KW-G05bip1011.png",
      "https://www.deyeinverter.com/deyeinverter/2026/06/30/5KW-G05bip1012.png"
    ]
  },
  {
    "id": "deye-sun-8k-g02p1-eu-am2",
    "sku": "SUN-8K-G02P1-EU-AM2",
    "name": "Biến Tần Hòa Lưới Bám Tải 1 Pha Deye 8kW (SUN-8K-G02P1-EU-AM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 1 pha 8kW, 2 MPPT / 3 chuỗi (18A+26A), PV max 12kWp, khởi động 80V, hỗ trợ Zero-Export, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-8K-G02P1-EU-AM2 sở hữu 2 MPPT / 3 chuỗi PV đầu vào (18A + 26A) giúp mở rộng giàn pin mặt trời lên tới 12kWp trên lưới 1 pha. Thiết bị có dải điện áp MPPT rộng 70–500V (khởi động 80V), hỗ trợ bám tải Zero-Export mượt mà, chuẩn IP65 và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/01/16/sun-91010-5k.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-8K-G02P1-EU-AM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 1 Pha Công Suất Cao"
      },
      {
        "label": "Công suất AC danh định",
        "value": "8 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+2 Chuỗi (18A + 26A, Isc 27A+39A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "12 kWp (Dải MPPT 70–500V, Max DC 550V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-8k-g02p1-eu-am2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/sun-91010-5k.png",
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/sun-91010-5k-2.png"
    ]
  },
  {
    "id": "deye-sun-10k-g02p1-eu-am2",
    "sku": "SUN-10K-G02P1-EU-AM2",
    "name": "Biến Tần Hòa Lưới Bám Tải 1 Pha Deye 10kW (SUN-10K-G02P1-EU-AM2)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 1 pha 10kW, 2 MPPT / 4 chuỗi (26A+26A), PV max 15kWp, khởi động 80V, hỗ trợ Zero-Export, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-10K-G02P1-EU-AM2 là giải pháp hòa lưới bám tải 1 pha công suất lớn 10kW với 2 MPPT / 4 chuỗi PV dòng cao (26A+26A, Isc 39A+39A) tiếp nhận giàn pin mặt trời tới 15kWp. Tích hợp chống phát ngược Zero-Export, bảo vệ sét lan truyền DC/AC Type II, chuẩn IP65 và kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/01/16/sun-91010-5k.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-10K-G02P1-EU-AM2"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 1 Pha Công Suất Lớn"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (1 Pha 220/230V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2+2 Chuỗi (26A + 26A, Isc 39A+39A)"
      },
      {
        "label": "Công suất PV tối đa",
        "value": "15 kWp (Dải MPPT 70–500V, Max DC 550V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-10k-g02p1-eu-am2-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/sun-91010-5k.png",
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/sun-91010-5k-2.png"
    ]
  },
  {
    "id": "deye-sun-10k-g06p3-eu-bm2-p1",
    "sku": "SUN-10K-G06P3-EU-BM2-P1",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 10kW (SUN-10K-G06P3-EU-BM2-P1)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 10kW thế hệ G06P3, 2 MPPT (20A+20A), Max DC 1100V, khởi động 140V, hỗ trợ Zero-Export, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-10K-G06P3-EU-BM2-P1 thuộc dòng hòa lưới 3 pha G06 thế hệ mới công suất 10kW, sở hữu 2 MPPT dòng 20A+20A tương thích tấm pin công suất cao. Dải điện áp MPPT siêu rộng 120–1000V (Max 1100V), tích hợp chống phát ngược Zero-Export qua Meter Eastron 3 pha, chuẩn IP65 và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/05/06/5.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-10K-G06P3-EU-BM2-P1"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha Thế Hệ G06"
      },
      {
        "label": "Công suất AC danh định",
        "value": "10 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+1 Chuỗi (20A + 20A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "120 – 1000V (Max PV 1100V, Khởi động 140V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II, Anti-PID"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-10k-g06p3-eu-bm2-p1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/05/06/5.png",
      "https://www.deyeinverter.com/deyeinverter/2025/05/06/1.png"
    ]
  },
  {
    "id": "deye-sun-15k-g06p3-eu-bm2-p1",
    "sku": "SUN-15K-G06P3-EU-BM2-P1",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 15kW (SUN-15K-G06P3-EU-BM2-P1)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 15kW thế hệ G06P3, 2 MPPT / 3 chuỗi (20A+26A), Max DC 1100V, khởi động 140V, IP65, hỗ trợ Zero-Export, kèm WiFi.",
    "description": "Deye SUN-15K-G06P3-EU-BM2-P1 mang đến hiệu suất vượt trội trên hệ 3 pha 15kW với 2 MPPT / 3 chuỗi PV đầu vào (20A + 26A). Dải điện áp làm việc 120–1000V giúp khởi động sớm và thu tối đa năng lượng bức xạ, hỗ trợ bám tải Zero-Export, chuẩn IP65 và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/05/06/5.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-15K-G06P3-EU-BM2-P1"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha Thế Hệ G06"
      },
      {
        "label": "Công suất AC danh định",
        "value": "15 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 1+2 Chuỗi (20A + 26A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "120 – 1000V (Max PV 1100V, Khởi động 140V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II, Anti-PID"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-15k-g06p3-eu-bm2-p1-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/05/06/5.png",
      "https://www.deyeinverter.com/deyeinverter/2025/05/06/1.png"
    ]
  },
  {
    "id": "deye-sun-20k-g05",
    "sku": "SUN-20K-G05",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 20kW (SUN-20K-G05)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 20kW dòng G05 thương mại, 2 MPPT / 4 chuỗi (26A+26A), Max DC 1100V, hiệu suất cao, hỗ trợ Zero-Export, IP65, kèm WiFi.",
    "description": "Deye SUN-20K-G05 là dòng biến tần hòa lưới 3 pha 20kW tin cậy cho nhà xưởng nhỏ và tòa nhà thương mại. Trang bị 2 MPPT / 4 chuỗi (26A+26A), dải MPPT 200–1000V (Max 1100V), tích hợp giám sát từng chuỗi thông minh, chống sét Type II AC/DC và hỗ trợ bám tải Zero-Export chính xác.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-18-25K-G051.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-20K-G05"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha Thương Mại"
      },
      {
        "label": "Công suất AC danh định",
        "value": "20 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 2+2 Chuỗi (26A + 26A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 1000V (Max PV 1100V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD DC/AC Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-20k-g05-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-18-25K-G051.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-18-25K-G055.png"
    ]
  },
  {
    "id": "deye-sun-30k-g04",
    "sku": "SUN-30K-G04",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 30kW (SUN-30K-G04)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 30kW C&I dòng G04, 2 MPPT / 6 chuỗi dòng cực lớn (40A+40A), Max DC 1100V, hỗ trợ Zero-Export, IP65, kèm WiFi.",
    "description": "Deye SUN-30K-G04 được thiết kế cho các dự án thương mại-công nghiệp 30kW với 2 MPPT / 6 chuỗi PV dòng lớn 40A+40A. Hỗ trợ giàn pin mặt trời lên tới 39–45kWp, tích hợp chống phát ngược Zero-Export qua RS485, chống sét DC/AC Type II và kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-30-36K-G041.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-30K-G04"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha C&I (30kW)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "30 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "2 MPPT / 3+3 Chuỗi (40A + 40A)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 1000V (Max PV 1100V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD DC/AC Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-30k-g04-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-30-36K-G041.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-30-36K-G045.png"
    ]
  },
  {
    "id": "deye-sun-50k-g04",
    "sku": "SUN-50K-G04",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 50kW (SUN-50K-G04)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 50kW C&I dòng G04, 4 MPPT / 12 chuỗi (40A×4), Max DC 1100V, giám sát từng chuỗi thông minh, IP65, kèm WiFi.",
    "description": "Deye SUN-50K-G04 là dòng biến tần hòa lưới công nghiệp 50kW trang bị 4 MPPT / 12 chuỗi PV (40A×4) mang lại khả năng chia tải đồng đều và chống sụt áp do che bóng cục bộ. Hỗ trợ bám tải Zero-Export công nghiệp qua RS485/CT ngoài, chống sét DC/AC Type II và chống PID tùy chọn.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-40-50K-G044.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-50K-G04"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha C&I (50kW)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "50 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 3+3+3+3 Chuỗi (40A × 4)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 1000V (Max PV 1100V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, Giám sát từng chuỗi"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-50k-g04-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-40-50K-G044.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-40-50K-G045.png"
    ]
  },
  {
    "id": "deye-sun-60k-g04p3-eu-am4",
    "sku": "SUN-60K-G04P3-EU-AM4",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 60kW (SUN-60K-G04P3-EU-AM4)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 60kW dòng G04P3 cao cấp, 4 MPPT / 12 chuỗi (40A×4), Max DC 1100V, bù công suất phản kháng, IP65, kèm WiFi.",
    "description": "Deye SUN-60K-G04P3-EU-AM4 mang đến công suất 60kW AC 3 pha với 4 MPPT / 12 chuỗi (40A×4), hiệu suất tối đa lên tới 98.7%. Hỗ trợ bám tải Zero-Export chính xác cao qua Eastron SDM630 MCT hoặc tủ điều khiển tổng, bảo vệ toàn diện chuẩn IP65 và giám sát từ xa qua Deye Cloud.",
    "image": "https://www.deyeinverter.com/deyeinverter/2024/10/31/16-2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-60K-G04P3-EU-AM4"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha C&I (60kW — Đặt Hàng)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "60 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 3+3+3+3 Chuỗi (40A × 4)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 1000V (Max PV 1100V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II, Anti-PID"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick — Bảo hành 5 năm (Hàng đặt)"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-60k-g04p3-eu-am4-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2024/10/31/16-2.png",
      "https://www.deyeinverter.com/deyeinverter/2024/10/31/13-2.png"
    ]
  },
  {
    "id": "deye-sun-80k-g04p3-eu-am4",
    "sku": "SUN-80K-G04P3-EU-AM4",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 80kW (SUN-80K-G04P3-EU-AM4)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 80kW C&I dòng G04P3, 4 MPPT / 16 chuỗi dòng siêu lớn (60A×4), Max DC 1100V, chống PID, IP65, kèm WiFi.",
    "description": "Deye SUN-80K-G04P3-EU-AM4 sở hữu 4 MPPT độc lập / 16 chuỗi PV (60A mỗi MPPT) giúp thu nhận năng lượng cực đại từ giàn pin công nghiệp lên tới 104–120kWp. Hỗ trợ giám sát từng string thông minh, chức năng Zero-Export chống phát ngược công nghiệp, chuẩn IP65 và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2024/10/31/16-2.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-80K-G04P3-EU-AM4"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha C&I (80kW)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "80 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "4 MPPT / 4+4+4+4 Chuỗi (60A × 4)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 1000V (Max PV 1100V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II, Anti-PID"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-80k-g04p3-eu-am4-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2024/10/31/16-2.png",
      "https://www.deyeinverter.com/deyeinverter/2024/10/31/13-2.png"
    ]
  },
  {
    "id": "deye-sun-110k-g03",
    "sku": "SUN-110K-G03",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 110kW (SUN-110K-G03)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới bám tải 3 pha 110kW C&I dòng G03, 6 MPPT / 24 chuỗi (40A×6), hiệu suất tới 98.8%, giám sát string, IP65, kèm WiFi & phụ kiện.",
    "description": "Deye SUN-110K-G03 là dòng biến tần công nghiệp 110kW phổ biến cho các mái nhà xưởng khu công nghiệp, trang bị 6 MPPT / 24 chuỗi PV (40A×6). Thiết bị tích hợp giám sát từng chuỗi thông minh, chức năng Zero-Export chống phát ngược công nghiệp, chuẩn IP65, chống sét Type II và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-70-110K-G031.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-110K-G03"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha Công Nghiệp (110kW)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "110 kW (3 Pha 230/400V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "6 MPPT / 24 Chuỗi (4 chuỗi/MPPT, 40A × 6)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 850V (Max PV 1000V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, Giám sát từng string, SPD Type II"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick (Deye Cloud) — Bảo hành 5 năm"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-110k-g03-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-70-110K-G031.png",
      "https://www.deyeinverter.com/deyeinverter/2025/12/05/SUN-70-110K-G035.png"
    ]
  },
  {
    "id": "deye-sun-136k-g01p3",
    "sku": "SUN-136K-G01P3",
    "name": "Biến Tần Hòa Lưới Bám Tải 3 Pha Deye 136kW (SUN-136K-G01P3)",
    "brand": "Deye",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Biến tần hòa lưới 3 pha công suất siêu lớn 136kW, 8 MPPT / 32 chuỗi (40A×8), Max DC 1100V, hiệu suất 98.8%, giám sát string, IP65, kèm WiFi.",
    "description": "Deye SUN-136K-G01P3 (SUN-136K-G01P3-EU-AM8) là dòng biến tần hòa lưới chuỗi công suất lớn nhất 136kW AC trang bị tới 8 MPPT / 32 chuỗi đầu vào (40A×8) và dải điện áp Max DC 1100V. Hiệu suất đạt tới 98.8%, tích hợp giám sát string thông minh, chống sét DC/AC Type II, chuẩn IP65 và đi kèm WiFi Stick.",
    "image": "https://www.deyeinverter.com/deyeinverter/2025/01/16/136kw-1.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Đặt hàng trước",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Deye (Ningbo Deye Inverter)"
      },
      {
        "label": "Model",
        "value": "SUN-136K-G01P3"
      },
      {
        "label": "Loại biến tần",
        "value": "Hòa Lưới Bám Tải 3 Pha Siêu Công Suất (136kW — Đặt Hàng)"
      },
      {
        "label": "Công suất AC danh định",
        "value": "136 kW (3 Pha 400V/480V/500V)"
      },
      {
        "label": "Cấu hình MPPT / Chuỗi",
        "value": "8 MPPT / 32 Chuỗi (4 chuỗi/MPPT, 40A × 8)"
      },
      {
        "label": "Dải điện áp MPPT / Max DC",
        "value": "200 – 1000V (Max PV 1100V, Khởi động 250V)"
      },
      {
        "label": "Bảo vệ & Tính năng",
        "value": "IP65, Zero-Export Ready, SPD Type II, Hiệu suất 98.8%"
      },
      {
        "label": "Giám sát & Bảo hành",
        "value": "Kèm WiFi Stick — Bảo hành 5 năm (Hàng đặt)"
      }
    ],
    "variants": [
      {
        "id": "deye-sun-136k-g01p3-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Deye (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/136kw-1.png",
      "https://www.deyeinverter.com/deyeinverter/2025/01/16/136kw-2.png"
    ]
  },
  {
    "id": "eastron-sdm230-modbus",
    "sku": "SDM230-Modbus",
    "name": "Đồng Hồ Đo Đếm Bám Tải 1 Pha Eastron (SDM230-Modbus — Đấu Trực Tiếp 100A)",
    "brand": "Eastron",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ đo điện 1 pha Eastron SDM230-Modbus đấu trực tiếp tối đa 100A, giao tiếp RS485 Modbus RTU chuyên dụng bám tải Zero-Export cho biến tần Deye.",
    "description": "Eastron SDM230-Modbus là đồng hồ đo năng lượng đa chức năng 1 pha gắn thanh DIN-rail đấu nối trực tiếp tải lên tới 100A, đạt cấp chính xác Class 1.0 (MID Class B). Tích hợp sẵn cổng truyền thông RS485 Modbus RTU kết nối trực tiếp với biến tần Deye thực hiện chức năng bám tải chống phát ngược Zero-Export cực kỳ chính xác.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 1 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Eastron Electronic"
      },
      {
        "label": "Model",
        "value": "SDM230-Modbus"
      },
      {
        "label": "Loại thiết bị",
        "value": "Đồng hồ đo đếm 1 Pha (DIN-Rail 2 Module)"
      },
      {
        "label": "Dòng điện định mức",
        "value": "Đấu trực tiếp tối đa 100A (Ib 10A)"
      },
      {
        "label": "Điện áp & Tần số",
        "value": "230V AC, 50/60Hz"
      },
      {
        "label": "Giao tiếp & Tương thích",
        "value": "RS485 Modbus RTU — Tương thích chuẩn biến tần Deye 1 pha"
      },
      {
        "label": "Độ chính xác & Bảo hành",
        "value": "Class 1.0 / MID Class B — Bảo hành 1 năm"
      }
    ],
    "variants": [
      {
        "id": "eastron-sdm230-modbus-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Eastron (CO/CQ Đầy Đủ)"
      }
    ],
    "image": "https://eastron-europe.sirv.com/SDM230-MODBUS-NEW/STILLS/SDM230-MODBUS-FRONTVIEW.jpg",
    "images": [
      "https://eastron-europe.sirv.com/SDM230-MODBUS-NEW/STILLS/SDM230-MODBUS-FRONTVIEW.jpg"
    ]
  },
  {
    "id": "eastron-sdm120ctm-40ma-200a-40ma",
    "sku": "SDM120CTM-40mA(200A/40mA)",
    "name": "Đồng Hồ Đo Đếm Bám Tải 1 Pha + CT Kẹp Dòng Eastron (SDM120CTM-40mA 200A)",
    "brand": "Eastron",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ đo điện 1 pha Eastron SDM120CTM-40mA đi kèm CT kẹp dòng 200A/40mA nhỏ gọn (1 module DIN-rail), giao tiếp RS485 Modbus RTU cho Deye.",
    "description": "Eastron SDM120CTM-40mA là đồng hồ đo năng lượng 1 pha siêu gọn (1 module 18mm DIN-rail) đi kèm biến dòng kẹp CT 200A/40mA giúp lắp đặt nhanh chóng mà không cần cắt dây nguồn tổng. Truyền thông RS485 Modbus RTU tương thích hoàn hảo chức năng bám tải Zero-Export của biến tần Deye.",
    "customIllustration": "mounting-rail",
    "warranty": "Bảo hành chính hãng 1 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Eastron Electronic"
      },
      {
        "label": "Model",
        "value": "SDM120CTM-40mA (200A/40mA)"
      },
      {
        "label": "Loại thiết bị",
        "value": "Đồng hồ đo 1 Pha dùng CT ngoài (DIN-Rail 1 Module)"
      },
      {
        "label": "Biến dòng đi kèm",
        "value": "CT kẹp dòng 200A / 40mA an toàn, dễ thi công"
      },
      {
        "label": "Điện áp & Tần số",
        "value": "230V AC, 50/60Hz"
      },
      {
        "label": "Giao tiếp & Tương thích",
        "value": "RS485 Modbus RTU — Tương thích biến tần Deye 1 pha"
      },
      {
        "label": "Độ chính xác & Bảo hành",
        "value": "Class 1.0 / MID — Bảo hành 1 năm"
      }
    ],
    "variants": [
      {
        "id": "eastron-sdm120ctm-40ma-200a-40ma-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Eastron (CO/CQ Đầy Đủ)"
      }
    ],
    "image": "https://www.eastrongroup.com/eastrongroup/2022/11/24/dm6a9940.jpg",
    "images": [
      "https://www.eastrongroup.com/eastrongroup/2022/11/24/dm6a9940.jpg"
    ]
  },
  {
    "id": "eastron-sdm630-modbus-v2",
    "sku": "SDM630-Modbus V2",
    "name": "Đồng Hồ Đo Đếm Bám Tải 3 Pha Eastron 100A (SDM630-Modbus V2 — Đấu Trực Tiếp)",
    "brand": "Eastron",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ đo điện 3 pha 4 dây Eastron SDM630-Modbus V2 đấu trực tiếp tới 100A/pha, độ chính xác Class 0.5S, giao tiếp RS485 Modbus RTU cho Deye.",
    "description": "Eastron SDM630-Modbus V2 là đồng hồ phân tích năng lượng 3 pha gắn DIN-rail (4 module) cho phép đấu trực tiếp dòng tải tối đa 100A mỗi pha mà không cần CT phụ. Đạt độ chính xác cao Class 0.5S, đo chi tiết từng pha, công suất 2 chiều, THD sóng hài và kết nối trực tiếp RS485 Modbus RTU với biến tần hòa lưới / Hybrid 3 pha Deye.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 1 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Eastron Electronic"
      },
      {
        "label": "Model",
        "value": "SDM630-Modbus V2"
      },
      {
        "label": "Loại thiết bị",
        "value": "Đồng hồ đo đếm 3 Pha Đấu Trực Tiếp (DIN-Rail)"
      },
      {
        "label": "Dòng điện định mức",
        "value": "3 × 10(100)A đấu trực tiếp không cần CT"
      },
      {
        "label": "Hệ thống hỗ trợ",
        "value": "3P4W / 3P3W / 1P2W (3×230/400V AC)"
      },
      {
        "label": "Giao tiếp & Tương thích",
        "value": "RS485 Modbus RTU — Tương thích chuẩn Deye 3 pha"
      },
      {
        "label": "Độ chính xác & Bảo hành",
        "value": "Class 0.5S — Bảo hành 1 năm"
      }
    ],
    "variants": [
      {
        "id": "eastron-sdm630-modbus-v2-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Eastron (CO/CQ Đầy Đủ)"
      }
    ],
    "image": "https://eastron-europe.sirv.com/SDM630-Modbus-V2/Stills/Eastron-SDM630-Modbus-V2.jpg",
    "images": [
      "https://eastron-europe.sirv.com/SDM630-Modbus-V2/Stills/Eastron-SDM630-Modbus-V2.jpg"
    ]
  },
  {
    "id": "eastron-sdm630-mct",
    "sku": "SDM630 MCT",
    "name": "Đồng Hồ Đo Đếm Bám Tải 3 Pha + CT Eastron (SDM630 MCT — Công Nghiệp)",
    "brand": "Eastron",
    "category": "vat-tu-solar",
    "categoryLabel": "Vật tư Solar",
    "shortDesc": "Đồng hồ đo đếm 3 pha dùng biến dòng CT Eastron SDM630 MCT chuẩn C&I, tùy chỉnh tỷ số CT linh hoạt (1A/5A), Class 0.5S, RS485 Modbus RTU cho Deye 30–136kW.",
    "description": "Eastron SDM630 MCT là đồng hồ đo năng lượng 3 pha chuyên dụng cho hệ thống thương mại và công nghiệp (C&I) dòng tải lớn hàng trăm đến hàng nghìn Ampe. Thiết bị kết hợp với 3 biến dòng CT ngoài (/5A hoặc /1A), hỗ trợ cài đặt tỷ số CT linh hoạt, độ chính xác Class 0.5S và truyền thông RS485 Modbus RTU điều khiển bám tải Zero-Export chính xác cho biến tần Deye.",
    "customIllustration": "smart-meter",
    "warranty": "Bảo hành chính hãng 1 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "Eastron Electronic"
      },
      {
        "label": "Model",
        "value": "SDM630 MCT"
      },
      {
        "label": "Loại thiết bị",
        "value": "Đồng hồ đo 3 Pha C&I dùng biến dòng CT ngoài"
      },
      {
        "label": "Ngõ vào CT hỗ trợ",
        "value": "Biến dòng thứ cấp 1A / 5A (Cài đặt tỷ số CT linh hoạt)"
      },
      {
        "label": "Hệ thống hỗ trợ",
        "value": "3P4W / 3P3W / 1P2W (3×230/400V AC)"
      },
      {
        "label": "Giao tiếp & Tương thích",
        "value": "RS485 Modbus RTU — Chuẩn bám tải Deye C&I"
      },
      {
        "label": "Độ chính xác & Bảo hành",
        "value": "Class 0.5S — Bảo hành 1 năm"
      }
    ],
    "variants": [
      {
        "id": "eastron-sdm630-mct-std",
        "label": "Cái",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng Eastron (CO/CQ Đầy Đủ)"
      }
    ],
    "image": "https://eastron-europe.sirv.com/SDM630MCT-V2/Stills/Eastron-SDM630MCT-V2.jpg?scale.option=fill&w=400&h=0",
    "images": [
      "https://eastron-europe.sirv.com/SDM630MCT-V2/Stills/Eastron-SDM630MCT-V2.jpg?scale.option=fill&w=400&h=0"
    ]
  },
  {
    "id": "sve-hb-1p-6k-plus",
    "sku": "HB-SVE 1P/6K Plus",
    "name": "Biến Tần Hybrid 1 Pha SVE 6kW Plus IP65 (HB-SVE 1P/6K Plus)",
    "brand": "SVE",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha SVE HB-SVE 1P/6K Plus chuẩn chống nước IP65, 2 MPPT hỗ trợ PV tối đa 12kWp (9kW thu được), sạc/xả pin 40–60V dòng 135A, On-grid/Backup 6kW.",
    "description": "SVE HB-SVE 1P/6K Plus là biến tần Hybrid 1 pha áp thấp thế hệ mới trang bị vỏ nhôm nguyên khối chuẩn IP65 lắp đặt bền bỉ cả trong nhà lẫn ngoài trời. Máy sở hữu 2 kênh MPPT 18A/18A hỗ trợ lắp đặt PV lên tới 12kWp (thu DC 9kW), công suất hòa lưới và dự phòng Back-up 6kW (tối đa 6.6kVA), tương thích pin Lithium/Acquy 48V (40–60V) với dòng sạc/xả 135A cùng màn hình và ứng dụng tiếng Việt thân thiện.",
    "image": "https://dakiatech.com/wp-content/uploads/2025/09/Inverter-Hybrid-SVE-6KW-HB-SVE-1P6K-Plus-%E2%80%93-IP65-1.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "SVE"
      },
      {
        "label": "Model",
        "value": "HB-SVE 1P/6K Plus"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "6.000 W (Max 6.600 VA) — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT (18A / 18A) — Công suất thu 9.000 W (Lắp tối đa 12 kWp)"
      },
      {
        "label": "Dải điện áp MPPT / Max PV",
        "value": "70 – 480 V DC / Max 500 V DC"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V (48V/51.2V) — Sạc/xả 6kW / 135A"
      },
      {
        "label": "Chuẩn bảo vệ & Bảo hành",
        "value": "IP65 — Bảo hành 5 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "sve-hb-1p-6k-plus-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng SVE (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://dakiatech.com/wp-content/uploads/2025/09/Inverter-Hybrid-SVE-6KW-HB-SVE-1P6K-Plus-%E2%80%93-IP65-1.jpg"
    ]
  },
  {
    "id": "luxpower-geta-lb-eu-3-6k",
    "sku": "GETA-LB-EU 3.6K/24V",
    "name": "Biến Tần Off-Grid LuxpowerTek 3.6kW 24V (GETA-LB-EU 3.6K/24V)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Off-Grid Luxpower GETA-LB-EU 3.6K hệ 24V công suất 3.600W, 1 MPPT 4kW 18A, dòng sạc/xả pin lên tới 100A/140A, hỗ trợ Acquy/Lithium 24V, kèm Wifi & CT.",
    "description": "LuxpowerTek GETA-LB-EU 3.6K/24V là dòng biến tần độc lập (Off-Grid) nhỏ gọn chuyên dùng cho hệ thống lưu trữ 24V dân dụng, nhà vườn, homestay và xe dã ngoại. Thiết bị tích hợp 1 bộ sạc MPPT công suất PV tối đa 4.000W (dòng 18A, Max PV 500VDC), công suất ngõ ra On-grid/Back-up 3.600W, hỗ trợ sạc/xả 100A/140A với pin Lithium hoặc ắc quy chì 24V, đi kèm Wifi và CT.",
    "image": "https://codienhaiau.com/wp-content/uploads/2026/05/bien-tan-luu-tru-luxpower-geta-lb-eu-3-6k-24v-1-pha.jpg",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "GETA-LB-EU 3.6K/24V"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "3.600 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "1 MPPT 4.000 W / 18A (Dải 55–440V, Max 500V DC)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 24 V — Dòng sạc/xả 100A / 140A"
      },
      {
        "label": "Phụ kiện & Giám sát",
        "value": "Tích hợp Wifi & CT đi kèm (BH phụ kiện 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "2 năm chính hãng LuxpowerTek"
      }
    ],
    "variants": [
      {
        "id": "luxpower-geta-lb-eu-3-6k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://codienhaiau.com/wp-content/uploads/2026/05/bien-tan-luu-tru-luxpower-geta-lb-eu-3-6k-24v-1-pha.jpg"
    ]
  },
  {
    "id": "luxpower-sna5000-wpv",
    "sku": "SNA5000-WPV",
    "name": "Biến Tần Hybrid LuxpowerTek 5kW 1 Pha Phổ Thông (SNA5000-WPV)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid phổ thông Luxpower SNA5000-WPV 5kW 1 pha, 2 MPPT 8kW, sạc/xả 5kW/110A với pin Lithium/Acquy 40–60V, bao gồm sẵn CT ngoài & Wifi.",
    "description": "LuxpowerTek SNA5000-WPV là mẫu biến tần Hybrid/Off-grid phổ thông bán chạy nhất phân khúc dân dụng 5kW 1 pha. Máy hỗ trợ 2 kênh MPPT độc lập tổng PV tới 8kW, công suất hòa lưới/bám tải và dự phòng Back-up 5kW, sạc/xả pin 48V (40–60V) 110A, hỗ trợ ghép song song tối đa 16 máy (1 pha hoặc 3 pha) và đi kèm sẵn CT ngoài cùng module Wifi.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/lxpsna3-6-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "SNA5000-WPV (Phổ thông)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "5.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT độc lập, tổng công suất PV tối đa 8.000 W"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 5kW / 110A"
      },
      {
        "label": "Tính năng & Phụ kiện",
        "value": "Bao gồm CT ngoài & Wifi — Ghép song song tới 16 máy"
      },
      {
        "label": "Bảo hành",
        "value": "2 năm (Wifi & CT đi kèm BH 1 năm)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-sna5000-wpv-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/lxpsna3-6-Photoroom-1.jpg"
    ]
  },
  {
    "id": "luxpower-sna6000-wpv",
    "sku": "SNA6000-WPV",
    "name": "Biến Tần Hybrid LuxpowerTek 6kW 1 Pha Phổ Thông (SNA6000-WPV)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid Luxpower SNA6000-WPV 6kW 1 pha phiên bản phổ thông, 2 MPPT 8kW (17A/17A), sạc/xả 6kW/140A pin 40–60V, kèm CT ngoài & Wifi.",
    "description": "LuxpowerTek SNA6000-WPV nâng cấp công suất lên 6kW 1 pha cho tải điều hòa, bếp từ và thiết bị gia đình công suất lớn hơn. Thiết bị trang bị 2 MPPT dòng 17A/17A tổng PV 8kW, công suất sạc/xả pin 48V (40–60V) đạt 6kW / 140A, hỗ trợ cổng Gen/Smart Load và đi kèm sẵn CT ngoài cùng module Wifi giám sát LuxCloud.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/lxpsna3-6-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 2 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "SNA6000-WPV (Phổ thông)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "6.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT 8.000 W (Dòng PV 17A / 17A)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 6kW / 140A"
      },
      {
        "label": "Tính năng & Phụ kiện",
        "value": "Bao gồm CT ngoài & Wifi — Ghép song song tới 16 máy"
      },
      {
        "label": "Bảo hành",
        "value": "2 năm (Wifi & CT đi kèm BH 1 năm)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-sna6000-wpv-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/lxpsna3-6-Photoroom-1.jpg"
    ]
  },
  {
    "id": "luxpower-sna2-eu-lt-10k",
    "sku": "SNA2-EU-LT 10K",
    "name": "Biến Tần Hybrid LuxpowerTek 10kW 1 Pha (SNA2-EU-LT 10K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha công suất lớn Luxpower SNA2-EU-LT 10K (Phổ thông), 2 MPPT PV tối đa 18kW (26A/26A), sạc/xả 11kW/230A pin 40–60V, kèm CT ngoài.",
    "description": "LuxpowerTek SNA2-EU-LT 10K thuộc thế hệ SNA2 công suất lớn dành cho hệ 1 pha tải nặng. Máy hỗ trợ 2 MPPT dòng lớn 26A/26A nhận PV lên tới 18kW, công suất hòa lưới/dự phòng 10kW, dòng sạc/xả pin 48V (40–60V) lên đến 230A (11kW), hỗ trợ ghép song song mở rộng quy mô và bao gồm sẵn CT ngoài cùng Wifi.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/sna12f-Photoroom-e1741834594366.jpg",
    "warranty": "Bảo hành chính hãng 3 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "SNA2-EU-LT 10K (Phổ thông)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "10.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT tối đa 18 kW (Dòng PV 26A / 26A, Dải 120–440V)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 11kW / 230A"
      },
      {
        "label": "Phụ kiện & Cấp bảo vệ",
        "value": "Bao gồm CT ngoài & Wifi — Chuẩn lắp trong nhà IP20"
      },
      {
        "label": "Bảo hành",
        "value": "3 năm chính hãng LuxpowerTek"
      }
    ],
    "variants": [
      {
        "id": "luxpower-sna2-eu-lt-10k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/sna12f-Photoroom-e1741834594366.jpg"
    ]
  },
  {
    "id": "luxpower-sna2-lt-12k",
    "sku": "SNA2-LT 12K",
    "name": "Biến Tần Hybrid LuxpowerTek 12kW 1 Pha (SNA2-LT 12K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha Luxpower SNA2-LT 12K (Phổ thông), 2 MPPT cực đại 24kW PV (35A/35A), công suất On-grid/Backup 12kW, sạc/xả 12kW/250A, kèm CT ngoài.",
    "description": "LuxpowerTek SNA2-LT 12K mang lại công suất thực 12kW trên điện áp 1 pha với bộ chuyển đổi PV 2 MPPT dòng 35A/35A hỗ trợ lắp tối đa 24kW pin mặt trời. Thiết bị tương thích pin Lithium/Acquy 40–60V với dòng sạc/xả đạt tới 250A (12kW), đi kèm sẵn CT ngoài và Wifi, bảo hành 3 năm.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/sna12f-Photoroom-e1741834594366.jpg",
    "warranty": "Bảo hành chính hãng 3 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "SNA2-LT 12K (Phổ thông)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "12.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT tối đa 24 kW (Dòng PV 35A / 35A, Max 480V DC)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 12kW / 250A"
      },
      {
        "label": "Phụ kiện & Cấp bảo vệ",
        "value": "Bao gồm CT ngoài & Wifi — Chuẩn lắp trong nhà IP20"
      },
      {
        "label": "Bảo hành",
        "value": "3 năm chính hãng LuxpowerTek"
      }
    ],
    "variants": [
      {
        "id": "luxpower-sna2-lt-12k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/sna12f-Photoroom-e1741834594366.jpg"
    ]
  },
  {
    "id": "luxpower-sna2-eu-lt-14k",
    "sku": "SNA2-EU-LT 14K",
    "name": "Biến Tần Hybrid LuxpowerTek 14kW 1 Pha (SNA2-EU-LT 14K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 1 pha công suất đỉnh Luxpower SNA2-EU-LT 14K, 2 MPPT tối đa 28kW PV (35A/35A), On-grid/Backup 14kW, sạc/xả 14kW/250A, kèm CT ngoài.",
    "description": "LuxpowerTek SNA2-EU-LT 14K là model 1 pha công suất lớn nhất dòng SNA2 phổ thông, cung cấp 14kW công suất liên tục cho cả chế độ hòa lưới lẫn dự phòng độc lập. Máy sở hữu 2 kênh MPPT 35A/35A hỗ trợ dàn PV khổng lồ tới 28kW, sạc/xả 14kW/250A cho hệ pin 40–60V, đi kèm CT ngoài và Wifi.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/sna12f-Photoroom-e1741834594366.jpg",
    "warranty": "Bảo hành chính hãng 3 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "SNA2-EU-LT 14K (Phổ thông)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "14.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT tối đa 28 kW (Dòng PV 35A / 35A, Max 480V DC)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 14kW / 250A"
      },
      {
        "label": "Phụ kiện & Cấp bảo vệ",
        "value": "Bao gồm CT ngoài & Wifi — Chuẩn lắp trong nhà IP20"
      },
      {
        "label": "Bảo hành",
        "value": "3 năm chính hãng LuxpowerTek"
      }
    ],
    "variants": [
      {
        "id": "luxpower-sna2-eu-lt-14k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/sna12f-Photoroom-e1741834594366.jpg"
    ]
  },
  {
    "id": "luxpower-eco-beast",
    "sku": "ECO BEAST",
    "name": "Hệ Thống Hybrid All-in-One LuxpowerTek ECO BEAST 6kW 1 Pha",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Hệ thống Hybrid tích hợp All-in-One Luxpower ECO BEAST 6kW 1 pha (kèm CT ngoài), 2 MPPT 8kW (17A/17A), sạc/xả 6kW/140A hệ 40–60V, thiết kế nguyên khối sang trọng.",
    "description": "LuxpowerTek ECO BEAST là giải pháp lưu trữ năng lượng All-in-One tích hợp biến tần Hybrid 6kW và tủ pin lưu trữ đồng bộ theo chuẩn thẩm mỹ cao cấp, lắp đặt nhanh dạng Plug-and-Play. Cụm inverter tích hợp 2 MPPT 8kW (17A/17A), công suất On-grid/Back-up 6kW, sạc/xả 6kW/140A tương thích pin Lithium/Acquy 40–60V, bao gồm sẵn CT ngoài và giám sát thông minh từng cell qua Wifi.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/luxpower-beast-e1741835605495.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "ECO BEAST (All-in-One 6kW 1 Pha)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "6.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT 8.000 W (17A / 17A)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Hệ 40 – 60 V — Sạc/xả 6kW / 140A (Thiết kế mô-đun đồng bộ)"
      },
      {
        "label": "Tính năng & Phụ kiện",
        "value": "Bao gồm CT ngoài & Wifi — Chuyển mạch nhanh UPS <10ms"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm chính hãng LuxpowerTek"
      }
    ],
    "variants": [
      {
        "id": "luxpower-eco-beast-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/luxpower-beast-e1741835605495.jpg"
    ]
  },
  {
    "id": "luxpower-lxp-6k-mg",
    "sku": "LXP-6K-MG",
    "name": "Biến Tần Hybrid Cao Cấp LuxpowerTek 6kW (LXP-6K-MG)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid cao cấp chuẩn IP65 Luxpower LXP-6K-MG 6kW 1 pha, 2 MPPT max 8kW, hòa lưới 6kW, Backup 6kW (PV+Acquy) / 4kW (chỉ Battery), sạc/xả 80A 4kW.",
    "description": "LuxpowerTek LXP-6K-MG là dòng biến tần Hybrid cao cấp chuẩn chống nước bụi IP65 tản nhiệt tự nhiên không quạt, vận hành siêu êm. Máy có 2 kênh MPPT tổng PV tối đa 8kW, công suất hòa lưới On-grid 6kW, chạy Backup 6kW khi kết hợp PV + Battery (hoặc 4kW khi chỉ chạy bằng Battery), dòng sạc/xả 80A (4kW) và ghép song song tới 10 máy.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/image-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "LXP-6K-MG (Dòng Cao Cấp IP65)"
      },
      {
        "label": "Công suất On-grid",
        "value": "6.000 W — 1 Pha 230V"
      },
      {
        "label": "Công suất Back-up",
        "value": "6.000 W (PV + Battery) / 4.000 W (Chỉ Battery)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT tổng DC tối đa 8.000 W (Dải MPPT 120–500V DC)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Hệ 48V (48–60V) — Dòng sạc/xả 80A (4.000 W)"
      },
      {
        "label": "Cấp bảo vệ & Bảo hành",
        "value": "IP65 tản nhiệt không quạt — Bảo hành 5 năm chính hãng"
      }
    ],
    "variants": [
      {
        "id": "luxpower-lxp-6k-mg-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/image-Photoroom-1.jpg"
    ]
  },
  {
    "id": "luxpower-gen-lb-eu-6k",
    "sku": "GEN-LB-EU",
    "name": "Biến Tần Hybrid Thế Hệ Mới LuxpowerTek GEN 2 6kW (GEN-LB-EU)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid thế hệ mới Luxpower GEN 2 6kW (GEN-LB-EU), 2 MPPT 18A/18A nhận PV tới 12kWp (DC max 9kW), sạc/xả 6kW 125A/140A, bảo hành 7–10 năm.",
    "description": "LuxpowerTek GEN 2 6kW (Model: GEN-LB-EU) là dòng Hybrid 1 pha thế hệ mới đạt chuẩn IP66 chống bụi nước vượt trội. Thiết bị trang bị 2 MPPT dòng 18A/18A cho phép lắp đặt giàn PV lên tới 12kWp (công suất DC chuyển đổi tối đa 9kW), ngõ ra On-grid/Backup 6kW, sạc/xả 6.000W (125A sạc / 140A xả) với pin 40–60V, hỗ trợ mở rộng bảo hành lên tới 10 năm khi kết hợp pin HinaESS hoặc LuxPower.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/GEN-LB-EU-6KW-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "GEN-LB-EU (GEN 2 — 6kW Thế Hệ Mới)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "6.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT 18A / 18A — PV lắp tới 12 kWp (DC max 9 kW)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 6.000W (125A / 140A)"
      },
      {
        "label": "Tính năng nổi bật",
        "value": "IP66 ngoài trời, Smart Load / Gen port, ghép song song"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-gen-lb-eu-6k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/GEN-LB-EU-6KW-1.jpg"
    ]
  },
  {
    "id": "luxpower-gen-lb-eu-8k",
    "sku": "GEN-LB-EU 8K",
    "name": "Biến Tần Hybrid Thế Hệ Mới LuxpowerTek GEN 8kW (GEN-LB-EU 8K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid thế hệ mới Luxpower GEN-LB-EU 8K 8kW 1 pha, 2 MPPT 25A/25A PV tới 16kWp (DC max 12kW), sạc/xả 8kW 167A/167A, kèm Wifi & Meter, BH 7–10 năm.",
    "description": "LuxpowerTek GEN-LB-EU 8K nâng cấp mạnh mẽ công suất 8kW 1 pha thế hệ mới, trang bị 2 MPPT dòng lớn 25A/25A hỗ trợ lắp đặt PV lên tới 16kWp (công suất DC tối đa 12kW). Máy cấp công suất On-grid/Backup 8kW, sạc/xả pin 40–60V đối xứng 8.000W (167A/167A), đi kèm sẵn Wifi & Meter (BH 1 năm), bảo hành thân máy 7 năm (lên 10 năm với pin HinaESS/LuxPower).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/GEN-LB-EU-8KW-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "GEN-LB-EU 8K (Thế Hệ Mới)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "8.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT 25A / 25A — PV lắp tới 16 kWp (DC max 12 kW)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 8.000W (167A / 167A)"
      },
      {
        "label": "Phụ kiện đi kèm",
        "value": "Wifi & Meter đi kèm (BH phụ kiện 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-gen-lb-eu-8k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/GEN-LB-EU-8KW-1.jpg"
    ]
  },
  {
    "id": "luxpower-gen-lb-eu-10k",
    "sku": "GEN-LB-EU 10K",
    "name": "Biến Tần Hybrid Thế Hệ Mới LuxpowerTek GEN 10kW (GEN-LB-EU 10K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid thế hệ mới Luxpower GEN-LB-EU 10K 10kW 1 pha, 2 MPPT 25A/25A PV tới 20kWp (DC max 15kW), sạc/xả 10kW 210A/210A, kèm Wifi & Meter.",
    "description": "LuxpowerTek GEN-LB-EU 10K là biến tần Hybrid 1 pha 10kW thế hệ mới hỗ trợ giàn pin mặt trời tới 20kWp (DC chuyển đổi tối đa 15kW) qua 2 MPPT dòng cao 25A/25A. Công suất On-grid/Backup đạt 10kW cùng khả năng sạc/xả pin 40–60V tới 10.000W (210A/210A), đi kèm sẵn Wifi & Meter, bảo hành 7 năm (nâng lên 10 năm với pin HinaESS/LuxPower).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/GEN-LB-EU-10KW-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "GEN-LB-EU 10K (Thế Hệ Mới)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "10.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT 25A / 25A — PV lắp tới 20 kWp (DC max 15 kW)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 10.000W (210A / 210A)"
      },
      {
        "label": "Phụ kiện đi kèm",
        "value": "Wifi & Meter đi kèm (BH phụ kiện 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-gen-lb-eu-10k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/GEN-LB-EU-10KW-1.jpg"
    ]
  },
  {
    "id": "luxpower-lxp-12k",
    "sku": "LXP-12K",
    "name": "Biến Tần Hybrid Cao Cấp LuxpowerTek LXP 12kW (LXP-12K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid cao cấp Luxpower LXP-12K 12kW 1 pha, 3 MPPT (12000/7000/7000W) DC max 18kW, On-grid 12kW (đỉnh 13.2kVA), Back-up 12kW (tức thời 24kW).",
    "description": "LuxpowerTek LXP-12K (LXP-LB-EU 12K) là siêu phẩm Hybrid 1 pha áp thấp công suất lớn với 3 kênh MPPT độc lập (12000W / 7000W / 7000W) và tổng công suất chuyển đổi DC tối đa 18kW. Máy cho công suất hòa lưới 12kW (đỉnh 13.2kVA), Back-up độc lập 12kW với khả năng chịu quá tải tức thời lên tới 24kW khởi động máy nén và động cơ nặng, kèm sẵn Wifi & Meter.",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/7.png",
    "warranty": "Bảo hành chính hãng 5 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "LXP-12K (LXP-LB-EU 12K)"
      },
      {
        "label": "Công suất On-grid",
        "value": "12.000 W (Đỉnh 13.2 kVA) — 1 Pha 230V"
      },
      {
        "label": "Công suất Back-up",
        "value": "12.000 W (Quá tải tức thời 24 kW)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT (12.000 / 7.000 / 7.000 W) — DC tổng tối đa 18 kW"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 48V — Kèm Wifi & Meter (BH phụ kiện 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "5 năm (+5 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-lxp-12k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/7.png"
    ]
  },
  {
    "id": "luxpower-gen-lb-eu-12k",
    "sku": "GEN-LB-EU 12K",
    "name": "Biến Tần Hybrid Thế Hệ Mới LuxpowerTek GEN 12kW (GEN-LB-EU 12K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid thế hệ mới chuẩn IP66 Luxpower GEN-LB-EU 12K 12kW 1 pha, 3 MPPT (12000/7000/7000W) PV tới 26kWp (DC max 18kW), sạc/xả 12kW/250A.",
    "description": "LuxpowerTek GEN-LB-EU 12K là phiên bản GEN 2 thế hệ mới công suất 12kW 1 pha với 3 MPPT (12000W / 7000W / 7000W) cho phép lắp giàn PV tới 26kWp (DC chuyển đổi tối đa 18kW). Máy hỗ trợ pin lưu trữ 40–60V dòng sạc/xả lên đến 250A (12.000W), chuẩn IP66 lắp đặt ngoài trời, kèm sẵn Wifi & Meter và bảo hành 7 năm (lên 10 năm với pin HinaESS/LuxPower).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/gen710k-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "GEN-LB-EU 12K (Thế Hệ Mới IP66)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "12.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT (12000/7000/7000W) — PV tới 26 kWp (DC max 18 kW)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 12.000W / 250A"
      },
      {
        "label": "Phụ kiện đi kèm",
        "value": "Wifi & Meter đi kèm (BH phụ kiện 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-gen-lb-eu-12k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/gen710k-Photoroom-1.jpg"
    ]
  },
  {
    "id": "luxpower-gen-lb-eu-14k",
    "sku": "GEN-LB-EU 14K",
    "name": "Biến Tần Hybrid Thế Hệ Mới LuxpowerTek GEN 14kW (GEN-LB-EU 14K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid thế hệ mới chuẩn IP66 Luxpower GEN-LB-EU 14K 14kW 1 pha, 3 MPPT (14000/7000/7000W) PV tới 28kWp (DC max 21kW), sạc/xả 14kW/250A.",
    "description": "LuxpowerTek GEN-LB-EU 14K sở hữu công suất Hybrid 1 pha đỉnh cao 14kW cùng 3 MPPT (14000W / 7000W / 7000W) hỗ trợ lắp giàn PV tối đa 28kWp (công suất DC sử dụng tới 21kW). Thiết bị sạc/xả pin 40–60V công suất 14.000W / 250A, đạt chuẩn IP66, đi kèm sẵn Wifi & Meter và bảo hành 7 năm (nâng lên 10 năm với pin HinaESS/LuxPower).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/gen710k-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "GEN-LB-EU 14K (Thế Hệ Mới IP66)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "14.000 W — 1 Pha 230V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT (14000/7000/7000W) — PV tới 28 kWp (DC max 21 kW)"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Lithium / Acquy 40 – 60 V — Sạc/xả 14.000W / 250A"
      },
      {
        "label": "Phụ kiện đi kèm",
        "value": "Wifi & Meter đi kèm (BH phụ kiện 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-gen-lb-eu-14k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/gen710k-Photoroom-1.jpg"
    ]
  },
  {
    "id": "luxpower-trip2-lb-3p-12k",
    "sku": "TriP2-LB-3P 12K",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp LuxpowerTek 12kW (TriP2-LB-3P 12K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp thấp 48V Luxpower TriP2-LB-3P 12K, 3 MPPT 1000VDC công suất DC max 18kW, On-grid/Backup 12kW, ghép song song tới 10 máy.",
    "description": "LuxpowerTek TriP2-LB-3P 12K là dòng biến tần Hybrid 3 pha áp thấp (48V) đột phá, cho phép kết hợp pin Lithium 48V chi phí hợp lý vào hệ thống điện 3 pha 380/400V. Máy tích hợp 3 MPPT điện áp max 1000VDC tổng DC tối đa 18kW, công suất hòa lưới/Backup 12kW, chuẩn bảo vệ IP66 và ghép song song tối đa 10 máy (lên 120kW), đi kèm Wifi & Meter.",
    "image": "https://codienhaiau.com/wp-content/uploads/2026/04/TriP2-LB-3P-12K.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "TriP2-LB-3P 12K (3 Pha Áp Thấp)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "12.000 W — 3 Pha 380/400V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT (Max 1000V DC, MPPT 200–900V) — DC max 18 kW"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Pin áp thấp 48V (40 – 60V DC)"
      },
      {
        "label": "Mở rộng & Phụ kiện",
        "value": "Ghép song song tối đa 10 máy — Kèm Wifi & Meter (BH 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip2-lb-3p-12k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://codienhaiau.com/wp-content/uploads/2026/04/TriP2-LB-3P-12K.jpg"
    ]
  },
  {
    "id": "luxpower-trip2-lb-3p-15k",
    "sku": "TriP2-LB-3P 15K",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp LuxpowerTek 15kW (TriP2-LB-3P 15K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp thấp 48V Luxpower TriP2-LB-3P 15K, 3 MPPT 1000VDC công suất DC tổng 22.5kW, On-grid/Backup 15kW, song song tới 10 máy.",
    "description": "LuxpowerTek TriP2-LB-3P 15K mang công suất 15kW 3 pha kết hợp hệ pin lưu trữ áp thấp 48V (40–60V). Thiết bị sở hữu 3 kênh MPPT 1000VDC cho phép đạt tổng công suất DC tối đa 22.5kW, cấp tải hòa lưới/Backup 15kW, đạt chuẩn IP66 và ghép song song tối đa 10 máy lên đến 150kW, kèm sẵn Wifi & Meter.",
    "image": "https://prosolar.vn/storage/uploads/2025-01-09/TriP2-LB-3P-6-15K-3-768x891.png",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "TriP2-LB-3P 15K (3 Pha Áp Thấp)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "15.000 W — 3 Pha 380/400V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT (Max 1000V DC, MPPT 200–900V) — DC max 22.5 kW"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Pin áp thấp 48V (40 – 60V DC)"
      },
      {
        "label": "Mở rộng & Phụ kiện",
        "value": "Ghép song song tối đa 10 máy — Kèm Wifi & Meter (BH 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip2-lb-3p-15k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://prosolar.vn/storage/uploads/2025-01-09/TriP2-LB-3P-6-15K-3-768x891.png"
    ]
  },
  {
    "id": "luxpower-trip2-lb-3p-20k",
    "sku": "TriP2-LB-3P 20K",
    "name": "Biến Tần Hybrid 3 Pha Áp Thấp LuxpowerTek 20kW (TriP2-LB-3P 20K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp thấp 48V Luxpower TriP2-LB-3P 20K, 3 MPPT 1000VDC công suất DC max 30kW, On-grid/Backup 20kW, ghép song song tối đa 10 máy.",
    "description": "LuxpowerTek TriP2-LB-3P 20K là model 3 pha áp thấp 48V công suất lớn nhất dòng TriP2-LB-3P, đạt công suất thực 20kW cho cả On-grid lẫn Back-up. Với 3 MPPT 1000VDC cho phép khai thác tới 30kW DC từ giàn pin mặt trời và hỗ trợ ghép song song 10 máy (200kW), sản phẩm đi kèm Wifi & Meter và bảo hành 7–10 năm.",
    "image": "https://prosolar.vn/storage/uploads/2025-01-09/TriP2-LB-3P-6-15K-3-768x891.png",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "TriP2-LB-3P 20K (3 Pha Áp Thấp)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "20.000 W — 3 Pha 380/400V"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT (Max 1000V DC, MPPT 200–900V) — DC max 30 kW"
      },
      {
        "label": "Ắc quy / Pin lưu trữ",
        "value": "Pin áp thấp 48V (40 – 60V DC)"
      },
      {
        "label": "Mở rộng & Phụ kiện",
        "value": "Ghép song song tối đa 10 máy — Kèm Wifi & Meter (BH 1 năm)"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip2-lb-3p-20k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://prosolar.vn/storage/uploads/2025-01-09/TriP2-LB-3P-6-15K-3-768x891.png"
    ]
  },
  {
    "id": "luxpower-trip-10k",
    "sku": "Trip-10K",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao LuxpowerTek 10kW (Trip-10K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp cao Luxpower Trip-10K 10kW, pin 100–700V sạc/xả 25A/25A, 2 MPPT 20A/20A DC max 15kW, hỗ trợ lệch pha 100% (0/5/5kW).",
    "description": "LuxpowerTek Trip-10K là dòng biến tần Hybrid 3 pha pin áp cao (HV 100–700V) hiệu suất cao, giảm tổn thất dây dẫn và tăng hiệu quả chuyển đổi. Máy có 2 MPPT dòng 20A/20A công suất DC tối đa 15kW, công suất On-grid/Backup 10kW, dòng sạc/xả pin 25A/25A và hỗ trợ bám tải, xuất tải độc lập riêng biệt từng pha linh hoạt (0kW/5kW/5kW).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/Trip-10K-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "Trip-10K (3 Pha Áp Cao)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "10.000 W — 3 Pha (Lệch pha riêng biệt 0/5/5 kW)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "2 MPPT 20A / 20A — Công suất DC tối đa 15 kW"
      },
      {
        "label": "Pin lưu trữ áp cao (HV)",
        "value": "Lithium / Acquy 100 – 700 V — Dòng sạc/xả 25A / 25A"
      },
      {
        "label": "Tính năng điều khiển",
        "value": "Bám tải & chạy độc lập riêng biệt từng pha tùy chỉnh"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip-10k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/Trip-10K-1.jpg"
    ]
  },
  {
    "id": "luxpower-trip-15k",
    "sku": "Trip-15K",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao LuxpowerTek 15kW (Trip-15K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp cao Luxpower Trip-15K 15kW, pin 100–700V sạc/xả 50A/50A, 3 MPPT 40A/40A/40A DC max 22.5kW, lệch pha riêng biệt 0/7.5/7.5kW.",
    "description": "LuxpowerTek Trip-15K thuộc series Hybrid 3 pha áp cao công suất lớn, trang bị 3 kênh MPPT dòng cực cao 40A/40A/40A với tổng DC tối đa 22.5kW. Thiết bị hỗ trợ pin Lithium/Acquy dải 100–700V dòng sạc/xả 50A/50A, công suất On-grid/Backup 15kW cùng khả năng điều chỉnh công suất bám tải/độc lập riêng biệt từng pha (0kW/7.5kW/7.5kW).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/Trip-15K-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "Trip-15K (3 Pha Áp Cao)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "15.000 W — 3 Pha (Lệch pha riêng biệt 0/7.5/7.5 kW)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT 40A / 40A / 40A — Công suất DC tối đa 22.5 kW"
      },
      {
        "label": "Pin lưu trữ áp cao (HV)",
        "value": "Lithium / Acquy 100 – 700 V — Dòng sạc/xả 50A / 50A"
      },
      {
        "label": "Tính năng điều khiển",
        "value": "Bám tải & chạy độc lập riêng biệt từng pha tùy chỉnh"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip-15k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/Trip-15K-1.jpg"
    ]
  },
  {
    "id": "luxpower-trip-20k",
    "sku": "Trip-20K",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao LuxpowerTek 20kW (Trip-20K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp cao Luxpower Trip-20K 20kW, pin 100–700V sạc/xả 50A/50A, 3 MPPT 40A/40A/40A DC max 30kW, lệch pha 0/10/10kW.",
    "description": "LuxpowerTek Trip-20K cung cấp công suất 20kW 3 pha On-grid và Back-up kết hợp dải pin áp cao 100–700V dòng sạc/xả 50A/50A. Máy sở hữu 3 MPPT dòng 40A mỗi kênh đạt tổng công suất DC đầu vào tới 30kW, tùy chỉnh đa chế độ bám tải và xuất tải độc lập từng pha riêng biệt (0kW/10kW/10kW).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/Trip-20K-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "Trip-20K (3 Pha Áp Cao)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "20.000 W — 3 Pha (Lệch pha riêng biệt 0/10/10 kW)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT 40A / 40A / 40A — Công suất DC tối đa 30 kW"
      },
      {
        "label": "Pin lưu trữ áp cao (HV)",
        "value": "Lithium / Acquy 100 – 700 V — Dòng sạc/xả 50A / 50A"
      },
      {
        "label": "Tính năng điều khiển",
        "value": "Đa chế độ tùy chỉnh, bám tải & độc lập từng pha"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip-20k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/Trip-20K-1.jpg"
    ]
  },
  {
    "id": "luxpower-trip-25k",
    "sku": "Trip-25K",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao LuxpowerTek 25kW (Trip-25K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp cao Luxpower Trip-25K 25kW, pin 100–700V sạc/xả 50A/50A, 3 MPPT 40A/40A/40A DC max 37.5kW, lệch pha 0/12.5/12.5kW.",
    "description": "LuxpowerTek Trip-25K là biến tần Hybrid 3 pha áp cao công suất 25kW dành cho các hệ thống lưu trữ thương mại cỡ vừa. Máy trang bị 3 MPPT dòng 40A/40A/40A khai thác DC tới 37.5kW, tương thích pin 100–700V dòng sạc/xả 50A/50A và tùy chỉnh linh hoạt bám tải, chạy độc lập từng pha (0kW/12.5kW/12.5kW).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/trip630k-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "Trip-25K (3 Pha Áp Cao)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "25.000 W — 3 Pha (Lệch pha riêng biệt 0/12.5/12.5 kW)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT 40A / 40A / 40A — Công suất DC tối đa 37.5 kW"
      },
      {
        "label": "Pin lưu trữ áp cao (HV)",
        "value": "Lithium / Acquy 100 – 700 V — Dòng sạc/xả 50A / 50A"
      },
      {
        "label": "Tính năng điều khiển",
        "value": "Đa chế độ tùy chỉnh, bám tải & độc lập từng pha"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip-25k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/trip630k-Photoroom-1.jpg"
    ]
  },
  {
    "id": "luxpower-trip-30k",
    "sku": "Trip-30K",
    "name": "Biến Tần Hybrid 3 Pha Áp Cao LuxpowerTek 30kW (Trip-30K)",
    "brand": "Luxpower",
    "category": "inverter",
    "categoryLabel": "Biến Tần Inverter",
    "shortDesc": "Inverter Hybrid 3 pha áp cao Luxpower Trip-30K 30kW, pin 100–700V sạc/xả lớn 75A/75A, 3 MPPT 40A/40A/40A DC max 45kW, lệch pha 0/15/15kW.",
    "description": "LuxpowerTek Trip-30K là model đầu bảng dòng Hybrid 3 pha áp cao (HV), đáp ứng 30kW công suất hòa lưới và dự phòng cho nhà xưởng, khách sạn và dự án C&I. Máy tích hợp 3 MPPT 40A/40A/40A nhận công suất DC lên tới 45kW, nâng cấp dòng sạc/xả pin áp cao (100–700V) đạt 75A/75A và xuất tải độc lập riêng biệt từng pha tới 15kW (0/15/15kW).",
    "image": "https://luxpower.vn/wp-content/uploads/2025/03/trip630k-Photoroom-1.jpg",
    "warranty": "Bảo hành chính hãng 7 năm",
    "availability": "Sẵn hàng tại kho",
    "specs": [
      {
        "label": "Hãng sản xuất",
        "value": "LuxpowerTek"
      },
      {
        "label": "Model",
        "value": "Trip-30K (3 Pha Áp Cao)"
      },
      {
        "label": "Công suất On-grid / Back-up",
        "value": "30.000 W — 3 Pha (Lệch pha riêng biệt 0/15/15 kW)"
      },
      {
        "label": "Đầu vào PV & MPPT",
        "value": "3 MPPT 40A / 40A / 40A — Công suất DC tối đa 45 kW"
      },
      {
        "label": "Pin lưu trữ áp cao (HV)",
        "value": "Lithium / Acquy 100 – 700 V — Dòng sạc/xả 75A / 75A"
      },
      {
        "label": "Tính năng điều khiển",
        "value": "Đa chế độ tùy chỉnh, bám tải & độc lập từng pha"
      },
      {
        "label": "Bảo hành",
        "value": "7 năm (+3 năm lên 10 năm khi dùng Pin HinaESS / LuxPower)"
      }
    ],
    "variants": [
      {
        "id": "luxpower-trip-30k-std",
        "label": "Bộ",
        "priceVnd": 0,
        "specHighlight": "Chính Hãng LuxpowerTek (CO/CQ Đầy Đủ)"
      }
    ],
    "images": [
      "https://luxpower.vn/wp-content/uploads/2025/03/trip630k-Photoroom-1.jpg"
    ]
  }
];
