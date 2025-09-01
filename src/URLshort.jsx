import React, { useState } from 'react';

function App() {
  const [url, setUrl] = useState('');
  const [shortcode, setShortcode] = useState('');
  const [validity, setValidity] = useState(30);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJicmlhbmFsYW5fMjJjc2EyMEBrZ2tpdGUuYWMuaW4iLCJleHAiOjE3NTY3MDgxNjcsImlhdCI6MTc1NjcwNzI2NywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjhlM2UzNDU0LTczY2QtNGUzOC05NTUwLTM1YmM5MDQ2MmYzNyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImJyaWFuIGFsYW4gcCBsIiwic3ViIjoiNmQyMDc2M2YtYTBjNi00ZmFkLThkMTgtZThkYzlmODY5NTM3In0,ImVtYWlsIjoiYnJpYW5hbGFuXzIyY3NhMjBAa2draXRlLmFjLmluIiwibmFtZSI6ImJyaWFuIGFsYW4gcCBsIiwicm9sbE5vIjoiMjJjc2EyMCIsImFjY2Vzc0NvZGUiOiJkcVh1d1oiLCJjbGllbnRJRCI6IjZkMjA3NjNmLWEwYzYtNGZhZC04ZDE4LWU4ZGM5Zjg2OTUzNyIsImNsaWVudFNlY3JldCI6ImZaZVRDZ3FGQ0FXV0ZYYXoifQ.9gLTGenqm308gJEqeyNpEfCmkEao241--okQUzpikU8';

  const logToAPI = async (message) => {
    try {
      await fetch('http://20.244.56.144/evaluation-service/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${ACCESS_TOKEN}`
        },
        body: JSON.stringify({
          stack: 'frontend',
          level: 'info',
          package: 'api',
          message: message
        })
      });
    } catch (e) {
      console.log('log failed');
    }
  };

  const handleSubmit = async () => {
    setError('');
    setResult(null);

    if (!url) {
      setError('Please enter a URL');
      return;
    }

    try {
      new URL(url);
    } catch {
      setError('Invalid URL format');
      return;
    }

    setLoading(true);
    
    await logToAPI(`URL shortening started: ${url}`);
    
    setTimeout(async () => {
      const generatedCode = shortcode || Math.random().toString(36).substring(2, 8);
      const shortenedResult = {
        originalUrl: url,
        shortcode: generatedCode,
        shortenedUrl: `http://localhost:3000/${generatedCode}`,
        expiryTime: new Date(Date.now() + validity * 60 * 1000).toLocaleString(),
        createdTime: new Date().toLocaleString()
      };
      
      setResult(shortenedResult);
      setUrl('');
      setShortcode('');
      setValidity(30);
      setLoading(false);
      
      await logToAPI(`URL shortened successfully: ${shortenedResult.shortenedUrl}`);
    }, 1000);
  };

  return (
    <div>
      <div style={{
        width: '500px',
        margin: '20px auto',
        padding: '30px',
        border: '2px solid black',
        backgroundColor: 'lightgray'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: 'black',
          fontSize: '24px'
        }}>URL Shortener</h1>
        
        {error && (
          <div style={{
            color: 'red',
            backgroundColor: 'pink',
            padding: '10px',
            border: '1px solid red',
            marginBottom: '20px'
          }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'black',
            fontSize: '16px',
            marginBottom: '5px'
          }}>
            Enter your long URL:
          </label>
          <input
            type="text"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: '1px solid black',
              backgroundColor: 'white',
              color: 'black'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'black',
            fontSize: '16px',
            marginBottom: '5px'
          }}>
            Custom short code (optional):
          </label>
          <input
            type="text"
            placeholder="mylink"
            value={shortcode}
            onChange={(e) => setShortcode(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: '1px solid black',
              backgroundColor: 'white',
              color: 'black'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'black',
            fontSize: '16px',
            marginBottom: '5px'
          }}>
            Valid for minutes:
          </label>
          <input
            type="number"
            value={validity}
            onChange={(e) => setValidity(parseInt(e.target.value) || 30)}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: '1px solid black',
              backgroundColor: 'white',
              color: 'black'
            }}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '16px',
            backgroundColor: loading ? 'gray' : 'blue',
            color: 'white',
            border: '2px solid black',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Please wait...' : 'Make Short URL'}
        </button>

        {result && (
          <div style={{
            marginTop: '30px',
            padding: '20px',
            backgroundColor: 'lightgreen',
            border: '2px solid green'
          }}>
            <h3 style={{
              color: 'black',
              fontSize: '18px',
              marginBottom: '10px'
            }}>
              URL Shortened Successfully!
            </h3>
            <p style={{ color: 'black', marginBottom: '10px' }}>
              <strong>Original URL:</strong> {result.originalUrl}
            </p>
            <p style={{ color: 'black', marginBottom: '10px' }}>
              <strong>Short URL:</strong> 
              <a href={result.shortenedUrl} style={{ color: 'blue' }}>
                {result.shortenedUrl}
              </a>
            </p>
            <p style={{ color: 'black', marginBottom: '10px' }}>
              <strong>Created at:</strong> {result.createdTime}
            </p>
            <p style={{ color: 'black' }}>
              <strong>Expires at:</strong> {result.expiryTime}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;