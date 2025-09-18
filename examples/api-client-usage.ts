/**
 * Example Usage of API Client
 * 
 * This file demonstrates how to use the API client in different scenarios.
 * You can run this file with: npx tsx examples/api-client-usage.ts
 */

import {
  fetchProjects,
  fetchProject,
  adminCreateProject,
  adminUpdateProject,
  adminDeleteProject,
  fetchWorkLogs,
  adminCreateWorkLog,
  adminUpdateWorkLog,
  adminDeleteWorkLog,
  getBackendType,
  healthCheck,
  type Project,
  type WorkLog,
  type ProjectCreateInput,
  type WorkLogCreateInput
} from '../src/lib/apiClient'

async function exampleUsage() {
  console.log('🚀 API Client Example Usage\n')

  // Check which backend is being used
  console.log(`📡 Backend: ${getBackendType()}`)

  // Health check
  console.log('🏥 Health Check...')
  const health = await healthCheck()
  console.log(`Status: ${health.status}\n`)

  try {
    // Fetch all projects
    console.log('📋 Fetching all projects...')
    const projects = await fetchProjects()
    console.log(`Found ${projects.length} projects\n`)

    // If projects exist, fetch the first one by slug
    if (projects.length > 0) {
      const firstProject = projects[0]
      console.log(`🔍 Fetching project by slug: ${firstProject.slug}`)
      
      try {
        const project = await fetchProject(firstProject.slug)
        console.log(`✅ Found project: ${project.title}`)
        console.log(`   Status: ${project.status}`)
        console.log(`   Progress: ${project.progress}%`)
        console.log(`   Tech Stack: ${project.tech_stack.join(', ')}\n`)
      } catch (error) {
        console.error(`❌ Error fetching project: ${error}\n`)
      }
    }

    // Fetch work logs
    console.log('📊 Fetching work logs...')
    const workLogs = await fetchWorkLogs()
    console.log(`Found ${workLogs.length} work logs\n`)

    // Example admin operations (commented out to prevent accidental modifications)
    /*
    console.log('👨‍💼 Admin Operations Example...')
    
    // Create a new project
    const newProject: ProjectCreateInput = {
      title: 'Example API Project',
      slug: 'example-api-project',
      description: 'A project created through the API client',
      tech_stack: ['TypeScript', 'Node.js', 'API'],
      status: 'ongoing',
      progress: 25,
      demo_url: 'https://example.com/demo',
      github_url: 'https://github.com/example/repo'
    }

    const createdProject = await adminCreateProject(newProject)
    console.log(`✅ Created project: ${createdProject.title} (ID: ${createdProject.id})`)

    // Update the project
    const updatedProject = await adminUpdateProject(createdProject.id, {
      progress: 50,
      status: 'ongoing'
    })
    console.log(`✅ Updated project progress to ${updatedProject.progress}%`)

    // Create a work log
    const newWorkLog: WorkLogCreateInput = {
      project_id: createdProject.id,
      date: new Date().toISOString().split('T')[0],
      hours: 4.5,
      note: 'Implemented API client and documentation'
    }

    const createdWorkLog = await adminCreateWorkLog(newWorkLog)
    console.log(`✅ Created work log: ${createdWorkLog.hours} hours on ${createdWorkLog.date}`)

    // Clean up (delete the created items)
    await adminDeleteWorkLog(createdWorkLog.id)
    console.log(`🗑️ Deleted work log`)

    await adminDeleteProject(createdProject.id)
    console.log(`🗑️ Deleted project`)
    */

  } catch (error) {
    console.error('❌ Error in example usage:', error)
  }
}

// Error handling example
async function errorHandlingExample() {
  console.log('\n🛠️ Error Handling Example\n')

  try {
    // Try to fetch a non-existent project
    await fetchProject('non-existent-project-slug')
  } catch (error) {
    console.log(`✅ Correctly caught error: ${error}`)
  }

  try {
    // Try admin operation without proper authentication (will fail in production)
    await adminCreateProject({
      title: 'Test Project',
      slug: 'test-project',
      description: 'This will likely fail without proper auth',
      tech_stack: ['Test'],
      status: 'future',
      progress: 0
    })
  } catch (error) {
    console.log(`✅ Correctly caught auth error: ${error}`)
  }
}

// Performance testing example
async function performanceExample() {
  console.log('\n⚡ Performance Example\n')

  const startTime = Date.now()

  try {
    // Fetch multiple resources in parallel
    const [projects, workLogs, healthStatus] = await Promise.all([
      fetchProjects(),
      fetchWorkLogs(),
      healthCheck()
    ])

    const endTime = Date.now()
    const duration = endTime - startTime

    console.log(`✅ Parallel fetch completed in ${duration}ms`)
    console.log(`   Projects: ${projects.length}`)
    console.log(`   Work Logs: ${workLogs.length}`)
    console.log(`   Health: ${healthStatus.status}`)

  } catch (error) {
    console.error('❌ Performance test failed:', error)
  }
}

// Main execution
async function main() {
  await exampleUsage()
  await errorHandlingExample()
  await performanceExample()

  console.log('\n🎉 Example usage completed!')
}

// Run the examples
if (require.main === module) {
  main().catch(console.error)
}

export {
  exampleUsage,
  errorHandlingExample,
  performanceExample
}