import SEO from '../components/SEO.jsx';
import MailLink from '../components/MailLink.jsx';

const sections = [
  {
    title: 'Flight School',
    body: [
      'When you finish, we save the name you enter and the time you finished, so our pastors can see who has completed it. We keep that until you ask us to remove it. It is stored with Supabase, our database provider.',
      'If you enter an email, we use it only to send your results link. We do not save the address on our side. We keep a one-way code made from it to limit repeat emails, and clear it after about a day. The email is sent through Resend, our email service, which keeps a record of sent messages (including the address and the link) for a limited time under its own privacy policy.',
      'Your answers and scores stay in your own browser and in the results link. The link also holds any names you entered of people who helped you. To email it, the link passes through our server once and is not saved. Anyone you give that link to can see what is in it.',
    ],
  },
  {
    title: 'Pride Check',
    body: [
      'Your answers stay in your own browser and in your results link. Nothing from the Pride Check is sent to us.',
    ],
  },
  {
    title: 'Giving, forms and the newsletter',
    body: [
      'These happen on Church Center (Planning Center), under its own privacy policy. Card details never pass through this website.',
    ],
  },
  {
    title: 'Cookies and your browser',
    body: [
      'This site does not set cookies. Flight School and the Pride Check save your progress in your browser’s local storage so you can pick up where you left off. Clearing your browser data removes it.',
    ],
  },
  {
    title: 'Other services',
    body: [
      'Vercel hosts this site, keeps standard server logs, and counts page visits and speed without cookies. Fonts and maps come from Google, which receives your IP address when they load, and the embedded map may set Google’s own cookies. Videos load from YouTube’s privacy-enhanced player only after you press play.',
      'We do not sell or share your information for advertising, and we do not use advertising trackers. Because we do not track you across other sites, Do Not Track and Global Privacy Control signals do not change anything here.',
    ],
  },
  {
    title: 'Children',
    body: [
      'This site is not meant for children under 13, and we do not knowingly collect their information. Kids check-in happens in person and on Church Center. If you think a child under 13 has entered information here, email us and we will delete it.',
    ],
  },
  {
    title: 'Changes',
    body: [
      'If we change how we handle information, we will update this page and the date below.',
    ],
  },
];

export default function Privacy() {
  return (
    <main className="min-h-screen pt-36 pb-24 bg-fc-black">
      <SEO
        path="/privacy"
        title="Privacy"
        description="What Freeway Church collects on freeway.church, why, and how to have it removed."
      />
      <div className="container-fc">
        <div className="max-w-2xl">
          <h1 className="display-xl text-6xl md:text-8xl leading-[0.9] mb-10">Privacy</h1>
          {sections.map((s) => (
            <section key={s.title} className="mb-10">
              <h2 className="font-display font-black uppercase text-2xl mb-4">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="text-fc-cream/80 text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="font-display font-black uppercase text-2xl mb-4">Your information</h2>
            <p className="text-fc-cream/80 text-lg leading-relaxed mb-4">
              To see, correct or remove anything we have saved about you, email us. Freeway
              Church, 28900 B Dr N, Albion, MI 49224.
            </p>
            <MailLink
              showAddress
              ariaLabel="Email Freeway Church"
              className="font-display tracking-wide text-fc-cream underline"
            >
              Email Us
            </MailLink>
            <p className="text-fc-cream/80 mt-10">Last updated: December 8, 2026.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
