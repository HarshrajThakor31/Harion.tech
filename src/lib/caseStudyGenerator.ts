/**
 * Case Study Generator
 * 
 * Converts raw notes into structured case studies using AI or fallback formatting.
 */

// Type definitions
export interface CaseStudyOptions {
  maxWords?: number
  style?: 'technical' | 'business' | 'academic'
  includeMetrics?: boolean
}

export interface CaseStudyResult {
  content: string
  wordCount: number
  generatedBy: 'ai' | 'fallback'
  timestamp: string
}

/**
 * Main function to generate a case study from raw notes
 */
export async function generateCaseStudy(
  rawNotes: string,
  options: CaseStudyOptions = {}
): Promise<string> {
  const result = await generateCaseStudyDetailed(rawNotes, options)
  return result.content
}

/**
 * Detailed case study generation with metadata
 */
export async function generateCaseStudyDetailed(
  rawNotes: string,
  options: CaseStudyOptions = {}
): Promise<CaseStudyResult> {
  const {
    maxWords = 300,
    style = 'technical',
    includeMetrics = true
  } = options

  // Check if AI service is available
  const aiApiKey = process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY || process.env.AI_API_KEY
  const aiEndpoint = process.env.AI_ENDPOINT || process.env.OPENAI_ENDPOINT
  
  if (aiApiKey && aiEndpoint) {
    try {
      const aiResult = await generateWithAI(rawNotes, { maxWords, style, includeMetrics })
      return {
        content: aiResult,
        wordCount: countWords(aiResult),
        generatedBy: 'ai',
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      console.warn('AI generation failed, falling back to simple formatting:', error)
    }
  }

  // Fallback to simple formatting
  const fallbackResult = generateWithFallback(rawNotes, { maxWords, style, includeMetrics })
  return {
    content: fallbackResult,
    wordCount: countWords(fallbackResult),
    generatedBy: 'fallback',
    timestamp: new Date().toISOString()
  }
}

/**
 * AI-powered case study generation
 */
async function generateWithAI(
  rawNotes: string,
  options: CaseStudyOptions
): Promise<string> {
  const { maxWords, style, includeMetrics } = options
  
  const prompt = buildAIPrompt(rawNotes, maxWords!, style!, includeMetrics!)
  
  // Try different AI services based on available keys
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_ENDPOINT) {
    return await callOpenAI(prompt)
  } else if (process.env.ANTHROPIC_API_KEY) {
    return await callAnthropic(prompt)
  } else if (process.env.AI_API_KEY && process.env.AI_ENDPOINT) {
    return await callGenericAI(prompt)
  }
  
  throw new Error('No AI service configured')
}

/**
 * Build AI prompt for case study generation
 */
function buildAIPrompt(
  rawNotes: string,
  maxWords: number,
  style: string,
  includeMetrics: boolean
): string {
  const metricsInstruction = includeMetrics 
    ? "Include specific metrics, numbers, or measurable outcomes where possible."
    : "Focus on qualitative outcomes and benefits."

  return `
Convert these raw project notes into a professional ${style} case study of ${maxWords-50}-${maxWords} words.

Structure the case study with:
1. Brief project overview
2. Key challenges or problems addressed
3. Solution approach and implementation
4. Results and outcomes
${includeMetrics ? '5. Specific metrics or improvements' : ''}

Style: ${style}
${metricsInstruction}

Raw Notes:
${rawNotes}

Generate a cohesive, professional case study that flows naturally and highlights the project's value and impact.
  `.trim()
}

/**
 * OpenAI API call
 */
async function callOpenAI(prompt: string): Promise<string> {
  const response = await fetch(process.env.OPENAI_ENDPOINT || 'https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional technical writer specializing in creating compelling case studies.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    })
  })

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content || ''
}

/**
 * Anthropic API call
 */
async function callAnthropic(prompt: string): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-3-sonnet-20240229',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })
  })

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.content[0]?.text || ''
}

/**
 * Generic AI API call (for custom endpoints)
 */
async function callGenericAI(prompt: string): Promise<string> {
  const response = await fetch(process.env.AI_ENDPOINT!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.AI_API_KEY}`
    },
    body: JSON.stringify({
      prompt,
      max_length: 500,
      temperature: 0.7
    })
  })

  if (!response.ok) {
    throw new Error(`AI API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.text || data.content || data.response || ''
}

/**
 * Fallback formatting function
 */
function generateWithFallback(
  rawNotes: string,
  options: CaseStudyOptions
): string {
  const { maxWords, style, includeMetrics } = options
  
  // Clean and parse the raw notes
  const cleanNotes = rawNotes.trim()
  if (!cleanNotes) {
    return "This project demonstrates innovative problem-solving and technical excellence. Through careful planning and execution, the team delivered a solution that meets all requirements and exceeds expectations."
  }

  // Split into sections and process
  const sections = parseRawNotes(cleanNotes)
  
  // Generate structured content
  let caseStudy = ''
  
  // Project Overview
  if (sections.overview || sections.description) {
    caseStudy += formatParagraph(sections.overview || sections.description || sections.title || 'Project Overview')
    caseStudy += ' '
  }
  
  // Challenges/Problems
  if (sections.challenges || sections.problems) {
    caseStudy += `The primary challenges included ${formatList(sections.challenges || sections.problems)}. `
  } else {
    caseStudy += 'The project addressed key technical and business challenges through innovative solutions. '
  }
  
  // Solution
  if (sections.solution || sections.implementation || sections.approach) {
    caseStudy += `The solution involved ${formatList(sections.solution || sections.implementation || sections.approach)}. `
  } else if (sections.technologies || sections.techStack) {
    caseStudy += `The implementation leveraged ${formatList(sections.technologies || sections.techStack)} to deliver a robust solution. `
  } else {
    caseStudy += 'A comprehensive technical approach was implemented to address all requirements effectively. '
  }
  
  // Results
  if (sections.results || sections.outcomes || sections.benefits) {
    caseStudy += `The results achieved include ${formatList(sections.results || sections.outcomes || sections.benefits)}. `
  } else {
    caseStudy += 'The project delivered significant improvements in efficiency, user experience, and system performance. '
  }
  
  // Metrics (if requested and available)
  if (includeMetrics && sections.metrics) {
    caseStudy += `Key metrics show ${formatList(sections.metrics)}. `
  }
  
  // Conclusion
  if (style === 'business') {
    caseStudy += 'This project demonstrates the value of strategic technology investments and delivers measurable business impact.'
  } else if (style === 'academic') {
    caseStudy += 'This case study illustrates best practices in software development and provides valuable insights for similar implementations.'
  } else {
    caseStudy += 'The technical excellence and innovative approach make this project a model for future development initiatives.'
  }
  
  // Trim to target word count
  return trimToWordCount(caseStudy, maxWords!)
}

/**
 * Parse raw notes into structured sections
 */
function parseRawNotes(rawNotes: string): Record<string, string> {
  const sections: Record<string, string> = {}
  
  // Common section patterns
  const patterns = {
    overview: /(?:overview|description|summary|about):\s*([^•\n-]*(?:\n(?!\s*[•-])[^•\n-]*)*)/i,
    challenges: /(?:challenges?|problems?|issues?):\s*([^•\n-]*(?:\n(?!\s*[•-])[^•\n-]*)*)/i,
    solution: /(?:solution|approach|implementation):\s*([^•\n-]*(?:\n(?!\s*[•-])[^•\n-]*)*)/i,
    results: /(?:results?|outcomes?|benefits?):\s*([^•\n-]*(?:\n(?!\s*[•-])[^•\n-]*)*)/i,
    technologies: /(?:tech(?:nologies?)?|stack|tools?):\s*([^•\n-]*(?:\n(?!\s*[•-])[^•\n-]*)*)/i,
    metrics: /(?:metrics?|numbers?|stats?):\s*([^•\n-]*(?:\n(?!\s*[•-])[^•\n-]*)*)/i
  }
  
  // Extract sections
  for (const [key, pattern] of Object.entries(patterns)) {
    const match = rawNotes.match(pattern)
    if (match) {
      sections[key] = match[1].trim()
    }
  }
  
  // If no structured sections found, treat as general content
  if (Object.keys(sections).length === 0) {
    sections.overview = rawNotes
  }
  
  return sections
}

/**
 * Format bullet points or lines into flowing text
 */
function formatList(content: string): string {
  if (!content) return ''
  
  // Convert bullet points to comma-separated list
  const items = content
    .split(/[•\-\*]\s*|\n\s*[•\-\*]\s*|\n\s*\d+\.\s*/)
    .map(item => item.trim())
    .filter(item => item.length > 0)
    .map(item => item.replace(/[.,;:]+$/, ''))
  
  if (items.length === 0) return content
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  
  const lastItem = items.pop()
  return `${items.join(', ')}, and ${lastItem}`
}

/**
 * Format content into paragraph form
 */
function formatParagraph(content: string): string {
  if (!content) return ''
  
  return content
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/([.!?])\s*([A-Z])/g, '$1 $2')
}

/**
 * Trim content to target word count
 */
function trimToWordCount(content: string, maxWords: number): string {
  const words = content.split(/\s+/)
  if (words.length <= maxWords) return content
  
  // Trim to maxWords and ensure we end at a sentence
  let trimmed = words.slice(0, maxWords).join(' ')
  const lastSentenceEnd = Math.max(
    trimmed.lastIndexOf('.'),
    trimmed.lastIndexOf('!'),
    trimmed.lastIndexOf('?')
  )
  
  if (lastSentenceEnd > trimmed.length * 0.8) {
    trimmed = trimmed.substring(0, lastSentenceEnd + 1)
  }
  
  return trimmed
}

/**
 * Count words in text
 */
function countWords(text: string): number {
  return text.trim().split(/\s+/).length
}

/**
 * Validate and sanitize input
 */
export function validateRawNotes(rawNotes: string): { isValid: boolean; message?: string } {
  if (!rawNotes || typeof rawNotes !== 'string') {
    return { isValid: false, message: 'Raw notes must be a non-empty string' }
  }
  
  if (rawNotes.trim().length < 10) {
    return { isValid: false, message: 'Raw notes must be at least 10 characters long' }
  }
  
  if (rawNotes.length > 10000) {
    return { isValid: false, message: 'Raw notes must be less than 10,000 characters' }
  }
  
  return { isValid: true }
}

/**
 * Get available AI services
 */
export function getAvailableAIServices(): string[] {
  const services = []
  
  if (process.env.OPENAI_API_KEY) services.push('OpenAI')
  if (process.env.ANTHROPIC_API_KEY) services.push('Anthropic')
  if (process.env.AI_API_KEY && process.env.AI_ENDPOINT) services.push('Custom AI')
  
  return services
}