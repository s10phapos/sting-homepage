import { createClient } from '@supabase/supabase-js';

export interface ConsultPost {
  id: number;
  category: string;
  title: string;
  author: string;
  phone?: string;
  date: string;
  secret: boolean;
  password: string;
  content: string;
  reply: string;
}

export interface FreeComment {
  author: string;
  text: string;
  date: string;
}

export interface FreePost {
  id: number;
  notice: boolean;
  title: string;
  author: string;
  date: string;
  content: string;
  comments: FreeComment[];
}

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined);
const supabaseKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string | undefined) ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string | undefined);
export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
export const isDbConnected = Boolean(supabase);

export const DEFAULT_CONSULT: ConsultPost[] = [
  {
    id: 101,
    category: '윈터스쿨',
    title: '예비 고2 윈터스쿨 B관리 좌석 예약 및 상담 문의드립니다.',
    author: '김학부모',
    date: '2026.12.13',
    secret: true,
    password: '1234',
    content:
      '안녕하세요! 예비 고2 남학생 학부모입니다. B관리 프로그램으로 윈터스쿨 등록을 희망하는데, 다음 주 현장 대면 상담 가능한 시간대를 알 수 있을까요?',
    reply:
      '안녕하세요, 스팅 관리형 독서실입니다. 다음 주부터 내부 공간을 보시며 1:1 대면 상담이 가능합니다. 010-2729-4827 또는 카카오톡 오픈채팅으로 편한 시간 남겨주시면 바로 예약 도와드리겠습니다!',
  },
  {
    id: 102,
    category: '현장 대면 상담',
    title: '오픈 전 독서실 내부 투어 및 좌석 선택 관련 문의',
    author: '이수험',
    date: '2026.12.12',
    secret: false,
    password: '',
    content:
      '좌석 유형이 어떤 것들이 있는지 궁금합니다. 방문해서 직접 보고 선택할 수 있나요?',
    reply: '',
  },
];

export const DEFAULT_FREE: FreePost[] = [
  {
    id: 201,
    notice: true,
    title:
      '[공지] 2027.01.02(토) 스팅 관리형 독서실 순천신대점 오픈 & 윈터스쿨 개강 안내',
    author: '관리자',
    date: '2026.12.13',
    content:
      '순천 신대지구 스팅 관리형 독서실 카페가 2027년 1월 2일(토) 정식 오픈합니다. 현재 15% 할인 사전 예약 및 1:1 현장 대면 상담을 진행 중이니 많은 관심 부탁드립니다.',
    comments: [
      {
        author: '신대고2',
        text: '오픈 너무 기대됩니다! 사전 예약 신청했어요 🙌',
        date: '2026.12.13',
      },
    ],
  },
  {
    id: 202,
    notice: false,
    title: '윈터스쿨 영단어장 미리 받아볼 수 있나요?',
    author: '예비고3',
    date: '2026.12.13',
    content:
      '블로그에서 자체 기출 영단어장 제작 중이라는 글을 봤는데 개강일에 배부되는 건가요?',
    comments: [],
  },
];

const CONSULT_KEY = 'sting_consult_v2';
const FREE_KEY = 'sting_free_v2';

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchConsultPosts(): Promise<ConsultPost[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('consult_posts')
      .select('*')
      .order('id', { ascending: false });
    if (!error && data) return data as ConsultPost[];
  }
  return readLocal(CONSULT_KEY, DEFAULT_CONSULT);
}

export async function createConsultPost(
  post: Omit<ConsultPost, 'id'>
): Promise<ConsultPost[]> {
  if (supabase) {
    await supabase.from('consult_posts').insert([post]);
    return fetchConsultPosts();
  }
  const current = readLocal(CONSULT_KEY, DEFAULT_CONSULT);
  const next = [{ ...post, id: Date.now() }, ...current];
  writeLocal(CONSULT_KEY, next);
  return next;
}

export async function updateConsultReply(
  id: number,
  reply: string
): Promise<ConsultPost[]> {
  if (supabase) {
    await supabase.from('consult_posts').update({ reply }).eq('id', id);
    return fetchConsultPosts();
  }
  const current = readLocal(CONSULT_KEY, DEFAULT_CONSULT);
  const next = current.map((p) => (p.id === id ? { ...p, reply } : p));
  writeLocal(CONSULT_KEY, next);
  return next;
}

export async function fetchFreePosts(): Promise<FreePost[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('free_posts')
      .select('*')
      .order('id', { ascending: false });
    if (!error && data) return data as FreePost[];
  }
  return readLocal(FREE_KEY, DEFAULT_FREE);
}

export async function createFreePost(
  post: Omit<FreePost, 'id'>
): Promise<FreePost[]> {
  if (supabase) {
    await supabase.from('free_posts').insert([post]);
    return fetchFreePosts();
  }
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = [{ ...post, id: Date.now() }, ...current];
  writeLocal(FREE_KEY, next);
  return next;
}

export async function addFreeComment(
  id: number,
  comment: FreeComment
): Promise<FreePost[]> {
  if (supabase) {
    const current = await fetchFreePosts();
    const target = current.find((p) => p.id === id);
    if (target) {
      const comments = [...target.comments, comment];
      await supabase.from('free_posts').update({ comments }).eq('id', id);
    }
    return fetchFreePosts();
  }
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = current.map((p) =>
    p.id === id ? { ...p, comments: [...p.comments, comment] } : p
  );
  writeLocal(FREE_KEY, next);
  return next;
}

const ADMIN_PW_KEY = 'sting_admin_pw_v1';
const DEFAULT_ADMIN_PW = 'sting2026';

export async function getAdminPassword(): Promise<string> {
  if (supabase) {
    const { data, error } = await supabase
      .from('admin_settings')
      .select('value')
      .eq('key', 'admin_password')
      .single();
    if (!error && data?.value) return data.value as string;
  }
  return readLocal<string>(ADMIN_PW_KEY, DEFAULT_ADMIN_PW);
}

export async function verifyAdminPassword(input: string): Promise<boolean> {
  const current = await getAdminPassword();
  return input === current;
}

export async function changeAdminPassword(
  currentInput: string,
  newPassword: string
): Promise<{ ok: boolean; message: string }> {
  const current = await getAdminPassword();
  if (currentInput !== current) {
    return { ok: false, message: '현재 비밀번호가 일치하지 않습니다.' };
  }
  if (newPassword.trim().length < 4) {
    return { ok: false, message: '새 비밀번호는 4자 이상 입력해 주세요.' };
  }
  if (supabase) {
    await supabase
      .from('admin_settings')
      .upsert({ key: 'admin_password', value: newPassword.trim() });
  }
  writeLocal(ADMIN_PW_KEY, newPassword.trim());
  return { ok: true, message: '관리자 비밀번호가 변경되었습니다.' };
}

