// src/App.js
import React from "react";
import "./App.css";

const images = [
  "https://wallpapercave.com/wp/wp9215441.jpg",
  "https://thecinemaholic.com/wp-content/uploads/2017/06/most-famous-actor-akshay-kumar-wide.jpg",
  "https://wallpapercave.com/wp/wp7965127.jpg",
  "https://images7.alphacoders.com/109/thumb-1920-1090226.jpg",
  "https://wallpaperaccess.com/full/900834.jpg",
  "https://wallpaperaccess.com/full/1846802.jpg",
  "https://wallpapercave.com/wp/wp2071730.jpg",
  "https://wallpapercave.com/wp/wp3198108.jpg",
  "https://wallpapercave.com/wp/wp9215441.jpg",
  "https://thecinemaholic.com/wp-content/uploads/2017/06/most-famous-actor-akshay-kumar-wide.jpg",
  "https://wallpapercave.com/wp/wp7965127.jpg",
  "https://images7.alphacoders.com/109/thumb-1920-1090226.jpg",
  "https://wallpaperaccess.com/full/900834.jpg",
  "https://wallpaperaccess.com/full/1846802.jpg",
  "https://wallpapercave.com/wp/wp2071730.jpg",
  "https://wallpapercave.com/wp/wp3198108.jpg",
  "https://wallpapercave.com/wp/wp9215441.jpg",
  "https://thecinemaholic.com/wp-content/uploads/2017/06/most-famous-actor-akshay-kumar-wide.jpg",
  "https://wallpapercave.com/wp/wp7965127.jpg",
  "https://images7.alphacoders.com/109/thumb-1920-1090226.jpg",
  "https://wallpaperaccess.com/full/900834.jpg",
  "https://wallpaperaccess.com/full/1846802.jpg",
  "https://wallpapercave.com/wp/wp2071730.jpg",
  "https://wallpapercave.com/wp/wp3198108.jpg",
];

function App() {
  return (
    <div className="gallery-container">
      <h1>🖼️ Image Gallery</h1>
      <div className="gallery-grid">
        {images.map((url, index) => (
          <div className="gallery-item" key={index}>
            <img src={url} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
