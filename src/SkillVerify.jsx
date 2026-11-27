
import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Plus,
  Trash2,
  UploadCloud,
  Award,
  CheckCircle2,
  FileText,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import "./App.css";

const initialSkills = [
  { id: 1, name: "Graphic Design", level: "Advanced", category: "Creative" },
  { id: 2, name: "Microsoft Office", level: "Intermediate", category: "Digital" },
  { id: 3, name: "HTML & CSS", level: "Beginner", category: "Technology" },
];

const getSavedSkills = () => {
  try {
    const savedSkills = localStorage.getItem("talentbridge_skills");
    return savedSkills ? JSON.parse(savedSkills) : initialSkills;
  } catch {
    return initialSkills;
  }
};

const getSavedQualifications = () => {
  try {
    const saved = localStorage.getItem("talentbridge_qualifications");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

function SkillVerify() {
  const [skills, setSkills] = useState(getSavedSkills);
  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [skillCategory, setSkillCategory] = useState("Technology");

  const [education, setEducation] = useState("");
  const [qualification, setQualification] = useState("");
  const [qualificationYear, setQualificationYear] = useState("");
  const [qualifications, setQualifications] = useState(
    getSavedQualifications
  );

  const [evidenceFile, setEvidenceFile] = useState(null);
 const [skillMessage, setSkillMessage] = useState("");
const [qualificationMessage, setQualificationMessage] = useState("");

  // Save skills and qualifications in the browser.
  useEffect(() => {
    localStorage.setItem("talentbridge_skills", JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem(
      "talentbridge_qualifications",
      JSON.stringify(qualifications)
    );
  }, [qualifications]);

  // Add a professional skill.
  const addSkill = (event) => {
    event.preventDefault();

    if (!skillName.trim()) {
      setSkillMessage("Please enter a skill name.");
      return;
    }

    const newSkill = {
      id: Date.now(),
      name: skillName.trim(),
      level: skillLevel,
      category: skillCategory,
    };

    setSkills((current) => [...current, newSkill]);

    setSkillName("");
    setSkillLevel("Beginner");
    setSkillCategory("Technology");
    setSkillMessage("Skill added to your profile.");
  };

  // Remove a skill.
  const removeSkill = (id) => {
    setSkills((current) =>
      current.filter((skill) => skill.id !== id)
    );
   setSkillMessage("Skill removed from your profile.");
  };

  // Add an academic qualification.
  const addQualification = (event) => {
    event.preventDefault();

    if (
      !education.trim() ||
      !qualification.trim() ||
      !qualificationYear.trim()
    ) {
     setQualificationMessage("Please complete all qualification fields.");
      return;
    }

    const newQualification = {
      id: Date.now(),
      institution: education.trim(),
      title: qualification.trim(),
      year: qualificationYear,
    };

    setQualifications((current) => [...current, newQualification]);

    setEducation("");
    setQualification("");
    setQualificationYear("");
    setQualificationMessage("Qualification saved successfully.");
  };

  // Remove a qualification.
  const removeQualification = (id) => {
    setQualifications((current) =>
      current.filter((item) => item.id !== id)
    );
   setQualificationMessage("Qualification removed.");
  };

  // Select an evidence file from the device.

const handleFile = (event) => {
  const file = event.target.files?.[0];

  if (file) {
    setEvidenceFile(file);
    setSkillMessage(
      "Evidence file selected. It has not been uploaded to a server."
    );
  }
};


  return (
    <div className="skillverify-page">
      <div className="skill-page-heading">
        <div>
          <p className="eyebrow">YOUR PROFESSIONAL IDENTITY</p>
          <h2>SkillVerify</h2>
          <p className="skill-subtitle">
            Document your abilities, showcase your experience and make your
            skills visible to opportunity providers.
          </p>
        </div>

        <div className="skill-heading-icon">
          <BrainCircuit size={30} />
        </div>
      </div>

      <div className="skill-intro-banner">
        <div className="skill-intro-icon">
          <Sparkles size={23} />
        </div>

        <div>
          <h3>Your talent goes beyond certificates.</h3>
          <p>
            Record skills gained through education, employment, personal
            projects, volunteering and everyday experience.
          </p>
        </div>
      </div>

      <div className="skill-summary-grid">
        <div className="skill-summary-card">
          <BrainCircuit size={21} />
          <span>Total skills documented</span>
          <strong>{skills.length}</strong>
        </div>

        <div className="skill-summary-card">
          <Award size={21} />
          <span>Qualifications recorded</span>
          <strong>{qualifications.length}</strong>
        </div>

        <div className="skill-summary-card">
          <FileText size={21} />
          <span>Evidence files selected</span>
          <strong>{evidenceFile ? 1 : 0}</strong>
        </div>
      </div>

      <div className="skill-module-grid">
        <section className="panel skill-form-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">BUILD YOUR SKILL PROFILE</p>
              <h3>Add a professional skill</h3>
            </div>

            <div className="small-panel-icon">
              <Plus size={19} />
            </div>
          </div>

          <form className="skill-form" onSubmit={addSkill}>
            <label htmlFor="skill-name">Skill name</label>
            <input
              id="skill-name"
              type="text"
              placeholder="e.g. Data analysis"
              value={skillName}
              onChange={(event) => setSkillName(event.target.value)}
            />

            <label htmlFor="skill-level">Proficiency level</label>
            <select
              id="skill-level"
              value={skillLevel}
              onChange={(event) => setSkillLevel(event.target.value)}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Expert</option>
            </select>

            <label htmlFor="skill-category">Skill category</label>
            <select
              id="skill-category"
              value={skillCategory}
              onChange={(event) => setSkillCategory(event.target.value)}
            >
              <option>Technology</option>
              <option>Digital</option>
              <option>Creative</option>
              <option>Business</option>
              <option>Communication</option>
              <option>Technical</option>
              <option>Other</option>
            </select>

            <button className="primary-button skill-submit" type="submit">
              <Plus size={16} /> Add skill
            </button>

            {skillMessage && (
  <p className="skill-message">{skillMessage}</p>
)}
          </form>
        </section>

        <section className="panel documented-skills-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">YOUR CAPABILITIES</p>
              <h3>Documented skills</h3>
            </div>

            <span className="skill-count">{skills.length} skills</span>
          </div>

          <div className="documented-skills-list">
            {skills.length === 0 ? (
              <div className="skill-empty">
                <BrainCircuit size={27} />
                <p>No skills added yet. Start building your profile.</p>
              </div>
            ) : (
              skills.map((skill) => (
                <div className="documented-skill" key={skill.id}>
                  <div className="documented-skill-icon">
                    <CheckCircle2 size={18} />
                  </div>

                  <div className="documented-skill-info">
                    <strong>{skill.name}</strong>
                    <span>
                      {skill.category} · {skill.level}
                    </span>
                    <small>Self-reported</small>
                  </div>

                  <button
                    type="button"
                    className="remove-skill-button"
                    onClick={() => removeSkill(skill.id)}
                    aria-label={`Remove ${skill.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          <p className="skill-disclaimer">
            Skills listed here are user-reported and have not been
            independently assessed.
          </p>
        </section>
      </div>

      <section className="panel qualification-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">EDUCATION & CREDENTIALS</p>
            <h3>Academic qualifications</h3>
          </div>

          <Award size={22} color="#168d80" />
        </div>

        <form className="skill-form" onSubmit={addQualification}>
          <label htmlFor="education-name">
            Institution or training provider
          </label>
          <input
            id="education-name"
            className="wide-field"
            type="text"
            placeholder="Enter institution name"
            value={education}
            onChange={(event) => setEducation(event.target.value)}
          />

          <label htmlFor="qualification-name">
            Qualification or certificate
          </label>
          <input
            id="qualification-name"
            className="wide-field"
            type="text"
            placeholder="e.g. Diploma in Information Technology"
            value={qualification}
            onChange={(event) => setQualification(event.target.value)}
          />

          <label htmlFor="qualification-year">Year obtained</label>
          <input
            id="qualification-year"
            className="wide-field"
            type="number"
            min="1950"
            max="2026"
            placeholder="e.g. 2026"
            value={qualificationYear}
            onChange={(event) =>
              setQualificationYear(event.target.value)
            }
          />

          <button type="submit" className="primary-button">
            <Plus size={17} /> Save qualification
          </button>

          {qualificationMessage && (
  <p className="skill-message">{qualificationMessage}</p>
)}
        </form>

        <label htmlFor="evidence-upload">Supporting document</label>

        <label className="evidence-upload" htmlFor="evidence-upload">
          <UploadCloud size={25} />
          <strong>
            {evidenceFile ? evidenceFile.name : "Choose a document"}
          </strong>
          <span>PDF, PNG or JPG · Select a file from your device</span>

          <input
            id="evidence-upload"
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFile}
          />
        </label>

        <p className="skill-disclaimer">
          This prototype only selects a file locally. It does not upload,
          authenticate or officially verify certificates.
        </p>
      </section>

      <section className="panel qualification-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">YOUR EDUCATION HISTORY</p>
            <h3>Saved qualifications</h3>
          </div>

          <GraduationCap size={23} color="#168d80" />
        </div>

        {qualifications.length === 0 ? (
          <p className="muted-text">
            No qualifications recorded yet. Add your first qualification
            above.
          </p>
        ) : (
          qualifications.map((item) => (
            <div key={item.id} className="activity-item">
              <div className="activity-icon">
                <GraduationCap size={18} />
              </div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.institution}</p>
                <small>Year obtained: {item.year}</small>
              </div>

              <button
                type="button"
                className="remove-skill-button"
                onClick={() => removeQualification(item.id)}
                aria-label={`Remove ${item.title}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default SkillVerify;
