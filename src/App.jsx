import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Welcome from './Welcome';

function App() {
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() !== '') {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setSubmitted(false);
  };

  return (
    <div className="App">
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Enter your name:</label><br />
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Deepak"
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <Welcome name={name} />
          <button onClick={handleReset}>Enter Another Name</button>
        </div>
      )}
    </div>
  );
}

export default App;