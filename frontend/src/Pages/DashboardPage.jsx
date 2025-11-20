import React from 'react';
import DashboardMap from '../components/DashboardMap';
import AlertsFeed from '../components/AlertsFeed';
import Navbar from '../components/Header/Header';
import 'leaflet/dist/leaflet.css';

// --- Widget Card Component (Styles Updated) ---
function WidgetCard({ title, value, status }) {
  // ... (Component code is unchanged)
  return (
    <div style={styles.widgetCard}>
      <div style={styles.widgetTitle}>{title}</div>
      <div style={styles.widgetValue}>{value}</div>
      {status === 'online' && (
        <div style={styles.sensorStatusContainer}>
          <div style={styles.sensorStatus} />
        </div>
      )}
    </div>
  );
}

const styles = {
  dashboardGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gridTemplateRows: '1fr auto', // 1fr for content, auto for widgets
    gridTemplateAreas: `
      "main alerts"
      "widgets widgets"
    `,

    // --- FIX 1: Set a FIXED height, not a minimum ---
    // This locks the entire grid to the viewport size.
    // 'minHeight' allows it to grow, which pushes the widgets off-screen.
    height: 'calc(100vh - 60px)', // This was 'minHeight'
    
    width: '100%',
    backgroundColor: '#f4f9f4',
    gap: '16px',
    padding: '16px',
    
    // --- FIX 2: Add box-sizing ---
    // This ensures the padding doesn't add to the height/width calculation.
    boxSizing: 'border-box',
  },
  mainArea: {
    gridArea: 'main',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    overflow: 'hidden', // This is fine
    gap: '16px',
    padding: '1rem',
    border: '1px solid #e0e0e0',

    // --- FIX 3: Keep minHeight: 0 ---
    // This tells the grid item "it's OK to be smaller than your content"
    minHeight: 0,
  },
  alertsArea: {
    gridArea: 'alerts',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    overflowY: 'auto', // This will now work
    gap: '16px',
    padding: '16px',
    border: '1px solid #e0e0e0',

    // --- FIX 3: Keep minHeight: 0 ---
    // This forces the alert box to fit in the grid row, enabling overflow.
    minHeight: 0,
  },
  widgetsArea: {
    gridArea: 'widgets',
    display: 'flex',
    flexDirection: 'row',
    gap: '16px',
    color: '#223322',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    padding: '16px',
    border: '1px solid #e0e0e0',
  },
  widgetCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.05)',
    border: '1px solid #e0e0e0',
  },
  widgetTitle: {
    color: '#556655',
    fontSize: '14px',
    textTransform: 'uppercase',
    marginBottom: '8px',
    fontWeight: '500',
  },
  widgetValue: {
    color: '#223322',
    fontSize: '36px',
    fontWeight: 'bold',
    lineHeight: '1.2',
  },
  sensorStatusContainer: {
    marginTop: '16px',
  },
  sensorStatus: {
    height: '5px',
    width: '100%',
    backgroundColor: '#28a745',
    borderRadius: '3px',
    boxShadow: '0 0 8px rgba(40, 167, 69, 0.5)',
  },
  header: {
    color: '#223322',
    fontWeight: '600',
    marginBottom: '16px',
  }

};

function DashboardPage() {
  // ... (JSX is unchanged)
  return (
    <>
      <Navbar />
      <div style={styles.dashboardGrid}>
        <div style={styles.mainArea}>
          <h2 style={styles.header}>GIS MAP</h2>
          <DashboardMap />
        </div>

        <div style={styles.alertsArea}>
          <AlertsFeed />
        </div>

        <div style={styles.widgetsArea}>
          <WidgetCard title="New Sightings (24h)" value="12" />
          <WidgetCard title="Active Rangers" value="42" />
          <WidgetCard title="Sensors Online" value="42" status="online" />
        </div>
      </div>
    </>
  );
}

export default DashboardPage;