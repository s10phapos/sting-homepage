import { useEffect, useState } from 'react';
import { Lock, PenLine } from 'lucide-react';
import {
  addFreeComment,
  createConsultPost,
  createFreePost,
  fetchConsultPosts,
  fetchFreePosts,
  updateConsultReply,
  type ConsultPost,
  type FreePost,
} from '../lib/boardStore';

const CONSULT_CATS = ['전체', '윈터스쿨', '정규반', '현장 대면 상담', '기타'];

export function ConsultBoard() {
  const [posts, setPosts] = useState<ConsultPost[]>([]);
  const [filter, setFilter] = useState('전체');
  const [adminMode, setAdminMode] = useState(false);
  const [writeOpen, setWriteOpen] = useState(false);
  const [selected, setSelected] = useState<ConsultPost | null>(null);
  const [replyText, setReplyText] = useState('');

  // Form state
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('윈터스쿨');
  const [phone, setPhone] = useState('');
  const [secret, setSecret] = useState(true);
  const [password, setPassword] = useState('1234');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchConsultPosts().then(setPosts);
  }, []);

  const filtered =
    filter === '전체' ? posts : posts.filter((p) => p.category === filter);

  const handleOpenPost = (post: ConsultPost) => {
    if (post.secret && !adminMode) {
      const pw = window.prompt(
        '비밀글입니다. 비밀번호를 입력해 주세요. (샘플 비밀번호: 1234)'
      );
      if (pw !== post.password) {
        if (pw !== null) window.alert('비밀번호가 일치하지 않습니다.');
        return;
      }
    }
    setSelected(post);
    setReplyText(post.reply || '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const next = await createConsultPost({
      category,
      title: title.trim(),
      author: author.trim(),
      phone: phone.trim(),
      date: today,
      secret,
      password: password || '1234',
      content: content.trim(),
      reply: '',
    });
    setPosts(next);
    setWriteOpen(false);
    setAuthor('');
    setPhone('');
    setTitle('');
    setContent('');
  };

  const handleSaveReply = async () => {
    if (!selected) return;
    const next = await updateConsultReply(selected.id, replyText.trim());
    setPosts(next);
    const updated = next.find((p) => p.id === selected.id) || null;
    setSelected(updated);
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
          <label className="admin-toggle">
            <input
              type="checkbox"
              checked={adminMode}
              onChange={(e) => setAdminMode(e.target.checked)}
            />
            관리자 모드
          </label>
          <button
            className="pill-btn pill-navy"
            style={{ padding: '9px 16px', fontSize: '0.84rem' }}
            onClick={() => setWriteOpen(true)}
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

      {writeOpen && (
        <div className="modal-backdrop" onClick={() => setWriteOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>1:1 상담 글쓰기</h3>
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
                    비밀글 설정
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호 4자리"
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
                  등록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: 14 }}>
              작성자: {selected.author} · 작성일: {selected.date}
              {selected.secret ? ' · 비밀글' : ''}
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
                  style={{
                    width: '100%',
                    padding: 10,
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    fontFamily: 'inherit',
                  }}
                />
                <button
                  className="pill-btn pill-navy"
                  style={{ marginTop: 8, padding: '8px 16px', fontSize: '0.84rem' }}
                  onClick={handleSaveReply}
                >
                  답변 저장
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function FreeBoard() {
  const [posts, setPosts] = useState<FreePost[]>([]);
  const [writeOpen, setWriteOpen] = useState(false);
  const [selected, setSelected] = useState<FreePost | null>(null);
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [cmtAuthor, setCmtAuthor] = useState('');
  const [cmtText, setCmtText] = useState('');

  useEffect(() => {
    fetchFreePosts().then(setPosts);
  }, []);

  const sorted = [...posts].sort(
    (a, b) => (b.notice ? 1 : 0) - (a.notice ? 1 : 0)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const next = await createFreePost({
      notice: false,
      title: title.trim(),
      author: author.trim(),
      date: today,
      content: content.trim(),
      comments: [],
    });
    setPosts(next);
    setWriteOpen(false);
    setAuthor('');
    setTitle('');
    setContent('');
  };

  const handleAddComment = async () => {
    if (!selected || !cmtText.trim()) return;
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const next = await addFreeComment(selected.id, {
      author: cmtAuthor.trim() || '방문자',
      text: cmtText.trim(),
      date: today,
    });
    setPosts(next);
    setSelected(next.find((p) => p.id === selected.id) || null);
    setCmtText('');
  };

  return (
    <div className="board-shell">
      <div className="board-toolbar">
        <span style={{ fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 700 }}>
          총 {posts.length}개의 게시글
        </span>
        <button
          className="pill-btn pill-navy"
          style={{ padding: '9px 16px', fontSize: '0.84rem' }}
          onClick={() => setWriteOpen(true)}
        >
          <PenLine size={15} /> 글쓰기
        </button>
      </div>

      <div className="board-list">
        {sorted.map((p) => (
          <button
            key={p.id}
            className={`board-row ${p.notice ? 'notice' : ''}`}
            onClick={() => setSelected(p)}
          >
            <span className={`status-badge ${p.notice ? 'st-notice' : 'st-free'}`}>
              {p.notice ? '공지' : '자유'}
            </span>
            <div className="post-title-wrap">
              <div className="post-title">
                <span>{p.title}</span>
                {p.comments.length > 0 && (
                  <span style={{ color: 'var(--royal)', fontSize: '0.8rem' }}>
                    [{p.comments.length}]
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
        ))}
      </div>

      {writeOpen && (
        <div className="modal-backdrop" onClick={() => setWriteOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>자유게시판 글쓰기</h3>
              <button className="close-btn" onClick={() => setWriteOpen(false)}>
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>작성자</label>
                <input
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="이름 또는 닉네임"
                />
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
                  등록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{selected.title}</h3>
              <button className="close-btn" onClick={() => setSelected(null)}>
                &times;
              </button>
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: 14 }}>
              작성자: {selected.author} · 작성일: {selected.date}
            </div>
            <div
              style={{
                whiteSpace: 'pre-wrap',
                padding: 14,
                background: 'var(--surface)',
                borderRadius: 12,
                fontSize: '0.94rem',
                marginBottom: 18,
              }}
            >
              {selected.content}
            </div>
            <strong
              style={{
                fontSize: '0.9rem',
                color: 'var(--navy)',
                display: 'block',
                marginBottom: 10,
              }}
            >
              댓글 ({selected.comments.length})
            </strong>
            <div style={{ marginBottom: 14 }}>
              {selected.comments.length > 0 ? (
                selected.comments.map((c, idx) => (
                  <div key={idx} className="comment-item">
                    <strong>{c.author}</strong>{' '}
                    <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                      {c.date}
                    </span>
                    <div style={{ marginTop: 4 }}>{c.text}</div>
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
