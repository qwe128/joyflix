'use client';
import { useState, useEffect } from 'react';

export default function ClientAuthWrapper({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [inputVal, setInputVal] = useState('');

  useEffect(() => {
    const isAuth = localStorage.getItem('joyflix_force_auth');
    if (isAuth === 'true') {
      setAuthed(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal === '123') {
      localStorage.setItem('joyflix_force_auth', 'true');
      setAuthed(true);
    } else {
      alert('密码错误，正确密码是 123');
    }
  };

  if (!authed) {
    return (
      <div style={{ background: '#111', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 99999 }}>
        <form onSubmit={handleLogin} style={{ background: '#222', padding: '30px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
          <h2>请输入访问密码</h2>
          <p style={{ color: '#888', fontSize: '14px', marginBottom: '15px' }}>当前站点已启用安全保护</p>
          <input
            type="password"
            placeholder="请输入密码 (123)"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            style={{ padding: '10px', width: '200px', borderRadius: '6px', border: '1px solid #444', background: '#333', color: '#fff', marginBottom: '15px' }}
          />
          <br />
          <button type="submit" style={{ padding: '10px 20px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            确认登录
          </button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}
