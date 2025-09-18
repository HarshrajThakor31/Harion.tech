import { NextRequest, NextResponse } from 'next/server'

// Mock project data - replace with real database
const mockProjects = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    slug: 'e-commerce-platform',
    description: 'A modern, scalable e-commerce platform built with Next.js and Stripe integration, featuring real-time inventory management and advanced analytics.',
    tech_stack: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
    status: 'completed' as const,
    progress: 100,
    demo_url: 'https://demo-ecommerce.example.com',
    github_url: 'https://github.com/example/ecommerce-platform',
    hero_image: '/images/ecommerce-hero.jpg',
    problem: 'Small businesses struggle to create professional online stores without technical expertise. Existing solutions are either too expensive or lack essential features like inventory management and analytics.',
    solution: 'We developed a comprehensive e-commerce platform that combines ease of use with powerful features. The platform includes automated inventory tracking, integrated payment processing, and detailed analytics dashboard.',
    timeline: [
      {
        date: 'Jan 2024',
        milestone: 'Project Kickoff',
        description: 'Requirements gathering and initial architecture design'
      },
      {
        date: 'Feb 2024',
        milestone: 'Core Development',
        description: 'Built authentication, product catalog, and shopping cart functionality'
      },
      {
        date: 'Mar 2024',
        milestone: 'Payment Integration',
        description: 'Integrated Stripe payment processing and order management'
      },
      {
        date: 'Apr 2024',
        milestone: 'Testing & Launch',
        description: 'Comprehensive testing, performance optimization, and production deployment'
      }
    ],
    gallery: [
      '/images/ecommerce-dashboard.jpg',
      '/images/ecommerce-products.jpg',
      '/images/ecommerce-checkout.jpg',
      '/images/ecommerce-analytics.jpg'
    ],
    features: [
      'Real-time inventory management',
      'Integrated payment processing with Stripe',
      'Advanced analytics and reporting',
      'Mobile-responsive design',
      'SEO optimization',
      'Multi-currency support'
    ],
    challenges: [
      'Implementing real-time inventory updates across multiple sales channels',
      'Optimizing database queries for large product catalogs',
      'Ensuring PCI compliance for payment processing'
    ],
    outcomes: [
      'Increased client sales by 40% within first quarter',
      'Reduced cart abandonment rate by 25%',
      'Improved page load times by 60%'
    ],
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-04-20T15:30:00Z'
  },
  {
    id: '2',
    title: 'Task Management App',
    slug: 'task-management-app',
    description: 'A collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.',
    tech_stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Material-UI'],
    status: 'ongoing' as const,
    progress: 75,
    demo_url: 'https://demo-taskapp.example.com',
    github_url: 'https://github.com/example/task-management',
    hero_image: '/images/taskapp-hero.jpg',
    problem: 'Teams struggle to coordinate tasks and track project progress effectively. Many existing tools are either too complex or lack essential collaboration features.',
    solution: 'We created an intuitive task management platform that emphasizes team collaboration with real-time updates, customizable workflows, and comprehensive project tracking.',
    timeline: [
      {
        date: 'Mar 2024',
        milestone: 'Planning Phase',
        description: 'User research and feature specification'
      },
      {
        date: 'Apr 2024',
        milestone: 'MVP Development',
        description: 'Core task management and user authentication'
      },
      {
        date: 'May 2024',
        milestone: 'Collaboration Features',
        description: 'Real-time updates and team workspace functionality'
      }
    ],
    gallery: [
      '/images/taskapp-dashboard.jpg',
      '/images/taskapp-kanban.jpg',
      '/images/taskapp-calendar.jpg'
    ],
    features: [
      'Real-time collaborative editing',
      'Kanban and list view options',
      'Advanced filtering and search',
      'Time tracking and reporting',
      'File attachments and comments',
      'Calendar integration'
    ],
    challenges: [
      'Implementing conflict resolution for real-time collaboration',
      'Optimizing performance with large datasets',
      'Creating intuitive user interface for complex workflows'
    ],
    outcomes: [
      'Improved team productivity by 30%',
      'Reduced project completion time by 20%',
      'Achieved 95% user satisfaction rating'
    ],
    created_at: '2024-03-01T09:00:00Z',
    updated_at: '2024-05-15T14:20:00Z'
  },
  {
    id: '3',
    title: 'Learning Management System',
    slug: 'learning-management-system',
    description: 'A comprehensive LMS platform for educational institutions with course management, student progress tracking, and interactive learning tools.',
    tech_stack: ['Vue.js', 'Laravel', 'MySQL', 'AWS', 'Docker'],
    status: 'future' as const,
    progress: 15,
    hero_image: '/images/lms-hero.jpg',
    problem: 'Educational institutions need modern digital learning platforms that can handle diverse content types and provide meaningful progress tracking for both students and instructors.',
    solution: 'A comprehensive LMS that supports multimedia content, interactive assessments, and detailed analytics to enhance the learning experience for all stakeholders.',
    timeline: [
      {
        date: 'Jun 2024',
        milestone: 'Research & Planning',
        description: 'Market analysis and requirements gathering from educational partners'
      },
      {
        date: 'Jul 2024',
        milestone: 'Architecture Design',
        description: 'System architecture and technology stack finalization'
      }
    ],
    features: [
      'Course creation and management tools',
      'Interactive video lessons',
      'Quiz and assignment systems',
      'Grade book and progress tracking',
      'Discussion forums',
      'Mobile learning app'
    ],
    challenges: [
      'Handling large video files and streaming',
      'Creating engaging interactive content',
      'Ensuring accessibility compliance'
    ],
    created_at: '2024-06-01T08:00:00Z',
    updated_at: '2024-06-15T11:45:00Z'
  }
]

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100))
    
    return NextResponse.json(mockProjects)
  } catch (error) {
    console.error('Error fetching projects:', error)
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
    if (!data.title || !data.slug || !data.description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    // Check if slug already exists
    const existingProject = mockProjects.find(p => p.slug === data.slug)
    if (existingProject) {
      return NextResponse.json(
        { error: 'Project with this slug already exists' },
        { status: 409 }
      )
    }
    
    const newProject = {
      id: Date.now().toString(),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    // In a real app, save to database
    mockProjects.unshift(newProject)
    
    return NextResponse.json({ project: newProject }, { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}