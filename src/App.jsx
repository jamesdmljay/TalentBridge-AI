
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  UserRound,
  ShieldCheck,
  Compass,
  UsersRound,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Sparkles,
  Globe2,
  X,
  Settings,
  LogOut,
  ArrowUpRight,
  Menu,
  ChevronRight,
  Search,
  Bell,
  TrendingUp,
  GraduationCap,
  MapPin,
  Clock3,
  Plus,
  Award,
  BookOpen,
} from "lucide-react";

import "./App.css";
import SkillVerify from "./SkillVerify";
import AccessPath from "./AccessPath";
import NetworkConnect from "./NetworkConnect";
import CareerAssistant from "./CareerAssistant";
import MyProfile from "./MyProfile";
import Opportunities from "./Opportunities";
import Mentorship from "./Mentorship";
import SettingsPage from "./Settings";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Profile", icon: UserRound },
  { label: "SkillVerify", icon: ShieldCheck },
  { label: "AccessPath", icon: Compass },
  { label: "NetworkConnect", icon: UsersRound },
  { label: "Career Assistant", icon: BrainCircuit },
  { label: "Opportunities", icon: BriefcaseBusiness },
  { label: "Mentorship", icon: UsersRound },
];

const opportunities = [
  {
    id: 1,
    title: "Junior Web Developer",
    organization: "Digital Opportunity Trust",
    location: "Remote · Kenya",
    type: "Internship",
    category: "Technology",
    deadline: "Demo deadline",
  },
  {
    id: 2,
    title: "Community Data Assistant",
    organization: "Development Partners",
    location: "Kakuma, Kenya",
    type: "Full-time",
    category: "Data",
    deadline: "Demo deadline",
  },
  {
    id: 3,
    title: "Graphic Design Trainee",
    organization: "Creative Futures",
    location: "Remote",
    type: "Fellowship",
    category: "Design",
    deadline: "Demo deadline",
  },
];

const activities = [
  {
    icon: CheckCircle2,
    title: "Profile information completed",
    detail: "Your professional profile is taking shape.",
    time: "Activity example",
  },
  {
    icon: FileText,
    title: "Skills assessment started",
    detail: "Continue documenting your experience and abilities.",
    time: "Activity example",
  },
  {
    icon: Sparkles,
    title: "Career pathways available",
    detail: "Explore pathways related to your documented skills.",
    time: "Activity example",
  },
];

const quickAccess = [
  {
    title: "SkillVerify",
    description: "Document your skills, experience and qualifications.",
    icon: ShieldCheck,
    color: "purple",
    page: "SkillVerify",
    action: "Build your skill profile",
  },
  {
    title: "AccessPath",
    description: "Explore work, legal, financial and support resources.",
    icon: Compass,
    color: "blue",
    page: "AccessPath",
    action: "Explore available resources",
  },
  {
    title: "NetworkConnect",
    description: "Discover opportunities and connect with mentors.",
    icon: UsersRound,
    color: "green",
    page: "NetworkConnect",
    action: "Grow your network",
  },
  {
    title: "Career Assistant",
    description: "Explore career pathways and identify skill gaps.",
    icon: BrainCircuit,
    color: "orange",
    page: "Career Assistant",
    action: "Explore career pathways",
  },
];

function getStoredArray(key) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedJobs, setSavedJobs] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [signedOut, setSignedOut] = useState(false);

  const skillsCount = getStoredArray("talentbridge_skills").length;
  const qualificationsCount = getStoredArray(
    "talentbridge_qualifications"
  ).length;

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((job) => {
      const matchesSearch = `${job.title} ${job.organization} ${job.category}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesFilter = filter === "All" || job.category === filter;

      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filter]);

  const toggleSavedJob = (id) => {
    setSavedJobs((current) =>
      current.includes(id)
        ? current.filter((jobId) => jobId !== id)
        : [...current, id]
    );
  };

  const changePage = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    setShowNotification(false);
  };

  const handleConfirmSignOut = () => {
  setSignedOut(true);
  setMobileMenuOpen(false);
  setShowNotification(false);
};

  return (
  <>
    {signedOut ? (
      <div className="signed-out-screen">
        <div className="signed-out-card">
          <div className="signed-out-icon">
            <CheckCircle2 size={38} />
          </div>

          <p className="eyebrow">TALENTBRIDGE AI</p>
          <h1>You have signed out.</h1>

          <p>
            Your prototype session has ended. Your saved profile,
            skills, qualifications and preferences remain on this device.
          </p>

          <button
            className="primary-button"
            onClick={() => {
              setSignedOut(false);
              setActivePage("Dashboard");
            }}
          >
            Return to TalentBridge AI
            <ArrowUpRight size={17} />
          </button>

          <small>
            Prototype sign-out only. No online authentication service
            is currently connected.
          </small>
        </div>
      </div>
    ) : (
      <div className="app-shell">
      {mobileMenuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Globe2 size={23} />
          </div>

          <div>
            <h1>
              TalentBridge<span>AI</span>
            </h1>
            <p>Unlocking human potential</p>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-section">
          <p className="nav-heading">WORKSPACE</p>

          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-link ${activePage === label ? "active" : ""}`}
              onClick={() => changePage(label)}
            >
              <Icon size={19} />
              <span>{label}</span>

              {label === "Opportunities" && (
                <span className="nav-count">{opportunities.length}</span>
              )}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">
              <Sparkles size={18} />
            </div>

            <h3>Your next chapter starts here.</h3>

            <p>
              Build your skills, discover opportunities and grow your network.
            </p>

            <button onClick={() => changePage("SkillVerify")}>
              Explore your skills <ArrowUpRight size={15} />
            </button>
          </div>

          <button className="nav-link" onClick={() => changePage("Settings")}>
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <button className="nav-link" onClick={() => changePage("Sign out")}>
            <LogOut size={19} />
            <span>Sign out</span>
          </button>

          <div className="sidebar-footer">
            <span className="online-dot" />
            Built for inclusive opportunities
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search opportunities..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <kbd>⌘ K</kbd>
            </div>

            <div className="notification-wrapper">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setShowNotification(!showNotification)}
              >
                <Bell size={19} />
                <span className="notification-dot" />
              </button>

              {showNotification && (
                <div className="notification-popover">
                  <strong>Notifications</strong>
                  <p>
                    Explore the latest sample opportunities in your workspace.
                  </p>

                  <button onClick={() => changePage("Opportunities")}>
                    View opportunities
                  </button>
                </div>
              )}
            </div>

            <button
              className="user-avatar"
              onClick={() => changePage("My Profile")}
              aria-label="Open profile"
            >
              JD
            </button>
          </div>
        </header>

        <div className="page-content">
    {activePage === "Sign out" ? (
  <section className="signout-confirmation">
    <div className="signout-confirmation-icon">
      <LogOut size={32} />
    </div>

    <p className="eyebrow">TALENTBRIDGE AI</p>
    <h2>Are you sure you want to sign out?</h2>

    <p>
      You are about to end your current prototype session.
      Your saved profile, skills, qualifications and preferences
      will remain stored on this device.
    </p>

    <div className="signout-actions">
      <button
        className="signout-cancel-button"
        onClick={() => changePage("Dashboard")}
      >
        Cancel
      </button>

      <button
        className="signout-confirm-button"
        onClick={handleConfirmSignOut}
      >
        <LogOut size={17} />
        Confirm Sign Out
      </button>
    </div>

    <small>
      This is a prototype sign-out. Online authentication is not yet connected.
    </small>
  </section>
) : activePage === "Settings" ? (
  <SettingsPage />
) : activePage === "My Profile" ? (
  <MyProfile onNavigate={changePage} />
  ) : activePage === "Opportunities" ? (
  <Opportunities />
  ) : activePage === "Mentorship" ? (
  <Mentorship />
) : activePage === "SkillVerify" ? (
  <SkillVerify />
          ) : activePage === "AccessPath" ? (
            <AccessPath />
          ) : activePage === "NetworkConnect" ? (
            <NetworkConnect />
          ) : activePage === "Career Assistant" ? (
            <CareerAssistant />
          ) : activePage === "Dashboard" ? (
            <>
              <section className="welcome-section">
                <div>
                  <p className="eyebrow">YOUR CAREER JOURNEY</p>
                  <h2>
                    Welcome back, James <span>✦</span>
                  </h2>
                  <p className="welcome-description">
                    Your talent has no borders. Let's connect your skills to
                    new possibilities.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => changePage("SkillVerify")}
                >
                  Build your profile <ArrowUpRight size={17} />
                </button>
              </section>

              <section className="hero-banner">
                <div className="hero-content">
                  <div className="hero-label">
                    <Sparkles size={14} />
                    YOUR POTENTIAL, UNLOCKED
                  </div>

                  <h2>
                    Your skills deserve
                    <br />
                    to be recognised.
                  </h2>

                  <p>
                    Turn your experience, knowledge and ambitions into
                    meaningful career opportunities.
                  </p>

                  <button onClick={() => changePage("SkillVerify")}>
                    Explore SkillVerify <ArrowUpRight size={16} />
                  </button>
                </div>

                <div className="hero-art">
                  <div className="hero-circle circle-one" />
                  <div className="hero-circle circle-two" />

                  <div className="hero-globe">
                    <Globe2 size={92} strokeWidth={1.1} />
                  </div>

                  <div className="floating-card floating-card-top">
                    <CheckCircle2 size={17} />
                    <span>Skills matter</span>
                  </div>

                  <div className="floating-card floating-card-bottom">
                    <TrendingUp size={17} />
                    <span>New possibilities</span>
                  </div>
                </div>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon purple">
                    <BrainCircuit size={20} />
                  </div>
                  <p>Skills documented</p>
                  <div className="stat-value">{skillsCount}</div>
                  <small>Saved in your SkillVerify profile</small>
                </div>

                <div className="stat-card">
                  <div className="stat-icon blue">
                    <GraduationCap size={20} />
                  </div>
                  <p>Qualifications recorded</p>
                  <div className="stat-value">{qualificationsCount}</div>
                  <small>Education and credentials you've added</small>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <BriefcaseBusiness size={20} />
                  </div>
                  <p>Sample opportunities</p>
                  <div className="stat-value">{opportunities.length}</div>
                  <small>Demonstration listings in this prototype</small>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <Award size={20} />
                  </div>
                  <p>Saved opportunities</p>
                  <div className="stat-value">{savedJobs.length}</div>
                  <small>Saved during this session</small>
                </div>
              </section>

              <section className="quick-access-section">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">YOUR TALENTBRIDGE TOOLKIT</p>
                    <h3>Explore your workspace</h3>
                    <p>
                      Everything you need to document your talent and discover
                      your next opportunity.
                    </p>
                  </div>
                </div>

                <div className="quick-access-grid">
                  {quickAccess.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        className="quick-access-card"
                        key={item.title}
                        onClick={() => changePage(item.page)}
                      >
                        <div className={`quick-access-icon ${item.color}`}>
                          <Icon size={22} />
                        </div>

                        <div className="quick-access-copy">
                          <h4>{item.title}</h4>
                          <p>{item.description}</p>
                        </div>

                        <span className="quick-access-action">
                          {item.action}
                          <ArrowUpRight size={15} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="dashboard-grid">
                <div className="panel opportunities-panel">
                  <div className="panel-header">
                    <div>
                      <p className="eyebrow">DISCOVER YOUR NEXT MOVE</p>
                      <h3>Opportunity examples</h3>
                    </div>

                    <button
                      className="text-button"
                      onClick={() => changePage("NetworkConnect")}
                    >
                      Explore more <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <p className="demo-notice">
                    These are illustrative demo listings, not verified live
                    vacancies.
                  </p>

                  <div className="filter-row">
                    {["All", "Technology", "Data", "Design"].map((item) => (
                      <button
                        key={item}
                        className={`filter-chip ${
                          filter === item ? "selected" : ""
                        }`}
                        onClick={() => setFilter(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <div className="opportunity-list">
                    {filteredOpportunities.length > 0 ? (
                      filteredOpportunities.map((job) => (
                        <article className="opportunity-card" key={job.id}>
                          <div className="company-logo">
                            {job.category === "Technology" ? (
                              <BrainCircuit />
                            ) : job.category === "Data" ? (
                              <TrendingUp />
                            ) : (
                              <GraduationCap />
                            )}
                          </div>

                          <div className="job-details">
                            <h4>{job.title}</h4>
                            <p>{job.organization}</p>

                            <div className="job-meta">
                              <span>
                                <MapPin size={13} />
                                {job.location}
                              </span>
                              <span>
                                <Clock3 size={13} />
                                {job.deadline}
                              </span>
                            </div>

                            <span className="job-type">{job.type}</span>
                          </div>

                          <div className="job-actions">
                            <span className="match-score">Demo listing</span>

                            <button
                              className={`save-button ${
                                savedJobs.includes(job.id) ? "saved" : ""
                              }`}
                              onClick={() => toggleSavedJob(job.id)}
                            >
                              {savedJobs.includes(job.id) ? "Saved" : "Save"}
                            </button>
                          </div>
                        </article>
                      ))
                    ) : (
                      <div className="empty-state">
                        <Search size={25} />
                        <p>No opportunities match your search.</p>

                        <button
                          onClick={() => {
                            setSearchTerm("");
                            setFilter("All");
                          }}
                        >
                          Clear filters
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="right-column">
                  <div className="panel profile-panel">
                    <div className="panel-header">
                      <div>
                        <p className="eyebrow">YOUR PROGRESS</p>
                        <h3>Skill profile overview</h3>
                      </div>
                      <span className="completion-number">
                        {skillsCount}
                      </span>
                    </div>

                    <div className="profile-overview-icon">
                      <BookOpen size={25} />
                    </div>

                    <p className="muted-text">
                      Your documented skills and qualifications help tell your
                      professional story. Keep building your profile.
                    </p>

                    <div className="checklist">
                      <div>
                        <CheckCircle2 size={17} />
                        <span>Skill documentation</span>
                        <strong>{skillsCount} saved</strong>
                      </div>

                      <div>
                        <FileText size={17} />
                        <span>Qualifications</span>
                        <strong>{qualificationsCount} saved</strong>
                      </div>

                      <div>
                        <Clock3 size={17} />
                        <span>Experience history</span>
                        <strong>To be added</strong>
                      </div>

                      <div>
                        <Clock3 size={17} />
                        <span>Career preferences</span>
                        <strong>To be added</strong>
                      </div>
                    </div>

                    <button
                      className="outline-button"
                      onClick={() => changePage("SkillVerify")}
                    >
                      Update skill profile <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="panel activity-panel">
                    <div className="panel-header">
                      <div>
                        <p className="eyebrow">YOUR NEXT STEPS</p>
                        <h3>Activity suggestions</h3>
                      </div>
                    </div>

                    <div className="activity-list">
                      {activities.map((activity, index) => {
                        const Icon = activity.icon;

                        return (
                          <div className="activity-item" key={index}>
                            <div className="activity-icon">
                              <Icon size={16} />
                            </div>

                            <div>
                              <h4>{activity.title}</h4>
                              <p>{activity.detail}</p>
                              <small>{activity.time}</small>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              <section className="bottom-banner">
                <div className="bottom-banner-icon">
                  <GraduationCap size={23} />
                </div>

                <div>
                  <h3>Every skill tells a story.</h3>
                  <p>
                    Build your learning pathway and take the next step in your
                    professional journey.
                  </p>
                </div>

                <button onClick={() => changePage("Career Assistant")}>
                  Explore my pathway <ArrowUpRight size={16} />
                </button>
              </section>
            </>
          ) : (
            <section className="placeholder-page">
              <div className="placeholder-icon">
                <Plus size={28} />
              </div>

              <p className="eyebrow">TALENTBRIDGE AI WORKSPACE</p>
              <h2>{activePage}</h2>

              <p>
                This section is part of the TalentBridge AI platform. We'll
                build its features in the next development steps.
              </p>

              <button
                className="primary-button"
                onClick={() => changePage("Dashboard")}
              >
                Return to dashboard <ArrowUpRight size={16} />
              </button>
            </section>
          )}

          <footer className="page-footer">
            <span>© 2026 TalentBridge AI</span>
            <span>
              Unlocking skills. Connecting opportunities. Transforming lives.
            </span>
          </footer>
        </div>
      </main>
         </div>
    )}
  </>
  );
}

export default App;