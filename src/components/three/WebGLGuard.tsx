"use client";

import React, { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function subscribeNoop() {
  return () => {};
}

let cachedWebGLSupport: boolean | null = null;

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGLSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function getServerSnapshot(): null {
  return null;
}

interface WebGLGuardProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
  lazyMount?: boolean;
  rootMargin?: string;
}

/**
 * Progressively mounts 3D WebGL scenes only when WebGL is available and the
 * container nears the viewport, rendering a static architectural fallback otherwise.
 */
export function WebGLGuard({
  children,
  fallback,
  className = "",
  lazyMount = true,
  rootMargin = "240px",
}: WebGLGuardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglReady = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getServerSnapshot
  );
  const [isNearViewport, setIsNearViewport] = useState(!lazyMount);

  useEffect(() => {
    if (!lazyMount || isNearViewport || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [lazyMount, isNearViewport, rootMargin]);

  return (
    <div ref={containerRef} className={className}>
      {webglReady === true && isNearViewport ? (
        <CanvasErrorBoundary fallback={fallback}>{children}</CanvasErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
