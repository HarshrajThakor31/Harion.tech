import Image from 'next/image'
import Link from 'next/link'
import { fetchProjects } from '@/lib/apiClient'
import { harshrajThakorProfile } from '@/content/founder'
import { InfoSection, PillList } from '@/components/layout/InfoSection'

export const revalidate = 60

export default async function AboutPage() {
  const projects = await fetchProjects()
  const projectCount = projects.length
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const profile = harshrajThakorProfile

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 sm:py-24">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 items-start">
            {/* Left Column - Photo and Basic Info */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="text-center lg:text-left">
                {/* Profile Photo */}
                <div className="relative inline-block mb-8">
                  <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto lg:mx-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-pulse" />
                    <div className="absolute inset-1 bg-white dark:bg-gray-900 rounded-full">
                      <Image src="/founder-photo.jpg" alt="Founder of Harion Labs" width={208} height={208} className="w-full h-full object-cover rounded-full" priority />
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 rounded-full p-2.5 shadow-lg border-2 border-indigo-100 dark:border-indigo-900">
                    <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                </div>
                {/* Name and Title */}
                <div className="mb-8">
                  <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">{profile.name}</h1>
                  <div className="inline-flex items-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2.5 rounded-full text-base font-semibold mb-3">
                    <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                    {profile.headline}
                  </div>
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{profile.location}</p>
                </div>
                {/* Stats */}
                <div className="grid grid-cols-2 gap-5 mb-10">
                  <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-5 border border-white/20 dark:border-gray-700/20">
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">{projectCount}</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Total Projects</div>
                  </div>
                  <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-5 border border-white/20 dark:border-gray-700/20">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">{completedProjects}</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Completed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Sectioned Info */}
<<<<<<< HEAD
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              <InfoSection
                title="The Vision"
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
              >
                {profile.summary.map((para,i)=>(<p key={i}>{para}</p>))}
              </InfoSection>

              <InfoSection
                title="Top Skills"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                compact
              >
                <PillList items={profile.topSkills} />
              </InfoSection>

              <InfoSection
                title="Experience"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              >
                <ul className="space-y-4">
                  {profile.experience.map(exp => (
                    <li key={`${exp.company}-${exp.startDate}`} className="p-4 rounded-xl bg-white/60 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600/30">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
                        <span className="font-medium text-indigo-600 dark:text-indigo-300">{exp.title}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{exp.startDate} – {exp.endDate} • {exp.duration}</span>
                      </div>
                      <div className="text-sm text-gray-700 dark:text-gray-300 mb-1">{exp.company}</div>
                      {exp.description && <p className="text-sm text-gray-600 dark:text-gray-400 leading-snug">{exp.description}</p>}
                    </li>
                  ))}
                </ul>
              </InfoSection>

              <InfoSection
                title="Education"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" /></svg>}
              >
                <ul className="space-y-4">
                  {profile.education.map(edu => (
                    <li key={`${edu.institution}-${edu.startDate}`} className="p-4 rounded-xl bg-white/60 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600/30">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
                        <span className="font-medium text-purple-600 dark:text-purple-300">{edu.institution}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{edu.startDate} – {edu.endDate}</span>
                      </div>
                      <div className="text-sm text-gray-700 dark:text-gray-300">{edu.degree}{edu.fieldOfStudy ? ` • ${edu.fieldOfStudy}` : ''}</div>
                    </li>
                  ))}
                </ul>
              </InfoSection>

              {profile.certifications.length > 0 && (
                <InfoSection
                  title="Certifications"
                  icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4a2 2 0 002 2h2m6 12h3m0 0h3m-3 0v-3m0 3v3M4 13h4m0 0h4m-4 0v-4m0 4v4" /></svg>}
                  compact
                >
                  <ul className="flex flex-wrap gap-2">
                    {profile.certifications.map(cert => (
                      <li key={cert.name} className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white">{cert.name}</li>
                    ))}
                  </ul>
                </InfoSection>
              )}

              <InfoSection
                title="Languages"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m3 14l3 3 3-3m-6 0V9" /></svg>}
                compact
              >
                <ul className="flex flex-wrap gap-2 text-xs">
                  {Object.entries(profile.languages).map(([lang, level]) => (
                    <li key={lang} className="px-2 py-1 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">{lang}: {level}</li>
                  ))}
                </ul>
              </InfoSection>

              <InfoSection
                title="Contact"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 01-8 0m8 0a4 4 0 10-8 0m8 0h3m-11 0H5m11 0v4m0-4V8" /></svg>}
                compact
              >
                <ul className="text-sm space-y-1">
                  <li><span className="font-medium">Email:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a></li>
                  <li><span className="font-medium">LinkedIn:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={profile.contact.linkedin} target="_blank" rel="noreferrer">Profile</a></li>
                  <li><span className="font-medium">Portfolio:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={profile.contact.portfolio} target="_blank" rel="noreferrer">Site</a></li>
                  {profile.contact.github && (
                    <li><span className="font-medium">GitHub:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={profile.contact.github} target="_blank" rel="noreferrer">{profile.contact.github.replace('https://github.com/', '')}</a></li>
                  )}
                </ul>
              </InfoSection>

              {/* Projects CTA Section */}
              <div className="mt-14">
                <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-40 h-40 border-2 border-white rounded-full -translate-x-20 -translate-y-20" />
                    <div className="absolute bottom-0 right-0 w-60 h-60 border-2 border-white rounded-full translate-x-30 translate-y-30" />
                    <div className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-white rounded-full -translate-x-16 -translate-y-16" />
                  </div>
                  <div className="relative z-10 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">See My Work in Action</h2>
                    <p className="text-lg md:text-xl text-white/90 mb-6 max-w-2xl mx-auto">Explore the projects, experiments, and systems I've built. Each one tells a story of iteration and innovation.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link href="/projects" className="focus-ring">
                        <span className="bg-white text-indigo-600 hover:bg-gray-50 font-semibold px-7 py-3 rounded-xl text-sm md:text-base transition-all shadow-lg hover:shadow-xl inline-flex items-center justify-center">View All Projects</span>
                      </Link>
                      <Link href="/contact" className="focus-ring">
                        <span className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-600 font-semibold px-7 py-3 rounded-xl text-sm md:text-base transition-all inline-flex items-center justify-center">Get In Touch</span>
                      </Link>
=======
            <div className="lg:col-span-2 order-1 lg:order-2">
              <div className="grid gap-8 md:gap-10 grid-cols-1 md:grid-cols-2 auto-rows-max">
                {/* Vision (full width) */}
                <div className="md:col-span-2">
                  <InfoSection
                    title="The Vision"
                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
                  >
                    {profile.summary.map((para,i)=>(<p key={i}>{para}</p>))}
                  </InfoSection>
                </div>

                {/* Right Column - Sectioned Info (grid layout from master) */}
                <div className="lg:col-span-2 order-1 lg:order-2">
                  <div className="grid gap-8 md:gap-10 grid-cols-1 md:grid-cols-2 auto-rows-max">
                    {/* Vision (full width) */}
                    <div className="md:col-span-2">
                      <InfoSection
                        title="The Vision"
                        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
                      >
                        {profile.summary.map((para,i)=>(<p key={i}>{para}</p>))}
                      </InfoSection>
                    </div>

                    {/* Skills */}
                    <InfoSection
                      title="Top Skills"
                      icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                      compact
                    >
                      <PillList items={profile.topSkills} />
                    </InfoSection>

                    {/* Languages */}
                    <InfoSection
                      title="Languages"
                      icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m3 14l3 3 3-3m-6 0V9" /></svg>}
                      compact
                    >
                      <ul className="flex flex-wrap gap-2 text-xs">
                        {Object.entries(profile.languages).map(([lang, level]) => (
                          <li key={lang} className="px-2 py-1 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">{lang}: {level}</li>
                        ))}
                      </ul>
                    </InfoSection>

                    {/* Experience (full width) */}
                    <div className="md:col-span-2">
                      <InfoSection
                        title="Experience"
                        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                      >
                        <ul className="grid gap-4 md:grid-cols-2">
                          {profile.experience.map(exp => (
                            <li key={`${exp.company}-${exp.startDate}`} className="p-4 rounded-xl bg-white/60 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600/30 flex flex-col">
                              <div className="flex flex-col mb-2">
                                <span className="font-medium text-indigo-600 dark:text-indigo-300">{exp.title}</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">{exp.startDate} – {exp.endDate} • {exp.duration}</span>
                              </div>
                              <div className="text-sm text-gray-700 dark:text-gray-300 mb-1">{exp.company}</div>
                              {exp.description && <p className="text-sm text-gray-600 dark:text-gray-400 leading-snug">{exp.description}</p>}
                            </li>
                          ))}
                        </ul>
                      </InfoSection>
                    </div>

                    {/* Education (full width) */}
                    <div className="md:col-span-2">
                      <InfoSection
                        title="Education"
                        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" /></svg>}
                      >
                        <ul className="grid gap-4 md:grid-cols-2">
                          {profile.education.map(edu => (
                            <li key={`${edu.institution}-${edu.startDate}`} className="p-4 rounded-xl bg-white/60 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600/30 flex flex-col">
                              <div className="flex flex-col mb-1">
                                <span className="font-medium text-purple-600 dark:text-purple-300">{edu.institution}</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">{edu.startDate} – {edu.endDate}</span>
                              </div>
                              <div className="text-sm text-gray-700 dark:text-gray-300">{edu.degree}{edu.fieldOfStudy ? ` • ${edu.fieldOfStudy}` : ''}</div>
                            </li>
                          ))}
                        </ul>
                      </InfoSection>
                    </div>

                    {/* Certifications */}
                    {profile.certifications.length > 0 && (
                      <InfoSection
                        title="Certifications"
                        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4a2 2 0 002 2h2m6 12h3m0 0h3m-3 0v-3m0 3v3M4 13h4m0 0h4m-4 0v-4m0 4v4" /></svg>}
                        compact
                      >
                        <ul className="flex flex-wrap gap-2">
                          {profile.certifications.map(cert => (
                            <li key={cert.name} className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white">{cert.name}</li>
                          ))}
                        </ul>
                      </InfoSection>
                    )}

                    {/* Contact */}
                    <InfoSection
                      title="Contact"
                      icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 01-8 0m8 0a4 4 0 10-8 0m8 0h3m-11 0H5m11 0v4m0-4V8" /></svg>}
                      compact
                    >
                      <ul className="text-sm space-y-1">
                        <li><span className="font-medium">Email:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a></li>
                        <li><span className="font-medium">LinkedIn:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={profile.contact.linkedin} target="_blank" rel="noreferrer">Profile</a></li>
                        <li><span className="font-medium">Portfolio:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={profile.contact.portfolio} target="_blank" rel="noreferrer">Site</a></li>
                        {profile.contact.github && (
                          <li><span className="font-medium">GitHub:</span> <a className="text-indigo-600 dark:text-indigo-400 hover:underline" href={profile.contact.github} target="_blank" rel="noreferrer">{profile.contact.github.replace('https://github.com/', '')}</a></li>
                        )}
                      </ul>
                    </InfoSection>

                    {/* CTA (full width) */}
                    <div className="md:col-span-2">
                      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute top-0 left-0 w-40 h-40 border-2 border-white rounded-full -translate-x-20 -translate-y-20" />
                          <div className="absolute bottom-0 right-0 w-60 h-60 border-2 border-white rounded-full translate-x-30 translate-y-30" />
                          <div className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-white rounded-full -translate-x-16 -translate-y-16" />
                        </div>
                        <div className="relative z-10 text-center">
                          <h2 className="text-2xl md:text-3xl font-bold mb-4">See My Work in Action</h2>
                          <p className="text-lg md:text-xl text-white/90 mb-6 max-w-2xl mx-auto">Explore the projects, experiments, and systems I've built. Each one tells a story of iteration and innovation.</p>
                          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/projects" className="focus-ring">
                              <span className="bg-white text-indigo-600 hover:bg-gray-50 font-semibold px-7 py-3 rounded-xl text-sm md:text-base transition-all shadow-lg hover:shadow-xl inline-flex items-center justify-center">View All Projects</span>
                            </Link>
                            <Link href="/contact" className="focus-ring">
                              <span className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-600 font-semibold px-7 py-3 rounded-xl text-sm md:text-base transition-all inline-flex items-center justify-center">Get In Touch</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}