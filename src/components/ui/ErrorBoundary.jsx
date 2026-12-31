import { Component } from 'react';
import Problem from './Problem';

// Keeps the menu usable when one page fails.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  render() { return this.state.failed ? <Problem /> : this.props.children; }
}
