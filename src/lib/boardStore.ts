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
  isAdmin?: boolean;
}

export interface FreePost {
  id: number;
  notice: boolean;
  title: string;
  author: string;
  date: string;
  password?: string;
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
      '안녕하세요! 예비 고2 남학생 학부모입니다. B관리 프로그램으로 윈터스쿨 등록을 희망하는데, 다음 주 입시상담 가능한 시간대를 알 수 있을까요?',
    reply:
      '안녕하세요, 스팅 관리형 독서실입니다. 다음 주부터 내부 공간을 보시며 1:1 입시상담이 가능합니다. 010-2729-4827 또는 카카오톡 오픈채팅으로 편한 시간 남겨주시면 바로 예약 도와드리겠습니다!',
  },
  {
    id: 102,
    category: '입시상담',
    title: '예비 고3 수시·정시 로드맵 1:1 입시상담 문의드립니다.',
    author: '이수험',
    date: '2026.12.12',
    secret: false,
    password: '1234',
    content:
      '김경민 입시연구소 1:1 입시상담을 받아보고 싶습니다. 상담 일정 예약은 어떻게 진행하면 될까요?',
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
    password: '',
    content:
      '순천 신대지구 스팅 관리형 독서실 카페가 2027년 1월 2일(토) 정식 오픈합니다. 현재 15% 할인 사전 예약 및 1:1 입시상담을 진행 중이니 많은 관심 부탁드립니다.',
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
    password: '1234',
    content:
      '블로그에서 자체 기출 영단어장 제작 중이라는 글을 봤는데 개강일에 배부되는 건가요?',
    comments: [],
  },
];

const CONSULT_KEY = 'sting_consult_v2';
const FREE_KEY = 'sting_free_v2';
const FREE_PW_MAP_KEY = 'sting_free_pw_map_v1';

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

function saveLocalFreePostPw(postId: number, pw: string) {
  if (!pw) return;
  const map = readLocal<Record<string, string>>(FREE_PW_MAP_KEY, {});
  map[String(postId)] = pw;
  writeLocal(FREE_PW_MAP_KEY, map);
}

export function verifyFreePostPassword(post: FreePost, input: string): boolean {
  if (post.password && post.password === input) return true;
  const map = readLocal<Record<string, string>>(FREE_PW_MAP_KEY, {});
  return Boolean(map[String(post.id)] && map[String(post.id)] === input);
}

// ==================== CONSULT BOARD ====================

function normalizeConsultCategory(post: ConsultPost): ConsultPost {
  return post.category === '현장 대면 상담'
    ? { ...post, category: '입시상담' }
    : post;
}

export async function fetchConsultPosts(): Promise<ConsultPost[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('consult_posts')
      .select('*')
      .order('id', { ascending: false });
    if (!error && data) return (data as ConsultPost[]).map(normalizeConsultCategory);
  }
  return readLocal(CONSULT_KEY, DEFAULT_CONSULT).map(normalizeConsultCategory);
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

export async function updateConsultPost(
  id: number,
  updates: Partial<Pick<ConsultPost, 'category' | 'title' | 'content' | 'secret' | 'password'>>
): Promise<ConsultPost[]> {
  if (supabase) {
    await supabase.from('consult_posts').update(updates).eq('id', id);
    return fetchConsultPosts();
  }
  const current = readLocal(CONSULT_KEY, DEFAULT_CONSULT);
  const next = current.map((p) => (p.id === id ? { ...p, ...updates } : p));
  writeLocal(CONSULT_KEY, next);
  return next;
}

export async function deleteConsultPost(id: number): Promise<ConsultPost[]> {
  if (supabase) {
    await supabase.from('consult_posts').delete().eq('id', id);
    return fetchConsultPosts();
  }
  const current = readLocal(CONSULT_KEY, DEFAULT_CONSULT);
  const next = current.filter((p) => p.id !== id);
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

// ==================== FREE BOARD ====================

export async function fetchFreePosts(): Promise<FreePost[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('free_posts')
      .select('*')
      .order('id', { ascending: false });
    if (!error && data) {
      return (data as FreePost[]).map((p) => ({
        ...p,
        comments: Array.isArray(p.comments) ? p.comments : [],
      }));
    }
  }
  return readLocal(FREE_KEY, DEFAULT_FREE);
}

export async function createFreePost(
  post: Omit<FreePost, 'id'>
): Promise<FreePost[]> {
  const pw = post.password || '';
  if (supabase) {
    // Try inserting with password column; if column doesn't exist yet, fall back cleanly
    const { data, error } = await supabase
      .from('free_posts')
      .insert([post])
      .select('id')
      .single();
    if (error) {
      const { password: _ignored, ...withoutPw } = post;
      const fallback = await supabase
        .from('free_posts')
        .insert([withoutPw])
        .select('id')
        .single();
      if (fallback.data?.id && pw) {
        saveLocalFreePostPw(fallback.data.id as number, pw);
      }
    } else if (data?.id && pw) {
      saveLocalFreePostPw(data.id as number, pw);
    }
    return fetchFreePosts();
  }
  const id = Date.now();
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = [{ ...post, id }, ...current];
  writeLocal(FREE_KEY, next);
  if (pw) saveLocalFreePostPw(id, pw);
  return next;
}

export async function updateFreePost(
  id: number,
  updates: Partial<Pick<FreePost, 'title' | 'content' | 'notice'>>
): Promise<FreePost[]> {
  if (supabase) {
    await supabase.from('free_posts').update(updates).eq('id', id);
    return fetchFreePosts();
  }
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = current.map((p) => (p.id === id ? { ...p, ...updates } : p));
  writeLocal(FREE_KEY, next);
  return next;
}

export async function deleteFreePost(id: number): Promise<FreePost[]> {
  if (supabase) {
    await supabase.from('free_posts').delete().eq('id', id);
    return fetchFreePosts();
  }
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = current.filter((p) => p.id !== id);
  writeLocal(FREE_KEY, next);
  return next;
}

export async function saveFreeAdminReply(
  id: number,
  replyText: string
): Promise<FreePost[]> {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
  const buildComments = (existing: FreeComment[]) => {
    const others = (existing || []).filter((c) => !c.isAdmin);
    if (!replyText.trim()) return others;
    return [
      { author: '스팅 관리자', text: replyText.trim(), date: today, isAdmin: true },
      ...others,
    ];
  };

  if (supabase) {
    const current = await fetchFreePosts();
    const target = current.find((p) => p.id === id);
    if (target) {
      const comments = buildComments(target.comments);
      await supabase.from('free_posts').update({ comments }).eq('id', id);
    }
    return fetchFreePosts();
  }
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = current.map((p) =>
    p.id === id ? { ...p, comments: buildComments(p.comments) } : p
  );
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

export async function deleteFreeComment(
  postId: number,
  targetComment: FreeComment
): Promise<FreePost[]> {
  const filterOut = (list: FreeComment[]) => {
    let removed = false;
    return list.filter((c) => {
      if (
        !removed &&
        c.author === targetComment.author &&
        c.text === targetComment.text &&
        c.date === targetComment.date &&
        Boolean(c.isAdmin) === Boolean(targetComment.isAdmin)
      ) {
        removed = true;
        return false;
      }
      return true;
    });
  };

  if (supabase) {
    const current = await fetchFreePosts();
    const target = current.find((p) => p.id === postId);
    if (target) {
      const comments = filterOut(target.comments);
      await supabase.from('free_posts').update({ comments }).eq('id', postId);
    }
    return fetchFreePosts();
  }
  const current = readLocal(FREE_KEY, DEFAULT_FREE);
  const next = current.map((p) =>
    p.id === postId ? { ...p, comments: filterOut(p.comments) } : p
  );
  writeLocal(FREE_KEY, next);
  return next;
}

// ==================== ADMIN AUTH ====================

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
