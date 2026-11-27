
import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  ShieldCheck,
  Palette,
  Database,
  Save,
  RotateCcw,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import "./App.css";

const defaultSettings = {
  emailNotifications: true,
  opportunityAlerts: true,
  mentorshipUpdates: true,
  profileVisibility: true,
  showLocation: false,
  theme: "light",
};

function readSettings() {
  try {
    const saved = localStorage.getItem("talentbridge_settings");
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

function Settings() {
  const [settings, setSettings] = useState(readSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("talentbridge_settings", JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));
    setMessage("Your preference has been updated and saved on this device.");
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    setMessage("Settings have been restored to their default values.");
  };

  const Toggle = ({ label, description, checked, onChange }) => (
    <div className="settings-option">
      <div className="settings-option-copy">
        <strong>{label}</strong>
        <p>{description}</p>
      </div>

      <button
        type="button"
        className={`settings-toggle ${checked ? "active" : ""}`}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  );

  return (
    <div className="settings-page">
      <section className="settings-hero">
        <div>
          <span className="settings-eyebrow">
            <Sparkles size={15} /> PERSONALISE YOUR EXPERIENCE
          </span>
          <h1>Settings</h1>
          <p>
            Manage your preferences, notifications, privacy and
            TalentBridge AI experience.
          </p>
        </div>

        <div className="settings-hero-icon">
          <SettingsIcon size={62} />
        </div>
      </section>

      <div className="settings-notice">
        <ShieldCheck size={19} />
        <p>
          Your preferences are stored locally in this browser.
          They are not currently synchronised with an online account.
        </p>
      </div>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-card-icon notifications">
            <Bell size={21} />
          </div>
          <div>
            <h2>Notifications</h2>
            <p>Choose the updates you would like to receive.</p>
          </div>
        </div>

        <Toggle
          label="Email notifications"
          description="Preference for receiving updates by email."
          checked={settings.emailNotifications}
          onChange={(value) => updateSetting("emailNotifications", value)}
        />

        <Toggle
          label="Opportunity alerts"
          description="Preference for updates about new opportunities."
          checked={settings.opportunityAlerts}
          onChange={(value) => updateSetting("opportunityAlerts", value)}
        />

        <Toggle
          label="Mentorship updates"
          description="Preference for mentorship-related updates."
          checked={settings.mentorshipUpdates}
          onChange={(value) => updateSetting("mentorshipUpdates", value)}
        />
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-card-icon privacy">
            <ShieldCheck size={21} />
          </div>
          <div>
            <h2>Privacy preferences</h2>
            <p>Control your preferred profile visibility options.</p>
          </div>
        </div>

        <Toggle
          label="Profile visibility"
          description="Preference to make your professional profile discoverable."
          checked={settings.profileVisibility}
          onChange={(value) => updateSetting("profileVisibility", value)}
        />

        <Toggle
          label="Display location"
          description="Preference to include your location in your profile."
          checked={settings.showLocation}
          onChange={(value) => updateSetting("showLocation", value)}
        />

        <p className="settings-small-note">
          These are prototype preferences only. They do not change public
          visibility because this application has no online profile service yet.
        </p>
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-card-icon appearance">
            <Palette size={21} />
          </div>
          <div>
            <h2>Appearance</h2>
            <p>Choose your preferred display theme.</p>
          </div>
        </div>

        <div className="settings-theme-options">
          <button
            type="button"
            className={`settings-theme ${settings.theme === "light" ? "selected" : ""}`}
            onClick={() => updateSetting("theme", "light")}
          >
            <Eye size={19} />
            <span>Light mode</span>
            {settings.theme === "light" && <span className="theme-check">✓</span>}
          </button>

          <button
            type="button"
            className={`settings-theme ${settings.theme === "dark" ? "selected" : ""}`}
            onClick={() => updateSetting("theme", "dark")}
          >
            <EyeOff size={19} />
            <span>Dark mode preference</span>
            {settings.theme === "dark" && <span className="theme-check">✓</span>}
          </button>
        </div>

        <p className="settings-small-note">
          Dark mode is recorded as a preference. The full application theme
          has not yet been implemented.
        </p>
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-card-icon data">
            <Database size={21} />
          </div>
          <div>
            <h2>Data management</h2>
            <p>Understand how this prototype stores your information.</p>
          </div>
        </div>

        <div className="settings-data-info">
          <strong>Local browser storage</strong>
          <p>
            Profile information, documented skills, saved opportunities,
            mentorship preferences and other prototype data may be stored
            in this browser's local storage.
          </p>
          <span>Storage key: talentbridge_settings</span>
        </div>
      </section>

      <div className="settings-actions">
        <button
          type="button"
          className="settings-reset-button"
          onClick={resetSettings}
        >
          <RotateCcw size={17} /> Restore defaults
        </button>
        <div className="settings-save-status">
          <Save size={16} />
          Preferences save automatically
        </div>
      </div>

      {message && (
        <p className="settings-message" role="status">
          <ShieldCheck size={17} /> {message}
        </p>
      )}
    </div>
  );
}

export default Settings;
