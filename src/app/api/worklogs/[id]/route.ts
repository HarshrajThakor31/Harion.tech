import { NextRequest, NextResponse } from 'next/server'

// Import the mock data (in a real app, this would be from a database)
// For now, we'll use a simple approach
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Find work log by id
    const logIndex = mockWorkLogs.findIndex(log => log.id === id)
    
    if (logIndex === -1) {
      return NextResponse.json(
        { error: 'Work log not found' },
        { status: 404 }
      )
    }
    
    // Remove the work log
    const deletedLog = mockWorkLogs.splice(logIndex, 1)[0]
    
    return NextResponse.json({ 
      message: 'Work log deleted successfully',
      log: deletedLog 
    })
  } catch (error) {
    console.error('Error deleting work log:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}