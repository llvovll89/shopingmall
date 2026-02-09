export const translations = {
  ko: {
    // Header
    newArrivals: '신상품',
    accessories: '액세서리',
    collections: '컬렉션',
    lookbook: '룩북',
    products: '상품',
    search: '검색',
    myOrders: '내 주문',
    admin: '관리자',

    // Home
    essentials: '필수 아이템',
    newCollection: '새로운\n컬렉션',
    exploreNow: '지금 둘러보기',

    // Product
    addToCart: '장바구니',
    outOfStock: '품절',
    inStock: '재고있음',
    description: '상품설명',
    relatedProducts: '관련 상품',
    back: '뒤로가기',

    // Search
    searchPlaceholder: '상품을 검색하세요...',
    filters: '필터',
    priceRange: '가격 범위',
    category: '카테고리',
    allCategories: '전체 카테고리',
    inStockOnly: '재고 있는 상품만',
    productsFound: '개 상품',
    noProductsFound: '검색 결과가 없습니다',

    // Cart & Checkout
    cart: '장바구니',
    emptyCart: '장바구니가 비어있습니다',
    continueShopping: '쇼핑 계속하기',
    checkout: '주문하기',
    subtotal: '소계',
    shipping: '배송비',
    total: '총액',
    free: '무료',
    placeOrder: '주문 완료',
    processing: '처리중...',

    // Order
    orders: '주문',
    orderHistory: '주문 내역',
    orderDetail: '주문 상세',
    orderSummary: '주문 요약',
    orderItems: '주문 상품',
    backToOrders: '주문 목록으로',
    noOrders: '주문 내역이 없습니다',
    startShopping: '쇼핑 시작하기',

    // Shipping
    shippingInfo: '배송 정보',
    name: '이름',
    email: '이메일',
    phone: '전화번호',
    address: '주소',
    city: '도시',
    postalCode: '우편번호',

    // Auth
    login: '로그인',
    logout: '로그아웃',
    signIn: '로그인',
    password: '비밀번호',

    // Footer
    shop: '쇼핑',
    allProducts: '전체 상품',
    electronics: '전자제품',
    footwear: '신발',
    support: '고객지원',
    contactUs: '문의하기',
    faq: '자주 묻는 질문',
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
    products: 'PRODUCTS',
    search: 'SEARCH',
    myOrders: 'MY ORDERS',
    admin: 'ADMIN',

    // Home
    essentials: 'ESSENTIALS',
    newCollection: 'NEW\nCOLLECTION',
    exploreNow: 'EXPLORE NOW',

    // Product
    addToCart: 'Add to Cart',
    outOfStock: 'Out of Stock',
    inStock: 'In Stock',
    description: 'Description',
    relatedProducts: 'Related Products',
    back: 'Back',

    // Search
    searchPlaceholder: 'Search for products...',
    filters: 'Filters',
    priceRange: 'Price Range',
    category: 'Category',
    allCategories: 'All Categories',
    inStockOnly: 'In Stock Only',
    productsFound: 'products found',
    noProductsFound: 'No products found',

    // Cart & Checkout
    cart: 'Cart',
    emptyCart: 'Your cart is empty',
    continueShopping: 'Continue Shopping',
    checkout: 'Checkout',
    subtotal: 'Subtotal',
    shipping: 'Shipping',
    total: 'Total',
    free: 'Free',
    placeOrder: 'Place Order',
    processing: 'Processing...',

    // Order
    orders: 'Orders',
    orderHistory: 'Order History',
    orderDetail: 'Order Detail',
    orderSummary: 'Order Summary',
    orderItems: 'Order Items',
    backToOrders: 'Back to Orders',
    noOrders: 'No orders yet',
    startShopping: 'Start Shopping',

    // Shipping
    shippingInfo: 'Shipping Information',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    city: 'City',
    postalCode: 'Postal Code',

    // Auth
    login: 'Login',
    logout: 'Logout',
    signIn: 'Sign In',
    password: 'Password',

    // Footer
    shop: 'Shop',
    allProducts: 'All Products',
    electronics: 'Electronics',
    footwear: 'Footwear',
    support: 'Support',
    contactUs: 'Contact Us',
    faq: 'FAQ',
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
