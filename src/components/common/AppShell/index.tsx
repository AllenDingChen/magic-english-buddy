import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Map, Settings2, Sparkles, Sprout, WifiOff } from 'lucide-react';
import styles from './AppShell.module.css';

interface AppShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}
const links = [
  { to: '/map', labelEn: 'Lessons', label: '魔法地图', icon: Map },
  { to: '/scroll', labelEn: 'Progress', label: '成长记录', icon: Sprout },
  { to: '/settings', labelEn: 'Settings', label: '设置', icon: Settings2 },
];

function getEnglishLead(title: string): string {
  if (title === '一起学英语' || title === '魔法地图') return "Let's Learn English";
  if (title.startsWith('你好')) return 'Welcome Back!';
  if (title.includes('成长')) return 'My Progress & Cards';
  if (title.includes('设置')) return 'App Settings';
  return 'Magic English Buddy';
}

export default function AppShell({ title, subtitle, children }: AppShellProps) {
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return (
    <div className={styles.shell}>
      <a href="#page-content" className={styles.skip}>
        Skip to content · 跳到主要内容
      </a>
      <aside className={styles.sidebar}>
        <Link to="/map" className={styles.brand} aria-label="Magic Buddy 首页">
          <span className={styles.brandIcon}>
            <BookOpen size={25} />
          </span>
          <span>
            Magic Buddy<small>ENGLISH STORY ADVENTURE</small>
          </span>
        </Link>
        <span className={styles.navCaption}>EXPLORE · 导航</span>
        <nav className={styles.nav} aria-label="主导航">
          {links.map(({ to, labelEn, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              aria-label={label}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <Icon size={20} aria-hidden="true" />
              <span className={styles.navLabelStack}>
                <span className={styles.navLabelEn}>{labelEn}</span>
                <span className={styles.navLabelCn}>{label}</span>
              </span>
            </NavLink>
          ))}
        </nav>
        <div className={styles.sidebarNote}>
          <Sparkles size={22} aria-hidden="true" />
          <strong>Every Story Builds Magic!</strong>
          <p>每天听一段生动故事，不知不觉爱上英语。</p>
          <span>GROW A LITTLE, EVERY DAY</span>
        </div>
        <div className={styles.sidebarFooter}>
          <span className={styles.dot} /> Offline Ready · 记录保存在本机
        </div>
      </aside>
      <div className={styles.workspace}>
        <header className={styles.header}>
          <div className={styles.headerText}>
            <span className={styles.eyebrow}>{getEnglishLead(title)}</span>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <Link to="/scroll" className={styles.profile} aria-label="查看本设备的学习记录">
            <Sparkles size={20} />
          </Link>
        </header>
        {offline && (
          <div className={styles.offline} role="status">
            <WifiOff size={16} /> Offline Mode · 当前离线，可继续学习已下载的故事
          </div>
        )}
        <main id="page-content" className={styles.content} tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
