import { NextRequest, NextResponse } from 'next/server'

// Mock work logs data
const mockWorkLogs = [
  {
    id: '1',
    project_id: '1',
    project_title: 'E-Commerce Platform',
    date: '2024-09-16',
    hours: 6.5,
    note: 'Implemented shopping cart functionality and payment integration',
    created_at: '2024-09-16T10:00:00Z'
  },
  {
    id: '2',
    project_id: '1',
    project_title: 'E-Commerce Platform',
    date: '2024-09-15',
    hours: 4.0,
    note: 'Fixed product catalog bugs and optimized database queries',
    created_at: '2024-09-15T14:30:00Z'
  },
  {
    id: '3',
    project_id: '2',
    project_title: 'Task Management App',
    date: '2024-09-14',
    hours: 8.0,
    note: 'Developed real-time collaboration features and websocket integration',
    created_at: '2024-09-14T09:15:00Z'
  },
  {
    id: '4',
    project_id: '2',
    project_title: 'Task Management App',
    date: '2024-09-13',
    hours: 5.5,
    note: 'Built kanban board component and drag-and-drop functionality',
    created_at: '2024-09-13T16:20:00Z'
  },
  {
    id: '5',
    project_id: '1',
    project_title: 'E-Commerce Platform',
    date: '2024-09-12',
    hours: 7.0,
    note: 'Created admin dashboard and inventory management system',
    created_at: '2024-09-12T11:45:00Z'
  },
  {
    id: '6',
    project_id: '2',
    project_title: 'Task Management App',
    date: '2024-09-11',
    hours: 3.5,
    note: 'Implemented user authentication and authorization',
    created_at: '2024-09-11T13:10:00Z'
  },
  {
    id: '7',
    project_id: '1',
    project_title: 'E-Commerce Platform',
    date: '2024-09-10',
    hours: 6.0,
    note: 'Designed responsive product listing page with filters',
    created_at: '2024-09-10T08:30:00Z'
  },
  {
    id: '8',
    project_id: '2',
    project_title: 'Task Management App',
    date: '2024-09-09',
    hours: 4.5,
    note: 'Setup project structure and initial routing',
    created_at: '2024-09-09T15:45:00Z'
  },
  {
    id: '9',
    project_id: '1',
    project_title: 'E-Commerce Platform',
    date: '2024-09-06',
    hours: 5.0,
    note: 'Integrated Stripe payment processing and order management',
    created_at: '2024-09-06T12:00:00Z'
  },
  {
    id: '10',
    project_id: '2',
    project_title: 'Task Management App',
    date: '2024-09-05',
    hours: 7.5,
    note: 'Built comprehensive project dashboard with analytics',
    created_at: '2024-09-05T10:20:00Z'
  },
  {
    id: '11',
    project_id: '1',
    project_title: 'E-Commerce Platform',
    date: '2024-09-04',
    hours: 4.0,
    note: 'Performance optimization and code refactoring',
    created_at: '2024-09-04T14:15:00Z'
  },
  {
    id: '12',
    project_id: '2',
    project_title: 'Task Management App',
    date: '2024-09-03',
    hours: 6.5,
    note: 'Implemented team collaboration features and notifications',
    created_at: '2024-09-03T09:30:00Z'
  }
]

export async function GET() {
  try {
    // Sort by date descending
    const sortedLogs = [...mockWorkLogs].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    
    return NextResponse.json(sortedLogs)
  } catch (error) {
    console.error('Error fetching work logs:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Validate required fields
    if (!data.project_id || !data.date || !data.hours || !data.note) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
    )
    }
    
    // Validate hours
    if (data.hours < 0.25 || data.hours > 24) {
      return NextResponse.json(
        { error: 'Hours must be between 0.25 and 24' },
        { status: 400 }
      )
    }
    
    // Create new work log
    const newLog = {
      id: Date.now().toString(),
      project_id: data.project_id,
      project_title: data.project_title || 'Unknown Project',
      date: data.date,
      hours: parseFloat(data.hours),
      note: data.note,
      created_at: new Date().toISOString()
    }
    
    // Add to mock data
    mockWorkLogs.unshift(newLog)
    
    return NextResponse.json(newLog, { status: 201 })
  } catch (error) {
    console.error('Error creating work log:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}