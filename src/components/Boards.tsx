import { useEffect, useState } from 'react';
import {
  KeyRound,
  Lock,
  LogOut,
  Pencil,
  PenLine,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  addFreeComment,
  changeAdminPassword,
  createConsultPost,
  createFreePost,
  deleteConsultPost,
  deleteFreeComment,
  deleteFreePost,
  fetchConsultPosts,
  fetchFreePosts,
  isDbConnected,
  saveFreeAdminReply,
  updateConsultPost,
  updateConsultReply,
  updateFreePost,
  verifyAdminPassword,
  verifyFreePostPassword,
  type ConsultPost,
  type FreePost,
} from '../lib/boardStore';

const CONSULT_CATS = ['전체', '윈터스쿨', '정규반', '입시상담', '기타'];

interface AdminControlsProps {
  adminMode: boolean;
  setAdminMode: (val: boolean) => void;
  variant?: 'util' | 'drawer';
}

interface BoardProps {
  adminMode: boolean;
}

export function AdminControls({
  adminMode,
  setAdminMode,
  variant = 'util',
}: AdminControlsProps) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginPw, setLoginPw] = useState('');
  const [loginError, setLoginError] = useState('');
  const [changePwOpen, setChangePwOpen] = useState(false);
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [changePwMsg, setChangePwMsg] = useState('');

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await verifyAdminPassword(loginPw);
    if (ok) {
      setAdminMode(true);
      setLoginOpen(false);
      setLoginPw('');
      setLoginError('');
    } else {
      setLoginError('비밀번호가 일치하지 않습니다.');
    }
  };

  const handleChangePw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPw !== confirmPw) {
      setChangePwMsg('새 비밀번호 확인이 일치하지 않습니다.');
      return;
    }
    const res = await changeAdminPassword(curPw, newPw);
    if (res.ok) {
      window.alert(res.message);
      setChangePwOpen(false);
      setCurPw('');
      setNewPw('');
      setConfirmPw('');
      setChangePwMsg('');
    } else {
      setChangePwMsg(res.message);
    }
  };

  return (
    <>
      {variant === 'util' ? (
        adminMode ? (
          <>
            <span
              style={{
                color: '#15803D',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                whiteSpace: 'nowrap',
              }}
            >
              <ShieldCheck size={13} /> 관리자 ON ({isDbConnected ? 'DB' : '로컬'})
            </span>
            <span className="util-sep">|</span>
            <button
              onClick={() => {
                setChangePwMsg('');
                setChangePwOpen(true);
              }}
            >
              비번 변경
            </button>
            <span className="util-sep">|</span>
            <button onClick={() => setAdminMode(false)}>로그아웃</button>
          </>
        ) : (
          <button
            onClick={() => {
              setLoginError('');
              setLoginPw('');
              setLoginOpen(true);
            }}
          >
            관리자 로그인
          </button>
        )
      ) : (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            paddingTop: 8,
            marginTop: 4,
            borderTop: '1px solid var(--border)',
          }}
        >
          {adminMode ? (
            <>
              <span
                className="admin-toggle"
                style={{ background: '#DCFCE7', color: '#15803D', fontWeight: 700 }}
              >
                <ShieldCheck size={14} /> 관리자 ON ({isDbConnected ? 'DB 연결됨' : '로컬 모드'})
              </span>
              <button
                className="admin-toggle"
                style={{ border: 'none', fontWeight: 700 }}
                onClick={() => {
                  setChangePwMsg('');
                  setChangePwOpen(true);
                }}
              >
                <KeyRound size={14} /> 비번 변경
              </button>
              <button
                className="admin-toggle"
                style={{ border: 'none', fontWeight: 700 }}
                onClick={() => setAdminMode(false)}
              >
                <LogOut size={14} /> 로그아웃
              </button>
            </>
          ) : (
            <button
              className="admin-toggle"
              style={{ border: 'none', fontWeight: 700 }}
              onClick={() => {
                setLoginError('');
                setLoginPw('');
                setLoginOpen(true);
              }}
            >
              <ShieldCheck size={14} /> 관리자 로그인
            </button>
          )}
        </div>
      )}

      {loginOpen && (
        <div className="modal-backdrop" onClick={() => setLoginOpen(false)}>
          <div
            className="modal"
            style={{ maxWidth: 400 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h3>관리자 로그인</h3>
              <button className="close-btn" onClick={() => setLoginOpen(false)}>
                &times;
              </button>
            </div>
            <form onSubmit={handleAdminLogin}>
              <div className="form-group">
                <label>관리자 비밀번호</label>
                <input
                  type="password"
                  required
                  autoFocus
                  value={loginPw}
                  onChange={(e) => setLoginPw(e.target.value)}
                  placeholder="비밀번호를 입력해 주세요"
                />
              </div>
              {loginError && (
                <p style={{ color: '#DC2626', fontSize: '0.84rem', marginBottom: 12 }}>
                  {loginError}
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="pill-btn pill-soft"
                  onClick={() => setLoginOpen(false)}
                >
                  취소
                </button>
                <button type="submit" className="pill-btn pill-navy">
                  로그인
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {changePwOpen && (
        <div className="modal-backdrop" onClick={() => setChangePwOpen(false)}>
          <div
            className="modal"
            style={{ maxWidth: 420 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h3>관리자 비밀번호 변경</h3>
              <button className="close-btn" onClick={() => setChangePwOpen(false)}>
                &times;
              </button>
            </div>
            <form onSubmit={handleChangePw}>
              <div className="form-group">
                <label>현재 비밀번호</label>
                <input
                  type="password"
                  required
                  value={curPw}
                  onChange={(e) => setCurPw(e.target.value)}
                  placeholder="현재 비밀번호 입력"
                />
              </div>
              <div className="form-group">
                <label>새 비밀번호 (4자 이상)</label>
                <input
                  type="password"
                  required
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="새 비밀번호 입력"
                />
              </div>
              <div className="form-group">
                <label>새 비밀번호 확인</label>
                <input
                  type="password"
                  required
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  placeholder="새 비밀번호 다시 입력"
                />
              </div>
              {changePwMsg && (
                <p style={{ color: '#DC2626', fontSize: '0.84rem', marginBottom: 12 }}>
                  {changePwMsg}
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="pill-btn pill-soft"
                  onClick={() => setChangePwOpen(false)}
                >
                  취소
                </button>
                <button type="submit" className="pill-btn pill-navy">
                  비밀번호 변경
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

// ==================== 1:1 CONSULT BOARD ====================

export function ConsultBoard({ adminMode }: BoardProps) {
  const [posts, setPosts] = useState<ConsultPost[]>([]);
  const [filter, setFilter] = useState('전체');
  const [writeOpen, setWriteOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<ConsultPost | null>(null);
  const [selected, setSelected] = useState<ConsultPost | null>(null);
  const [replyText, setReplyText] = useState('');

  // Form state (used for both create & edit)
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('윈터스쿨');
  const [phone, setPhone] = useState('');
  const [secret, setSecret] = useState(true);
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchConsultPosts().then(setPosts);
  }, []);

  const filtered =
    filter === '전체' ? posts : posts.filter((p) => p.category === filter);

  const openCreateModal = () => {
    setEditingPost(null);
    setAuthor('');
    setCategory('윈터스쿨');
    setPhone('');
    setSecret(true);
    setPassword('');
    setTitle('');
    setContent('');
    setWriteOpen(true);
  };

  const checkConsultOwnerOrAdmin = (post: ConsultPost): boolean => {
    if (adminMode) return true;
    if (!post.password) {
      window.alert('비밀번호가 설정되지 않은 글은 관리자만 수정/삭제할 수 있습니다.');
      return false;
    }
    const pw = window.prompt('글 작성 시 설정한 비밀번호를 입력해 주세요.');
    if (pw === null) return false;
    if (pw !== post.password) {
      window.alert('비밀번호가 일치하지 않습니다.');
      return false;
    }
    return true;
  };

  const handleOpenPost = (post: ConsultPost) => {
    if (post.secret && !adminMode) {
      const pw = window.prompt('비밀글입니다. 비밀번호를 입력해 주세요.');
      if (pw !== post.password) {
        if (pw !== null) window.alert('비밀번호가 일치하지 않습니다.');
        return;
      }
    }
    setSelected(post);
    setReplyText(post.reply || '');
  };

  const handleStartEdit = (post: ConsultPost) => {
    if (!checkConsultOwnerOrAdmin(post)) return;
    setEditingPost(post);
    setAuthor(post.author);
    setCategory(post.category);
    setPhone(post.phone || '');
    setSecret(post.secret);
    setPassword(post.password || '');
    setTitle(post.title);
    setContent(post.content);
    setSelected(null);
    setWriteOpen(true);
  };

  const handleDeletePost = async (post: ConsultPost) => {
    if (!checkConsultOwnerOrAdmin(post)) return;
    if (!window.confirm('이 상담 글을 정말 삭제하시겠습니까?')) return;
    const next = await deleteConsultPost(post.id);
    setPosts(next);
    setSelected(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      const next = await updateConsultPost(editingPost.id, {
        category,
        title: title.trim(),
        content: content.trim(),
        secret,
        password: password || editingPost.password || '1234',
      });
      setPosts(next);
      setWriteOpen(false);
      setEditingPost(null);
      return;
    }

    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const next = await createConsultPost({
      category,
      title: title.trim(),
      author: author.trim(),
      phone: phone.trim(),
      date: today,
      secret,
      password: password.trim() || '1234',
      content: content.trim(),
      reply: '',
    });
    setPosts(next);
    setWriteOpen(false);
  };

  const handleSaveReply = async () => {
    if (!selected) return;
    const next = await updateConsultReply(selected.id, replyText.trim());
    setPosts(next);
    const updated = next.find((p) => p.id === selected.id) || null;
    setSelected(updated);
  };

  const handleDeleteReply = async () => {
    if (!selected) return;
    if (!window.confirm('등록된 답변을 삭제하시겠습니까?')) return;
    const next = await updateConsultReply(selected.id, '');
    setPosts(next);
    const updated = next.find((p) => p.id === selected.id) || null;
    setSelected(updated);
    setReplyText('');
  };

  return (
    <div className="board-shell">
      <div className="board-toolbar">
        <div className="filter-pills">
          {CONSULT_CATS.map((cat) => (
            <button
              key={cat}
              className={`pill-filter ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="board-actions">
          <button
            className="pill-btn pill-navy"
            style={{ padding: '9px 16px', fontSize: '0.84rem' }}
            onClick={openCreateModal}
          >
            <PenLine size={15} /> 상담 글쓰기
          </button>
        </div>
      </div>

      <div className="board-list">
        {filtered.length === 0 ? (
          <div style={{ padding: '36px', textAlign: 'center', color: 'var(--muted)' }}>
            등록된 상담 글이 없습니다.
          </div>
        ) : (
          filtered.map((p) => (
            <button
              key={p.id}
              className="board-row"
              onClick={() => handleOpenPost(p)}
            >
              <span className={`status-badge ${p.reply ? 'st-done' : 'st-wait'}`}>
                {p.reply ? '답변 완료' : '답변 대기'}
              </span>
              <div className="post-title-wrap">
                <div className="post-title">
                  {p.secret && <Lock size={14} color="var(--muted)" />}
                  <span style={{ color: 'var(--royal)', fontSize: '0.82rem' }}>
                    [{p.category}]
                  </span>
                  <span>{p.title}</span>
                </div>
                <div className="post-mobile-meta">
                  {p.author} · {p.date}
                </div>
              </div>
              <div className="post-meta">{p.author}</div>
              <div className="post-meta">{p.date}</div>
            </button>
          ))
        )}
      </div>

      {/* Create / Edit Modal */}
      {writeOpen && (
        <div className="modal-backdrop" onClick={() => setWriteOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{editingPost ? '상담 글 수정' : '1:1 상담 글쓰기'}</h3>
              <button className="close-btn" onClick={() => setWriteOpen(false)}>
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>작성자</label>
                  <input
                    required
                    disabled={Boolean(editingPost)}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="이름 또는 닉네임"
                  />
                </div>
                <div className="form-group">
                  <label>상담 유형</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CONSULT_CATS.slice(1).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>연락처 (선택)</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                  />
                </div>
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={secret}
                      onChange={(e) => setSecret(e.target.checked)}
                      style={{ width: 'auto' }}
                    />
                    비밀글 · 비밀번호 (수정/삭제용)
                  </label>
                  <input
                    type="password"
                    required={!editingPost}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호 4자리 이상"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>제목</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="제목을 입력해 주세요"
                />
              </div>
              <div className="form-group">
                <label>내용</label>
                <textarea
                  rows={5}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="문의하실 내용을 입력해 주세요"
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="pill-btn pill-soft"
                  onClick={() => setWriteOpen(false)}
                >
                  취소
                </button>
                <button type="submit" className="pill-btn pill-navy">
                  {editingPost ? '수정 저장' : '등록하기'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>
                [{selected.category}] {selected.title}
              </h3>
              <button className="close-btn" onClick={() => setSelected(null)}>
                &times;
              </button>
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                marginBottom: 14,
              }}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                작성자: {selected.author} · 작성일: {selected.date}
                {selected.secret ? ' · 비밀글' : ''}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  className="admin-toggle"
                  style={{ border: 'none', fontWeight: 700 }}
                  onClick={() => handleStartEdit(selected)}
                >
                  <Pencil size={13} /> 수정
                </button>
                <button
                  className="admin-toggle"
                  style={{ border: 'none', fontWeight: 700, color: '#DC2626' }}
                  onClick={() => handleDeletePost(selected)}
                >
                  <Trash2 size={13} /> 삭제
                </button>
              </div>
            </div>

            <div
              style={{
                whiteSpace: 'pre-wrap',
                padding: 14,
                background: 'var(--surface)',
                borderRadius: 12,
                fontSize: '0.94rem',
              }}
            >
              {selected.content}
            </div>

            {selected.reply ? (
              <div className="reply-box">
                <strong style={{ color: 'var(--navy)', fontSize: '0.88rem' }}>
                  스팅 관리자 답변
                </strong>
                <p style={{ marginTop: 6, fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
                  {selected.reply}
                </p>
              </div>
            ) : (
              <p style={{ marginTop: 14, fontSize: '0.86rem', color: 'var(--warn)' }}>
                아직 답변 대기 중입니다.
              </p>
            )}

            {adminMode && (
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border)',
                }}
              >
                <label
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: 'var(--navy)',
                    display: 'block',
                    marginBottom: 6,
                  }}
                >
                  관리자 답변 작성/수정
                </label>
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="답변 내용을 입력해 주세요"
                  style={{
                    width: '100%',
                    padding: 10,
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    fontFamily: 'inherit',
                  }}
                />
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button
                    className="pill-btn pill-navy"
                    style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                    onClick={handleSaveReply}
                  >
                    답변 저장
                  </button>
                  {selected.reply && (
                    <button
                      className="pill-btn pill-soft"
                      style={{ padding: '8px 14px', fontSize: '0.84rem', color: '#DC2626' }}
                      onClick={handleDeleteReply}
                    >
                      답변 삭제
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== FREE BOARD ====================

export function FreeBoard({ adminMode }: BoardProps) {
  const [posts, setPosts] = useState<FreePost[]>([]);
  const [writeOpen, setWriteOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<FreePost | null>(null);
  const [selected, setSelected] = useState<FreePost | null>(null);

  const [author, setAuthor] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const [adminReplyText, setAdminReplyText] = useState('');
  const [cmtAuthor, setCmtAuthor] = useState('');
  const [cmtText, setCmtText] = useState('');

  useEffect(() => {
    fetchFreePosts().then(setPosts);
  }, []);

  const sorted = [...posts].sort(
    (a, b) => (b.notice ? 1 : 0) - (a.notice ? 1 : 0)
  );

  const openCreateModal = () => {
    setEditingPost(null);
    setAuthor(adminMode ? '관리자' : '');
    setPassword('');
    setNotice(false);
    setTitle('');
    setContent('');
    setWriteOpen(true);
  };

  const openDetailModal = (post: FreePost) => {
    setSelected(post);
    const existingAdminReply = (post.comments || []).find((c) => c.isAdmin);
    setAdminReplyText(existingAdminReply ? existingAdminReply.text : '');
  };

  const checkFreeOwnerOrAdmin = (post: FreePost): boolean => {
    if (adminMode) return true;
    const pw = window.prompt('글 작성 시 설정한 비밀번호를 입력해 주세요.');
    if (pw === null) return false;
    if (!verifyFreePostPassword(post, pw)) {
      window.alert('비밀번호가 일치하지 않습니다. (관리자 로그인 시 바로 수정/삭제 가능)');
      return false;
    }
    return true;
  };

  const handleStartEdit = (post: FreePost) => {
    if (!checkFreeOwnerOrAdmin(post)) return;
    setEditingPost(post);
    setAuthor(post.author);
    setNotice(post.notice);
    setTitle(post.title);
    setContent(post.content);
    setSelected(null);
    setWriteOpen(true);
  };

  const handleDeletePost = async (post: FreePost) => {
    if (!checkFreeOwnerOrAdmin(post)) return;
    if (!window.confirm('이 게시글을 정말 삭제하시겠습니까?')) return;
    const next = await deleteFreePost(post.id);
    setPosts(next);
    setSelected(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      const next = await updateFreePost(editingPost.id, {
        title: title.trim(),
        content: content.trim(),
        notice: adminMode ? notice : editingPost.notice,
      });
      setPosts(next);
      setWriteOpen(false);
      setEditingPost(null);
      return;
    }

    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const next = await createFreePost({
      notice: adminMode ? notice : false,
      title: title.trim(),
      author: author.trim(),
      date: today,
      password: password.trim() || '1234',
      content: content.trim(),
      comments: [],
    });
    setPosts(next);
    setWriteOpen(false);
  };

  const handleSaveAdminReply = async () => {
    if (!selected) return;
    const next = await saveFreeAdminReply(selected.id, adminReplyText);
    setPosts(next);
    const updated = next.find((p) => p.id === selected.id) || null;
    if (updated) openDetailModal(updated);
  };

  const handleDeleteAdminReply = async () => {
    if (!selected) return;
    if (!window.confirm('관리자 답변을 삭제하시겠습니까?')) return;
    const next = await saveFreeAdminReply(selected.id, '');
    setPosts(next);
    const updated = next.find((p) => p.id === selected.id) || null;
    if (updated) openDetailModal(updated);
  };

  const handleAddComment = async () => {
    if (!selected || !cmtText.trim()) return;
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const next = await addFreeComment(selected.id, {
      author: cmtAuthor.trim() || (adminMode ? '관리자' : '방문자'),
      text: cmtText.trim(),
      date: today,
    });
    setPosts(next);
    const updated = next.find((p) => p.id === selected.id) || null;
    if (updated) openDetailModal(updated);
    setCmtText('');
  };

  const handleDeleteComment = async (
    postId: number,
    cmt: FreePost['comments'][number]
  ) => {
    if (!window.confirm('이 댓글을 삭제하시겠습니까?')) return;
    const next = await deleteFreeComment(postId, cmt);
    setPosts(next);
    const updated = next.find((p) => p.id === postId) || null;
    if (updated) openDetailModal(updated);
  };

  const selectedAdminReply = selected
    ? (selected.comments || []).find((c) => c.isAdmin)
    : undefined;
  const selectedNormalComments = selected
    ? (selected.comments || []).filter((c) => !c.isAdmin)
    : [];

  return (
    <div className="board-shell">
      <div className="board-toolbar">
        <span style={{ fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 700 }}>
          총 {posts.length}개의 게시글
        </span>
        <div className="board-actions">
          <button
            className="pill-btn pill-navy"
            style={{ padding: '9px 16px', fontSize: '0.84rem' }}
            onClick={openCreateModal}
          >
            <PenLine size={15} /> 글쓰기
          </button>
        </div>
      </div>

      <div className="board-list">
        {sorted.length === 0 ? (
          <div style={{ padding: '36px', textAlign: 'center', color: 'var(--muted)' }}>
            등록된 게시글이 없습니다.
          </div>
        ) : (
          sorted.map((p) => {
            const hasAdminReply = (p.comments || []).some((c) => c.isAdmin);
            const normalCount = (p.comments || []).filter((c) => !c.isAdmin).length;
            return (
              <button
                key={p.id}
                className={`board-row ${p.notice ? 'notice' : ''}`}
                onClick={() => openDetailModal(p)}
              >
                <span className={`status-badge ${p.notice ? 'st-notice' : 'st-free'}`}>
                  {p.notice ? '공지' : '자유'}
                </span>
                <div className="post-title-wrap">
                  <div className="post-title">
                    <span>{p.title}</span>
                    {hasAdminReply && (
                      <span
                        className="status-badge st-done"
                        style={{ padding: '2px 7px', fontSize: '0.7rem' }}
                      >
                        관리자 답변
                      </span>
                    )}
                    {normalCount > 0 && (
                      <span style={{ color: 'var(--royal)', fontSize: '0.8rem' }}>
                        [{normalCount}]
                      </span>
                    )}
                  </div>
                  <div className="post-mobile-meta">
                    {p.author} · {p.date}
                  </div>
                </div>
                <div className="post-meta">{p.author}</div>
                <div className="post-meta">{p.date}</div>
              </button>
            );
          })
        )}
      </div>

      {/* Create / Edit Modal */}
      {writeOpen && (
        <div className="modal-backdrop" onClick={() => setWriteOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{editingPost ? '자유게시판 글 수정' : '자유게시판 글쓰기'}</h3>
              <button className="close-btn" onClick={() => setWriteOpen(false)}>
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>작성자</label>
                  <input
                    required
                    disabled={Boolean(editingPost)}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="이름 또는 닉네임"
                  />
                </div>
                {!editingPost && (
                  <div className="form-group">
                    <label>비밀번호 (수정/삭제용)</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="비밀번호 4자리 이상"
                    />
                  </div>
                )}
              </div>
              {adminMode && (
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={notice}
                      onChange={(e) => setNotice(e.target.checked)}
                      style={{ width: 'auto' }}
                    />
                    상단 공지사항으로 고정
                  </label>
                </div>
              )}
              <div className="form-group">
                <label>제목</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="제목을 입력해 주세요"
                />
              </div>
              <div className="form-group">
                <label>내용</label>
                <textarea
                  rows={5}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="자유롭게 내용을 입력해 주세요"
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="pill-btn pill-soft"
                  onClick={() => setWriteOpen(false)}
                >
                  취소
                </button>
                <button type="submit" className="pill-btn pill-navy">
                  {editingPost ? '수정 저장' : '등록하기'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{selected.title}</h3>
              <button className="close-btn" onClick={() => setSelected(null)}>
                &times;
              </button>
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                marginBottom: 14,
              }}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                작성자: {selected.author} · 작성일: {selected.date}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  className="admin-toggle"
                  style={{ border: 'none', fontWeight: 700 }}
                  onClick={() => handleStartEdit(selected)}
                >
                  <Pencil size={13} /> 수정
                </button>
                <button
                  className="admin-toggle"
                  style={{ border: 'none', fontWeight: 700, color: '#DC2626' }}
                  onClick={() => handleDeletePost(selected)}
                >
                  <Trash2 size={13} /> 삭제
                </button>
              </div>
            </div>

            <div
              style={{
                whiteSpace: 'pre-wrap',
                padding: 14,
                background: 'var(--surface)',
                borderRadius: 12,
                fontSize: '0.94rem',
                marginBottom: 16,
              }}
            >
              {selected.content}
            </div>

            {/* Official Admin Reply Box */}
            {selectedAdminReply && (
              <div className="reply-box" style={{ marginBottom: 18 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <strong style={{ color: 'var(--navy)', fontSize: '0.88rem' }}>
                    스팅 관리자 답변
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                    {selectedAdminReply.date}
                  </span>
                </div>
                <p style={{ marginTop: 6, fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
                  {selectedAdminReply.text}
                </p>
              </div>
            )}

            {/* Admin Official Reply Editor */}
            {adminMode && (
              <div
                style={{
                  marginBottom: 18,
                  padding: 14,
                  background: '#F8FBFF',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                }}
              >
                <label
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: 'var(--navy)',
                    display: 'block',
                    marginBottom: 6,
                  }}
                >
                  관리자 공식 답변 작성/수정
                </label>
                <textarea
                  rows={3}
                  value={adminReplyText}
                  onChange={(e) => setAdminReplyText(e.target.value)}
                  placeholder="자유게시판 글에 공식 답변을 남겨보세요"
                  style={{
                    width: '100%',
                    padding: 10,
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    fontFamily: 'inherit',
                  }}
                />
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button
                    className="pill-btn pill-navy"
                    style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                    onClick={handleSaveAdminReply}
                  >
                    답변 저장
                  </button>
                  {selectedAdminReply && (
                    <button
                      className="pill-btn pill-soft"
                      style={{ padding: '8px 14px', fontSize: '0.84rem', color: '#DC2626' }}
                      onClick={handleDeleteAdminReply}
                    >
                      답변 삭제
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Normal Comments */}
            <strong
              style={{
                fontSize: '0.9rem',
                color: 'var(--navy)',
                display: 'block',
                marginBottom: 10,
              }}
            >
              댓글 ({selectedNormalComments.length})
            </strong>
            <div style={{ marginBottom: 14 }}>
              {selectedNormalComments.length > 0 ? (
                selectedNormalComments.map((c, idx) => (
                  <div
                    key={idx}
                    className="comment-item"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <div>
                      <strong>{c.author}</strong>{' '}
                      <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                        {c.date}
                      </span>
                      <div style={{ marginTop: 4 }}>{c.text}</div>
                    </div>
                    {adminMode && (
                      <button
                        onClick={() => handleDeleteComment(selected.id, c)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#DC2626',
                          cursor: 'pointer',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                        title="댓글 삭제"
                      >
                        삭제
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                  첫 댓글을 남겨보세요.
                </div>
              )}
            </div>
            <div className="comment-form">
              <input
                value={cmtAuthor}
                onChange={(e) => setCmtAuthor(e.target.value)}
                placeholder="닉네임"
                style={{
                  width: 100,
                  padding: 9,
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                }}
              />
              <input
                value={cmtText}
                onChange={(e) => setCmtText(e.target.value)}
                placeholder="댓글을 입력하세요"
                style={{
                  flex: 1,
                  minWidth: 160,
                  padding: 9,
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                }}
              />
              <button
                className="pill-btn pill-navy"
                style={{ padding: '9px 16px', fontSize: '0.84rem' }}
                onClick={handleAddComment}
              >
                등록
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
