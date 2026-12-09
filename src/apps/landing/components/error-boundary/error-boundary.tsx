import { Component, Fragment, type ReactNode } from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
  /** Rendered after a load fails; `retry` mounts the children again, which refetches. */
  fallback: (retry: () => void) => ReactNode
}

type ErrorBoundaryState = { failed: boolean; attempt: number }

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false, attempt: 0 }

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { failed: true }
  }

  private retry = () =>
    this.setState(({ attempt }) => ({ failed: false, attempt: attempt + 1 }))

  render() {
    if (this.state.failed) return this.props.fallback(this.retry)
    return <Fragment key={this.state.attempt}>{this.props.children}</Fragment>
  }
}
