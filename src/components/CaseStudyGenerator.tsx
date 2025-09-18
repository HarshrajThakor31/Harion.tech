'use client'

import { useState } from 'react'
import { 
  generateCaseStudyDetailed,
  validateRawNotes,
  getAvailableAIServices,
  type CaseStudyOptions,
  type CaseStudyResult
} from '@/lib/caseStudyGenerator'

interface CaseStudyGeneratorProps {
  onGenerated?: (caseStudy: string) => void
  initialNotes?: string
  className?: string
}

export default function CaseStudyGenerator({ 
  onGenerated, 
  initialNotes = '',
  className = ''
}: CaseStudyGeneratorProps) {
  const [rawNotes, setRawNotes] = useState(initialNotes)
  const [generatedCaseStudy, setGeneratedCaseStudy] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<CaseStudyResult | null>(null)
  
  // Options state
  const [options, setOptions] = useState<CaseStudyOptions>({
    maxWords: 300,
    style: 'technical',
    includeMetrics: true
  })

  const availableServices = getAvailableAIServices()

  const handleGenerate = async () => {
    setError('')
    setIsGenerating(true)

    try {
      // Validate input
      const validation = validateRawNotes(rawNotes)
      if (!validation.isValid) {
        setError(validation.message || 'Invalid input')
        return
      }

      // Generate case study with detailed result
      const detailedResult = await generateCaseStudyDetailed(rawNotes, options)
      
      setGeneratedCaseStudy(detailedResult.content)
      setResult(detailedResult)
      
      // Call callback if provided
      onGenerated?.(detailedResult.content)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate case study')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleClear = () => {
    setRawNotes('')
    setGeneratedCaseStudy('')
    setResult(null)
    setError('')
  }

  const handleCopy = async () => {
    if (generatedCaseStudy) {
      await navigator.clipboard.writeText(generatedCaseStudy)
      // Could add a toast notification here
    }
  }

  const exampleNotes = `Overview: Built a modern project management dashboard
Challenges:
• Legacy system was slow
• No real-time updates
• Poor mobile experience

Solution:
• Next.js with TypeScript
• Supabase for database
• Tailwind CSS for design

Results:
• 70% faster load times
• 95% user satisfaction
• 40% reduction in support tickets`

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Case Study Generator
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Convert raw project notes into professional case studies (250-350 words)
        </p>
        
        {/* AI Service Status */}
        <div className="mt-3 flex items-center space-x-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            availableServices.length > 0 
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
          }`}>
            {availableServices.length > 0 
              ? `AI: ${availableServices.join(', ')}`
              : 'Fallback Mode'
            }
          </span>
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Style
          </label>
          <select
            value={options.style}
            onChange={(e) => setOptions(prev => ({ ...prev, style: e.target.value as 'technical' | 'business' | 'academic' }))}
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
          >
            <option value="technical">Technical</option>
            <option value="business">Business</option>
            <option value="academic">Academic</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Max Words
          </label>
          <input
            type="number"
            min="200"
            max="500"
            value={options.maxWords}
            onChange={(e) => setOptions(prev => ({ ...prev, maxWords: parseInt(e.target.value) }))}
            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center justify-center">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={options.includeMetrics}
              onChange={(e) => setOptions(prev => ({ ...prev, includeMetrics: e.target.checked }))}
              className="rounded border-gray-300 dark:border-gray-600"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Include Metrics</span>
          </label>
        </div>
      </div>

      {/* Input Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Raw Project Notes
          </label>
          <button
            onClick={() => setRawNotes(exampleNotes)}
            className="text-xs text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Load Example
          </button>
        </div>
        <textarea
          value={rawNotes}
          onChange={(e) => setRawNotes(e.target.value)}
          placeholder="Enter your raw project notes here..."
          rows={8}
          className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {rawNotes.length} characters • Minimum 10 characters required
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 rounded-md">
          <p className="text-sm text-red-700 dark:text-red-200">{error}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !rawNotes.trim()}
          className="flex-1 min-w-32 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          {isGenerating ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </span>
          ) : (
            'Generate Case Study'
          )}
        </button>

        <button
          onClick={handleClear}
          className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          Clear
        </button>

        {generatedCaseStudy && (
          <button
            onClick={handleCopy}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Copy
          </button>
        )}
      </div>

      {/* Result Section */}
      {generatedCaseStudy && (
        <div className="border-t border-gray-200 dark:border-gray-600 pt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Generated Case Study
            </h3>
            {result && (
              <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                <span>{result.wordCount} words</span>
                <span>By {result.generatedBy}</span>
                <span>{new Date(result.timestamp).toLocaleTimeString()}</span>
              </div>
            )}
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-900 rounded-md p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-gray-900 dark:text-gray-100 leading-relaxed whitespace-pre-wrap">
              {generatedCaseStudy}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}