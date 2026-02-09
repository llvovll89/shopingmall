export const translations = {
  ko: {
    // Header
    newArrivals: '신상품',
    accessories: '액세서리',
    collections: '컬렉션',
    lookbook: '룩북',

    // Home
    essentials: '필수 아이템',
    newCollection: '새로운\n컬렉션',
    exploreNow: '지금 둘러보기',

    // Product
    addToCart: '장바구니',
    outOfStock: '품절',

    // Footer
    shop: '쇼핑',
    allProducts: '전체 상품',
    electronics: '전자제품',
    footwear: '신발',
    support: '고객지원',
    contactUs: '문의하기',
    faq: '자주 묻는 질문',
    shippingInfo: '배송 정보',
    returns: '반품/교환',
    newsletter: '뉴스레터',
    subscribeText: '특별 혜택을 받아보세요',
    yourEmail: '이메일을 입력하세요',
    subscribe: '구독하기',
    allRightsReserved: '모든 권리 보유.',
    modernExperience: '현대적이고 미니멀한 쇼핑 경험',

    // Categories
    Accessories: '액세서리',
    Footwear: '신발',
    Electronics: '전자제품',
    Bags: '가방',
  },
  en: {
    // Header
    newArrivals: 'NEW ARRIVALS',
    accessories: 'ACCESSORIES',
    collections: 'COLLECTIONS',
    lookbook: 'LOOKBOOK',

    // Home
    essentials: 'ESSENTIALS',
    newCollection: 'NEW\nCOLLECTION',
    exploreNow: 'EXPLORE NOW',

    // Product
    addToCart: 'Add to Cart',
    outOfStock: 'Out of Stock',

    // Footer
    shop: 'Shop',
    allProducts: 'All Products',
    electronics: 'Electronics',
    footwear: 'Footwear',
    support: 'Support',
    contactUs: 'Contact Us',
    faq: 'FAQ',
    shippingInfo: 'Shipping Info',
    returns: 'Returns',
    newsletter: 'Newsletter',
    subscribeText: 'Subscribe to get special offers',
    yourEmail: 'Your email',
    subscribe: 'Subscribe',
    allRightsReserved: 'All rights reserved.',
    modernExperience: 'Modern minimalist shopping experience',

    // Categories
    Accessories: 'Accessories',
    Footwear: 'Footwear',
    Electronics: 'Electronics',
    Bags: 'Bags',
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.ko;
