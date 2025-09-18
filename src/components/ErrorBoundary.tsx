"use client"
import { Component, ReactNode } from 'react'

interface State { hasError: boolean; error?: Error }
interface Props { children: ReactNode }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }
  static getDerivedStateFromError(error: Error) { return { hasError: true, error } }
  componentDidCatch(error: Error, info: any) { console.error('Boundary error', error, info) }
  reset = () => this.setState({ hasError: false, error: undefined })
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 max-w-lg mx-auto text-center">
          <h2 className="text-xl font-semibold mb-4">Something went wrong</h2>
          <p className="text-sm text-[color:var(--color-text-secondary)] mb-6">An unexpected error occurred. You can retry.</p>
          <button onClick={this.reset} className="px-5 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-accent)]">Retry</button>
        </div>
      )
    }
    return this.props.children
  }
}
