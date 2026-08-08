import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center p-5">
          <h3>متاسفانه خطایی رخ داده است</h3>
          <p>لطفاً صفحه را مجدداً بارگذاری کنید.</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            بارگذاری مجدد
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;