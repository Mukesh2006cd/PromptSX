export default function RobotModel() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <iframe
        src="https://my.spline.design/genkubgreetingrobot-jna8xf4KpeoU7oKGCjbANQ0z/"
        frameBorder="0"
        width="100%"
        height="100%"
        style={{ pointerEvents: 'all' }}
      />
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '300px',
        height: '60px',
        backgroundColor: '#0a0a1a',
        zIndex: 10,
        pointerEvents: 'none',
      }} />
    </div>
  );
}
