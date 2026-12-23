import { Component, type ReactNode } from 'react'

import { artbookMessages } from '@cyberpunk/i18n/messages'

type Props = { children: ReactNode; resetKey: string }
type State = { failed: boolean; resetKey: string }

/** A failed journal load shows a notice; a new `resetKey` (another query or month) retries. */
export class JournalErrorBoundary extends Component<Props, State> {
  state = { failed: false, resetKey: this.props.resetKey }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  static getDerivedStateFromProps(props: Props, state: State) {
    return props.resetKey === state.resetKey
      ? null
      : { failed: false, resetKey: props.resetKey }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <p
        className="journal__notice"
        role="alert">
        {artbookMessages.get().journal.loadError}
      </p>
    )
  }
}
