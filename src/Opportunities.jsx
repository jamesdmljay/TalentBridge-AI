
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Search,
  MapPin,
  Clock,
  Bookmark,
  BookmarkCheck,
  Building2,
  ArrowUpRight,
  SlidersHorizontal,
  FileText,
  CalendarDays,
  X,
} from "lucide-react";
import "./App.css";

const sampleOpportunities = [
  {
    id: 1,
    title: "Junior Web Developer",
    organization: "Digital Horizons Demo",
    location: "Remote · Kenya",
    type: "Full-time",
    category: "Technology",
    posted: "Demo listing",
    description:
      "Support the development and maintenance of responsive websites and digital platforms.",
    requirements: [
      "Basic HTML, CSS and JavaScript",
      "Understanding of responsive web design",
      "Willingness to learn and collaborate",
    ],
  },
  {
    id: 2,
    title: "Graphic Design Intern",
    organization: "Creative Futures Demo",
    location: "Kakuma, Kenya",
    type: "Internship",
    category: "Creative",
    posted: "Demo listing",
    description:
      "Assist with creating digital posters, social media graphics and visual communication materials.",
    requirements: [
      "Basic graphic design skills",
      "Knowledge of Canva or Adobe tools",
      "Creative thinking and attention to detail",
    ],
  },
  {
    id: 3,
    title: "Data Entry Assistant",
    organization: "Community Connect Demo",
    location: "Turkana, Kenya",
    type: "Contract",
    category: "Administration",
    posted: "Demo listing",
    description:
      "Support data entry, document organization and basic reporting activities.",
    requirements: [
      "Computer literacy",
      "Microsoft Excel or Google Sheets",
      "Accuracy and attention to detail",
    ],
  },
  {
    id: 4,
    title: "Digital Marketing Assistant",
    organization: "Growth Lab Demo",
    location: "Remote · Kenya",
    type: "Freelance",
    category: "Marketing",
    posted: "Demo listing",
    description:
      "Help prepare social media content, organize campaigns and monitor digital engagement.",
    requirements: [
      "Understanding of social media platforms",
      "Basic content creation skills",
      "Communication and creativity",
    ],
  },
  {
    id: 5,
    title: "IT Support Trainee",
    organization: "Tech Access Demo",
    location: "Nairobi, Kenya",
    type: "Internship",
    category: "Technology",
    posted: "Demo listing",
    description:
      "Assist users with basic computer troubleshooting, software installation and technical support.",
    requirements: [
      "Basic computer troubleshooting",
      "Understanding of operating systems",
      "Good communication skills",
    ],
  },
  {
    id: 6,
    title: "Community Technology Volunteer",
    organization: "Digital Inclusion Demo",
    location: "Kakuma, Kenya",
    type: "Volunteering",
    category: "Community",
    posted: "Demo listing",
    description:
      "Support community members in developing basic digital literacy and computer skills.",
    requirements: [
      "Basic digital literacy",
      "Interest in community development",
      "Patience and teamwork",
    ],
  },
];

const opportunityTypes = [
  "All types",
  "Full-time",
  "Internship",
  "Contract",
  "Freelance",
  "Volunteering",
];

const opportunityLocations = [
  "All locations",
  "Remote",
  "Kakuma",
  "Turkana",
  "Nairobi",
];

function readSavedOpportunities() {
  try {
    return JSON.parse(
      localStorage.getItem("talentbridge_opportunities_saved") || "[]"
    );
  } catch {
    return [];
  }
}

function readApplicationStatuses() {
  try {
    return JSON.parse(
      localStorage.getItem("talentbridge_application_statuses") || "{}"
    );
  } catch {
    return {};
  }
}

function Opportunities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All types");
  const [selectedLocation, setSelectedLocation] = useState("All locations");
  const [savedIds, setSavedIds] = useState(readSavedOpportunities);
  const [statuses, setStatuses] = useState(readApplicationStatuses);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "talentbridge_opportunities_saved",
      JSON.stringify(savedIds)
    );
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem(
      "talentbridge_application_statuses",
      JSON.stringify(statuses)
    );
  }, [statuses]);

  const filteredOpportunities = sampleOpportunities.filter((item) => {
    const searchContent =
      `${item.title} ${item.organization} ${item.category} ${item.description}`.toLowerCase();

    const matchesSearch = searchContent.includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === "All types" || item.type === selectedType;

    const matchesLocation =
      selectedLocation === "All locations" ||
      item.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesType && matchesLocation;
  });

  const toggleSave = (id) => {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id]
    );
  };

  const updateStatus = (id, status) => {
    setStatuses((current) => ({
      ...current,
      [id]: status,
    }));
  };

  const savedCount = savedIds.length;

  return (
    <div className="opportunities-page">
      <div className="opportunities-heading">
        <div>
          <p className="eyebrow">DISCOVER YOUR NEXT STEP</p>
          <h2>Opportunities</h2>
          <p>
            Explore employment, internships, freelance projects and
            volunteering opportunities that can help you grow.
          </p>
        </div>

        <div className="opportunities-heading-icon">
          <BriefcaseBusiness size={29} />
        </div>
      </div>

      <section className="opportunities-hero">
        <div className="opportunities-hero-content">
          <span className="opportunities-hero-label">
            YOUR NEXT OPPORTUNITY STARTS HERE
          </span>
          <h3>Your skills deserve an opportunity.</h3>
          <p>
            Discover different pathways to employment, practical experience
            and professional growth.
          </p>
        </div>

        <div className="opportunities-hero-icon">
          <BriefcaseBusiness size={48} />
        </div>
      </section>

      <section className="opportunities-stats">
        <div className="opportunity-stat-card">
          <div className="opportunity-stat-icon blue">
            <BriefcaseBusiness size={20} />
          </div>
          <div>
            <strong>{sampleOpportunities.length}</strong>
            <span>Demo opportunities</span>
          </div>
        </div>

        <div className="opportunity-stat-card">
          <div className="opportunity-stat-icon purple">
            <BookmarkCheck size={20} />
          </div>
          <div>
            <strong>{savedCount}</strong>
            <span>Saved opportunities</span>
          </div>
        </div>

        <div className="opportunity-stat-card">
          <div className="opportunity-stat-icon green">
            <FileText size={20} />
          </div>
          <div>
            <strong>
              {
                Object.values(statuses).filter(
                  (status) => status === "Applied"
                ).length
              }
            </strong>
            <span>Marked as applied</span>
          </div>
        </div>
      </section>

      <section className="opportunities-search-panel">
        <div className="opportunities-search-heading">
          <div>
            <p className="eyebrow">FIND YOUR PATHWAY</p>
            <h3>Search opportunities</h3>
          </div>
          <SlidersHorizontal size={22} color="#2876c7" />
        </div>

        <div className="opportunities-filters">
          <div className="opportunity-search-input">
            <Search size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search jobs, skills or organizations..."
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            aria-label="Filter by opportunity type"
          >
            {opportunityTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(event) => setSelectedLocation(event.target.value)}
            aria-label="Filter by location"
          >
            {opportunityLocations.map((location) => (
              <option key={location}>{location}</option>
            ))}
          </select>
        </div>
      </section>

      <div className="opportunities-results-heading">
        <div>
          <p className="eyebrow">EXPLORE AVAILABLE PATHWAYS</p>
          <h3>Opportunity listings</h3>
          <span>{filteredOpportunities.length} results found</span>
        </div>
      </div>

      <div className="opportunities-demo-notice">
        <FileText size={18} />
        <p>
          These are illustrative demo listings created for this prototype.
          They are not verified live vacancies and cannot currently receive
          applications through TalentBridge AI.
        </p>
      </div>

      <section className="opportunities-list">
        {filteredOpportunities.length === 0 ? (
          <div className="opportunities-empty-state">
            <Search size={32} />
            <h3>No matching opportunities</h3>
            <p>Try changing your search terms or filters.</p>
            <button
              type="button"
              className="outline-button"
              onClick={() => {
                setSearchTerm("");
                setSelectedType("All types");
                setSelectedLocation("All locations");
              }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filteredOpportunities.map((item) => (
            <article className="opportunity-card" key={item.id}>
              <div className="opportunity-card-top">
                <div className="opportunity-company-icon">
                  <Building2 size={23} />
                </div>

                <div className="opportunity-card-title">
                  <h3>{item.title}</h3>
                  <p>{item.organization}</p>
                </div>

                <button
                  type="button"
                  className={`opportunity-save-button ${
                    savedIds.includes(item.id) ? "saved" : ""
                  }`}
                  onClick={() => toggleSave(item.id)}
                  aria-label={
                    savedIds.includes(item.id)
                      ? "Remove saved opportunity"
                      : "Save opportunity"
                  }
                >
                  {savedIds.includes(item.id) ? (
                    <BookmarkCheck size={20} />
                  ) : (
                    <Bookmark size={20} />
                  )}
                </button>
              </div>

              <div className="opportunity-card-tags">
                <span>{item.type}</span>
                <span>{item.category}</span>
                <span className="opportunity-demo-tag">Demo listing</span>
              </div>

              <p className="opportunity-description">{item.description}</p>

              <div className="opportunity-card-meta">
                <span>
                  <MapPin size={15} /> {item.location}
                </span>
                <span>
                  <Clock size={15} /> {item.posted}
                </span>
              </div>

              {expandedId === item.id && (
                <div className="opportunity-details">
                  <h4>What you may need</h4>
                  <ul>
                    {item.requirements.map((requirement) => (
                      <li key={requirement}>{requirement}</li>
                    ))}
                  </ul>

                  <div className="opportunity-status-control">
                    <label htmlFor={`status-${item.id}`}>
                      Your application progress
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={statuses[item.id] || "Not applied"}
                      onChange={(event) =>
                        updateStatus(item.id, event.target.value)
                      }
                    >
                      <option>Not applied</option>
                      <option>Preparing application</option>
                      <option>Applied</option>
                      <option>Interview</option>
                      <option>Offer received</option>
                      <option>Not selected</option>
                    </select>
                  </div>

                  <p className="opportunity-demo-guidance">
                    This is a demo listing. Status tracking is for your own
                    planning; no application is submitted to an organization.
                  </p>
                </div>
              )}

              <div className="opportunity-card-actions">
                <button
                  type="button"
                  className="outline-button"
                  onClick={() =>
                    setExpandedId(
                      expandedId === item.id ? null : item.id
                    )
                  }
                >
                  {expandedId === item.id
                    ? "Hide details"
                    : "View details"}
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <section className="opportunities-guidance">
        <div className="opportunities-guidance-icon">
          <CalendarDays size={23} />
        </div>
        <div>
          <h3>Prepare before you apply</h3>
          <p>
            Build your professional profile, document your skills in
            SkillVerify and prepare a clear resume before pursuing an
            opportunity.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Opportunities;
