
import { useEffect, useMemo, useState } from "react";
import {
  UsersRound,
  Search,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Bookmark,
  BookmarkCheck,
  Target,
  MessageSquareText,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Send,
} from "lucide-react";
import "./App.css";

const demoMentors = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Software Developer",
    organization: "Technology & Innovation",
    location: "Remote · Kenya",
    expertise: ["Web Development", "JavaScript", "React"],
    bio: "A demonstration mentor profile focused on helping beginners understand software development and build practical projects.",
    availability: "Demo availability",
  },
  {
    id: 2,
    name: "Grace Wanjiku",
    role: "Graphic Designer",
    organization: "Creative Industries",
    location: "Nairobi, Kenya",
    expertise: ["Graphic Design", "Branding", "Adobe Photoshop"],
    bio: "A demonstration mentor profile focused on visual communication, branding and building a creative portfolio.",
    availability: "Demo availability",
  },
  {
    id: 3,
    name: "David Otieno",
    role: "IT Support Specialist",
    organization: "Digital Services",
    location: "Remote · Kenya",
    expertise: ["IT Support", "Networking", "Computer Maintenance"],
    bio: "A demonstration mentor profile focused on practical IT skills, troubleshooting and career preparation.",
    availability: "Demo availability",
  },
  {
    id: 4,
    name: "Mary Achieng",
    role: "Data Analyst",
    organization: "Data & Research",
    location: "Remote · Kenya",
    expertise: ["Data Analysis", "Excel", "Python"],
    bio: "A demonstration mentor profile focused on data literacy, analytical thinking and professional development.",
    availability: "Demo availability",
  },
];

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

function Mentorship() {
  const [search, setSearch] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState("All");
  const [savedMentors, setSavedMentors] = useState(() =>
    readStorage("talentbridge_mentors_saved", [])
  );
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [expandedMentor, setExpandedMentor] = useState(null);
  const [mentorshipGoal, setMentorshipGoal] = useState("");
  const [interestNotes, setInterestNotes] = useState(() =>
    localStorage.getItem("talentbridge_mentorship_notes") || ""
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "talentbridge_mentors_saved",
      JSON.stringify(savedMentors)
    );
  }, [savedMentors]);

  useEffect(() => {
    localStorage.setItem("talentbridge_mentorship_notes", interestNotes);
  }, [interestNotes]);

  const expertiseOptions = [
    "All",
    "Technology",
    "Creative",
    "Data",
    "Career Development",
  ];

  const filteredMentors = useMemo(() => {
    return demoMentors.filter((mentor) => {
      const searchText = [
        mentor.name,
        mentor.role,
        mentor.organization,
        mentor.location,
        mentor.bio,
        ...mentor.expertise,
      ].join(" ").toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesExpertise =
        selectedExpertise === "All" ||
        (selectedExpertise === "Technology" &&
          mentor.expertise.some((skill) =>
            ["Web Development", "JavaScript", "React", "IT Support", "Networking", "Computer Maintenance"].includes(skill)
          )) ||
        (selectedExpertise === "Creative" &&
          mentor.expertise.some((skill) =>
            ["Graphic Design", "Branding", "Adobe Photoshop"].includes(skill)
          )) ||
        (selectedExpertise === "Data" &&
          mentor.expertise.some((skill) =>
            ["Data Analysis", "Excel", "Python"].includes(skill)
          )) ||
        selectedExpertise === "Career Development";

      const matchesSaved =
        !showSavedOnly || savedMentors.includes(mentor.id);

      return matchesSearch && matchesExpertise && matchesSaved;
    });
  }, [search, selectedExpertise, showSavedOnly, savedMentors]);

  const toggleSaved = (mentorId) => {
    setSavedMentors((current) =>
      current.includes(mentorId)
        ? current.filter((id) => id !== mentorId)
        : [...current, mentorId]
    );
  };

  const saveGoal = (event) => {
    event.preventDefault();
    setMessage(
      "Your mentorship interest note has been saved on this device. No mentor has been contacted."
    );
  };

  return (
    <div className="mentorship-page">
      <section className="mentorship-hero">
        <div className="mentorship-hero-content">
          <span className="mentorship-eyebrow">
            <Sparkles size={15} /> LEARN · CONNECT · GROW
          </span>
          <h1>Mentorship</h1>
          <p>
            Discover professional guidance, learn from experience and take
            meaningful steps towards your career goals.
          </p>
          <div className="mentorship-hero-stats">
            <div>
              <strong>{demoMentors.length}</strong>
              <span>Demo profiles</span>
            </div>
            <div>
              <strong>{savedMentors.length}</strong>
              <span>Saved mentors</span>
            </div>
          </div>
        </div>
        <div className="mentorship-hero-icon">
          <UsersRound size={76} strokeWidth={1.3} />
        </div>
      </section>

      <div className="mentorship-demo-notice">
        <strong>Demonstration profiles:</strong> These fictional profiles
        illustrate how mentorship discovery could work. They are not real
        people, and saving a profile does not contact anyone.
      </div>

      <section className="mentorship-section">
        <div className="mentorship-section-heading">
          <div>
            <h2>Discover mentors</h2>
            <p>Explore people by their professional expertise.</p>
          </div>
          <button
            type="button"
            className={`mentorship-saved-toggle ${showSavedOnly ? "active" : ""}`}
            onClick={() => setShowSavedOnly((current) => !current)}
          >
            {showSavedOnly ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
            {showSavedOnly ? "Saved mentors" : "Show saved"}
          </button>
        </div>

        <div className="mentorship-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search mentors, roles or skills..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="mentorship-filters">
          {expertiseOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={selectedExpertise === option ? "active" : ""}
              onClick={() => setSelectedExpertise(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mentorship-results-count">
          Showing {filteredMentors.length} demonstration profile
          {filteredMentors.length === 1 ? "" : "s"}
        </div>

        <div className="mentorship-grid">
          {filteredMentors.map((mentor) => (
            <article className="mentor-card" key={mentor.id}>
              <div className="mentor-card-top">
                <div className="mentor-avatar">
                  {mentor.name.split(" ").map((part) => part[0]).join("")}
                </div>
                <button
                  type="button"
                  className={`mentor-bookmark ${savedMentors.includes(mentor.id) ? "saved" : ""}`}
                  onClick={() => toggleSaved(mentor.id)}
                  aria-label={
                    savedMentors.includes(mentor.id)
                      ? "Remove saved mentor"
                      : "Save mentor"
                  }
                >
                  {savedMentors.includes(mentor.id) ? (
                    <BookmarkCheck size={20} />
                  ) : (
                    <Bookmark size={20} />
                  )}
                </button>
              </div>

              <h3>{mentor.name}</h3>
              <p className="mentor-role">{mentor.role}</p>
              <p className="mentor-organization">
                <BriefcaseBusiness size={15} /> {mentor.organization}
              </p>
              <p className="mentor-location">
                <MapPin size={15} /> {mentor.location}
              </p>

              <div className="mentor-expertise">
                {mentor.expertise.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              {expandedMentor === mentor.id && (
                <div className="mentor-details">
                  <p>{mentor.bio}</p>
                  <span>{mentor.availability}</span>
                </div>
              )}

              <button
                type="button"
                className="mentor-details-button"
                onClick={() =>
                  setExpandedMentor((current) =>
                    current === mentor.id ? null : mentor.id
                  )
                }
              >
                {expandedMentor === mentor.id ? (
                  <>Hide details <ChevronUp size={16} /></>
                ) : (
                  <>View details <ChevronDown size={16} /></>
                )}
              </button>
            </article>
          ))}
        </div>

        {filteredMentors.length === 0 && (
          <div className="mentorship-empty">
            <UsersRound size={35} />
            <h3>No mentors found</h3>
            <p>Try another search or change your expertise filter.</p>
          </div>
        )}
      </section>

      <section className="mentorship-goal-section">
        <div className="mentorship-goal-intro">
          <span><Target size={20} /> YOUR GROWTH PLAN</span>
          <h2>Define your mentorship goals</h2>
          <p>
            Write down what you hope to learn or the kind of guidance you
            would like to receive.
          </p>
        </div>

        <form className="mentorship-goal-form" onSubmit={saveGoal}>
          <label htmlFor="mentorship-goal">What is your main goal?</label>
          <select
            id="mentorship-goal"
            value={mentorshipGoal}
            onChange={(event) => setMentorshipGoal(event.target.value)}
          >
            <option value="">Choose a mentorship goal</option>
            <option value="Build technical skills">Build technical skills</option>
            <option value="Improve my portfolio">Improve my portfolio</option>
            <option value="Prepare for employment">Prepare for employment</option>
            <option value="Start a business">Start a business</option>
            <option value="Develop professionally">Develop professionally</option>
          </select>

          <label htmlFor="mentorship-notes">Additional interests</label>
          <textarea
            id="mentorship-notes"
            rows="4"
            placeholder="Describe the skills you want to develop or guidance you are looking for..."
            value={interestNotes}
            onChange={(event) => setInterestNotes(event.target.value)}
          />

          <button
            type="submit"
            className="mentorship-save-button"
            disabled={!mentorshipGoal}
          >
            <Send size={17} /> Save my goals
          </button>

          {message && <p className="mentorship-message">{message}</p>}
        </form>
      </section>

      <div className="mentorship-privacy-note">
        <MessageSquareText size={19} />
        <p>
          Your mentorship goals and saved profiles are stored locally in this
          browser. This prototype does not send messages or connection
          requests. Avoid including sensitive personal or legal information.
        </p>
      </div>
    </div>
  );
}

export default Mentorship;
