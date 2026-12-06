import PageShell from 'app/components/page-shell'

export const metadata = { title: 'Things That Inspire Me' }

const li = 'mb-2.5 font-[425] text-[13px] leading-[1.32]'

const links = {
  jobs: 'https://youtu.be/CeSAjK2CBEA',
  collison: 'https://patrickcollison.com/advice',
  voyager: 'https://www.youtube.com/watch?v=NAN1kt4SG9E',
  game4: 'https://www.youtube.com/watch?v=dcf8UW7cMOI',
  falconHeavy: 'https://www.youtube.com/watch?v=A0FZIwabctw',
  amodei: 'https://darioamodei.com/essay/machines-of-loving-grace',
  faust: 'https://thewilliamliu.substack.com/about',
  bigHero6: 'https://www.youtube.com/watch?v=Y4o_8zbelwY',
  op131: 'https://www.youtube.com/watch?v=Y4o_8zbelwY',
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className="lnk"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default function Page() {
  return (
    <PageShell title="Things That Inspire Me">
      <p className="mb-4 text-[13px] italic opacity-70">
        Last updated: December 2026
      </p>

      <ul className="mb-4 list-disc pl-5">
        <li className={li}>
          Steve Jobs on the <A href={links.jobs}>boundaries of life</A> and
          what one can do with their time on Earth.
        </li>
        <li className={li}>
          Patrick Collison&apos;s <A href={links.collison}>advice page</A>.
        </li>
        <li className={li}>
          The <A href={links.voyager}>Voyager Golden Record</A> launched by
          NASA in 1977.
        </li>
        <li className={li}>
          Jalen Brunson and the Knicks coming back in{' '}
          <A href={links.game4}>Game 4</A> of the 2026 NBA finals.
        </li>
        <li className={li}>
          The <A href={links.falconHeavy}>landing of Falcon Heavy</A> in 2017.
          Still remember seeing this on TV as a third grader.
        </li>
        <li className={li}>
          Dario Amodei&apos;s optimism-essay on artificial intelligence,{' '}
          &ldquo;<A href={links.amodei}>Machines of Loving Grace</A>.&rdquo;
        </li>
        <li className={li}>
          Act I of Goethe&apos;s <em>Faust II</em>, as he turns his{' '}
          <A href={links.faust}>back to the sun</A>.
        </li>
        <li className={li}>
          That scene in <A href={links.bigHero6}><em>Big Hero 6</em></A> where
          the characters build and suit up (childhood memory).
        </li>
        <li className={li}>
          Beethoven String Quartet No. 14, <A href={links.op131}>Op. 131</A>
        </li>
      </ul>
    </PageShell>
  )
}
