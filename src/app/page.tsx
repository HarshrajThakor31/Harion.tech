import Link from 'next/link'
import { fetchProjects } from '@/lib/apiClient'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Heading } from '@/components/layout/Heading'
import { Grid } from '@/components/layout/Grid'
import { Card } from '@/components/layout/Card'
import { MotionDiv } from '@/components/MotionWrapper'
import { fadeInUp, staggerContainer } from '@/lib/motion'
import TrackedLink from '@/components/TrackedLink'

export const revalidate = 60

export default async function Home() {
  const projects = await fetchProjects()
  const total = projects.length
  const completed = projects.filter(p => p.status === 'completed').length
  const future = projects.filter(p => p.status === 'future').length
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0
  const featuredProjects = projects
    .filter(p => p.status === 'completed' || p.status === 'ongoing')
    .sort((a, b) => {
      const bDate = b.updated_at ?? b.created_at ?? '1970-01-01'
      const aDate = a.updated_at ?? a.created_at ?? '1970-01-01'
      return new Date(bDate as string).getTime() - new Date(aDate as string).getTime()
    })
    .slice(0, 3)
  const stats = { totalProjects: total, completedProjects: completed, futureProjects: future, completionPercentage }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-[0.6] pointer-events-none" style={{ background: 'var(--grad-accent)' }} />
      <Section className="pt-24 pb-12">
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
              <Heading level={1} className="mb-6">
                <span className="text-gradient block">Harion Labs</span>
              </Heading>
              <p className="text-lg sm:text-xl text-[color:var(--color-text-secondary)] mb-8 leading-relaxed">
                Engineering studio crafting experiments, products, and systems. Building iterative solutions from prototype to production.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <TrackedLink href="/projects" className="focus-ring" track={{ type: 'hero', value: 'projects' }}>
                  <span className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-white shadow-md hover:shadow-lg transition-all bg-[var(--color-primary)] hover:bg-[var(--color-primary-accent)]">
                    View Projects
                  </span>
                </TrackedLink>
                <TrackedLink href="/about" className="focus-ring" track={{ type: 'hero', value: 'about' }}>
                  <span className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold border border-[var(--color-border)] bg-[var(--color-surface)] text-[color:var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
                    Meet the Founder
                  </span>
                </TrackedLink>
              </div>
            </div>
            <MotionDiv className="grid grid-cols-2 gap-6 max-w-lg mx-auto lg:mx-0" variants={staggerContainer(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
              <MotionDiv variants={fadeInUp}>
              <Card className="text-center" interactive>
                <div className="text-4xl font-bold text-gradient mb-2">{stats.totalProjects}</div>
                <div className="text-sm font-medium text-[color:var(--color-text-secondary)]">Total Projects</div>
              </Card>
              </MotionDiv>
              <MotionDiv variants={fadeInUp}>
              <Card className="text-center" interactive>
                <div className="text-4xl font-bold text-green-500 mb-2">{stats.completedProjects}</div>
                <div className="text-sm font-medium text-[color:var(--color-text-secondary)]">Completed</div>
              </Card>
              </MotionDiv>
              <MotionDiv variants={fadeInUp}>
              <Card className="text-center" interactive>
                <div className="text-4xl font-bold text-purple-500 mb-2">{stats.futureProjects}</div>
                <div className="text-sm font-medium text-[color:var(--color-text-secondary)]">Future</div>
              </Card>
              </MotionDiv>
              <MotionDiv variants={fadeInUp}>
              <Card className="text-center" interactive>
                <div className="text-4xl font-bold text-blue-500 mb-2">{stats.completionPercentage}%</div>
                <div className="text-sm font-medium text-[color:var(--color-text-secondary)]">Completion Rate</div>
              </Card>
              </MotionDiv>
            </MotionDiv>
          </div>
        </Container>
      </Section>

      {featuredProjects.length > 0 && (
        <Section divider>
          <Container>
            <div className="text-center mb-12">
              <Heading level={2} className="mb-4">Featured Projects</Heading>
              <p className="text-lg text-[color:var(--color-text-secondary)] max-w-2xl mx-auto">Showcasing latest completed and ongoing engineering experiments</p>
            </div>
            <MotionDiv className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" variants={staggerContainer(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              {featuredProjects.map(project => (
                <MotionDiv key={project.id} variants={fadeInUp}>
                  <TrackedLink href={`/projects/${project.slug}`} track={{ type: 'project', value: project.slug }}> 
                  <Card interactive className="p-0 overflow-hidden group">
                    <div className="h-44 relative bg-[var(--grad-primary)]">
                      <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ background: 'var(--grad-accent)' }} />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                          project.status === 'completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : project.status === 'ongoing'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                            : project.status === 'future'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}>{project.status}</span>
                        <span className="text-xs text-[color:var(--color-text-muted)]">{project.progress}%</span>
                      </div>
                      <h3 className="text-lg font-semibold mb-2 text-[color:var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">{project.title}</h3>
                      <p className="text-sm text-[color:var(--color-text-secondary)] line-clamp-3 mb-4">{project.description}</p>
                      {project.tech_stack && project.tech_stack.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {project.tech_stack.slice(0,3).map((tech,i)=>(
                            <span key={i} className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-medium bg-[var(--color-surface-alt)] text-[color:var(--color-text-secondary)]">{tech}</span>
                          ))}
                          {project.tech_stack.length > 3 && (
                            <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-medium bg-[var(--color-surface-alt)] text-[color:var(--color-text-secondary)]">+{project.tech_stack.length - 3}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </Card>
                  </TrackedLink>
                </MotionDiv>
              ))}
            </MotionDiv>
            <div className="text-center mt-12">
              <Link href="/projects" className="focus-ring">
                <span className="inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-semibold text-white shadow-md hover:shadow-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-accent)] transition-colors">View All Projects</span>
              </Link>
            </div>
          </Container>
        </Section>
      )}

      <Section>
        <Container>
          <Grid cols={1} md={3} gap={8} className="max-w-6xl mx-auto">
            <Card className="text-center" interactive>
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-[var(--color-surface-alt)]">
                <svg className="w-7 h-7 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Project Management</h3>
              <p className="text-sm text-[color:var(--color-text-secondary)]">Organize and track all projects from a single dashboard</p>
            </Card>
            <Card className="text-center" interactive>
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-[var(--color-surface-alt)]">
                <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Progress Tracking</h3>
              <p className="text-sm text-[color:var(--color-text-secondary)]">Monitor completion rates in real-time with visual dashboards</p>
            </Card>
            <Card className="text-center" interactive>
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-[var(--color-surface-alt)]">
                <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Team Collaboration</h3>
              <p className="text-sm text-[color:var(--color-text-secondary)]">Keep aligned with transparent status and context sharing</p>
            </Card>
          </Grid>
        </Container>
      </Section>
    </div>
  )
}
