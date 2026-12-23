import { useContent } from '../content'
import { Section } from './Section'
import { GlassPanel } from './ui/glass-panel'
import { DetailList, Expandable } from './ui/expandable'
import { Tags } from './ui/tags'

export function Internships() {
  const { internships } = useContent()

  return (
    <Section id="work" title={internships.title}>
      <div className="grid gap-5">
        {internships.roles.map((r, i) => (
          <GlassPanel key={i} delay={i * 0.08} defer className="glass rounded-xl p-7 md:p-9">
            <Expandable
              label={r.org}
              head={
                <div>
                  <h3 className="text-2xl font-medium tracking-tight sm:text-[1.75rem]">
                    {r.org}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-fg/85">{r.role}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{r.when}</p>

                  <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
                    {r.summary}
                  </p>

                  <Tags items={r.stack} className="mt-6" />
                </div>
              }
            >
              <div className="border-t border-line pt-7">
                <DetailList items={r.detail} />
              </div>
            </Expandable>
          </GlassPanel>
        ))}
      </div>
    </Section>
  )
}
