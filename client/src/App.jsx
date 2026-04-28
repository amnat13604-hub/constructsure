import { useMemo, useState } from 'react';
import { BriefcaseBusiness, ClipboardCheck, FileCheck2, Hammer, LogOut, Menu, ShieldCheck, Smartphone } from 'lucide-react';
import { roleDashboards, roleLabels, roleMenus } from './roleMenus.js';

const roles = ['customer', 'contractor', 'inspector'];
const icons = [BriefcaseBusiness, Hammer, ClipboardCheck];

export default function App() {
  const [role, setRole] = useState(() => localStorage.getItem('constructsure-role') || '');
  const [activeMenu, setActiveMenu] = useState('ภาพรวม');
  const dashboard = useMemo(() => (role ? roleDashboards[role] : null), [role]);

  function login(nextRole) {
    localStorage.setItem('constructsure-role', nextRole);
    setRole(nextRole);
    setActiveMenu('ภาพรวม');
  }

  function logout() {
    localStorage.removeItem('constructsure-role');
    setRole('');
    setActiveMenu('ภาพรวม');
  }

  if (!role) {
    return <LoginScreen onLogin={login} />;
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Hammer size={26} />
          <div>
            <strong>ConstructSure</strong>
            <span>Cloud PWA</span>
          </div>
        </div>

        <div className="role-badge">
          <ShieldCheck size={18} />
          {roleLabels[role]}
        </div>

        <nav>
          {roleMenus[role].map((item) => (
            <button key={item} className={activeMenu === item ? 'active' : ''} onClick={() => setActiveMenu(item)}>
              <Menu size={17} />
              {item}
            </button>
          ))}
        </nav>

        <button className="logout" onClick={logout}>
          <LogOut size={17} />
          เปลี่ยนบทบาท
        </button>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <span>{roleLabels[role]}</span>
            <h1>{activeMenu}</h1>
          </div>
          <div className="install-note">
            <Smartphone size={18} />
            Add to Home Screen Ready
          </div>
        </header>

        {activeMenu === 'ภาพรวม' ? (
          <Dashboard dashboard={dashboard} role={role} />
        ) : (
          <RolePage role={role} activeMenu={activeMenu} />
        )}
      </section>
    </main>
  );
}

function LoginScreen({ onLogin }) {
  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="brand login-brand">
          <Hammer size={32} />
          <div>
            <strong>ConstructSure</strong>
            <span>เว็บแอปเดียวสำหรับทุกบทบาท</span>
          </div>
        </div>

        <div className="login-copy">
          <span>Unified Cloud PWA</span>
          <h1>เข้าสู่ระบบ</h1>
          <p>เลือกบทบาทเพื่อเปิดแดชบอร์ด ใช้งานได้ทั้งมือถือและเบราว์เซอร์ พร้อมติดตั้งบนหน้าจอมือถือ</p>
        </div>

        <div className="role-grid">
          {roles.map((item, index) => {
            const Icon = icons[index];
            return (
              <button key={item} onClick={() => onLogin(item)}>
                <Icon size={21} />
                <strong>{roleLabels[item]}</strong>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function Dashboard({ dashboard, role }) {
  return (
    <div className="content-stack">
      <section className="hero-panel">
        <span>{roleLabels[role]}</span>
        <h2>{dashboard.title}</h2>
        <p>{dashboard.subtitle}</p>
      </section>

      <section className="stats-grid">
        {dashboard.stats.map(([label, value]) => (
          <article key={label} className="stat-card">
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </section>

      <section className="panel-grid">
        <article className="panel">
          <FileCheck2 size={22} />
          <h3>สถานะล่าสุด</h3>
          <p>ระบบนี้ติดตามงาน งวดงาน สถานะเงิน สลิป เลขอ้างอิง และข้อพิพาท โดยเงินจริงยังอยู่นอกแพลตฟอร์ม</p>
        </article>
        <article className="panel">
          <ClipboardCheck size={22} />
          <h3>พร้อมใช้งานบนมือถือ</h3>
          <p>เปิดผ่านลิงก์เดียว และเพิ่มลงหน้าจอมือถือด้วย Add to Home Screen</p>
        </article>
      </section>
    </div>
  );
}

function RolePage({ role, activeMenu }) {
  return (
    <section className="panel page-panel">
      <span>{roleLabels[role]}</span>
      <h2>{activeMenu}</h2>
      <p>หน้านี้เตรียมไว้สำหรับ workflow ของบทบาทนี้บนระบบ cloud production</p>
    </section>
  );
}
