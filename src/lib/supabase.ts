import { createBrowserClient } from '@supabase/ssr';

// createBrowserClient는 세션을 쿠키에 저장합니다.
// 그래서 서버에서 실행되는 proxy.ts도 같은 세션을 읽어 로그인 여부를 판단할 수 있습니다.
// (supabase-js의 createClient는 localStorage에 저장하므로 서버에서 세션을 볼 수 없습니다.)
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);
