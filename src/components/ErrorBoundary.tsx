import React from "react";
import ErrorFallback from "./ErrorFallback";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(
    error: Error
  ): ErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  toggleError = () => {
    this.setState({
      hasError: false
    })
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Error caught by Error Boundary:", error);
    console.error("Component stack:", info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback toggleError={this.toggleError}/>
    }

    return this.props.children;
  }
}

export default ErrorBoundary;