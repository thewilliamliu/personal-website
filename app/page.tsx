import Link from 'next/link'
import Controls from 'app/components/controls'
import SetSpeed from 'app/components/set-speed'
import ScrollRunway from 'app/components/scroll-runway'

const link = 'lnk'

export default function Page() {
  return (
    <>
      <Controls showDial />
      <SetSpeed value={0.3} />
      {/* Scrolling rotates the attractor; absent when the background is off */}
      <ScrollRunway />
      <main className="fixed inset-0 flex items-start justify-center p-3 pt-10 pb-20 md:items-center md:p-6 md:pb-6">
        <section className="w-full max-w-lg p-5 md:p-10">
          <h1 className="mb-3 text-[17px] font-semibold ">William Liu</h1>

          <p className="mb-4 font-[425] text-[13px] leading-[1.32]">
            I study mathematics at Princeton. I&apos;m interested in investing
            and technology.{' '}
            <Link href="/inspirations" className={link}>
              Here
            </Link>{' '}
            are some things which inspire me broadly.
          </p>

          <p className="mb-4 font-[425] text-[13px] leading-[1.32]">
            In a former life, I was a national debate champion and a YoungArts
            winner in violin.
          </p>

          <p className="mb-4 font-[425] text-[13px] leading-[1.32]">
            I am a big fan of the humanities, and spend a lot of time roaming
            bookstores. Here is my current{' '}
            <Link href="/reading" className={link}>
              reading list
            </Link>
            . You can also{' '}
            <a
              href="https://thewilliamliu.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              read my writing
            </a>{' '}
            on Substack. For technical stuff, see my{' '}
            <Link href="/coursework" className={link}>
              coursework
            </Link>{' '}
            and{' '}
            <a
              href="https://github.com/thewilliamliu"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              projects
            </a>
            .
          </p>

          <p className="mb-4 font-[425] text-[13px] leading-[1.32]">
            I am currently based in <strong>Princeton, NJ</strong>.{' '}
            <a href="mailto:williamliu@princeton.edu" className={link}>
              Reach out
            </a>
            !
          </p>

          <p className="font-[425] text-[13px] leading-[1.32]">
            © {new Date().getFullYear()} William Liu
          </p>
        </section>
      </main>
    </>
  )
}
