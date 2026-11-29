const visualLabels: Record<string, string> = {
  documents: 'Document intelligence',
  analytics: 'Risk analytics',
  workflow: 'Workflow design',
  reporting: 'Financial reporting',
  compliance: 'Regulatory reporting',
  data: 'Financial data',
  research: 'Research collaboration',
};

export function ProjectVisual({ variant, compact = false }: { variant: string; compact?: boolean }) {
  return (
    <div className={`project-visual visual-${variant}${compact ? ' project-visual-compact' : ''}`} aria-hidden="true">
      <div className="visual-window">
        <div className="visual-window-bar"><i /><i /><i /><span>{visualLabels[variant] ?? 'Product experience'}</span></div>
        <div className="visual-window-body">
          <div className="visual-sidebar"><b /><i /><i /><i /></div>
          <div className="visual-main">
            <div className="visual-title-line" />
            <div className="visual-metric-row"><i /><i /><i /></div>
            <div className="visual-chart"><b /><b /><b /><b /><b /><b /><b /></div>
            <div className="visual-table"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="visual-orbit orbit-one" />
      <span className="visual-orbit orbit-two" />
      <span className="visual-stamp">{variant === 'documents' ? '01' : variant === 'analytics' ? '02' : 'RJ'}</span>
    </div>
  );
}
