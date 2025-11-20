import React from 'react';

// Simple styling
const styles = {
  container: {
    color: '#E5E7EB',
    fontFamily: 'sans-serif',
  },
  insightItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '10px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    marginRight: '10px',
  },
  // Define colors for insight levels
  dotHIGH: { backgroundColor: '#EF4444' }, // Red
  dotInfo: { backgroundColor: '#3B82F6' }, // Blue
};

function KeyInsights({ insights, realTime }) {
  return (
    <div style={styles.container}>
      <h4>Key Climate Insights</h4>
      
      {/* Display Real-time Data First */}
      <div style={{...styles.insightItem, color: '#A5F3FC'}}>
        <div style={{...styles.dot, ...styles.dotInfo}}></div>
        <span>Live Temp: {realTime.temp.toFixed(1)}°C</span>
      </div>
      <div style={{...styles.insightItem, color: '#A5F3FC'}}>
        <div style={{...styles.dot, ...styles.dotInfo}}></div>
        <span>Live Rain (1hr): {realTime.rainfall} mm</span>
      </div>
      
      <hr style={{borderColor: '#4B5563'}} />

      {/* Display Dynamic Insights */}
      {insights.map((item, index) => (
        <div key={index} style={styles.insightItem}>
          <div style={{...styles.dot, ...styles[item.level === 'HIGH' ? 'dotHIGH' : 'dotInfo']}}></div>
          <span>{item.message}</span>
        </div>
      ))}
    </div>
  );
}

export default KeyInsights;