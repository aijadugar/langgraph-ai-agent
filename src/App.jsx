import React, { useState } from "react";

function App() {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  // ---- Search Agent State ----
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState("");
  const [loadingSearch, setLoadingSearch] = useState(false);
  
  // ---- Image Prediction State ----
  const [image, setImage] = useState(null);
  const [imageResult, setImageResult] = useState("");
  const [loadingImage, setLoadingImage] = useState(false);
  // ---- Handle Text Search ----
  const handleSearch = async () => {
    if (!query) return;
    
    setLoadingSearch(true);
    setSearchResult("");
    
    try {
      const response = await fetch(`${API_BASE}/api/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();
      setSearchResult(data.result);
    } catch (error) {
      setSearchResult("Error fetching search result");
    } finally {
      setLoadingSearch(false);
    }
  };

  // ---- Handle Image Upload ----
  const handleImageSubmit = async () => {
    if (!image) return;

    setLoadingImage(true);
    setImageResult("");

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch(`${API_BASE}/api/predict`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setImageResult(data.result);
    } catch (error) {
      setImageResult("Error predicting number");
    } finally {
      setLoadingImage(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1>AI Agent + Neural Network Demo</h1>

      {/* -------- Search Section -------- */}
      <div style={styles.card}>
        <h2>🔍 AI Search Agent</h2>
        <input
          type="text"
          placeholder="Enter your query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleSearch} style={styles.button}>
          Search
        </button>

        {loadingSearch && <p>Thinking...</p>}
        {searchResult && (
          <div style={styles.resultBox}>
            <strong>Result:</strong>
            <p>{searchResult}</p>
          </div>
        )}
      </div>

      {/* -------- Image Upload Section -------- */}
      <div style={styles.card}>
        <h2>🖼️ Number Recognition</h2>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <br /><br />
        <button onClick={handleImageSubmit} style={styles.button}>
          Predict Number
        </button>

        {loadingImage && <p>Analyzing image...</p>}
        {imageResult && (
          <div style={styles.resultBox}>
            <strong>Predicted Number:</strong>
            <p>{imageResult}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    marginBottom: "30px",
    borderRadius: "8px",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    marginBottom: "10px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
  resultBox: {
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#f4f4f4",
    borderRadius: "5px",
  },
};

export default App;