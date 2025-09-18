'use client'

import { useState } from 'react'
import CaseStudyGenerator from '@/components/CaseStudyGenerator'

export default function CaseStudyTestPage() {
  const [generatedCaseStudies, setGeneratedCaseStudies] = useState<string[]>([])

  const handleCaseStudyGenerated = (caseStudy: string) => {
    setGeneratedCaseStudies(prev => [caseStudy, ...prev])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Case Study Generator Test
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Test the AI-powered case study generator with your project notes
          </p>
        </div>

        {/* Main Generator */}
        <div className="max-w-4xl mx-auto mb-8">
          <CaseStudyGenerator 
            onGenerated={handleCaseStudyGenerated}
            className="w-full"
          />
        </div>

        {/* Generated Case Studies History */}
        {generatedCaseStudies.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Generated Case Studies ({generatedCaseStudies.length})
            </h2>
            
            <div className="space-y-6">
              {generatedCaseStudies.map((caseStudy, index) => (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Case Study #{generatedCaseStudies.length - index}
                    </h3>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {caseStudy.split(' ').length} words
                    </div>
                  </div>
                  
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
                      {caseStudy}
                    </p>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <button
                      onClick={() => navigator.clipboard.writeText(caseStudy)}
                      className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 text-sm font-medium"
                    >
                      📋 Copy to Clipboard
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Clear History Button */}
            <div className="text-center mt-8">
              <button
                onClick={() => setGeneratedCaseStudies([])}
                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
              >
                Clear History
              </button>
            </div>
          </div>
        )}

        {/* Usage Instructions */}
        <div className="max-w-4xl mx-auto mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            📖 How to Use
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                1. Input Format
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                For best results, structure your notes with sections like:
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                <li>• Overview: Project description</li>
                <li>• Challenges: Problems addressed</li>
                <li>• Solution: Technologies used</li>
                <li>• Results: Outcomes achieved</li>
                <li>• Metrics: Specific numbers</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                2. AI vs Fallback
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                The generator uses AI when available, otherwise falls back to smart formatting:
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                <li>• AI: Natural language generation</li>
                <li>• Fallback: Structured formatting</li>
                <li>• Both produce 250-350 word case studies</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-md">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              💡 Pro Tip
            </h4>
            <p className="text-blue-800 dark:text-blue-200 text-sm">
              Include specific metrics and numbers in your notes for more compelling case studies. 
              The generator will highlight these achievements in the final output.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}