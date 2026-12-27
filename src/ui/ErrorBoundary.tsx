import { Component, type ReactNode } from 'react'

/* If a page crashes, say so and offer a reload instead of leaving a blank screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { crashed: boolean }> {
  state = { crashed: false }

  static getDerivedStateFromError() {
    return { crashed: true }
  }

  render() {
    if (!this.state.crashed) return this.props.children
    return (
      <div className="checking kiss-paper">
        <div className="crash-card">
          <div className="disp">Ugh, as if!</div>
          <div className="px label">SOMETHING BROKE. YOUR CLOSET IS SAFE.</div>
          <button className="bevel cherry px" onClick={() => location.assign('/')}>RELOAD</button>
        </div>
      </div>
    )
  }
}
