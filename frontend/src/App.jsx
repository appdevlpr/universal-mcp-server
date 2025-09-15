import { useState, useEffect } from 'react';
import './App.css';

// Get the API URL from the environment variables
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/mcp';

function App() {
  const [tools, setTools] = useState([]);
  const [selectedTool, setSelectedTool] = useState('');
  const [chatId, setChatId] = useState('');
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch the list of available tools when the component loads
  useEffect(() => {
    fetch('http://localhost:3000/tools')
      .then(res => res.json())
      .then(data => {
        setTools(data);
        if (data.length > 0) {
          setSelectedTool(data[0].name);
        }
      })
      .catch(err => console.error("Failed to fetch tools:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    const requestBody = {
      jsonrpc: '2.0',
      method: selectedTool,
      params: {
        chatId: chatId,
        message: message
      },
      id: new Date().getTime() // simple unique id
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setResponse({ error: { message: err.message } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Universal MCP Server Control Panel</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="tool-select">Select Tool:</label>
            <select
              id="tool-select"
              value={selectedTool}
              onChange={(e) => setSelectedTool(e.target.value)}
            >
              {tools.map(tool => (
                <option key={tool.name} value={tool.name}>
                  {tool.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="chatId">Chat ID:</label>
            <input
              id="chatId"
              type="text"
              value={chatId}
              onChange={(e) => setChatId(e.target.value)}
              placeholder="e.g., 2348012345678@c.us or a Telegram ID"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message here"
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Execute Tool'}
          </button>
        </form>

        {response && (
          <div className="response-box">
            <h3>Server Response:</h3>
            <pre>
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
