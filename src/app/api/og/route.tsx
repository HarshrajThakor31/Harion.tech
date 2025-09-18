import { ImageResponse } from 'next/og'
import { harshrajThakorProfile } from '@/content/founder'
import { fetchProject } from '@/lib/apiClient'

export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('project')
  let title = 'Harion Labs'
  let subtitle = harshrajThakorProfile.headline
  if (slug) {
    try {
      const project = await fetchProject(slug)
      title = project.title
      subtitle = (project.description || '').slice(0, 120)
    } catch {
      // ignore - fallback to default
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          fontFamily: 'sans-serif',
          background: 'linear-gradient(135deg,#0B0F19,#111827)',
          color: '#F1F5F9'
        }}
      >
        <div style={{ fontSize: 28, opacity: 0.8 }}>Harion Labs</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <h1 style={{ fontSize: 72, lineHeight: 1.1, margin: 0, background: 'linear-gradient(90deg,#6366F1,#8B5CF6,#F472B6)', WebkitBackgroundClip: 'text', color: 'transparent' }}>{title}</h1>
          <p style={{ fontSize: 32, margin: 0, maxWidth: 1000, opacity: 0.85 }}>{subtitle}</p>
        </div>
        <div style={{ fontSize: 24, opacity: 0.6 }}>@ {harshrajThakorProfile.name}</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
