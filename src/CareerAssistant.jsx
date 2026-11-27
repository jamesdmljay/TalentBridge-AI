
import { useMemo, useState } from "react";
import {
  BrainCircuit,
  Sparkles,
  Target,
  TrendingUp,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Award,
  Search,
} from "lucide-react";

const careerPaths = [
  {
    id: 1,
    title: "Web Developer",
    category: "Technology",
    description:
      "Build and maintain websites and web applications for businesses and organizations.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    related: ["HTML & CSS", "JavaScript", "Web Development"],
    level: "Entry level to intermediate",
    learning: [
      "Strengthen HTML and CSS fundamentals.",
      "Learn JavaScript and modern React.",
      "Build and publish a personal portfolio website.",
      "Complete practical projects to demonstrate your skills.",
    ],
  },
  {
    id: 2,
    title: "Graphic Designer",
    category: "Creative",
    description:
      "Create visual content, branding materials, posters and digital communication designs.",
    skills: ["Graphic Design", "Canva", "Photoshop", "Branding"],
    related: ["Graphic Design", "Canva", "Branding", "Visual Design"],
    level: "Entry level to intermediate",
    learning: [
      "Develop visual communication and typography skills.",
      "Practice branding and identity design.",
      "Learn professional design software.",
      "Create a portfolio of real or practice projects.",
    ],
  },
  {
    id: 3,
    title: "Data Assistant",
    category: "Digital",
    description:
      "Support organizations through data collection, entry, management and reporting.",
    skills: ["Excel", "Data Entry", "Communication", "Data Analysis"],
    related: [
      "Microsoft Office",
      "Excel",
      "Data Entry",
      "Data Analysis",
    ],
    level: "Entry level",
    learning: [
      "Improve spreadsheet and Excel skills.",
      "Learn data cleaning and validation.",
      "Practice creating reports and visual summaries.",
      "Develop accuracy and professional documentation skills.",
    ],
  },
  {
    id: 4,
    title: "IT Support Technician",
    category: "Technology",
    description:
      "Help individuals and organizations maintain computers, software and networks.",
    skills: [
      "Computer Maintenance",
      "Troubleshooting",
      "Networking",
      "Microsoft Office",
    ],
    related: [
      "IT Support",
      "Computer Maintenance",
      "Networking",
      "Microsoft Office",
    ],
    level: "Entry level",
    learning: [
      "Study computer hardware and operating systems.",
      "Practice troubleshooting common computer problems.",
      "Learn basic networking and security.",
      "Document practical support experience.",
    ],
  },
  {
    id: 5,
    title: "Digital Marketing Assistant",
    category: "Business",
    description:
      "Help organizations promote products and services through digital channels.",
    skills: ["Digital Marketing", "Content Creation", "Communication", "Design"],
    related: [
      "Digital Marketing",
      "Graphic Design",
      "Content Creation",
      "Communication",
    ],
    level: "Entry level",
    learning: [
      "Understand social media marketing fundamentals.",
      "Practice content planning and creation.",
      "Learn digital campaign measurement.",
      "Build sample campaigns for a portfolio.",
    ],
  },
];

function getStoredSkills() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("talentbridge_skills") || "null"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function getSkillMatch(userSkills, career) {
  const userSkillNames = userSkills.map((skill) =>
    normalize(skill.name)
  );

  const matchedSkills = career.related.filter((required) =>
    userSkillNames.some(
      (userSkill) =>
        userSkill === normalize(required) ||
        userSkill.includes(normalize(required)) ||
        normalize(required).includes(userSkill)
    )
  );

  const score = Math.round(
    (matchedSkills.length / career.related.length) * 100
  );

  return {
    score,
    matchedSkills,
    missingSkills: career.related.filter(
      (required) => !matchedSkills.includes(required)
    ),
  };
}

export default function CareerAssistant() {
  const [skills, setSkills] = useState(getStoredSkills);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [careerSearch, setCareerSearch] = useState("");
  const [showAllCareers, setShowAllCareers] = useState(false);

  const recommendations = useMemo(() => {
    return careerPaths
      .map((career) => ({
        ...career,
        analysis: getSkillMatch(skills, career),
      }))
      .sort(
        (a, b) => b.analysis.score - a.analysis.score
      );
  }, [skills]);

  const filteredCareers = recommendations.filter((career) =>
    `${career.title} ${career.category}`
      .toLowerCase()
      .includes(careerSearch.toLowerCase().trim())
  );

  const bestMatch = recommendations[0];

  const totalMatchedSkills = new Set(
    recommendations.flatMap(
      (career) => career.analysis.matchedSkills
    )
  ).size;

  const refreshSkills = () => {
    setSkills(getStoredSkills());
    setSelectedCareer(null);
  };

  return (
    <div className="career-page">
      <div className="career-hero">
        <div className="career-hero-content">
          <span className="career-eyebrow">
            <Sparkles size={15} /> INTELLIGENT CAREER GUIDANCE
          </span>

          <h1>Your Career, Your Potential.</h1>

          <p>
            Discover career opportunities aligned with your abilities,
            identify skills to develop and build a pathway towards your
            professional goals.
          </p>

          <button
            className="career-refresh-button"
            onClick={refreshSkills}
          >
            <RefreshCw size={16} />
            Refresh my skills
          </button>
        </div>

        <div className="career-hero-icon">
          <BrainCircuit size={58} />
        </div>
      </div>

      <div className="career-stats">
        <div className="career-stat">
          <div className="career-stat-icon purple">
            <Award size={21} />
          </div>
          <div>
            <h3>{skills.length}</h3>
            <p>Documented skills</p>
          </div>
        </div>

        <div className="career-stat">
          <div className="career-stat-icon green">
            <Target size={21} />
          </div>
          <div>
            <h3>{recommendations.length}</h3>
            <p>Career pathways analysed</p>
          </div>
        </div>

        <div className="career-stat">
          <div className="career-stat-icon blue">
            <TrendingUp size={21} />
          </div>
          <div>
            <h3>{totalMatchedSkills}</h3>
            <p>Distinct matched skills</p>
          </div>
        </div>
      </div>

      <div className="career-section-heading">
        <div>
          <h2>
            <Sparkles size={19} /> Your career recommendations
          </h2>
          <p>
            Career pathways ranked using your documented skills.
          </p>
        </div>
      </div>

      {skills.length === 0 ? (
        <div className="career-empty">
          <Lightbulb size={38} />
          <h3>Let's discover your potential</h3>
          <p>
            You haven't documented any skills yet. Visit SkillVerify
            to add your abilities and receive career recommendations.
          </p>
        </div>
      ) : (
        <>
          {bestMatch && (
            <div className="career-best-match">
              <div className="career-best-top">
                <span>
                  <Sparkles size={15} /> TOP SKILL MATCH
                </span>
                <span>{bestMatch.analysis.score}% match</span>
              </div>

              <h2>{bestMatch.title}</h2>
              <p>{bestMatch.description}</p>

              <div className="career-progress-track">
                <div
                  className="career-progress-fill"
                  style={{
                    width: `${bestMatch.analysis.score}%`,
                  }}
                />
              </div>

              <div className="career-match-bottom">
                <span>
                  {bestMatch.analysis.matchedSkills.length} of{" "}
                  {bestMatch.related.length} related skills matched
                </span>

                <button
                  onClick={() => setSelectedCareer(bestMatch)}
                >
                  Explore career pathway <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          <div className="career-tools">
            <div className="career-search">
              <Search size={17} />
              <input
                placeholder="Search career pathways..."
                value={careerSearch}
                onChange={(event) =>
                  setCareerSearch(event.target.value)
                }
              />
            </div>

            <button
              className="career-view-button"
              onClick={() => setShowAllCareers(!showAllCareers)}
            >
              {showAllCareers ? "Show top matches" : "View all pathways"}
            </button>
          </div>

          <div className="career-list">
            {filteredCareers
              .slice(0, showAllCareers ? undefined : 3)
              .map((career) => (
                <article className="career-card" key={career.id}>
                  <div className="career-card-heading">
                    <div className="career-card-icon">
                      <BriefcaseBusiness size={21} />
                    </div>

                    <div className="career-card-title">
                      <h3>{career.title}</h3>
                      <span>{career.category}</span>
                    </div>

                    <div className="career-score">
                      {career.analysis.score}%
                      <small>match</small>
                    </div>
                  </div>

                  <p>{career.description}</p>

                  <div className="career-progress-track">
                    <div
                      className="career-progress-fill"
                      style={{
                        width: `${career.analysis.score}%`,
                      }}
                    />
                  </div>

                  <div className="career-card-footer">
                    <span>
                      {career.analysis.matchedSkills.length} matched
                      {" · "}
                      {career.analysis.missingSkills.length} to develop
                    </span>

                    <button
                      onClick={() => setSelectedCareer(career)}
                    >
                      View pathway <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
          </div>

          {filteredCareers.length === 0 && (
            <div className="career-empty">
              <Search size={30} />
              <h3>No career pathways found</h3>
              <p>Try searching for a different career.</p>
            </div>
          )}

          {selectedCareer && (
            <div className="career-detail">
              <div className="career-detail-header">
                <div>
                  <span className="career-eyebrow-dark">
                    YOUR CAREER ROADMAP
                  </span>
                  <h2>{selectedCareer.title}</h2>
                </div>

                <button
                  onClick={() => setSelectedCareer(null)}
                  aria-label="Close career pathway"
                >
                  ×
                </button>
              </div>

              <p>{selectedCareer.description}</p>

              <div className="career-detail-columns">
                <div>
                  <h3>
                    <CheckCircle2 size={17} /> Your matching skills
                  </h3>

                  {selectedCareer.analysis.matchedSkills.length ? (
                    selectedCareer.analysis.matchedSkills.map(
                      (skill) => (
                        <div className="career-skill-item" key={skill}>
                          <CheckCircle2 size={15} />
                          {skill}
                        </div>
                      )
                    )
                  ) : (
                    <p className="career-small-note">
                      No matching skills recorded yet.
                    </p>
                  )}
                </div>

                <div>
                  <h3>
                    <Target size={17} /> Skills to develop
                  </h3>

                  {selectedCareer.analysis.missingSkills.length ? (
                    selectedCareer.analysis.missingSkills.map(
                      (skill) => (
                        <div className="career-skill-item missing" key={skill}>
                          <BookOpen size={15} />
                          {skill}
                        </div>
                      )
                    )
                  ) : (
                    <p className="career-small-note">
                      All listed related skills are matched.
                    </p>
                  )}
                </div>
              </div>

              <div className="career-roadmap">
                <h3>
                  <GraduationCap size={19} /> Recommended learning roadmap
                </h3>

                {selectedCareer.learning.map((step, index) => (
                  <div className="career-roadmap-step" key={step}>
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <div className="career-disclaimer">
        <BrainCircuit size={19} />
        <div>
          <strong>How these recommendations work</strong>
          <p>
            This prototype uses a transparent, skills-based matching
            algorithm. Scores represent overlap with the skills listed
            for each sample career pathway. They are not employment
            probabilities, qualification assessments or hiring decisions.
            Recommendations should support, not replace, human guidance.
          </p>
        </div>
      </div>
    </div>
  );
}
