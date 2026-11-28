import { IMPORTED_CATEGORY_TREE, IMPORTED_PRODUCTS } from './importedCatalog.ts';

export type ProductCategory = 'all' | (string & {});

export interface CategoryMenuBranch {
  id: string;
  label: string;
  description: string;
  brands: string[];
}

export interface ProductVariant {
  id: string;
  label: string;
  priceVnd: number;
  specHighlight: string;
}

export interface SolarProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  categoryLabel: string;
  shortDesc: string;
  description: string;
  image?: string;
  images?: string[];
  customIllustration?: 'smart-meter' | 'ac-dc-box' | 'mounting-rail';
  warranty: string;
  availability: string;
  specs: { label: string; value: string }[];
  variants: ProductVariant[];
}

export interface SunRegion {
  id: string;
  label: string;
  sunHours: number;
  note: string;
}

export interface SolarEstimateResult {
  monthlyBillVnd: number;
  monthlyKwh: number;
  requiredKwp: number;
  generatedKwh: number;
  panelCount: number;
  installedKwp: number;
  storageCostVnd: number;
  noStorageCostVnd: number;
  annualSavingsVnd: number;
  paybackStorageYears: number;
  paybackNoStorageYears: number;
  roofAreaSqm: number;
  co2ReducedKgYear: number;
  recommendedHybridInverter: string;
  recommendedOnGridInverter: string;
  recommendedBatteryKwh: string;
}

export interface TurnkeyPackage {
  id: string;
  name: string;
  subtitle: string;
  capacityKwp: number;
  monthlyBillRange: string;
  systemType: 'storage' | 'no-storage';
  systemTypeLabel: string;
  priceVnd: number;
  monthlyGenerationKwh: string;
  inverterModel: string;
  batterySpec: string;
  panelSpec: string;
  warranty: string;
  highlights: string[];
  featured?: boolean;
}

export interface CustomerInstallation {
  id: string;
  customerName: string;
  location: string;
  systemTitle: string;
  beforeBill: string;
  afterBill: string;
  quote: string;
  installedDate: string;
}

/**
 * Cây danh mục Sản phẩm chuẩn cho menu sổ xuống & bộ lọc cửa hàng:
 * Loại sản phẩm -> Hãng sản xuất
 */
export const PRODUCT_CATEGORY_TREE: CategoryMenuBranch[] = IMPORTED_CATEGORY_TREE;

export const SUN_REGIONS: SunRegion[] = [
  {
    id: 'standard',
    label: 'Tiêu chuẩn (4,5h nắng)',
    sunHours: 4.5,
    note: 'Mức bức xạ chuẩn tính dự toán toàn quốc (135 kWh/kWp/tháng)',
  },
  {
    id: 'south',
    label: 'Miền Nam (4,8h nắng)',
    sunHours: 4.8,
    note: 'TP.HCM, Đông Nam Bộ & Tây Nam Bộ nắng ổn định quanh năm',
  },
  {
    id: 'central',
    label: 'Miền Trung (4,2h nắng)',
    sunHours: 4.2,
    note: 'Đà Nẵng, Khánh Hòa, Bình Định, Tây Nguyên bức xạ cao',
  },
  {
    id: 'north',
    label: 'Miền Bắc (3,6h nắng)',
    sunHours: 3.6,
    note: 'Hà Nội, Hải Phòng, Quảng Ninh tính trung bình cả mùa đông',
  },
];

export const QUICK_BILL_PRESETS = [
  { label: '1,5 triệu', value: 1_500_000 },
  { label: '3 triệu', value: 3_000_000 },
  { label: '5 triệu', value: 5_000_000 },
  { label: '8 triệu', value: 8_000_000 },
  { label: '15 triệu', value: 15_000_000 },
];

export const ELECTRICITY_RATE_VND = 2700;
export const PANEL_WATTAGE_KW = 0.6;
export const STORAGE_UNIT_PRICE_VND = 15_000_000;
export const NO_STORAGE_UNIT_PRICE_VND = 9_000_000;

export function calculateSolarEstimate(
  monthlyBillVnd: number,
  sunHoursPerDay: number = 4.5
): SolarEstimateResult {
  const safeBill = Math.max(0, Math.round(monthlyBillVnd));
  if (safeBill === 0) {
    return {
      monthlyBillVnd: 0,
      monthlyKwh: 0,
      requiredKwp: 0,
      generatedKwh: 0,
      panelCount: 0,
      installedKwp: 0,
      storageCostVnd: 0,
      noStorageCostVnd: 0,
      annualSavingsVnd: 0,
      paybackStorageYears: 0,
      paybackNoStorageYears: 0,
      roofAreaSqm: 0,
      co2ReducedKgYear: 0,
      recommendedHybridInverter: 'SolaX X1-Hybrid 5.0kW G4',
      recommendedOnGridInverter: 'SolaX X1-Boost 5.0kW G4',
      recommendedBatteryKwh: 'SolaX T-BAT T30 · 6.1 kWh',
    };
  }

  const monthlyYieldPerKwp = sunHoursPerDay * 30;
  const rawMonthlyKwh = safeBill / ELECTRICITY_RATE_VND;
  const monthlyKwh = Math.round(rawMonthlyKwh);
  const rawRequiredKwp = rawMonthlyKwh / monthlyYieldPerKwp;
  const requiredKwp = Number(rawRequiredKwp.toFixed(2));
  const generatedKwh = monthlyKwh;

  const panelCount = Math.max(2, Math.ceil(requiredKwp / PANEL_WATTAGE_KW));
  const installedKwp = Number((panelCount * PANEL_WATTAGE_KW).toFixed(1));

  const storageCostVnd = Math.round(installedKwp * STORAGE_UNIT_PRICE_VND);
  const noStorageCostVnd = Math.round(installedKwp * NO_STORAGE_UNIT_PRICE_VND);

  const annualSavingsVnd = safeBill * 12;
  const paybackStorageYears = Number((storageCostVnd / annualSavingsVnd).toFixed(1));
  const paybackNoStorageYears = Number((noStorageCostVnd / annualSavingsVnd).toFixed(1));
  const roofAreaSqm = Math.ceil(panelCount * 2.6);
  const co2ReducedKgYear = Math.round(generatedKwh * 12 * 0.68);

  let recommendedHybridInverter = 'SolaX X1-Hybrid 5.0kW G4 (1 pha)';
  let recommendedOnGridInverter = 'SolaX X1-Boost 5.0kW G4 (1 pha)';
  let recommendedBatteryKwh = 'SolaX T-BAT T30 · 6.1 kWh';

  if (installedKwp > 5.5 && installedKwp <= 9.0) {
    recommendedHybridInverter = 'SolaX X1-Hybrid 8.0kW G4 (1 pha)';
    recommendedOnGridInverter = 'SolaX X1-Boost 8.0kW G4 (1 pha)';
    recommendedBatteryKwh = 'SolaX T-BAT T30 · 9.2 kWh';
  } else if (installedKwp > 9.0 && installedKwp <= 13.5) {
    recommendedHybridInverter = 'SolaX X3-Hybrid 10.0kW G4 (3 pha)';
    recommendedOnGridInverter = 'SolaX X3-MIC 10.0kW G2 (3 pha)';
    recommendedBatteryKwh = 'SolaX T-BAT T30 · 12.3 kWh';
  } else if (installedKwp > 13.5) {
    recommendedHybridInverter = 'SolaX X3-Hybrid 15.0kW G4 (3 pha)';
    recommendedOnGridInverter = 'SolaX X3-PRO 15.0kW G2 (3 pha)';
    recommendedBatteryKwh = 'SolaX T-BAT T30 · 18.4 kWh';
  }

  return {
    monthlyBillVnd: safeBill,
    monthlyKwh,
    requiredKwp,
    generatedKwh,
    panelCount,
    installedKwp,
    storageCostVnd,
    noStorageCostVnd,
    annualSavingsVnd,
    paybackStorageYears,
    paybackNoStorageYears,
    roofAreaSqm,
    co2ReducedKgYear,
    recommendedHybridInverter,
    recommendedOnGridInverter,
    recommendedBatteryKwh,
  };
}

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(amount));
}

export function formatNumber(amount: number, decimals = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export const SOLAX_PRODUCTS: SolarProduct[] = IMPORTED_PRODUCTS;

export const TURNKEY_PACKAGES: TurnkeyPackage[] = [
  {
    id: 'pkg-family-ongrid',
    name: 'Gói Gia Đình Tiết Kiệm',
    subtitle: 'Hệ không lưu trữ · Hòa lưới bám tải SolaX',
    capacityKwp: 6.0,
    monthlyBillRange: 'Hóa đơn 2 – 2,5 triệu/tháng',
    systemType: 'no-storage',
    systemTypeLabel: 'Không lưu trữ',
    priceVnd: 54_000_000,
    monthlyGenerationKwh: '750 – 850 kWh/tháng',
    inverterModel: 'SolaX X1-Boost 5.0kW G4',
    batterySpec: 'Không pin lưu trữ (Hòa lưới bám tải)',
    panelSpec: '10 tấm AE Solar / Astronergy 600Wp',
    warranty: 'Bảo hành hệ thống 5 năm · Tấm pin 30 năm',
    highlights: [
      'Cắt giảm 60–75% hóa đơn điện ban ngày',
      'Thời gian hoàn vốn siêu nhanh chỉ ~2,1 năm',
      'Trọn gói khung nhôm, tủ điện AC/DC, nhân công lắp đặt',
    ],
  },
  {
    id: 'pkg-villa-hybrid',
    name: 'Gói Tiêu Chuẩn Tự Chủ 24/7',
    subtitle: 'Hệ có lưu trữ · SolaX Hybrid + Pin Triple Power',
    capacityKwp: 8.4,
    monthlyBillRange: 'Hóa đơn ~3 triệu/tháng',
    systemType: 'storage',
    systemTypeLabel: 'Có lưu trữ Hybrid',
    priceVnd: 126_000_000,
    monthlyGenerationKwh: '1,100 – 1,180 kWh/tháng',
    inverterModel: 'SolaX X1-Hybrid 8.0kW G4',
    batterySpec: 'Pin SolaX T-BAT LFP 9.2 kWh',
    panelSpec: '14 tấm AE Solar / Astronergy 600Wp',
    warranty: 'Bảo hành Inverter & Pin 10 năm · Tấm pin 30 năm',
    highlights: [
      'Tối ưu cho hóa đơn 3 triệu/tháng (1,111 kWh)',
      'Tự động cấp điện dự phòng <10ms khi cúp điện lưới',
      'Lưu điện mặt trời ban ngày để dùng điều hòa ban đêm',
    ],
    featured: true,
  },
  {
    id: 'pkg-business-3phase',
    name: 'Gói Biệt Thự & Kinh Doanh',
    subtitle: 'Hệ có lưu trữ 3 pha · SolaX X3-Hybrid G4',
    capacityKwp: 15.0,
    monthlyBillRange: 'Hóa đơn 5,5 – 7 triệu/tháng',
    systemType: 'storage',
    systemTypeLabel: 'Lưu trữ 3 Pha',
    priceVnd: 225_000_000,
    monthlyGenerationKwh: '1,950 – 2,100 kWh/tháng',
    inverterModel: 'SolaX X3-Hybrid 15.0kW G4',
    batterySpec: 'Pin SolaX T-BAT / Dyness LFP 15.4 kWh',
    panelSpec: '25 tấm AE Solar / Astronergy 600Wp',
    warranty: 'Bảo hành Inverter & Pin 10 năm · Bảo dưỡng định kỳ',
    highlights: [
      'Chạy ổn định thang máy, máy lạnh trung tâm & thiết bị 3 pha',
      'Giám sát chi tiết từng pha trên ứng dụng SolaX Cloud',
      'Hỗ trợ thiết kế 3D mái và thủ tục kỹ thuật trọn gói',
    ],
  },
];

export const CUSTOMER_INSTALLATIONS: CustomerInstallation[] = [
  {
    id: 'case-1',
    customerName: 'Anh Nguyễn Minh Tuấn',
    location: 'TP. Thủ Đức, TP.HCM',
    systemTitle: 'Hệ SolaX Hybrid 8.4 kWp + Lưu trữ 9.2 kWh',
    beforeBill: '3,250,000 đ/tháng',
    afterBill: '310,000 đ/tháng',
    quote:
      'Đội ngũ An Vui Solar tính dự toán rất sát thực tế. Lắp xong trong 2 ngày, tủ điện đi dây gọn đẹp. Mùa nóng vừa rồi nhà bật 3 máy lạnh cả tối vẫn không lo tiền điện bậc 6.',
    installedDate: 'Tháng 05/2026',
  },
  {
    id: 'case-2',
    customerName: 'Chị Trần Thị Bích Hằng',
    location: 'Quận Sơn Trà, Đà Nẵng',
    systemTitle: 'Hệ SolaX X1-Boost 6.0 kWp + Tấm pin AE Solar',
    beforeBill: '2,400,000 đ/tháng',
    afterBill: '680,000 đ/tháng',
    quote:
      'Văn phòng nhỏ làm việc ban ngày nên kỹ sư khuyên lắp hệ không lưu trữ SolaX để tối ưu vốn. Chi phí đầu tư hợp lý mà app SolaX Cloud xem sản lượng từng giờ rất dễ hiểu.',
    installedDate: 'Tháng 07/2026',
  },
  {
    id: 'case-3',
    customerName: 'Anh Phạm Hoàng Dũng',
    location: 'Long Biên, Hà Nội',
    systemTitle: 'Hệ SolaX X3-Hybrid 12.0 kWp + Pin Dyness 10.24 kWh',
    beforeBill: '5,100,000 đ/tháng',
    afterBill: '790,000 đ/tháng',
    quote:
      'Thích nhất là hôm khu vực mất điện luân phiên mà cả nhà không hề hay biết vì Inverter SolaX chuyển nguồn gần như tức thì. Bảo hành chính hãng đầy đủ giấy tờ CO/CQ.',
    installedDate: 'Tháng 09/2026',
  },
];
