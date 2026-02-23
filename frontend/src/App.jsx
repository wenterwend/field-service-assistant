import IncidentForm from './components/IncidentForm';
import AIAnalysisCard from './components/AIAnalysisCard';
import useIncidentStore from './store/incidentStore';

export default function App() {
  const { currentAnalysis, clearAnalysis } = useIncidentStore();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>🔧 Field Service AI Assistant</h1>
          <p style={styles.subtitle}>Submit an equipment incident for instant AI analysis</p>
        </header>

        <IncidentForm />

        {currentAnalysis && (
          <div style={styles.resultSection}>
            <AIAnalysisCard analysis={currentAnalysis} />
            <button onClick={clearAnalysis} style={styles.resetButton}>
              Submit Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f5f5',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '24px',
  },
  header: {
    marginBottom: '32px',
  },
  title: {
    margin: '0 0 8px',
    fontSize: '1.75rem',
    fontWeight: 700,
    color: '#111827',
  },
  subtitle: {
    margin: 0,
    fontSize: '1rem',
    color: '#6b7280',
  },
  resultSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '32px',
  },
  resetButton: {
    alignSelf: 'flex-start',
    padding: '9px 20px',
    fontSize: '0.9rem',
    fontWeight: 600,
    background: '#fff',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};
