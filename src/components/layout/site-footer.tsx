import { ExternalLink } from '@/components/ui/external-link';
import { getT } from '@/i18n/server';
import { format, formatDate } from '@/i18n/format';
import { getProfile } from '@/lib/content/site';
import { LAST_UPDATED } from '@/lib/site';
import { EmailCopy } from './email-copy';
import { LocalTime } from './local-time';
import { ThemeToggle } from './theme-toggle';

export async function SiteFooter() {
  const { locale, t } = await getT();
  const profile = getProfile(locale);

  return (
    <footer className="mx-auto mt-28 max-w-page px-4 pb-8 sm:px-5 md:mt-40 md:px-8">
      <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        {/* The one contact block on the site; /about#contact lands here. */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="min-w-0"
        >
          <h2 id="contact-heading" className="comment mb-2 label">
            {t.about.sections.contact}
          </h2>
          <EmailCopy
            email={profile.email}
            copyLabel={t.controls.copyEmail}
            copiedLabel={t.controls.emailCopied}
          />
        </section>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-muted">
          {profile.socials.map(social => (
            <li key={social.id}>
              <ExternalLink href={social.href} className="hover:text-fg">
                {social.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-3 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <LocalTime
          city={profile.location.city}
          timeZone={profile.location.timeZone}
        />
        <div className="flex items-center justify-between gap-4">
          <span>
            {format(t.footer.updated, {
              date: formatDate(LAST_UPDATED, locale, 'short'),
            })}
          </span>
          <div className="md:hidden">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
