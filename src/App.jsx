import React, { createContext, useContext, useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';
import { LayoutDashboard, Map, CalendarCheck, FolderKanban, Code2, BriefcaseBusiness, Trophy, Settings, Search, Bell, Moon, Sun, Plus, ChevronRight, Timer, Flame, Menu, X, LogOut, Sparkles, Pencil, Trash2, ExternalLink } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import './styles.css';
import {
  auth,
  createUserWithEmailAndPassword,
  db,
  doc,
  firebaseSignOut,
  getDoc,
  isFirebaseConfigured,
  onAuthStateChanged,
  onSnapshot,
  serverTimestamp,
  setDoc,
  signInWithEmailAndPassword,
  signOutUser
} from './firebase';

const ThemeContext = createContext(null);
const useTheme = () => useContext(ThemeContext);

const nav = [
  [LayoutDashboard, 'Dashboard', '/'],
  [Map, 'Roadmap', '/roadmap'],
  [CalendarCheck, 'Daily planner', '/planner'],
  [FolderKanban, 'Projects', '/projects'],
  [Code2, 'Practice problems', '/problems'],
  [BriefcaseBusiness, 'Applications', '/applications'],
  [Trophy, 'Achievements', '/achievements'],
  [Settings, 'Settings', '/settings']
];

const learningResources = [
  { title: 'MDN Web Docs', topic: 'HTML & CSS', description: 'The best place to learn modern web fundamentals.', url: 'https://developer.mozilla.org/', videoUrl: 'https://www.youtube.com/results?search_query=html+css+full+course' },
  { title: 'JavaScript.info', topic: 'JavaScript', description: 'Clear lessons for core JavaScript and modern syntax.', url: 'https://javascript.info/', videoUrl: 'https://www.youtube.com/results?search_query=javascript+full+course' },
  { title: 'React Docs', topic: 'React', description: 'Official tutorials and reference for building interfaces.', url: 'https://react.dev/', videoUrl: 'https://www.youtube.com/results?search_query=react+tutorial+for+beginners' },
  { title: 'Node.js Docs', topic: 'Node.js', description: 'Learn server-side JavaScript and APIs.', url: 'https://nodejs.org/en/docs', videoUrl: 'https://www.youtube.com/results?search_query=nodejs+tutorial+for+beginners' },
  { title: 'MongoDB University', topic: 'MongoDB', description: 'Great beginner-friendly courses for databases.', url: 'https://learn.mongodb.com/', videoUrl: 'https://www.youtube.com/results?search_query=mongodb+tutorial+for+beginners' },
  { title: 'GitHub Skills', topic: 'Git & GitHub', description: 'Practice real workflows for version control.', url: 'https://skills.github.com/', videoUrl: 'https://www.youtube.com/results?search_query=git+github+tutorial' }
];

const problemBank = [
  { track: 'frontend', title: 'Build a personal landing page', level: 'Beginner', type: 'HTML/CSS', youtube: 'https://www.youtube.com/results?search_query=build+personal+landing+page' },
  { track: 'frontend', title: 'Create a calculator with JavaScript', level: 'Beginner', type: 'JavaScript', youtube: 'https://www.youtube.com/results?search_query=javascript+calculator+project' },
  { track: 'frontend', title: 'Build a todo app with React', level: 'Intermediate', type: 'React', youtube: 'https://www.youtube.com/results?search_query=react+todo+app+tutorial' },
  { track: 'frontend', title: 'Create a weather app with API calls', level: 'Intermediate', type: 'API', youtube: 'https://www.youtube.com/results?search_query=weather+app+javascript+tutorial' },
  { track: 'backend', title: 'Create a CRUD API with Node.js', level: 'Beginner', type: 'Node.js', youtube: 'https://www.youtube.com/results?search_query=nodejs+crud+api+tutorial' },
  { track: 'backend', title: 'Build an authentication flow', level: 'Intermediate', type: 'Auth', youtube: 'https://www.youtube.com/results?search_query=jwt+authentication+tutorial' },
  { track: 'fullstack', title: 'Build a full-stack notes app', level: 'Advanced', type: 'Node + React', youtube: 'https://www.youtube.com/results?search_query=full+stack+notes+app+tutorial' },
  { track: 'fullstack', title: 'Ship a portfolio with authentication', level: 'Professional', type: 'Firebase + React', youtube: 'https://www.youtube.com/results?search_query=firebase+react+portfolio+project' },
  { track: 'mobile', title: 'Build a task manager app', level: 'Intermediate', type: 'React Native / Flutter', youtube: 'https://www.youtube.com/results?search_query=mobile+app+task+manager+tutorial' },
  { track: 'mobile', title: 'Add offline storage to a mobile app', level: 'Advanced', type: 'Persistence', youtube: 'https://www.youtube.com/results?search_query=offline+storage+mobile+app+tutorial' },
  { track: 'devops', title: 'Containerize an app with Docker', level: 'Intermediate', type: 'Docker', youtube: 'https://www.youtube.com/results?search_query=docker+tutorial+for+beginners' },
  { track: 'devops', title: 'Set up a CI/CD pipeline', level: 'Advanced', type: 'CI/CD', youtube: 'https://www.youtube.com/results?search_query=ci+cd+pipeline+tutorial' },
  { track: 'data', title: 'Analyze a CSV dataset with Python', level: 'Beginner', type: 'Python', youtube: 'https://www.youtube.com/results?search_query=python+analyze+csv+dataset' },
  { track: 'data', title: 'Train a simple machine learning model', level: 'Advanced', type: 'ML', youtube: 'https://www.youtube.com/results?search_query=machine+learning+python+tutorial' }
];

const achievementList = [
  { title: 'First milestone', description: 'Create your first roadmap item.', unlocked: true },
  { title: 'Daily focus', description: 'Complete your first task.', unlocked: true },
  { title: 'Project launched', description: 'Add a project to track.', unlocked: false },
  { title: 'Job ready', description: 'Finish 5 practice problems.', unlocked: false }
];

const developerRoadmaps = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    summary: 'Create polished, responsive interfaces and modern user experiences.',
    focus: ['HTML/CSS', 'JavaScript', 'React', 'Accessibility'],
    milestones: [
      { phase: 'Foundation', title: 'HTML, CSS, and responsive layout', tasks: ['Build a landing page', 'Practice flexbox and grid', 'Make a mobile-friendly layout'] },
      { phase: 'Core JavaScript', title: 'JavaScript essentials and DOM work', tasks: ['Create a calculator app', 'Work with arrays and objects', 'Handle form validation'] },
      { phase: 'Modern UI', title: 'React, state, and component design', tasks: ['Build a todo app', 'Use hooks and props', 'Split UI into reusable components'] },
      { phase: 'Production Ready', title: 'Testing, performance, and deployment', tasks: ['Deploy a portfolio', 'Measure bundle size', 'Use a design system'] }
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=frontend+developer+roadmap'
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    summary: 'Build APIs, databases, and server-side logic that powers products.',
    focus: ['Node.js', 'APIs', 'Databases', 'Authentication'],
    milestones: [
      { phase: 'Foundation', title: 'Server-side programming and REST APIs', tasks: ['Create a simple API', 'Learn request and response flow', 'Practice endpoint design'] },
      { phase: 'Data', title: 'Databases and data modeling', tasks: ['Design a schema', 'Connect to PostgreSQL or MongoDB', 'Write CRUD queries'] },
      { phase: 'Reliability', title: 'Auth, security, and error handling', tasks: ['Add JWT auth', 'Secure passwords', 'Handle validation and errors'] },
      { phase: 'Scale', title: 'Testing, caching, and deployment', tasks: ['Write tests', 'Use environment variables', 'Deploy to a cloud service'] }
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=backend+developer+roadmap'
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Developer',
    summary: 'Connect great interfaces with reliable servers and databases.',
    focus: ['Frontend', 'Backend', 'Deployment', 'System design'],
    milestones: [
      { phase: 'Build UI', title: 'Frontend skills and component structure', tasks: ['Create a dashboard', 'Wire forms and state', 'Use a UI library'] },
      { phase: 'Build API', title: 'Backend data flow and endpoints', tasks: ['Create a small API', 'Connect UI to your API', 'Handle async data loading'] },
      { phase: 'Product Ready', title: 'Auth, storage, and real-world workflows', tasks: ['Add sign-in', 'Store user data', 'Handle protected routes'] },
      { phase: 'Ship', title: 'Deployment and maintainability', tasks: ['Deploy frontend and backend', 'Add monitoring', 'Document your project'] }
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=full+stack+developer+roadmap'
  },
  {
    id: 'mobile',
    title: 'Mobile Developer',
    summary: 'Design native or cross-platform apps that feel fast and intuitive.',
    focus: ['React Native', 'Flutter', 'UI patterns', 'App publishing'],
    milestones: [
      { phase: 'Foundation', title: 'Mobile UI and navigation', tasks: ['Build a simple screen', 'Learn navigation patterns', 'Design responsive layouts'] },
      { phase: 'Interactivity', title: 'State, forms, and data', tasks: ['Create a task manager', 'Store local data', 'Handle inputs'] },
      { phase: 'Production', title: 'Offline support and device APIs', tasks: ['Work with device storage', 'Handle permissions', 'Optimize performance'] },
      { phase: 'Launch', title: 'Publishing and app store readiness', tasks: ['Prepare app assets', 'Test on devices', 'Publish a beta build'] }
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=mobile+app+developer+roadmap'
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    summary: 'Keep systems reliable, automated, and easy to deploy.',
    focus: ['Linux', 'CI/CD', 'Cloud', 'Monitoring'],
    milestones: [
      { phase: 'Foundation', title: 'Operating systems and infrastructure basics', tasks: ['Learn Linux commands', 'Work with servers', 'Manage packages'] },
      { phase: 'Automation', title: 'Scripts, containers, and pipelines', tasks: ['Write shell scripts', 'Learn Docker', 'Set up CI/CD'] },
      { phase: 'Cloud', title: 'Cloud services and environments', tasks: ['Deploy on a cloud platform', 'Manage secrets', 'Use infrastructure as code'] },
      { phase: 'Reliability', title: 'Monitoring, alerts, and recovery', tasks: ['Set up logs', 'Add health checks', 'Practice rollbacks'] }
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=devops+engineer+roadmap'
  },
  {
    id: 'data',
    title: 'Data / AI Developer',
    summary: 'Build data pipelines, analytics, and AI-powered products.',
    focus: ['Python', 'SQL', 'Data analysis', 'Machine learning'],
    milestones: [
      { phase: 'Foundation', title: 'Python and SQL fundamentals', tasks: ['Practice Python syntax', 'Write SQL joins', 'Analyze a dataset'] },
      { phase: 'Data Workflows', title: 'Data cleaning and transformation', tasks: ['Clean messy data', 'Build simple pipelines', 'Create charts'] },
      { phase: 'Models', title: 'Machine learning basics', tasks: ['Train a simple model', 'Measure accuracy', 'Use a notebook'] },
      { phase: 'Deployment', title: 'Ship insights and AI features', tasks: ['Package a model', 'Expose it via an API', 'Document results'] }
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=data+scientist+roadmap'
  }
];

const getInitialData = () => ({ tasks: [], roadmap: [], projects: [], applications: [], selectedDeveloperTrack: '', settings: { name: 'Your name', goal: 'Become a developer', themePreference: 'system', onboardingCompleted: false } });

const normalizeData = (incoming = {}) => {
  const base = getInitialData();
  return {
    ...base,
    ...incoming,
    tasks: Array.isArray(incoming.tasks) ? incoming.tasks : base.tasks,
    roadmap: Array.isArray(incoming.roadmap) ? incoming.roadmap : base.roadmap,
    projects: Array.isArray(incoming.projects) ? incoming.projects : base.projects,
    applications: Array.isArray(incoming.applications) ? incoming.applications : base.applications,
    settings: { ...base.settings, ...(incoming.settings || {}) },
    selectedDeveloperTrack: incoming.selectedDeveloperTrack || ''
  };
};

const getTaskStatus = (task) => task.done ? 'done' : (task.status || 'not-started');

const STORAGE_KEY = 'pathfinder-firebase-app-data';
const LEGACY_STORAGE_KEY = 'pathfinder-firebase-demo-data';

const loadLocalData = () => {
  try {
    if (localStorage.getItem(LEGACY_STORAGE_KEY)) {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    }

    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? normalizeData(JSON.parse(cached)) : getInitialData();
  } catch {
    return getInitialData();
  }
};

const saveLocalData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

function AppShell() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [authError, setAuthError] = useState('');
  const [data, setData] = useState(loadLocalData());
  const [loadingData, setLoadingData] = useState(true);
  const [showPreferenceFlow, setShowPreferenceFlow] = useState(false);
  const [preferenceDraft, setPreferenceDraft] = useState('frontend');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!auth) {
      setUser({ uid: 'demo-user', email: 'demo@example.com', displayName: 'Demo User' });
      setAuthReady(true);
      setLoadingData(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady) return;

    if (!db || !user?.uid) {
      setData(loadLocalData());
      setLoadingData(false);
      return;
    }

    const ref = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(ref, (snapshot) => {
      if (snapshot.exists()) {
        const snapshotData = snapshot.data();
        setData(normalizeData(snapshotData));
      } else {
        const initial = getInitialData();
        setDoc(ref, { ...initial, createdAt: serverTimestamp() }, { merge: true });
        setData(initial);
      }
      setLoadingData(false);
    }, (error) => {
      console.error(error);
      setData(loadLocalData());
      setLoadingData(false);
    });

    return unsubscribe;
  }, [authReady, user?.uid]);

  const persistData = (nextData) => {
    setData(nextData);
    saveLocalData(nextData);
    if (db && user?.uid) {
      setDoc(doc(db, 'users', user.uid), nextData, { merge: true }).catch((error) => console.error(error));
    }
  };

  const handleAuth = async (event) => {
    event.preventDefault();
    setAuthError('');

    const form = event.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!email || password.length < 6) {
      setAuthError('Use a valid email and a password with at least 6 characters.');
      return;
    }

    if (!auth) {
      setAuthError('Firebase is not configured yet. Add your Firebase credentials to the Vite environment to enable sign-in.');
      return;
    }

    try {
      if (authMode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success('Account created.');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Signed in successfully.');
      }
      const onboardingNeeded = !(data?.selectedDeveloperTrack || data?.settings?.onboardingCompleted);
      setShowPreferenceFlow(onboardingNeeded);
    } catch (error) {
      setAuthError(error.message || 'Authentication failed.');
    }
  };

  const savePreference = () => {
    const nextData = {
      ...data,
      selectedDeveloperTrack: preferenceDraft,
      settings: {
        ...(data.settings || {}),
        goal: `Become a ${developerRoadmaps.find((track) => track.id === preferenceDraft)?.title || 'developer'}`,
        onboardingCompleted: true
      }
    };
    persistData(nextData);
    setShowPreferenceFlow(false);
    toast.success('Your developer path is ready.');
  };

  const skipPreference = () => {
    const nextData = { ...data, settings: { ...(data.settings || {}), onboardingCompleted: true } };
    persistData(nextData);
    setShowPreferenceFlow(false);
    toast.success('You can change your path anytime from Settings.');
  };

  const handleSignOut = async () => {
    if (auth) {
      await firebaseSignOut(auth);
    }
    toast.success('Signed out.');
  };

  if (!authReady || loadingData) {
    return <div className="authScreen"><div className="card authCard"><h1>Preparing your workspace…</h1><p>Loading your dashboard data and auth state.</p></div></div>;
  }

  if (!user) {
    return (
      <div className="authScreen">
        <div className="card authCard">
          <div className="brand"><span className="brandmark">◈</span><span>Pathfinder</span></div>
          <h1>{authMode === 'signup' ? 'Create your account' : 'Welcome back'}</h1>
          <p>{authMode === 'signup' ? 'Use Firebase Authentication to secure your workspace.' : 'Sign in to sync your roadmap and planner in real time.'}</p>
          {authError ? <div className="authError">{authError}</div> : null}
          {showPreferenceFlow ? (
            <div className="preferenceCard">
              <h3>What do you want to become?</h3>
              <p>Choose your path and we’ll tailor your roadmap and dashboard from day one.</p>
              <select value={preferenceDraft} onChange={(event) => setPreferenceDraft(event.target.value)}>
                {developerRoadmaps.map((track) => <option key={track.id} value={track.id}>{track.title}</option>)}
              </select>
              <button className="primary" type="button" onClick={savePreference}>Start my roadmap</button>
              <button className="subtle" type="button" onClick={skipPreference}>Skip for now</button>
            </div>
          ) : (
            <form onSubmit={handleAuth} className="authForm">
              <input name="email" type="email" placeholder="Email address" />
              <input name="password" type="password" placeholder="Password" />
              <button className="primary" type="submit">{authMode === 'signup' ? 'Create account' : 'Sign in'}</button>
            </form>
          )}
          <button className="subtle" type="button" onClick={() => { setAuthMode(authMode === 'signup' ? 'signin' : 'signup'); setShowPreferenceFlow(false); }}>
            {authMode === 'signup' ? 'Already have an account? Sign in' : 'Need an account? Create one'}
          </button>
          {!isFirebaseConfigured ? <p className="authHint">Add Firebase credentials in your Vite environment to enable real authentication.</p> : null}
        </div>
      </div>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className="app">
        <Sidebar open={open} close={() => setOpen(false)} user={user} onSignOut={handleSignOut} />
        <main>
          <Topbar menu={() => setOpen(true)} user={user} onSignOut={handleSignOut} />
          <Routes>
            <Route path="/" element={<Dashboard data={data} persistData={persistData} />} />
            <Route path="/roadmap" element={<RoadmapPage data={data} persistData={persistData} />} />
            <Route path="/planner" element={<PlannerPage data={data} persistData={persistData} />} />
            <Route path="/projects" element={<ProjectsPage data={data} persistData={persistData} />} />
            <Route path="/problems" element={<ProblemsPage data={data} />} />
            <Route path="/applications" element={<ApplicationsPage data={data} persistData={persistData} />} />
            <Route path="/achievements" element={<AchievementsPage data={data} />} />
            <Route path="/settings" element={<SettingsPage data={data} persistData={persistData} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Toaster position="bottom-right" toastOptions={{ className: 'toast' }} />
      </div>
    </ThemeContext.Provider>
  );
}

function Sidebar({ open, close, user, onSignOut }) {
  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <div className="brand">
        <span className="brandmark">◈</span>
        <span>Pathfinder</span>
        <button className="close" onClick={close}><X size={18} /></button>
      </div>
      <p className="workspace">PERSONAL WORKSPACE</p>
      <nav>
        {nav.map(([Icon, label, to]) => (
          <NavLink end={to === '/'} to={to} key={label} onClick={close}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="profile">
        <div className="avatar">{(user?.displayName || user?.email || 'U').slice(0, 2).toUpperCase()}</div>
        <div>
          <b>{user?.displayName || user?.email || 'Demo user'}</b>
          <small>{user?.email ? 'Firebase synced' : 'Local demo'}</small>
        </div>
        <button className="icon" onClick={onSignOut} aria-label="Sign out"><LogOut size={16} /></button>
      </div>
    </aside>
  );
}

function Topbar({ menu, user, onSignOut }) {
  const { theme, setTheme } = useTheme();
  return (
    <header>
      <button className="icon mobile" onClick={menu}><Menu size={20} /></button>
      <div className="crumb">
        <span>Workspace</span>
        <ChevronRight size={15} />
        <b>Dashboard</b>
      </div>
      <div className="topactions">
        <button className="search"><Search size={17} /><span>Search anything...</span><kbd>⌘ K</kbd></button>
        <button className="icon"><Bell size={18} /><i /></button>
        <button className="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
        <button className="icon" aria-label="Sign out" onClick={onSignOut}><LogOut size={18} /></button>
      </div>
    </header>
  );
}

const Stat = ({ label, value, change, icon: Icon, tone }) => (
  <motion.article className="stat card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
    <div className={'statIcon ' + tone}><Icon size={19} /></div>
    <p>{label}</p>
    <h2>{value}</h2>
    <small className={change?.[0] === '+' ? 'up' : ''}>{change}</small>
  </motion.article>
);

function TaskItem({ task, index, data, persistData }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ title: task.title, tag: task.tag, done: task.done, status: getTaskStatus(task) });
  const resolvedStatus = getTaskStatus(task);

  const openEditor = () => {
    setDraft({ title: task.title, tag: task.tag, done: task.done, status: resolvedStatus });
    setEditing(true);
  };

  const updateStatus = (status) => {
    const nextTasks = data.tasks.map((item, itemIndex) => itemIndex === index ? { ...item, status, done: status === 'done' } : item);
    persistData({ ...data, tasks: nextTasks });
  };

  const handleSave = (event) => {
    event.preventDefault();
    const nextTasks = data.tasks.map((item, itemIndex) => itemIndex === index
      ? { ...item, title: draft.title.trim() || item.title, tag: draft.tag.trim() || item.tag, done: draft.done, status: draft.status }
      : item);
    persistData({ ...data, tasks: nextTasks });
    setEditing(false);
    toast.success('Task updated.');
  };

  const handleDelete = () => {
    const nextTasks = data.tasks.filter((_, itemIndex) => itemIndex !== index);
    persistData({ ...data, tasks: nextTasks });
    toast.success('Task removed.');
  };

  return (
    <div className="taskRow">
      <div className="taskSummary">
        <label className="task">
          <input type="checkbox" checked={task.done} onChange={() => {
            const nextStatus = task.done ? 'not-started' : 'done';
            const nextTasks = data.tasks.map((item, itemIndex) => itemIndex === index ? { ...item, done: !item.done, status: nextStatus } : item);
            persistData({ ...data, tasks: nextTasks });
          }} />
          <span className="check">✓</span>
          <span className={task.done ? 'isDone' : ''}>{task.title}<small>{task.tag}</small></span>
        </label>
        <div className="taskStatusButtons">
          <button type="button" className={`statusPill ${resolvedStatus === 'not-started' ? 'active' : ''}`} onClick={() => updateStatus('not-started')}>Not started</button>
          <button type="button" className={`statusPill ${resolvedStatus === 'in-progress' ? 'active' : ''}`} onClick={() => updateStatus('in-progress')}>In progress</button>
          <button type="button" className={`statusPill ${resolvedStatus === 'done' ? 'active' : ''}`} onClick={() => updateStatus('done')}>Done</button>
        </div>
      </div>
      <div className="itemActions">
        <button className="iconButton" type="button" onClick={openEditor}><Pencil size={15} /></button>
        <button className="iconButton danger" type="button" onClick={handleDelete}><Trash2 size={15} /></button>
      </div>
      {editing ? (
        <form className="itemEditor" onSubmit={handleSave}>
          <input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Task title" />
          <input value={draft.tag} onChange={(event) => setDraft({ ...draft, tag: event.target.value })} placeholder="Tag" />
          <select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value, done: event.target.value === 'done' })}>
            <option value="not-started">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
          <label className="checkboxRow">
            <input type="checkbox" checked={draft.done} onChange={(event) => setDraft({ ...draft, done: event.target.checked, status: event.target.checked ? 'done' : 'not-started' })} />
            <span>Completed</span>
          </label>
          <div className="editorActions">
            <button className="iconButton" type="button" onClick={() => setEditing(false)}>Cancel</button>
            <button className="primary" type="submit">Save</button>
          </div>
        </form>
      ) : null}
    </div>
  );
}

function RoadmapCard({ item, index, data, persistData }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ month: item.month, title: item.title, progress: item.progress, color: item.color, items: item.items.join(', ') });

  const openEditor = () => {
    setDraft({ month: item.month, title: item.title, progress: item.progress, color: item.color, items: item.items.join(', ') });
    setEditing(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    const nextItems = draft.items.split(',').map((chip) => chip.trim()).filter(Boolean);
    const nextRoadmap = data.roadmap.map((entry, entryIndex) => entryIndex === index
      ? {
          ...entry,
          month: draft.month.trim() || entry.month,
          title: draft.title.trim() || entry.title,
          progress: Math.max(0, Math.min(100, Number(draft.progress) || entry.progress)),
          color: draft.color || entry.color,
          items: nextItems.length ? nextItems : entry.items
        }
      : entry);
    persistData({ ...data, roadmap: nextRoadmap });
    setEditing(false);
    toast.success('Milestone updated.');
  };

  const handleDelete = () => {
    const nextRoadmap = data.roadmap.filter((_, entryIndex) => entryIndex !== index);
    persistData({ ...data, roadmap: nextRoadmap });
    toast.success('Milestone removed.');
  };

  return (
    <motion.article className="card roadmapModule" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
      <div className="moduleNum" style={{ color: item.color }}>0{index + 1}</div>
      <div className="moduleBody">
        <span>{item.month}</span>
        <h2>{item.title}</h2>
        <div className="chips">{item.items.map((chip) => <i key={chip}>{chip}</i>)}</div>
      </div>
      <div className="moduleProgress">
        <div className="itemActions alignEnd">
          <button className="iconButton" type="button" onClick={openEditor}><Pencil size={15} /></button>
          <button className="iconButton danger" type="button" onClick={handleDelete}><Trash2 size={15} /></button>
        </div>
        <b>{item.progress}%</b>
        <div className="bar"><i style={{ width: `${item.progress}%`, background: item.color }} /></div>
        <small>{item.progress === 100 ? 'Completed' : 'In progress'}</small>
      </div>
      {editing ? (
        <form className="itemEditor roadmapEditor" onSubmit={handleSave}>
          <input value={draft.month} onChange={(event) => setDraft({ ...draft, month: event.target.value })} placeholder="Month" />
          <input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Title" />
          <input value={draft.progress} type="number" min="0" max="100" onChange={(event) => setDraft({ ...draft, progress: event.target.value })} placeholder="Progress" />
          <input value={draft.color} type="color" onChange={(event) => setDraft({ ...draft, color: event.target.value })} />
          <textarea value={draft.items} onChange={(event) => setDraft({ ...draft, items: event.target.value })} placeholder="Items, separated by commas" />
          <div className="editorActions">
            <button className="iconButton" type="button" onClick={() => setEditing(false)}>Cancel</button>
            <button className="primary" type="submit">Save</button>
          </div>
        </form>
      ) : null}
    </motion.article>
  );
}

function ProjectCard({ project, index, data, persistData }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ name: project.name, status: project.status, progress: project.progress });

  const openEditor = () => {
    setDraft({ name: project.name, status: project.status, progress: project.progress });
    setEditing(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    const nextProjects = data.projects.map((entry, entryIndex) => entryIndex === index
      ? {
          ...entry,
          name: draft.name.trim() || entry.name,
          status: draft.status.trim() || entry.status,
          progress: Math.max(0, Math.min(100, Number(draft.progress) || entry.progress))
        }
      : entry);
    persistData({ ...data, projects: nextProjects });
    setEditing(false);
    toast.success('Project updated.');
  };

  const handleDelete = () => {
    const nextProjects = data.projects.filter((_, entryIndex) => entryIndex !== index);
    persistData({ ...data, projects: nextProjects });
    toast.success('Project removed.');
  };

  return (
    <motion.article className="card roadmapModule" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
      <div className="moduleNum" style={{ color: '#3b82f6' }}><Sparkles size={18} /></div>
      <div className="moduleBody">
        <span>{project.status}</span>
        <h2>{project.name}</h2>
      </div>
      <div className="moduleProgress">
        <div className="itemActions alignEnd">
          <button className="iconButton" type="button" onClick={openEditor}><Pencil size={15} /></button>
          <button className="iconButton danger" type="button" onClick={handleDelete}><Trash2 size={15} /></button>
        </div>
        <b>{project.progress}%</b>
        <div className="bar"><i style={{ width: `${project.progress}%`, background: '#3b82f6' }} /></div>
      </div>
      {editing ? (
        <form className="itemEditor roadmapEditor" onSubmit={handleSave}>
          <input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Project name" />
          <input value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value })} placeholder="Status" />
          <input value={draft.progress} type="number" min="0" max="100" onChange={(event) => setDraft({ ...draft, progress: event.target.value })} placeholder="Progress" />
          <div className="editorActions">
            <button className="iconButton" type="button" onClick={() => setEditing(false)}>Cancel</button>
            <button className="primary" type="submit">Save</button>
          </div>
        </form>
      ) : null}
    </motion.article>
  );
}

function Dashboard({ data, persistData }) {
  const trend = [{ day: 'Mon', hours: 2.2 }, { day: 'Tue', hours: 3.8 }, { day: 'Wed', hours: 2.7 }, { day: 'Thu', hours: 4.6 }, { day: 'Fri', hours: 3.5 }, { day: 'Sat', hours: 5.4 }, { day: 'Sun', hours: 4.2 }];
  const tasksDone = data.tasks.filter((task) => task.done || getTaskStatus(task) === 'done').length;
  const inProgress = data.tasks.filter((task) => getTaskStatus(task) === 'in-progress').length;
  const roadmapProgress = data.roadmap.length ? Math.round(data.roadmap.reduce((total, item) => total + (Number(item.progress) || 0), 0) / data.roadmap.length) : 0;
  const progressValue = data.tasks.length ? Math.round((tasksDone / data.tasks.length) * 100) : roadmapProgress;
  const studyHours = Math.max(0, Number((tasksDone * 0.8 + roadmapProgress / 20 + (data.applications || []).length * 0.3).toFixed(1)));
  const currentStreak = Math.min(30, Math.max(1, tasksDone + inProgress + Math.round(roadmapProgress / 10)));
  const jobReadiness = Math.min(100, Math.round((roadmapProgress / 100) * 40 + ((data.tasks.length ? tasksDone / data.tasks.length : 0) * 40) + Math.min(20, (data.applications || []).length * 5)));
  const displayName = data.settings?.name && data.settings.name !== 'Your name' ? data.settings.name : 'your future self';
  const currentTrack = developerRoadmaps.find((track) => track.id === (data.selectedDeveloperTrack || 'frontend')) || developerRoadmaps[0];
  const trackResourceHints = {
    frontend: ['HTML & CSS', 'JavaScript', 'React'],
    backend: ['JavaScript', 'Node.js', 'MongoDB'],
    fullstack: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    mobile: ['JavaScript', 'React', 'Git & GitHub'],
    devops: ['Node.js', 'Git & GitHub'],
    data: ['JavaScript', 'MongoDB', 'Git & GitHub']
  };
  const recommendedResources = learningResources.filter((resource) => (trackResourceHints[currentTrack.id] || []).includes(resource.topic));
  const resourcesToShow = recommendedResources.length ? recommendedResources : learningResources.slice(0, 4);
  const nextMilestone = currentTrack.milestones[0];

  return (
    <section className="page">
      <div className="hero">
        <div>
          <p className="eyebrow">LIVE DASHBOARD</p>
          <h1>Good morning, {displayName} <span>✦</span></h1>
          <p>Your workspace is syncing live with Firebase and updating as you complete tasks and milestones.</p>
        </div>
        <button className="primary" onClick={() => {
          const nextTasks = [...data.tasks, { title: 'New focus block', tag: 'Personal', done: false, status: 'not-started' }];
          persistData({ ...data, tasks: nextTasks });
          toast.success('Added a new task.');
        }}><Plus size={18} /> Add task</button>
      </div>
      <div className="trackTabs">
        {developerRoadmaps.map((track) => (
          <button key={track.id} className={`trackTab ${currentTrack.id === track.id ? 'active' : ''}`} onClick={() => persistData({ ...data, selectedDeveloperTrack: track.id })}>
            {track.title}
          </button>
        ))}
      </div>
      <article className="card trackSummary">
        <div>
          <h3>{currentTrack.title}</h3>
          <p>{currentTrack.summary}</p>
        </div>
        <div className="trackFocusList">
          {currentTrack.focus.map((focusItem) => <span key={focusItem}>{focusItem}</span>)}
        </div>
        <a className="subtle" href={currentTrack.videoUrl} target="_blank" rel="noreferrer">Watch roadmap videos</a>
      </article>
      <div className="stats">
        <Stat label="Overall progress" value={`${progressValue}%`} change="Live from your checklist" icon={Trophy} tone="violet" />
        <Stat label="Study hours" value={`${studyHours.toFixed(1)}h`} change="Updated from completed work" icon={Timer} tone="blue" />
        <Stat label="Focus streak" value={`${currentStreak} days`} change="Based on your active momentum" icon={Flame} tone="orange" />
        <Stat label="Job readiness" value={`${jobReadiness}%`} change="Driven by roadmap and applications" icon={BriefcaseBusiness} tone="green" />
      </div>
      <div className="grid">
        <article className="card progressCard">
          <div className="cardhead">
            <div><h3>Your learning progress</h3><p>Measured across your roadmap</p></div>
            <button className="subtle">View report</button>
          </div>
          <div className="progressLayout">
            <div className="radial">
              <ResponsiveContainer width="100%" height={190}>
                <RadialBarChart innerRadius="72%" outerRadius="100%" data={[{ value: progressValue, fill: '#6d5dfc' }]} startAngle={90} endAngle={-270}>
                  <RadialBar background dataKey="value" cornerRadius={10} />
                </RadialBarChart>
              </ResponsiveContainer>
              <strong>{progressValue}<small>%</small></strong>
              <span>complete</span>
            </div>
            <div className="miniStats">
              <div><b>{tasksDone}</b><span>tasks done</span></div>
              <div><b>{data.tasks.length - tasksDone}</b><span>tasks left</span></div>
              <div><b>{data.projects.length}</b><span>active projects</span></div>
            </div>
          </div>
        </article>
        <article className="card chart">
          <div className="cardhead">
            <div><h3>Study activity</h3><p>Hours focused this week</p></div>
            <b className="blueText">{studyHours.toFixed(1)}h</b>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="hours" x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor="#3b82f6" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="hours" stroke="#3b82f6" fill="url(#hours)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </article>
        <article className="card">
          <div className="cardhead"><div><h3>{currentTrack.title} roadmap</h3><p>Next milestone for your path</p></div><NavLink className="subtle" to="/roadmap">View all</NavLink></div>
          <div className="miniRow">
            <div><b>{nextMilestone.title}</b><small>{nextMilestone.phase}</small></div>
            <strong>{currentTrack.milestones.length} stages</strong>
          </div>
          <p className="emptyState">Suggested next step: {nextMilestone.tasks[0]}</p>
          {data.roadmap.length === 0 ? <p className="emptyState">Add a personal milestone to build your custom plan.</p> : data.roadmap.slice(0, 2).map((item) => (
            <div className="miniRow" key={item.month}>
              <div><b>{item.title}</b><small>{item.month}</small></div>
              <strong>{item.progress}%</strong>
            </div>
          ))}
        </article>
        <article className="card">
          <div className="cardhead"><div><h3>Today’s focus</h3><p>Live checklist</p></div><span>{tasksDone} / {data.tasks.length} done</span></div>
          {data.tasks.length === 0 ? <p className="emptyState">Add your first task and it will appear here.</p> : data.tasks.map((task, index) => (
            <TaskItem key={`${task.title}-${index}`} task={task} index={index} data={data} persistData={persistData} />
          ))}
          <NavLink className="subtle" to="/planner">Open daily planner</NavLink>
        </article>
        <article className="card resourceCard">
          <div className="cardhead"><div><h3>Learn these skills</h3><p>Resources matched to {currentTrack.title}</p></div></div>
          <div className="resourceList">
            {resourcesToShow.map((resource) => (
              <div className="resourceItem" key={resource.title}>
                <div>
                  <strong>{resource.title}</strong>
                  <p>{resource.description}</p>
                </div>
                <span>{resource.topic}</span>
                <div className="resourceActions">
                  <a href={resource.url} target="_blank" rel="noreferrer">Open</a>
                  <a href={resource.videoUrl} target="_blank" rel="noreferrer">YouTube</a>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function RoadmapPage({ data, persistData }) {
  const currentTrack = developerRoadmaps.find((track) => track.id === (data.selectedDeveloperTrack || 'frontend')) || developerRoadmaps[0];

  return (
    <section className="page">
      <div className="hero">
        <div>
          <p className="eyebrow">YOUR CURRICULUM</p>
          <h1>{currentTrack.title} roadmap</h1>
          <p>Switch between developer paths and follow structured milestones that match your goals.</p>
        </div>
        <button className="primary" onClick={() => {
          const nextRoadmap = [...data.roadmap, { month: 'Next milestone', title: 'New growth focus', progress: 10, color: '#14b8a6', items: ['Learn', 'Practice', 'Ship'] }];
          persistData({ ...data, roadmap: nextRoadmap });
          toast.success('Roadmap milestone added.');
        }}><Plus size={18} /> Add milestone</button>
      </div>
      <div className="trackTabs">
        {developerRoadmaps.map((track) => (
          <button key={track.id} className={`trackTab ${currentTrack.id === track.id ? 'active' : ''}`} onClick={() => persistData({ ...data, selectedDeveloperTrack: track.id })}>
            {track.title}
          </button>
        ))}
      </div>
      <div className="card trackSummary">
        <div>
          <h3>{currentTrack.title}</h3>
          <p>{currentTrack.summary}</p>
        </div>
        <div className="trackFocusList">
          {currentTrack.focus.map((focusItem) => <span key={focusItem}>{focusItem}</span>)}
        </div>
        <a className="subtle" href={currentTrack.videoUrl} target="_blank" rel="noreferrer">Watch roadmap videos</a>
      </div>
      <div className="roadmapList">
        {currentTrack.milestones.map((milestone, index) => (
          <article className="card roadmapModule" key={`${currentTrack.id}-${milestone.phase}`}>
            <div className="moduleNum" style={{ color: index % 2 === 0 ? '#4f46e5' : '#0ea5e9' }}>{index + 1}</div>
            <div className="moduleBody">
              <span>{milestone.phase}</span>
              <h2>{milestone.title}</h2>
              <ul className="roadmapTaskList">
                {milestone.tasks.map((task) => <li key={task}>{task}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="card">
        <div className="cardhead">
          <div><h3>Your custom milestones</h3><p>Keep your personal roadmap items alongside the standard tracks.</p></div>
        </div>
        {data.roadmap.length === 0 ? (
          <p className="emptyState">Create your first milestone and it will appear here.</p>
        ) : data.roadmap.map((item, index) => (
          <RoadmapCard key={`${item.month}-${index}`} item={item} index={index} data={data} persistData={persistData} />
        ))}
      </div>
    </section>
  );
}

function PlannerPage({ data, persistData }) {
  const notStarted = data.tasks.map((task, index) => ({ task, index })).filter(({ task }) => !task.done && getTaskStatus(task) === 'not-started');
  const inProgress = data.tasks.map((task, index) => ({ task, index })).filter(({ task }) => getTaskStatus(task) === 'in-progress');
  const done = data.tasks.map((task, index) => ({ task, index })).filter(({ task }) => task.done || getTaskStatus(task) === 'done');

  return (
    <section className="page">
      <div className="hero">
        <div><p className="eyebrow">DAILY PLANNER</p><h1>Make today count</h1><p>Your checklist stays synced in real time with clear status groups.</p></div>
        <button className="primary" onClick={() => {
          const nextTasks = [...data.tasks, { title: 'New focus item', tag: 'Personal', done: false, status: 'not-started' }];
          persistData({ ...data, tasks: nextTasks });
          toast.success('Added a new planner item.');
        }}><Plus size={18} /> Add item</button>
      </div>
      <div className="planner">
        <article className="card focus">
          <span className="focusIcon"><Timer /></span>
          <h2>Focus session</h2>
          <p>Set aside a distraction-free block for your most important task.</p>
          <button className="primary" onClick={() => toast('Pomodoro timer started — 25:00', { icon: '🍅' })}>Start 25 min</button>
        </article>
        <div className="plannerBoard">
          <article className="card plannerColumn">
            <div className="cardhead">
              <div><h3>Not started</h3><p>{notStarted.length} task{notStarted.length === 1 ? '' : 's'}</p></div>
            </div>
            {notStarted.length === 0 ? <p className="emptyState">No tasks waiting to begin.</p> : notStarted.map(({ task, index }) => (
              <TaskItem key={`${task.title}-${index}`} task={task} index={index} data={data} persistData={persistData} />
            ))}
          </article>
          <article className="card plannerColumn">
            <div className="cardhead">
              <div><h3>In progress</h3><p>{inProgress.length} task{inProgress.length === 1 ? '' : 's'}</p></div>
            </div>
            {inProgress.length === 0 ? <p className="emptyState">Nothing in motion right now.</p> : inProgress.map(({ task, index }) => (
              <TaskItem key={`${task.title}-${index}`} task={task} index={index} data={data} persistData={persistData} />
            ))}
          </article>
          <article className="card plannerColumn">
            <div className="cardhead">
              <div><h3>Done</h3><p>{done.length} task{done.length === 1 ? '' : 's'}</p></div>
            </div>
            {done.length === 0 ? <p className="emptyState">Complete a task to move it here.</p> : done.map(({ task, index }) => (
              <TaskItem key={`${task.title}-${index}`} task={task} index={index} data={data} persistData={persistData} />
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectsPage({ data, persistData }) {
  const currentTrack = developerRoadmaps.find((track) => track.id === (data.selectedDeveloperTrack || 'frontend')) || developerRoadmaps[0];
  const suggestedProject = currentTrack.milestones[0]?.tasks?.[0] || 'Create a portfolio project';

  return (
    <section className="page">
      <div className="hero">
        <div><p className="eyebrow">PROJECT TRACKER</p><h1>{currentTrack.title} projects</h1><p>Your projects stay up to date as you ship work.</p></div>
        <button className="primary" onClick={() => {
          const nextProjects = [...data.projects, { name: suggestedProject, status: 'Planned', progress: 5 }];
          persistData({ ...data, projects: nextProjects });
          toast.success('Project added.');
        }}><Plus size={18} /> Add project</button>
      </div>
      <div className="card trackSummary">
        <div>
          <h3>{currentTrack.title}</h3>
          <p>Suggested starter project: {suggestedProject}</p>
        </div>
      </div>
      <div className="roadmapList">
        {data.projects.length === 0 ? (
          <div className="card emptyStateCard">
            <h3>No projects yet</h3>
            <p>Add a project and track its progress from here.</p>
          </div>
        ) : data.projects.map((project, index) => (
          <ProjectCard key={`${project.name}-${index}`} project={project} index={index} data={data} persistData={persistData} />
        ))}
      </div>
    </section>
  );
}

function ProblemsPage({ data }) {
  const currentTrack = developerRoadmaps.find((track) => track.id === (data.selectedDeveloperTrack || 'frontend')) || developerRoadmaps[0];
  const filteredProblems = problemBank.filter((problem) => problem.track === currentTrack.id || problem.track === 'frontend');

  return (
    <section className="page">
      <div className="hero">
        <div><p className="eyebrow">PRACTICE PROBLEMS</p><h1>{currentTrack.title} practice path</h1><p>Pick a problem, learn the concept, and use the linked resources to build real skills.</p></div>
      </div>
      <div className="card trackSummary">
        <div>
          <h3>{currentTrack.title}</h3>
          <p>These problems are tailored to the path you selected.</p>
        </div>
        <div className="trackFocusList">
          {currentTrack.focus.map((focusItem) => <span key={focusItem}>{focusItem}</span>)}
        </div>
      </div>
      <div className="roadmapList">
        {filteredProblems.map((problem) => (
          <article className="card roadmapModule" key={problem.title}>
            <div className="moduleNum" style={{ color: '#3b82f6' }}><Code2 size={18} /></div>
            <div className="moduleBody">
              <span>{problem.level}</span>
              <h2>{problem.title}</h2>
              <p className="problemMeta">{problem.type}</p>
            </div>
            <div className="moduleProgress">
              <a className="subtle" href={problem.youtube} target="_blank" rel="noreferrer">Watch tutorial <ExternalLink size={14} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ApplicationsPage({ data, persistData }) {
  const [draft, setDraft] = useState('');
  const currentTrack = developerRoadmaps.find((track) => track.id === (data.selectedDeveloperTrack || 'frontend')) || developerRoadmaps[0];

  const addApplication = () => {
    if (!draft.trim()) return;
    const nextApplications = [...(data.applications || []), { company: draft.trim(), status: 'Applied', track: currentTrack.title }];
    persistData({ ...data, applications: nextApplications });
    setDraft('');
    toast.success('Application added.');
  };

  return (
    <section className="page">
      <div className="hero">
        <div><p className="eyebrow">APPLICATION TRACKER</p><h1>Stay on top of every opportunity</h1><p>Track the companies you applied to and where each one stands.</p></div>
      </div>
      <div className="card">
        <div className="cardhead">
          <div><h3>Add a new application</h3><p>Keep your job search organized in one place.</p></div>
        </div>
        <div className="editorActions">
          <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Company name" />
          <button className="primary" onClick={addApplication}>Add</button>
        </div>
      </div>
      <div className="roadmapList">
        {(data.applications || []).length === 0 ? <div className="card emptyStateCard"><h3>No applications yet</h3><p>Start adding companies and follow-up progress.</p></div> : (data.applications || []).map((item, index) => (
          <div className="card roadmapModule" key={`${item.company}-${index}`}>
            <div className="moduleNum" style={{ color: '#10b981' }}><BriefcaseBusiness size={18} /></div>
            <div className="moduleBody">
              <span>{item.status}</span>
              <h2>{item.company}</h2>
              <p className="problemMeta">{item.track || currentTrack.title}</p>
            </div>
            <div className="moduleProgress">
              <button className="subtle" onClick={() => {
                const nextApplications = [...(data.applications || [])];
                nextApplications[index] = { ...nextApplications[index], status: nextApplications[index].status === 'Applied' ? 'Interviewing' : 'Applied' };
                persistData({ ...data, applications: nextApplications });
              }}>Toggle status</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AchievementsPage({ data }) {
  const currentTrack = developerRoadmaps.find((track) => track.id === (data.selectedDeveloperTrack || 'frontend')) || developerRoadmaps[0];
  const pathAchievements = [
    { title: `${currentTrack.title} starter`, description: `Complete your first ${currentTrack.title.toLowerCase()} milestone.`, unlocked: true },
    { title: `${currentTrack.title} focus`, description: `Finish your first ${currentTrack.title.toLowerCase()} task.`, unlocked: true },
    { title: `${currentTrack.title} builder`, description: `Add a project for your chosen path.`, unlocked: false },
    { title: `${currentTrack.title} ready`, description: `Complete 5 practice problems in your chosen path.`, unlocked: false }
  ];

  return (
    <section className="page">
      <div className="hero">
        <div><p className="eyebrow">ACHIEVEMENTS</p><h1>Celebrate progress</h1><p>Unlock milestones as your learning journey grows.</p></div>
      </div>
      <div className="card trackSummary">
        <div>
          <h3>{currentTrack.title}</h3>
          <p>Achievements update as you grow in your selected developer path.</p>
        </div>
      </div>
      <div className="roadmapList">
        {pathAchievements.map((item) => (
          <article className="card roadmapModule" key={item.title}>
            <div className="moduleNum" style={{ color: item.unlocked ? '#10b981' : '#94a3b8' }}><Trophy size={18} /></div>
            <div className="moduleBody">
              <span>{item.unlocked ? 'Unlocked' : 'Locked'}</span>
              <h2>{item.title}</h2>
              <p className="problemMeta">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SettingsPage({ data, persistData }) {
  const [draft, setDraft] = useState({
    name: data.settings?.name || '',
    goal: data.settings?.goal || '',
    themePreference: data.settings?.themePreference || 'system',
    onboardingCompleted: data.settings?.onboardingCompleted ?? true
  });

  const saveSettings = () => {
    persistData({
      ...data,
      selectedDeveloperTrack: data.selectedDeveloperTrack || 'frontend',
      settings: { ...draft, onboardingCompleted: true }
    });
    toast.success('Settings saved.');
  };

  const updateTrack = (trackId) => {
    persistData({
      ...data,
      selectedDeveloperTrack: trackId,
      settings: { ...(data.settings || {}), onboardingCompleted: true, goal: `Become a ${developerRoadmaps.find((track) => track.id === trackId)?.title || 'developer'}` }
    });
    toast.success('Developer path updated.');
  };

  return (
    <section className="page">
      <div className="hero">
        <div><p className="eyebrow">SETTINGS</p><h1>Make the workspace yours</h1><p>Adjust your profile, learning goal, and developer path.</p></div>
      </div>
      <div className="card">
        <div className="cardhead"><div><h3>Profile</h3><p>Personalize your roadmap experience.</p></div></div>
        <div className="itemEditor">
          <input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Your name" />
          <input value={draft.goal} onChange={(event) => setDraft({ ...draft, goal: event.target.value })} placeholder="Learning goal" />
          <select value={draft.themePreference} onChange={(event) => setDraft({ ...draft, themePreference: event.target.value })}>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
          <div className="editorActions"><button className="primary" onClick={saveSettings}>Save settings</button></div>
        </div>
      </div>
      <div className="card">
        <div className="cardhead"><div><h3>Developer path</h3><p>Switch to another roadmap anytime.</p></div></div>
        <div className="trackTabs">
          {developerRoadmaps.map((track) => (
            <button key={track.id} className={`trackTab ${data.selectedDeveloperTrack === track.id ? 'active' : ''}`} onClick={() => updateTrack(track.id)}>
              {track.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
