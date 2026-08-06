import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

const TABLES = {
  areas: {
    label: 'Bidang',
    fields: [
      ['title', 'text'], ['subtitle', 'text'], ['description', 'textarea'],
      ['icon', 'select', ['server', 'code', 'wrench', 'users', 'sparkles']],
      ['tags', 'tags'], ['sort', 'number'], ['published', 'bool'],
    ],
    blank: { title: '', subtitle: '', description: '', icon: 'sparkles', tags: [], sort: 0, published: true },
  },
  projects: {
    label: 'Karya',
    fields: [
      ['title', 'text'], ['description', 'textarea'], ['tech', 'tags'],
      ['link', 'text'], ['status', 'select', ['live', 'wip', 'archived']],
      ['featured', 'bool'], ['sort', 'number'], ['published', 'bool'],
    ],
    blank: { title: '', description: '', tech: [], link: '', status: 'live', featured: false, sort: 0, published: true },
  },
  experiences: {
    label: 'Perjalanan',
    fields: [
      ['role', 'text'], ['org', 'text'], ['period', 'text'],
      ['description', 'textarea'], ['sort', 'number'], ['published', 'bool'],
    ],
    blank: { role: '', org: '', period: '', description: '', sort: 0, published: true },
  },
  achievements: {
    label: 'Pencapaian',
    fields: [
      ['title', 'text'], ['org', 'text'], ['year', 'text'],
      ['description', 'textarea'], ['sort', 'number'], ['published', 'bool'],
    ],
    blank: { title: '', org: '', year: '', description: '', sort: 0, published: true },
  },
};

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setErr(error.message);
  };

  return (
    <div className="adm-login">
      <form className="adm-login-card" onSubmit={submit}>
        <h1 className="serif">Admin<span style={{ color: 'var(--accent)' }}>.</span></h1>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <p className="adm-err">✗ {err}</p>}
        <button className="adm-btn" disabled={busy}>{busy ? 'Masuk…' : 'Masuk'}</button>
        <a href="/" className="adm-back">← kembali ke situs</a>
      </form>
    </div>
  );
}

function Field({ def, value, onChange }) {
  const [, type, opts] = def;
  if (type === 'textarea')
    return <textarea rows={3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  if (type === 'select')
    return (
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  if (type === 'bool')
    return <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />;
  if (type === 'number')
    return <input type="number" value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))} />;
  if (type === 'tags')
    return (
      <input
        type="text"
        value={(value || []).join(', ')}
        placeholder="pisahkan, dengan, koma"
        onChange={(e) => onChange(e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
      />
    );
  return <input type="text" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
}

function TableEditor({ table }) {
  const cfg = TABLES[table];
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const { data } = await supabase.from(table).select('*').order('sort');
    setRows(data || []);
  }, [table]);

  useEffect(() => { load(); setEditing(null); }, [load]);

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 2500); };

  const save = async () => {
    const row = { ...editing };
    if (row.id) {
      const { id, created_at, ...rest } = row;
      const { error } = await supabase.from(table).update(rest).eq('id', id);
      if (error) return flash('✗ ' + error.message);
    } else {
      const { error } = await supabase.from(table).insert(row);
      if (error) return flash('✗ ' + error.message);
    }
    flash('✓ tersimpan');
    setEditing(null);
    load();
  };

  const del = async (id) => {
    if (!confirm('Hapus baris ini?')) return;
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) return flash('✗ ' + error.message);
    flash('✓ dihapus');
    load();
  };

  const titleOf = (r) => r.title || r.name || r.role || r.id;

  return (
    <div>
      <div className="adm-toolbar">
        <button className="adm-btn" onClick={() => setEditing({ ...cfg.blank })}>+ Baru</button>
        {msg && <span className="adm-msg">{msg}</span>}
      </div>

      {editing && (
        <div className="adm-form">
          {cfg.fields.map((f) => (
            <label key={f[0]} className={f[1] === 'bool' ? 'adm-field adm-field-inline' : 'adm-field'}>
              <span>{f[0]}</span>
              <Field def={f} value={editing[f[0]]} onChange={(v) => setEditing({ ...editing, [f[0]]: v })} />
            </label>
          ))}
          <div className="adm-form-actions">
            <button className="adm-btn" onClick={save}>Simpan</button>
            <button className="adm-btn adm-btn-ghost" onClick={() => setEditing(null)}>Batal</button>
          </div>
        </div>
      )}

      <div className="adm-list">
        {rows.map((r) => (
          <div className="adm-row" key={r.id}>
            <span className="adm-row-title">
              {titleOf(r)}
              {!r.published && <em> · draft</em>}
            </span>
            <span className="adm-row-actions">
              <button onClick={() => setEditing(r)}>Edit</button>
              <button className="adm-danger" onClick={() => del(r.id)}>Hapus</button>
            </span>
          </div>
        ))}
        {!rows.length && <p className="adm-empty">Belum ada data.</p>}
      </div>
    </div>
  );
}

function SettingsEditor() {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    supabase.from('site_settings').select('key,value').then(({ data }) => {
      const map = Object.fromEntries((data || []).map((r) => [r.key, r.value]));
      setProfile(map.profile || {});
      setStats(map.stats || []);
    });
  }, []);

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 2500); };

  const save = async (key, value) => {
    const { error } = await supabase.from('site_settings').upsert({ key, value, updated_at: new Date().toISOString() });
    flash(error ? '✗ ' + error.message : '✓ tersimpan');
  };

  if (!profile) return <p className="adm-empty">Memuat…</p>;

  const pf = (k, textarea) => (
    <label className="adm-field" key={k}>
      <span>{k}</span>
      {textarea ? (
        <textarea rows={3} value={profile[k] ?? ''} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} />
      ) : (
        <input value={profile[k] ?? ''} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} />
      )}
    </label>
  );

  return (
    <div>
      {msg && <span className="adm-msg">{msg}</span>}
      <div className="adm-form">
        <h3 className="adm-form-title serif">Profil</h3>
        {pf('name')}
        {pf('title')}
        {pf('tagline')}
        {pf('bio', true)}
        {pf('location')}
        {pf('email')}
        {pf('github')}
        {pf('linkedin')}
        <div className="adm-form-actions">
          <button className="adm-btn" onClick={() => save('profile', profile)}>Simpan profil</button>
        </div>
      </div>

      <div className="adm-form">
        <h3 className="adm-form-title serif">Statistik</h3>
        {stats.map((s, i) => (
          <div className="adm-stat-row" key={i}>
            <input placeholder="label" value={s.label} onChange={(e) => setStats(stats.map((x, j) => j === i ? { ...x, label: e.target.value } : x))} />
            <input type="number" placeholder="nilai" value={s.value} onChange={(e) => setStats(stats.map((x, j) => j === i ? { ...x, value: Number(e.target.value) } : x))} />
            <input placeholder="sufiks" value={s.suffix} style={{ width: 70 }} onChange={(e) => setStats(stats.map((x, j) => j === i ? { ...x, suffix: e.target.value } : x))} />
            <button className="adm-danger" onClick={() => setStats(stats.filter((_, j) => j !== i))}>Hapus</button>
          </div>
        ))}
        <div className="adm-form-actions">
          <button className="adm-btn adm-btn-ghost" onClick={() => setStats([...stats, { label: '', value: 0, suffix: '' }])}>+ Statistik</button>
          <button className="adm-btn" onClick={() => save('stats', stats)}>Simpan statistik</button>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [session, setSession] = useState(undefined);
  const [tab, setTab] = useState('settings');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <div className="adm-login">Memeriksa sesi…</div>;
  if (!session) return <Login />;

  return (
    <div className="adm">
      <header className="adm-header">
        <span className="adm-logo serif">Admin<span style={{ color: 'var(--accent)' }}>.</span></span>
        <nav className="adm-tabs">
          <button className={tab === 'settings' ? 'on' : ''} onClick={() => setTab('settings')}>Pengaturan</button>
          {Object.entries(TABLES).map(([k, v]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{v.label}</button>
          ))}
        </nav>
        <span className="adm-header-right">
          <a href="/" target="_blank" rel="noreferrer">Lihat situs ↗</a>
          <button onClick={() => supabase.auth.signOut()}>Keluar</button>
        </span>
      </header>
      <main className="adm-main">
        {tab === 'settings' ? <SettingsEditor /> : <TableEditor table={tab} />}
      </main>
    </div>
  );
}
