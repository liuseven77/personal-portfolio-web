import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * React Error Boundary — 捕获子组件渲染错误，防止整页白屏。
 * 尤其适用于 WebGL / 3D 场景等可能因设备不支持而抛错的组件。
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex items-center justify-center rounded-lg border border-bg-tertiary bg-bg-secondary p-8 text-sm text-text-muted">
            <span className="font-mono">⚠️ 组件加载失败</span>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
