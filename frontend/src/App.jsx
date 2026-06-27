// frontend/src/App.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    // Points to backend local port for now
    // Replace this line:
  axios.get('https://your-backend-url.onrender.com/api/message')
      .then(res => setMessage(res.data.message))
      .catch(err => setMessage('Error connecting to backend'));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>MERN Stack Live Preview</h1>
      <p>Backend Status: <strong>{message}</strong></p>
    </div>
  );
}

export default App;