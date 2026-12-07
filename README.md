# 🏢 B2B SaaS Dashboard Project
> **Supabase**와 **Next.js**를 활용한 기업용 데이터 관리 및 분석 대시보드 시스템입니다.  
> 단순한 기능 구현을 넘어, **확장 가능한 아키텍처 설계**와 **서버 상태 관리 최적화**에 집중했습니다.

<br/>

## 🔗 링크 및 테스트 계정
- **배포 링크**: [Dashboard 바로가기](https://my-baas-project.vercel.app/dashboard)
- **테스트 계정**: 
  - **ID**: `admin@test.com`
  - **PW**: `admin`

<br/>

## 🛠 Tech Stack
| 분류 | 기술 |
| :--- | :--- |
| **Framework** | **Next.js 16 (App Router)**, **React 19** |
| **Language** | **TypeScript** |
| **State** | **Zustand**, **TanStack Query (React Query)** |
| **Backend** | **Supabase** (Auth, Database, Real-time) |
| **Library** | **dnd-kit** (Kanban), **Recharts** (Analytics), **Tailwind CSS** |

<br/>

## ✨ Key Features

### 1. 실시간 데이터 대시보드
- **Supabase Real-time**: 데이터 변경 사항을 실시간으로 감지하여 UI 업데이트.
- **Dynamic CRUD**: 게시글 생성/수정/삭제 및 검색, 상태별 필터링 기능.
- **상태 최적화**: TanStack Query를 사용하여 캐싱 및 서버 데이터 동기화 최적화.

### 2. 인터랙티브 칸반 보드
- **Drag & Drop**: `dnd-kit`을 활용한 직관적인 태스크 상태 전환.
- **Optimistic Updates**: 데이터 변경 시 즉각적인 UI 반응으로 사용자 경험 향상.

### 3. 통계 및 데이터 분석
- **Visual Analytics**: `Recharts` 라이브러리를 이용한 상태별 게시글 비율 시각화.
- **Summary Cards**: 전체/활성/대기/종료 상태를 한눈에 파악하는 요약 카드 UI.

<br/>

## 📂 Project Structure
```text
src/
 ├── proxy.ts              # 요청 단계 인증 체크 (Next.js 16 Proxy)
 ├── app/                  # Next.js App Router (Pages & Layouts)
 ├── components/           # 관심사 분리에 따른 컴포넌트 관리
 │    ├── auth/            # 로그인·회원가입 폼
 │    ├── dashboard/       # 게시판 및 상세 모달
 │    ├── kanban/          # 칸반 카드
 │    ├── layout/          # Header, Sidebar
 │    └── providers/       # React Query Provider
 ├── store/                # Zustand (Modal 등 클라이언트 전역 상태)
 ├── types/                # 공통 인터페이스 및 타입 정의 (Task, Post 등)
 ├── lib/                  # Supabase 브라우저 클라이언트
 └── styles/               # 전역 스타일 (Tailwind CSS v4)

<br/>

## 🧯 Troubleshooting

### 로그인했는데도 대시보드 접근이 막히던 문제
- **Problem**: 서버에서 로그인 여부를 확인하는 미들웨어를 켜면, 로그인에 성공해도 `/dashboard` 접근 시 계속 `/login`으로 돌아감
- **Cause**: 클라이언트는 `supabase-js`의 `createClient`를 사용해 세션을 **localStorage**에 저장하고 있었고, 서버(미들웨어)는 **쿠키**에서 세션을 찾고 있었음. 서로 다른 저장소를 보고 있어 서버는 항상 "비로그인"으로 판단
- **Solution**
  - 클라이언트를 `@supabase/ssr`의 `createBrowserClient`로 교체해 세션을 쿠키에 저장
  - Next.js 16에서 `middleware`가 `proxy`로 이름이 바뀐 것에 맞춰 `src/proxy.ts`로 이전하고, 권장 방식인 `getAll`/`setAll` 쿠키 API로 수정
  - 비로그인 사용자는 `/login?next=원래경로`로, 로그인한 사용자가 `/login`에 오면 `/dashboard`로 리다이렉트
  - 더 이상 쓰지 않는 `@supabase/auth-helpers-nextjs` 의존성 제거

<br/>

## ▶️ 실행 방법

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

```bash
npm install
npm run dev
```
