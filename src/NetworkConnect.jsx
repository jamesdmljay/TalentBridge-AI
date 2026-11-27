
import { useEffect, useState } from "react";
import {
  Users,
  BriefcaseBusiness,
  GraduationCap,
  Search,
  Bookmark,
  BookmarkCheck,
  MapPin,
  Building2,
  MessageCircle,
  Sparkles,
  UserRound,
  Filter,
} from "lucide-react";

const opportunities = [
  {
    id: 1,
    title: "Junior Web Developer",
    organization: "Digital Skills Initiative",
    type: "Internship",
    location: "Nairobi, Kenya",
    category: "Technology",
    description:
      "An opportunity for emerging developers to gain practical experience building modern web applications.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Community Data Assistant",
    organization: "Community Development Network",
    type: "Employment",
    location: "Turkana, Kenya",
    category: "Digital",
    description:
      "Support community programmes through data collection, data entry and reporting.",
    skills: ["Data Entry", "Excel", "Communication"],
  },
  {
    id: 3,
    title: "Graphic Design Trainee",
    organization: "Creative Futures Africa",
    type: "Internship",
    location: "Remote / Kenya",
    category: "Creative",
    description:
      "Develop creative materials for digital campaigns and community initiatives.",
    skills: ["Graphic Design", "Canva", "Branding"],
  },
  {
    id: 4,
    title: "IT Support Assistant",
    organization: "Technology Access Programme",
    type: "Fellowship",
    location: "Kakuma, Kenya",
    category: "Technology",
    description:
      "Assist with computer maintenance, troubleshooting and digital support services.",
    skills: ["IT Support", "Networking", "Computer Maintenance"],
  },
];

const mentors = [
  {
    id: 1,
    name: "David Mwangi",
    role: "Software Developer",
    organization: "Technology for Good",
    expertise: "Web Development",
    location: "Nairobi, Kenya",
    initials: "DM",
    bio: "Supports emerging developers through practical projects and career guidance.",
  },
  {
    id: 2,
    name: "Grace Achieng",
    role: "Data Analyst",
    organization: "Digital Impact Africa",
    expertise: "Data Analysis",
    location: "Remote / Kenya",
    initials: "GA",
    bio: "Helps young professionals develop data analysis and reporting skills.",
  },
  {
    id: 3,
    name: "Peter Lokiru",
    role: "Graphic Designer",
    organization: "Creative Pathways",
    expertise: "Graphic Design",
    location: "Turkana, Kenya",
    initials: "PL",
    bio: "Provides guidance on branding, visual communication and creative portfolios.",
  },
];

function getSavedItems() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("talentbridge_network_saved") || "[]"
    );
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function NetworkConnect() {
  const [activeTab, setActiveTab] = useState("Opportunities");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [savedItems, setSavedItems] = useState(getSavedItems);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "talentbridge_network_saved",
      JSON.stringify(savedItems)
    );
  }, [savedItems]);

  const toggleSave = (id, type) => {
    const key = `${type}-${id}`;

    setSavedItems((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );
  };

  const filteredOpportunities = opportunities.filter((item) => {
    const matchesSearch = [
      item.title,
      item.organization,
      item.location,
      item.category,
      item.description,
      ...item.skills,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    const matchesType =
      activeType === "All" || item.type === activeType;

    const matchesSaved =
      !showSavedOnly ||
      savedItems.includes(`opportunity-${item.id}`);

    return matchesSearch && matchesType && matchesSaved;
  });

  const filteredMentors = mentors.filter((mentor) => {
    const matchesSearch = [
      mentor.name,
      mentor.role,
      mentor.organization,
      mentor.expertise,
      mentor.location,
      mentor.bio,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    const matchesSaved =
      !showSavedOnly || savedItems.includes(`mentor-${mentor.id}`);

    return matchesSearch && matchesSaved;
  });

  return (
    <div className="network-page">
      <div className="network-header">
        <div>
          <span className="network-eyebrow">
            <Sparkles size={15} /> BUILD YOUR PROFESSIONAL FUTURE
          </span>
          <h1>NetworkConnect</h1>
          <p>
            Discover opportunities, connect with mentors and build
            professional relationships that move your career forward.
          </p>
        </div>

        <div className="network-header-icon">
          <Users size={38} />
        </div>
      </div>

      <div className="network-stats">
        <div className="network-stat-card">
          <div className="network-stat-icon purple">
            <BriefcaseBusiness size={21} />
          </div>
          <div>
            <h3>{opportunities.length}</h3>
            <p>Opportunities</p>
          </div>
        </div>

        <div className="network-stat-card">
          <div className="network-stat-icon blue">
            <GraduationCap size={21} />
          </div>
          <div>
            <h3>{mentors.length}</h3>
            <p>Mentors</p>
          </div>
        </div>

        <div className="network-stat-card">
          <div className="network-stat-icon green">
            <BookmarkCheck size={21} />
          </div>
          <div>
            <h3>{savedItems.length}</h3>
            <p>Saved connections</p>
          </div>
        </div>
      </div>

      <div className="network-tabs">
        <button
          className={activeTab === "Opportunities" ? "active" : ""}
          onClick={() => {
            setActiveTab("Opportunities");
            setShowSavedOnly(false);
          }}
        >
          <BriefcaseBusiness size={17} /> Opportunities
        </button>

        <button
          className={activeTab === "Mentors" ? "active" : ""}
          onClick={() => {
            setActiveTab("Mentors");
            setShowSavedOnly(false);
          }}
        >
          <GraduationCap size={17} /> Mentors
        </button>
      </div>

      <div className="network-toolbar">
        <div className="network-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search opportunities, skills or mentors..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        {activeTab === "Opportunities" && (
          <div className="network-filter">
            <Filter size={16} />
            <select
              value={activeType}
              onChange={(event) => setActiveType(event.target.value)}
            >
              <option value="All">All types</option>
              <option value="Employment">Employment</option>
              <option value="Internship">Internship</option>
              <option value="Fellowship">Fellowship</option>
            </select>
          </div>
        )}

        <button
          className={`network-saved-toggle ${
            showSavedOnly ? "active" : ""
          }`}
          onClick={() => setShowSavedOnly(!showSavedOnly)}
        >
          <Bookmark size={16} />
          Saved ({savedItems.length})
        </button>
      </div>

      {activeTab === "Opportunities" ? (
        <div className="network-content">
          <div className="network-section-heading">
            <div>
              <h2>Discover opportunities</h2>
              <p>Explore pathways that match your professional interests.</p>
            </div>
            <span>{filteredOpportunities.length} results</span>
          </div>

          {filteredOpportunities.length === 0 ? (
            <div className="network-empty">
              <BriefcaseBusiness size={35} />
              <h3>No opportunities found</h3>
              <p>Try another search or change your filters.</p>
            </div>
          ) : (
            <div className="network-card-grid">
              {filteredOpportunities.map((item) => {
                const isSaved = savedItems.includes(
                  `opportunity-${item.id}`
                );

                return (
                  <article className="network-card" key={item.id}>
                    <div className="network-card-top">
                      <span className="network-category">
                        {item.category}
                      </span>
                      <button
                        className={`network-bookmark ${
                          isSaved ? "saved" : ""
                        }`}
                        onClick={() =>
                          toggleSave(item.id, "opportunity")
                        }
                        aria-label={
                          isSaved
                            ? "Remove saved opportunity"
                            : "Save opportunity"
                        }
                      >
                        {isSaved ? (
                          <BookmarkCheck size={19} />
                        ) : (
                          <Bookmark size={19} />
                        )}
                      </button>
                    </div>

                    <h3>{item.title}</h3>

                    <div className="network-organization">
                      <Building2 size={15} />
                      {item.organization}
                    </div>

                    <p className="network-description">
                      {item.description}
                    </p>

                    <div className="network-meta">
                      <span>
                        <MapPin size={14} /> {item.location}
                      </span>
                      <span className="network-type">{item.type}</span>
                    </div>

                    <div className="network-skills">
                      {item.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                    <div className="network-card-footer">
                      <span>Sample opportunity</span>
                      <button
                        onClick={() =>
                          toggleSave(item.id, "opportunity")
                        }
                      >
                        {isSaved ? "Saved" : "Save opportunity"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="network-content">
          <div className="network-section-heading">
            <div>
              <h2>Meet potential mentors</h2>
              <p>
                Explore professionals who can share experience and
                career guidance.
              </p>
            </div>
            <span>{filteredMentors.length} results</span>
          </div>

          {filteredMentors.length === 0 ? (
            <div className="network-empty">
              <Users size={35} />
              <h3>No mentors found</h3>
              <p>Try another search or change your saved filter.</p>
            </div>
          ) : (
            <div className="network-mentor-grid">
              {filteredMentors.map((mentor) => {
                const isSaved = savedItems.includes(
                  `mentor-${mentor.id}`
                );

                return (
                  <article className="network-mentor-card" key={mentor.id}>
                    <button
                      className={`network-bookmark ${
                        isSaved ? "saved" : ""
                      }`}
                      onClick={() => toggleSave(mentor.id, "mentor")}
                      aria-label={
                        isSaved
                          ? "Remove saved mentor"
                          : "Save mentor"
                      }
                    >
                      {isSaved ? (
                        <BookmarkCheck size={19} />
                      ) : (
                        <Bookmark size={19} />
                      )}
                    </button>

                    <div className="network-avatar">
                      {mentor.initials}
                    </div>

                    <h3>{mentor.name}</h3>
                    <p className="network-mentor-role">{mentor.role}</p>

                    <div className="network-organization">
                      <Building2 size={15} />
                      {mentor.organization}
                    </div>

                    <p className="network-description">
                      {mentor.bio}
                    </p>

                    <div className="network-mentor-expertise">
                      <span>{mentor.expertise}</span>
                    </div>

                    <div className="network-mentor-location">
                      <MapPin size={14} /> {mentor.location}
                    </div>

                    <button
                      className="network-connect-button"
                      onClick={() => toggleSave(mentor.id, "mentor")}
                    >
                      <MessageCircle size={16} />
                      {isSaved ? "Saved mentor" : "Save mentor"}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="network-notice">
        <UserRound size={20} />
        <div>
          <strong>Building meaningful connections</strong>
          <p>
            This prototype uses fictional sample profiles and opportunities.
            Saving an item does not contact a person or submit an application.
            Real connections will require verified partners and consent-based
            communication.
          </p>
        </div>
      </div>
    </div>
  );
}
