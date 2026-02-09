# 현대적인 이커머스 플랫폼

React 19, TypeScript, Tailwind CSS로 구축된 현대적이고 반응형인 전자상거래 웹 애플리케이션입니다. 다크모드, 다국어 지원(한국어/영어), 장바구니 관리, 카테고리별 상품 필터링 기능을 제공합니다.

## 주요 기능

- **현대적인 UI/UX**: 깔끔하고 미니멀한 디자인과 부드러운 애니메이션 및 전환 효과
- **다크모드**: 라이트/다크 테마 전환 및 설정 저장 기능
- **다국어 지원**: 한국어와 영어 완벽 지원
- **장바구니**: 상품 추가, 삭제 및 수량 관리
- **카테고리 필터링**: 액세서리, 신발, 전자제품, 가방별 상품 분류
- **반응형 디자인**: 모바일, 태블릿, 데스크탑 최적화
- **타입 안정성**: TypeScript로 구축하여 향상된 개발 경험 제공
- **빠른 개발**: Vite 기반 HMR(Hot Module Replacement)

## 기술 스택

### 핵심 기술

- **React** 19.2.0 - 최신 기능을 갖춘 UI 프레임워크
- **TypeScript** 5.9.3 - 타입 안전 JavaScript
- **Vite** 7.2.4 - 차세대 프론트엔드 빌드 도구
- **Tailwind CSS** 4.1.18 - 유틸리티 우선 CSS 프레임워크

### 라이브러리 및 도구

- **React Router DOM** 7.13.0 - 클라이언트 사이드 라우팅
- **Lucide React** 0.563.0 - 아이콘 라이브러리
- **ESLint** 9.39.1 - 코드 품질 및 린팅
- **TypeScript ESLint** - 타입 인식 린팅 규칙

## 프로젝트 구조

```
shopingmall/
├── src/
│   ├── assets/           # 정적 자산 (폰트, 스타일)
│   │   └── styles/
│   │       ├── font.css
│   │       └── index.css
│   ├── components/       # 재사용 가능한 컴포넌트
│   │   ├── layout/
│   │   │   ├── Header.tsx      # 헤더 (네비게이션, 다크모드, 언어 전환)
│   │   │   └── Footer.tsx      # 푸터
│   │   ├── product/
│   │   │   ├── ProductCard.tsx # 상품 카드
│   │   │   └── ProductList.tsx # 상품 목록
│   │   └── cart/
│   │       └── CartItem.tsx    # 장바구니 아이템
│   ├── pages/            # 페이지 컴포넌트
│   │   ├── Home.tsx            # 홈 페이지
│   │   ├── Products.tsx        # 전체 상품 페이지
│   │   └── Cart.tsx            # 장바구니 페이지
│   ├── data/             # 정적 데이터
│   │   └── products.ts         # 상품 데이터
│   ├── types/            # TypeScript 타입 정의
│   │   └── productDto.ts
│   ├── i18n/             # 다국어 지원
│   │   ├── LanguageContext.tsx # 언어 Context
│   │   └── translations.ts     # 번역 데이터
│   ├── App.tsx           # 메인 앱 컴포넌트
│   └── main.tsx          # 애플리케이션 진입점
├── public/               # 공개 자산
├── index.html            # HTML 진입점
├── vite.config.ts        # Vite 설정
├── tsconfig.json         # TypeScript 설정
└── package.json          # 프로젝트 의존성
```

## 라우트

| 경로 | 컴포넌트 | 설명 |
|------|---------|------|
| `/` | Home | 추천 상품이 포함된 랜딩 페이지 |
| `/products` | Products | 카테고리 필터가 있는 전체 상품 카탈로그 |
| `/cart` | Cart | 주문 요약이 포함된 장바구니 |

## 데이터 모델

### Product (상품)

```typescript
interface Product {
  id: number;           // 고유 식별자
  name: string;         // 상품명
  price: number;        // 가격 (USD)
  description: string;  // 상품 설명
  category: string;     // 상품 카테고리
  image: string;        // 상품 이미지 URL
  inStock: boolean;     // 재고 상태
}
```

### CartItem (장바구니 아이템)

```typescript
interface CartItem extends Product {
  quantity: number;     // 장바구니 수량
}
```

## 상세 기능

### 다크모드

- localStorage를 사용한 테마 설정 저장
- 라이트/다크 모드 간 부드러운 전환
- Tailwind CSS 다크모드 클래스 활용

### 다국어 지원

- Context 기반 언어 관리
- 지원 언어: 한국어(ko), 영어(en)
- 확장 가능한 번역 시스템
- 언어 설정 저장 기능

### 장바구니

- 상품 추가 기능
- 수량 조정 (증가/감소)
- 아이템 삭제
- 자동 가격 계산
- 소계, 배송비, 총액 표시
- 무료 배송 기준 ($200 이상)

### 카테고리 필터링

- 전체 상품, 액세서리, 신발, 전자제품, 가방별 필터링
- 카테고리별 상품 개수 동적 표시
- 부드러운 필터링 전환

## 개발 가이드라인

### 코드 스타일

- TypeScript 모범 사례 준수
- 훅을 사용한 함수형 컴포넌트 사용
- 적절한 prop 타입 구현
- 컴포넌트 모듈성 유지

### ESLint 설정

프로젝트는 TypeScript 인식 규칙이 적용된 ESLint를 사용합니다. 프로덕션 애플리케이션의 경우 타입 체크 설정을 활성화하는 것을 고려하세요:

```js
// eslint.config.js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      // 또는 tseslint.configs.strictTypeChecked
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

## 향후 개선 사항

- [ ] 백엔드 API 통합
- [ ] 사용자 인증 및 권한 부여
- [ ] 상품 상세 페이지
- [ ] 결제 처리 (Stripe/PayPal)
- [ ] 주문 관리 시스템
- [ ] 상품 검색 기능
- [ ] 사용자 리뷰 및 평점
- [ ] 위시리스트 기능
- [ ] 데이터베이스 통합
- [ ] 관리자 대시보드

## 성능

- 초고속 개발을 위한 Vite 빌드
- React 19 최적화
- 최소 CSS 번들 크기를 위한 Tailwind CSS
- 이미지 지연 로딩 지원
- 코드 분할 준비 완료

## 브라우저 지원

- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)

---

React + TypeScript + Vite로 제작되었습니다.
