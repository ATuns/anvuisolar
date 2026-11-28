import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const displayMessage =
      error.message || 'Đã xảy ra sự cố kết nối dữ liệu. Vui lòng tải lại trang.';
    return { hasError: true, message: displayMessage };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AN VUI SOLAR ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F7F9FB] px-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#E5EAF0] shadow-lg p-6 text-center space-y-4">
            <h1 className="font-display font-bold text-xl text-[#0F223D]">
              AN VUI SOLAR — Thông báo kết nối dữ liệu
            </h1>
            <p className="text-sm text-[#334863] leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
