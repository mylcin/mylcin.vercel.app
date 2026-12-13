import type { Metadata } from 'next';
import { MoreLink } from '@/components/ui/more-link';
import { PageTransition } from '@/components/ui/page-transition';
import { Section } from '@/components/ui/section';
import { PostRows } from '@/features/blog/post-rows';
import { NameEgg } from '@/features/home/name-egg';
import { ProjectRows } from '@/features/work/project-rows';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { getPosts } from '@/lib/content/blog';
import { currentRole, getProfile, getProjects } from '@/lib/content/site';
import { JsonLd, pageMetadata, PERSON_ID } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const profile = getProfile(locale);
  return pageMetadata({
    locale,
    path: '/',
    title: `${profile.name} — ${profile.role}`,
    description: profile.description,
    absoluteTitle: true,
    type: 'profile',
  });
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const profile = getProfile(locale);
  const featured = getProjects(locale).filter(project => project.featured);
  const posts = (await getPosts(locale)).slice(0, 3);
  const employer = currentRole(locale);

  return (
    <PageTransition>
      <JsonLd
        data={{
          '@type': 'Person',
          '@id': PERSON_ID,
          name: profile.name,
          url: absoluteUrl(`/${locale}`),
          jobTitle: profile.role,
          description: profile.description,
          homeLocation: {
            '@type': 'Place',
            name: `${profile.location.city}, ${profile.location.country}`,
          },
          ...(employer && {
            worksFor: {
              '@type': 'Organization',
              name: employer.company,
              url: employer.url,
            },
          }),
          sameAs: profile.socials.map(social => social.href),
        }}
      />

      <div className="sections">
        <Section id="name" label={t.home.sections.name} labelAs="p">
          <h1 className="relative text-display font-bold">
            <NameEgg name={profile.name} rebooting={t.home.rebooting} />
          </h1>
        </Section>

        <Section id="description" label={t.home.sections.description}>
          <div className="max-w-measure space-y-4">
            {profile.intro.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section
          id="work"
          label={t.home.sections.work}
          aside={<MoreLink href={`/${locale}/work`}>{t.home.allWork}</MoreLink>}
        >
          <ProjectRows projects={featured} locale={locale} t={t} />
        </Section>

        {posts.length > 0 && (
          <Section
            id="writing"
            label={t.home.sections.writing}
            aside={
              <MoreLink href={`/${locale}/blog`}>{t.home.allPosts}</MoreLink>
            }
          >
            <PostRows posts={posts} locale={locale} t={t} />
          </Section>
        )}
      </div>
    </PageTransition>
  );
}
