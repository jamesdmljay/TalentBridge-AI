
import { useEffect, useState } from "react";
import {
  Search,
  Scale,
  BriefcaseBusiness,
  Wallet,
  HeartHandshake,
  ExternalLink,
  MapPin,
  ShieldCheck,
  BookOpen,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";

const resources = [
  {
    id: 1,
    title: "Class M Refugee Work Permit",
    category: "Work & Legal",
    location: "Kenya",
    description:
      "Official immigration guidance for recognised refugees seeking permission to work, trade or engage in a profession in Kenya.",
    provider: "Directorate of Immigration Services",
    url: "https://immigration.go.ke/class-m-refugees/",
    tag: "Government resource",
  },
  {
    id: 2,
    title: "Work Permits and Passes",
    category: "Work & Legal",
    location: "Kenya",
    description:
      "Explore official information about Kenya's work permits, passes, application requirements and online application process.",
    provider: "Directorate of Immigration Services",
    url: "https://immigration.go.ke/work-permits-and-passes/",
    tag: "Official guidance",
  },
  {
    id: 3,
    title: "Legal Assistance in Kakuma",
    category: "Work & Legal",
    location: "Kakuma",
    description:
      "Find legal advice, legal aid, court representation and other assistance for refugees and asylum-seekers.",
    provider: "UNHCR and Refugee Consortium of Kenya",
    url: "https://help.unhcr.org/kenya/helpful-services/legal-assistance/",
    tag: "Legal support",
  },
  {
    id: 4,
    title: "Livelihoods and Economic Inclusion",
    category: "Employment",
    location: "Kakuma and Kenya",
    description:
      "Explore information about work permits, business registration, skills development and economic opportunities.",
    provider: "UNHCR Kenya",
    url: "https://help.unhcr.org/kenya/kakuma/livelihoods/",
    tag: "Livelihood support",
  },
  {
    id: 5,
    title: "Financial Inclusion",
    category: "Financial Access",
    location: "Kenya",
    description:
      "Learn about financial access, savings, payments and economic inclusion for refugees and displaced communities.",
    provider: "UNHCR",
    url: "https://www.unhcr.org/what-we-do/build-better-futures/livelihoods-and-economic-inclusion/financial-inclusion",
    tag: "Financial information",
  },
  {
    id: 6,
    title: "Refugee Financial Inclusion in Kenya",
    category: "Financial Access",
    location: "Kenya",
    description:
      "Read research about barriers and opportunities involving banking, mobile money, savings and credit for refugees.",
    provider: "Financial Sector Deepening Kenya",
    url: "https://www.fsdkenya.org/blogs-publications/from-access-to-integration-a-landscape-assessment-of-refugee-financial-inclusion-in-kenya/",
    tag: "Research",
  },
  {
    id: 7,
    title: "UNHCR Refugee Help Centre",
    category: "Support Services",
    location: "Kenya",
    description:
      "Find information about documentation, protection, registration, legal assistance and available services.",
    provider: "UNHCR Kenya",
    url: "https://help.unhcr.org/kenya/",
    tag: "Official support",
  },
  {
    id: 8,
    title: "UNHCR Contact and Help Line",
    category: "Support Services",
    location: "Kenya",
    description:
      "Contact UNHCR for information about available services and support. Its toll-free help line is 1517.",
    provider: "UNHCR Kenya",
    url: "https://help.unhcr.org/kenya/contact-us/",
    tag: "Contact support",
  },
];

const categories = [
  "All Resources",
  "Work & Legal",
  "Employment",
  "Financial Access",
  "Support Services",
];

const locations = [
  "All Locations",
  "Kakuma",
  "Turkana",
  "Kenya-wide",
];

function getSavedBookmarks() {
  try {
    const saved = localStorage.getItem("talentbridge_bookmarks");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function AccessPath() {
  const [activeCategory, setActiveCategory] = useState("All Resources");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeLocation, setActiveLocation] = useState("All Locations");
  const [savedResources, setSavedResources] = useState(getSavedBookmarks);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [bookmarkMessage, setBookmarkMessage] = useState("");

  // Save bookmarks in LocalStorage.
  useEffect(() => {
    localStorage.setItem(
      "talentbridge_bookmarks",
      JSON.stringify(savedResources)
    );
  }, [savedResources]);

  // Add or remove a bookmark.
  const toggleBookmark = (resourceId) => {
    const alreadySaved = savedResources.includes(resourceId);

    setSavedResources((current) =>
      alreadySaved
        ? current.filter((id) => id !== resourceId)
        : [...current, resourceId]
    );

    setBookmarkMessage(
      alreadySaved
        ? "Resource removed from your bookmarks."
        : "Resource saved to your bookmarks."
    );
  };

  // Filter resources by category, search, location and bookmarks.
  const filteredResources = resources.filter((resource) => {
    const matchesCategory =
      activeCategory === "All Resources" ||
      resource.category === activeCategory;

    const searchText = searchTerm.toLowerCase().trim();

    const matchesSearch =
      resource.title.toLowerCase().includes(searchText) ||
      resource.description.toLowerCase().includes(searchText) ||
      resource.provider.toLowerCase().includes(searchText) ||
      resource.location.toLowerCase().includes(searchText);

    const resourceLocation = resource.location.toLowerCase();

    const matchesLocation =
      activeLocation === "All Locations" ||
      (activeLocation === "Kakuma" &&
        (resourceLocation.includes("kakuma") ||
          resourceLocation.includes("kenya"))) ||
      (activeLocation === "Turkana" &&
        (resourceLocation.includes("turkana") ||
          resourceLocation.includes("kakuma") ||
          resourceLocation.includes("kenya"))) ||
      (activeLocation === "Kenya-wide" &&
        resourceLocation === "kenya");

    const matchesSaved =
      !showSavedOnly || savedResources.includes(resource.id);

    return (
      matchesCategory &&
      matchesSearch &&
      matchesSaved &&
      matchesLocation
    );
  });

  const categoryIcon = (category) => {
    if (category === "Work & Legal") return <Scale size={19} />;
    if (category === "Employment")
      return <BriefcaseBusiness size={19} />;
    if (category === "Financial Access") return <Wallet size={19} />;
    return <HeartHandshake size={19} />;
  };

  return (
    <div className="accesspath-page">
      <div className="accesspath-heading">
        <div>
          <p className="eyebrow">YOUR PATHWAY TO OPPORTUNITY</p>
          <h2>AccessPath</h2>
          <p className="accesspath-subtitle">
            Find reliable information, essential services and pathways
            towards economic inclusion.
          </p>
        </div>

        <div className="accesspath-heading-icon">
          <HeartHandshake size={30} />
        </div>
      </div>

      <div className="accesspath-hero">
        <div className="accesspath-hero-icon">
          <ShieldCheck size={27} />
        </div>

        <div>
          <span className="accesspath-hero-label">
            INFORMATION. ACCESS. OPPORTUNITY.
          </span>
          <h3>Your circumstances should not limit your potential.</h3>
          <p>
            Discover useful resources that can help you navigate legal,
            employment and financial barriers in Kenya.
          </p>
        </div>
      </div>

      <div className="accesspath-stat-grid">
        <div className="accesspath-stat-card">
          <Scale size={22} />
          <strong>Legal guidance</strong>
          <span>Understand available support</span>
        </div>

        <div className="accesspath-stat-card">
          <BriefcaseBusiness size={22} />
          <strong>Employment</strong>
          <span>Explore work pathways</span>
        </div>

        <div className="accesspath-stat-card">
          <Wallet size={22} />
          <strong>Financial access</strong>
          <span>Explore financial resources</span>
        </div>
      </div>

      <div className="accesspath-section-heading">
        <div>
          <p className="eyebrow">EXPLORE AVAILABLE RESOURCES</p>
          <h3>Find the support you need</h3>
        </div>

        <span className="accesspath-resource-count">
          {filteredResources.length} resources
        </span>
      </div>

      <div className="accesspath-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search resources, services or organisations..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      {/* Category filters */}
      <div className="accesspath-filters">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={
              activeCategory === category
                ? "accesspath-filter active"
                : "accesspath-filter"
            }
            onClick={() => {
              setActiveCategory(category);
              setShowSavedOnly(false);
            }}
          >
            {category}
          </button>
        ))}

        <button
          type="button"
          className={
            showSavedOnly
              ? "accesspath-filter active"
              : "accesspath-filter"
          }
          onClick={() => setShowSavedOnly((current) => !current)}
        >
          <Bookmark size={15} />
          Saved ({savedResources.length})
        </button>
      </div>

      {/* Location filters */}
      <div className="accesspath-filters">
        {locations.map((location) => (
          <button
            type="button"
            key={location}
            className={
              activeLocation === location
                ? "accesspath-filter active"
                : "accesspath-filter"
            }
            onClick={() => setActiveLocation(location)}
          >
            <MapPin size={15} />
            {location}
          </button>
        ))}
      </div>

      {bookmarkMessage && (
        <p className="accesspath-bookmark-message" role="status">
          {bookmarkMessage}
        </p>
      )}

      {/* Resource cards */}
      <div className="accesspath-resource-grid">
        {filteredResources.length === 0 ? (
          <div className="accesspath-empty">
            <Search size={30} />
            <h3>No resources found</h3>
            <p>
              Try another search term, select a different category or
              location, or bookmark a resource.
            </p>
          </div>
        ) : (
          filteredResources.map((resource) => {
            const isSaved = savedResources.includes(resource.id);

            return (
              <article
                className="accesspath-resource-card"
                key={resource.id}
              >
                <div className="accesspath-card-top">
                  <div className="accesspath-resource-icon">
                    {categoryIcon(resource.category)}
                  </div>

                  <button
                    type="button"
                    className={
                      isSaved
                        ? "accesspath-bookmark-button saved"
                        : "accesspath-bookmark-button"
                    }
                    onClick={() => toggleBookmark(resource.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${resource.title} from bookmarks`
                        : `Save ${resource.title} to bookmarks`
                    }
                    title={isSaved ? "Remove bookmark" : "Save bookmark"}
                  >
                    {isSaved ? (
                      <BookmarkCheck size={19} />
                    ) : (
                      <Bookmark size={19} />
                    )}
                  </button>
                </div>

                <span className="accesspath-tag">{resource.tag}</span>

                <p className="accesspath-category">
                  {resource.category}
                </p>

                <h3>{resource.title}</h3>

                <p className="accesspath-description">
                  {resource.description}
                </p>

                <div className="accesspath-provider">
                  <BookOpen size={15} />
                  <span>{resource.provider}</span>
                </div>

                <div className="accesspath-location">
                  <MapPin size={15} />
                  <span>{resource.location}</span>
                </div>

                <a
                  className="accesspath-resource-link"
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore resource <ExternalLink size={16} />
                </a>
              </article>
            );
          })
        )}
      </div>

      <div className="accesspath-notice">
        <ShieldCheck size={21} />
        <div>
          <strong>Important information</strong>
          <p>
            AccessPath provides general information and referrals, not
            legal or financial advice. Requirements and services may change.
            Always confirm current requirements with the responsible
            organisation. Never pay unofficial individuals for refugee
            registration or UNHCR services.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AccessPath;
