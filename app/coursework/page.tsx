import PageShell from 'app/components/page-shell'

export const metadata = { title: 'Coursework' }

// Grouped by department; * = in progress
const groups: [string, string][][] = [
  [
    ['MAT 345', 'Abstract Algebra'],
    ['MAT 425', 'Measure Theory*'],
    ['MAT 215', 'Real Analysis'],
    ['MAT 217', 'Linear Algebra'],
    ['MAT 203', 'Vector Calculus'],
  ],
  [
    ['COS 435', 'Reinforcement Learning*'],
    ['COS 226', 'Algorithms and Data Structures'],
    ['ECO 315', 'Topics in Macroeconomics*'],
  ],
  [
    ['PHY 207', 'Classical and Quantum Mechanics'],
    ['PHY 208', 'Principles of Quantum Mechanics*'],
  ],
  [
    ['HUM 418', 'Faust'],
    ['PHI 301', 'Aristotle'],
    ['ENG 325', 'Milton'],
    ['ENG 319', 'Shakespeare*'],
  ],
]

export default function Page() {
  return (
    <PageShell title="Coursework">
      {groups.map((group, gi) => (
        <div key={gi} className="mb-4">
          {group.map(([code, name]) => (
            <p key={code} className="font-[425] text-[13px] leading-[1.6]">
              <strong className="font-semibold">{code}</strong> {name}
            </p>
          ))}
        </div>
      ))}
      <p className="mt-4 font-[425] text-[13px] leading-[1.32] opacity-70">
        *In progress.
      </p>
    </PageShell>
  )
}
