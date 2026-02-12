// Business Configuration Constants
export const SITE_CONFIG = {
  en: {
    name: 'Duong Pham',
    title: 'Professional Repair Services',
    description:
      'Repair services including home appliances, car interiors, and quail business support',

    allRight:
      'All rights reserved.\nDesigned & developed by Phạm Dương — 0935443314',
  },
  vi: {
    name: 'Phạm Dương',
    title: 'Dịch vụ sửa chữa',
    description:
      'Dịch vụ sửa chữa bao gồm thiết bị gia dụng, nội thất ô tô và hỗ trợ kinh doanh chim cút.',
    allRight: 'Thiết kế & xây dựng website bởi Phạm Dương — 0935443314',
  },
}

export const BUSINESS_INFO = {
  fullAddress: '1004B Quang Trung, Quảng Ngãi, Vietnam',
  city: 'Quảng Ngãi',
  country: 'Vietnam',
  phoneNumber: '+84935443314',
  phoneNumberFormatted: '(+84) 905 773 065',
  email: 'pduongpdu99@gmail.com',
  designer: 'Phạm Dương',
  designerPhone: '0935443314',
}

export const MAP_CONFIG = {
  address: '1004B Quang Trung, Quảng Ngãi, Vietnam',
  latitude: 15.1202,
  longitude: 108.8043,
  zoom: 15,
  embedUrl: `https://www.google.com/maps?q=${encodeURIComponent('1004B Quang Trung, Quảng Ngãi, Vietnam')}&output=embed`,
}

export const SOCIAL_LINKS = {
  phone: `tel:${BUSINESS_INFO.phoneNumber}`,
  zalo: `https://zalo.me/${BUSINESS_INFO.phoneNumber.replace(/[^0-9]/g, '')}`,
}

export const SEO_DEFAULT = {
  twitterCard: 'summary_large_image',
  ogImage: '/og-image.jpg',
}

export const THEME = {
  primary: '#3B82F6', // blue-500
  primaryDark: '#1E40AF', // blue-800
  secondary: '#E0F2FE', // blue-50
  accent: '#0EA5E9', // cyan-400
}

// Services Data
export const SERVICE_DATA = {
  appliance: {
    slug: {
      vi: 'sua-do-dien-gia-dung',
      en: 'home-appliance-repair',
    },
    image: '/images/appliance-repair.jpg',
    icon: '🔧',
    services: [
      // {
      //   vi: 'Sửa Chữa Tủ Lạnh',
      //   en: 'Refrigerator Repair',
      // },
      {
        vi: 'Sửa Chữa Máy Giặt',
        en: 'Washing Machine Repair',
      },
      {
        vi: 'Sửa Chữa Lò Vi Sóng',
        en: 'Microwave Repair',
      },
      {
        vi: 'Sửa Chữa Điều Hòa',
        en: 'Air Conditioner Repair',
      },
      {
        vi: 'Sửa Chữa Tivi',
        en: 'Television Repair',
      },
      {
        vi: 'Sửa Chữa Bình Nóng Lạnh',
        en: 'Water Heater Repair',
      },
    ],
  },
  carInterior: {
    slug: {
      vi: 'car-interior',
      en: 'car-interior',
    },
    image: '/images/car-interior.jpg',
    icon: '🚗',
    services: [
      {
        vi: 'Lắp Ghế Nỉ',
        en: 'Fabric Seat Installation',
      },
      {
        vi: 'Lắp Ghế Da',
        en: 'Leather Seat Installation',
      },
      {
        vi: 'Lắp Đường Ống Khí',
        en: 'Gas Tubing Installation',
      },
      {
        vi: 'Lắp Hệ Thống Âm Thanh',
        en: 'Audio System Installation',
      },
      {
        vi: 'Lắp Đặt Nội Thất Tùy Chỉnh',
        en: 'Custom Interior Installation',
      },
    ],
  },
  quailBusiness: {
    slug: {
      vi: 'quail-business',
      en: 'quail-business',
    },
    image: '/images/quail-business.jpg',
    icon: '🐦',
    services: [
      {
        vi: 'Cung Cấp Chim Cút Giống',
        en: 'Breeding Quail Supply',
      },
      {
        vi: 'Tư Vấn Kỹ Thuật Nuôi',
        en: 'Farming Technique Consultation',
      },
      {
        vi: 'Xây Dựng Chuồng Chim',
        en: 'Quail House Construction',
      },
      {
        vi: 'Hỗ Trợ Bán Hàng',
        en: 'Sales Support',
      },
      {
        vi: 'Cung Cấp Thức Ăn Chất Lượng',
        en: 'Quality Feed Supply',
      },
    ],
  },
}

// FAQ Data
export const FAQ_DATA = [
  {
    vi: {
      question: 'Bạn cung cấp dịch vụ gì?',
      answer:
        'Chúng tôi cung cấp ba dịch vụ chính: sửa chữa đồ điện gia dụng, nội thất ô tô, và hỗ trợ kinh doanh chim cút.',
    },
    en: {
      question: 'What services do you provide?',
      answer:
        'We provide three main services: home appliance repair, car interior installation, and quail business support.',
    },
  },
  {
    vi: {
      question: 'Giờ làm việc của bạn là gì?',
      answer:
        'Chúng tôi hoạt động từ thứ Hai đến thứ Bảy. Vui lòng liên hệ để biết giờ cụ thể.',
    },
    en: {
      question: 'What are your business hours?',
      answer:
        'We operate Monday through Saturday. Please contact us for specific hours.',
    },
  },
  {
    vi: {
      question: 'Bạn có cung cấp bảo hành không?',
      answer:
        'Có, tất cả các dịch vụ sửa chữa của chúng tôi đều được bảo hành. Liên hệ với chúng tôi để biết chi tiết.',
    },
    en: {
      question: 'Do you offer warranties?',
      answer:
        'Yes, all our repair services come with a warranty. Contact us for details.',
    },
  },
]

// Navigation Links
export const NAV_LINKS = {
  vi: [
    { href: '/vi', label: 'Trang chủ' },
    { href: '/vi/home-appliance-repair', label: 'Sửa Đồ Điện Gia Dụng' },
    { href: '/vi/car-interior', label: 'Nội Thất Ô Tô' },
    { href: '/vi/quail-business', label: 'Kinh Doanh Chim Cút' },
    { href: '/vi/contact', label: 'Liên Hệ' },
  ],
  en: [
    { href: '/en', label: 'Home' },
    { href: '/en/home-appliance-repair', label: 'Appliance Repair' },
    { href: '/en/car-interior', label: 'Car Interior' },
    { href: '/en/quail-business', label: 'Quail Business' },
    { href: '/en/contact', label: 'Contact' },
  ],
}
