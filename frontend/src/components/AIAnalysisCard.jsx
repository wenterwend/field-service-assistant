const SEVERITY_COLORS = {
  critical: { background: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
  high:     { background: '#ffedd5', color: '#9a3412', border: '#fdba74' },
  medium:   { background: '#fef9c3', color: '#854d0e', border: '#fde047' },
  low:      { background: '#dcfce7', color: '#166534', border: '#86efac' },
};

export default function AIAnalysisCard({ analysis }) {
  const { id, equipmentId, equipmentType, location, createdAt, aiAnalysis } = analysis;
  const {
    severity,
    classification,
    suggestedActions,
    estimatedResolutionTime,
    draftWorkOrder,
    requiresImmediateAttention,
  } = aiAnalysis;

  const severityTheme = SEVERITY_COLORS[severity?.toLowerCase()] ?? SEVERITY_COLORS.low;

  return (
    <div style={styles.card}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <p style={styles.headerLabel}>AI Analysis Complete</p>
          <h2 style={styles.equipmentId}>{equipmentId}</h2>
          <p style={styles.subText}>{equipmentType} — {location}</p>
        </div>
        <span style={{ ...styles.severityBadge, ...severityTheme }}>
          {severity?.toUpperCase()}
        </span>
      </div>

      <hr style={styles.divider} />

      {/* Classification + ETA */}
      <div style={styles.metaRow}>
        <div style={styles.metaItem}>
          <span style={styles.metaLabel}>Classification</span>
          <span style={styles.metaValue}>{classification}</span>
        </div>
        <div style={styles.metaItem}>
          <span style={styles.metaLabel}>Est. Resolution</span>
          <span style={styles.metaValue}>{estimatedResolutionTime}</span>
        </div>
      </div>

      {/* Immediate attention banner */}
      {requiresImmediateAttention && (
        <div style={styles.urgentBanner}>
          ⚠ Immediate attention required — escalate now
        </div>
      )}

      {/* Suggested Actions */}
      <section style={styles.section}>
        <h3 style={styles.sectionHeading}>Suggested Actions</h3>
        <ol style={styles.actionList}>
          {suggestedActions.map((action, i) => (
            <li key={i} style={styles.actionItem}>{action}</li>
          ))}
        </ol>
      </section>

      {/* Draft Work Order */}
      <section style={styles.section}>
        <h3 style={styles.sectionHeading}>Draft Work Order</h3>
        <pre style={styles.workOrder}>{draftWorkOrder}</pre>
      </section>

      {/* Footer */}
      <p style={styles.footer}>
        Incident ID: {id} &nbsp;·&nbsp; {new Date(createdAt).toLocaleString()}
      </p>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
    padding: '28px 32px',
    maxWidth: '640px',
    width: '100%',
    boxSizing: 'border-box',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '16px',
  },
  headerLabel: {
    margin: '0 0 4px',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#6b7280',
  },
  equipmentId: {
    margin: '0 0 4px',
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#111827',
  },
  subText: {
    margin: 0,
    fontSize: '0.875rem',
    color: '#6b7280',
  },
  severityBadge: {
    flexShrink: 0,
    padding: '6px 14px',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.05em',
    border: '1px solid',
    whiteSpace: 'nowrap',
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #e5e7eb',
    margin: '20px 0',
  },
  metaRow: {
    display: 'flex',
    gap: '32px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  metaLabel: {
    fontSize: '0.72rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    color: '#9ca3af',
  },
  metaValue: {
    fontSize: '0.95rem',
    fontWeight: 500,
    color: '#111827',
  },
  urgentBanner: {
    background: '#fee2e2',
    border: '1px solid #fca5a5',
    color: '#991b1b',
    borderRadius: '6px',
    padding: '12px 16px',
    fontSize: '0.9rem',
    fontWeight: 600,
    marginBottom: '20px',
  },
  section: {
    marginBottom: '20px',
  },
  sectionHeading: {
    margin: '0 0 10px',
    fontSize: '0.875rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    color: '#374151',
  },
  actionList: {
    margin: 0,
    paddingLeft: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  actionItem: {
    fontSize: '0.9rem',
    color: '#374151',
    lineHeight: 1.5,
  },
  workOrder: {
    margin: 0,
    padding: '14px 16px',
    background: '#f3f4f6',
    borderRadius: '6px',
    fontFamily: 'monospace',
    fontSize: '0.82rem',
    color: '#374151',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    lineHeight: 1.6,
  },
  footer: {
    margin: '8px 0 0',
    fontSize: '0.75rem',
    color: '#9ca3af',
  },
};
