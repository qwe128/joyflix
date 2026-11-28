/* eslint-disable @typescript-eslint/no-explicit-any, no-console */
'use client';

import { useState, useEffect } from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [inputVal, setInputVal] = useState('');

  useEffect(() => {
    // 检查本地是否已经验证过密码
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

  // 如果没有通过前端验证，强行展示全屏密码输入框，阻止访问任何页面
  if (!authed) {
    return (
      <html lang="zh">
        <body style={{ background: '#111', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', margin: 0 }}>
          <form onSubmit={handleLogin} style={{ background: '#222', padding: '30px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
            <h2>请输入访问密码</h2>
            <p style={{ color: '#888', fontSize: '14px' }}>当前站点已启用安全保护</p>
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
        </body>
      </html>
    );
  }

  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
