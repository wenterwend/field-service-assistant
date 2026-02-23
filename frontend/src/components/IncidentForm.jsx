import { useState } from 'react';
import useIncidentStore from '../store/incidentStore';

const EMPTY_FORM = {
  equipmentId: '',
  equipmentType: 'UPS System',
  location: '',
  description: '',
  reportedBy: '',
};

export default function IncidentForm() {
  const { submitIncident, isLoading, error, clearError } = useIncidentStore();
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await submitIncident(form);
    setForm(EMPTY_FORM);
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>Report an Incident</h2>

      {error && (
        <div style={styles.error}>
          <span>{error}</span>
          <button type="button" onClick={clearError} style={styles.errorClose}>
            ✕
          </button>
        </div>
      )}

      <label style={styles.label}>
        Equipment ID
        <input
          type="text"
          name="equipmentId"
          value={form.equipmentId}
          onChange={handleChange}
          placeholder="e.g. UNIT-447"
          required
          style={styles.input}
        />
      </label>

      <label style={styles.label}>
        Equipment Type
        <select
          name="equipmentType"
          value={form.equipmentType}
          onChange={handleChange}
          style={styles.input}
        >
          <option>UPS System</option>
          <option>Power Distribution Unit</option>
          <option>Thermal Management</option>
          <option>Generator</option>
          <option>Other</option>
        </select>
      </label>

      <label style={styles.label}>
        Location
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="e.g. Data Center Floor 2"
          required
          style={styles.input}
        />
      </label>

      <label style={styles.label}>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe the issue in detail..."
          required
          rows={4}
          style={{ ...styles.input, resize: 'vertical' }}
        />
      </label>

      <label style={styles.label}>
        Reported By
        <input
          type="text"
          name="reportedBy"
          value={form.reportedBy}
          onChange={handleChange}
          placeholder="Your name"
          required
          style={styles.input}
        />
      </label>

      <button type="submit" disabled={isLoading} style={styles.button}>
        {isLoading ? 'Analyzing...' : 'Submit & Analyze'}
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    maxWidth: '560px',
    width: '100%',
  },
  heading: {
    margin: '0 0 8px',
    fontSize: '1.25rem',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '0.875rem',
    fontWeight: 600,
  },
  input: {
    padding: '8px 10px',
    fontSize: '0.95rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  },
  button: {
    padding: '10px',
    fontSize: '1rem',
    fontWeight: 600,
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    opacity: 1,
  },
  error: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    background: '#fee2e2',
    border: '1px solid #fca5a5',
    borderRadius: '4px',
    color: '#b91c1c',
    fontSize: '0.875rem',
  },
  errorClose: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#b91c1c',
    fontWeight: 700,
    fontSize: '1rem',
    lineHeight: 1,
    padding: '0 0 0 12px',
  },
};
