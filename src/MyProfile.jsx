
import { useEffect, useState } from "react";
import {
  UserRound,
  MapPin,
  Mail,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Plus,
  Trash2,
  Save,
  FileText,
  Sparkles,
} from "lucide-react";
import "./App.css";

const emptyProfile = {
  fullName: "",
  headline: "",
  location: "",
  email: "",
  bio: "",
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function MyProfile({ onNavigate }) {
  const [profile, setProfile] = useState(() =>
    readStorage("talentbridge_profile", emptyProfile)
  );

  const [skills, setSkills] = useState(() =>
    readStorage("talentbridge_skills", [])
  );

  const [qualifications, setQualifications] = useState(() =>
    readStorage("talentbridge_qualifications", [])
  );

  const [experiences, setExperiences] = useState(() =>
    readStorage("talentbridge_experience", [])
  );

  const [experienceForm, setExperienceForm] = useState({
    role: "",
    organization: "",
    type: "Employment",
    period: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("talentbridge_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    const refreshProfileData = () => {
      setSkills(readStorage("talentbridge_skills", []));
      setQualifications(
        readStorage("talentbridge_qualifications", [])
      );
    };

    window.addEventListener("focus", refreshProfileData);
    window.addEventListener("storage", refreshProfileData);

    return () => {
      window.removeEventListener("focus", refreshProfileData);
      window.removeEventListener("storage", refreshProfileData);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "talentbridge_experience",
      JSON.stringify(experiences)
    );
  }, [experiences]);

  const updateProfile = (event) => {
    const { name, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const saveProfile = (event) => {
    event.preventDefault();
    localStorage.setItem("talentbridge_profile", JSON.stringify(profile));
    setMessage("Your professional profile has been saved successfully.");
  };

  const addExperience = (event) => {
    event.preventDefault();

    if (
      !experienceForm.role.trim() ||
      !experienceForm.organization.trim()
    ) {
      setMessage("Please enter your role and organization.");
      return;
    }

    const newExperience = {
      id: Date.now(),
      ...experienceForm,
    };

    setExperiences((current) => [...current, newExperience]);

    setExperienceForm({
      role: "",
      organization: "",
      type: "Employment",
      period: "",
      description: "",
    });

    setMessage("Work experience added successfully.");
  };

  const removeExperience = (id) => {
    setExperiences((current) =>
      current.filter((item) => item.id !== id)
    );
    setMessage("Experience record removed.");
  };

  const completedFields = [
    profile.fullName,
    profile.headline,
    profile.location,
    profile.email,
    profile.bio,
  ].filter((value) => value.trim()).length;

  const profileProgress = Math.round((completedFields / 5) * 100);

  return (
    <div className="my-profile-page">
      <div className="my-profile-heading">
        <div>
          <p className="eyebrow">YOUR PROFESSIONAL IDENTITY</p>
          <h2>My Profile</h2>
          <p>
            Present your experience, education and skills in one professional
            profile.
          </p>
        </div>

        <div className="my-profile-heading-icon">
          <UserRound size={29} />
        </div>
      </div>

      <section className="profile-summary-card">
        <div className="profile-avatar-large">
          {profile.fullName.trim()
            ? profile.fullName.trim().charAt(0).toUpperCase()
            : <UserRound size={34} />}
        </div>

        <div className="profile-summary-info">
          <h3>{profile.fullName || "Your name"}</h3>
          <p>{profile.headline || "Add your professional headline"}</p>

          {profile.location && (
            <span>
              <MapPin size={14} /> {profile.location}
            </span>
          )}
        </div>

        <div className="profile-progress">
          <strong>{profileProgress}%</strong>
          <span>Profile completion</span>
          <div className="profile-progress-track">
            <div style={{ width: `${profileProgress}%` }} />
          </div>
        </div>
      </section>

      <section className="panel my-profile-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">ABOUT YOU</p>
            <h3>Personal information</h3>
          </div>
          <UserRound size={22} color="#2876c7" />
        </div>

        <form className="profile-edit-form" onSubmit={saveProfile}>
          <div className="profile-form-grid">
            <div>
              <label htmlFor="profile-name">Full name</label>
              <input
                id="profile-name"
                name="fullName"
                value={profile.fullName}
                onChange={updateProfile}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="profile-headline">Professional headline</label>
              <input
                id="profile-headline"
                name="headline"
                value={profile.headline}
                onChange={updateProfile}
                placeholder="e.g. IT Graduate | Graphic Designer"
              />
            </div>

            <div>
              <label htmlFor="profile-location">Location</label>
              <input
                id="profile-location"
                name="location"
                value={profile.location}
                onChange={updateProfile}
                placeholder="e.g. Kakuma, Kenya"
              />
            </div>

            <div>
              <label htmlFor="profile-email">Email address</label>
              <input
                id="profile-email"
                name="email"
                type="email"
                value={profile.email}
                onChange={updateProfile}
                placeholder="Enter your email address"
              />
            </div>
          </div>

          <label htmlFor="profile-bio">Professional biography</label>
          <textarea
            id="profile-bio"
            name="bio"
            rows="5"
            value={profile.bio}
            onChange={updateProfile}
            placeholder="Introduce yourself, describe your experience, strengths and career interests..."
          />

          <button className="primary-button" type="submit">
            <Save size={16} /> Save personal information
          </button>

          {message && (
            <p className="profile-feedback" role="status">
              {message}
            </p>
          )}
        </form>
      </section>

      <section className="profile-data-grid">
        <div className="panel profile-data-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">YOUR CAPABILITIES</p>
              <h3>Professional skills</h3>
            </div>
            <Award size={22} color="#7654d6" />
          </div>

          <p className="profile-section-description">
            Skills documented in SkillVerify appear here automatically.
          </p>

          {skills.length === 0 ? (
            <p className="muted-text">
              No skills recorded yet. Add skills through SkillVerify.
            </p>
          ) : (
            <div className="profile-skills-list">
              {skills.map((skill) => (
                <div className="profile-skill-item" key={skill.id}>
                  <div>
                    <strong>{skill.name}</strong>
                    <span>{skill.category}</span>
                  </div>
                  <span className="profile-level">{skill.level}</span>
                </div>
              ))}
            </div>
          )}

         <button
  className="outline-button"
  type="button"
  onClick={() => onNavigate("SkillVerify")}
>
  View SkillVerify
</button>
        </div>

        <div className="panel profile-data-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">EDUCATION & TRAINING</p>
              <h3>Qualifications</h3>
            </div>
            <GraduationCap size={23} color="#168d80" />
          </div>

          <p className="profile-section-description">
            Your qualifications recorded in SkillVerify appear here.
          </p>

          {qualifications.length === 0 ? (
            <p className="muted-text">
              No qualifications recorded yet.
            </p>
          ) : (
            <div className="profile-qualifications-list">
              {qualifications.map((item) => (
                <div className="profile-qualification-item" key={item.id}>
                  <div className="profile-qualification-icon">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.institution}</p>
                    <small>{item.year}</small>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
  className="outline-button"
  type="button"
  onClick={() => onNavigate("SkillVerify")}
>
            Manage qualifications
          </button>
        </div>
      </section>

      <section className="panel my-profile-panel experience-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">YOUR PROFESSIONAL JOURNEY</p>
            <h3>Work and practical experience</h3>
          </div>
          <BriefcaseBusiness size={23} color="#23966b" />
        </div>

        <p className="profile-section-description">
          Include employment, internships, volunteering, freelance work and
          personal projects. Practical experience matters too.
        </p>

        <form className="profile-edit-form" onSubmit={addExperience}>
          <div className="profile-form-grid">
            <div>
              <label htmlFor="experience-role">Role or position</label>
              <input
                id="experience-role"
                value={experienceForm.role}
                onChange={(event) =>
                  setExperienceForm({
                    ...experienceForm,
                    role: event.target.value,
                  })
                }
                placeholder="e.g. ICT Intern"
              />
            </div>

            <div>
              <label htmlFor="experience-organization">
                Organization or project
              </label>
              <input
                id="experience-organization"
                value={experienceForm.organization}
                onChange={(event) =>
                  setExperienceForm({
                    ...experienceForm,
                    organization: event.target.value,
                  })
                }
                placeholder="Organization name"
              />
            </div>

            <div>
              <label htmlFor="experience-type">Experience type</label>
              <select
                id="experience-type"
                value={experienceForm.type}
                onChange={(event) =>
                  setExperienceForm({
                    ...experienceForm,
                    type: event.target.value,
                  })
                }
              >
                <option>Employment</option>
                <option>Internship</option>
                <option>Volunteering</option>
                <option>Freelance</option>
                <option>Personal project</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="experience-period">Period</label>
              <input
                id="experience-period"
                value={experienceForm.period}
                onChange={(event) =>
                  setExperienceForm({
                    ...experienceForm,
                    period: event.target.value,
                  })
                }
                placeholder="e.g. May 2025 – August 2025"
              />
            </div>
          </div>

          <label htmlFor="experience-description">Responsibilities and achievements</label>
          <textarea
            id="experience-description"
            rows="4"
            value={experienceForm.description}
            onChange={(event) =>
              setExperienceForm({
                ...experienceForm,
                description: event.target.value,
              })
            }
            placeholder="Describe what you did, the skills you used and what you achieved..."
          />

          <button className="primary-button" type="submit">
            <Plus size={16} /> Add experience
          </button>
        </form>

        <div className="saved-experiences">
          {experiences.length === 0 ? (
            <div className="profile-empty-state">
              <FileText size={26} />
              <p>
                No experience added yet. You can include projects,
                volunteering and internships, even without formal employment.
              </p>
            </div>
          ) : (
            experiences.map((item) => (
              <div className="saved-experience-item" key={item.id}>
                <div className="profile-qualification-icon">
                  <BriefcaseBusiness size={18} />
                </div>

                <div className="saved-experience-copy">
                  <strong>{item.role}</strong>
                  <p>{item.organization}</p>
                  <span>
                    {item.type}
                    {item.period ? ` · ${item.period}` : ""}
                  </span>
                  {item.description && <p>{item.description}</p>}
                </div>

                <button
                  type="button"
                  className="remove-skill-button"
                  onClick={() => removeExperience(item.id)}
                  aria-label={`Remove ${item.role}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <div className="profile-privacy-note">
        <Sparkles size={18} />
        <p>
          Your profile information is currently stored in this browser on this
          device. This prototype does not publish your personal information or
          send it to employers.
        </p>
      </div>
    </div>
  );
}

export default MyProfile;
