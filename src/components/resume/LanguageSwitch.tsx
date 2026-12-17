import { Link } from "react-router-dom";
import { RESUME_PATHS, rememberResumeLocale } from "../../i18n/locale";
import type { Locale } from "../../i18n/locale";

interface LanguageSwitchProps {
  locale: Locale;
  label: string;
}

const OPTIONS: { code: Locale; text: string }[] = [
  { code: "en", text: "EN" },
  { code: "ru", text: "RU" },
];

/**
 * Segmented EN/RU switch. The URL is the source of truth — each side is a
 * real route (`/resume` ↔ `/ru/resume`), so links stay shareable and the
 * back button works. The choice is remembered for nav links elsewhere.
 */
export function LanguageSwitch({ locale, label }: LanguageSwitchProps) {
  return (
    <nav className="filters lang-switch" aria-label={label}>
      {OPTIONS.map((option) => (
        <Link
          key={option.code}
          to={RESUME_PATHS[option.code]}
          className={`filter${option.code === locale ? " is-active" : ""}`}
          aria-current={option.code === locale ? "page" : undefined}
          onClick={() => rememberResumeLocale(option.code)}
        >
          {option.text}
        </Link>
      ))}
    </nav>
  );
}
