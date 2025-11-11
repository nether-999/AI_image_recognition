import React, { useState, useRef } from "react";
import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";
import axios from "axios";

function ImageUpload() {
  const [image, setImage] = useState(null);
  const [prediction, setPrediction] = useState("");
  const imageRef = useRef();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
      setPrediction("");
    }
  };

  const analyzeImage = async () => {
    if (!imageRef.current) return;

    const model = await mobilenet.load();
    const predictions = await model.classify(imageRef.current);
    setPrediction(predictions[0].className);
    console.log('className', predictions[0].className);
    // Optional: Save prediction to backend
    await axios.post("http://localhost:5000/api/images", {
      name: predictions[0].className,
      imageUrl: image,
    });
  };

  return (
    <div>
      <input type="file" onChange={handleImageUpload} />
      <br />
      {image && <img ref={imageRef} src={image} alt="upload" width="300px" />}
      <br />
      <button onClick={analyzeImage}>Analyze</button>
      {prediction && <h3>Prediction: {prediction}</h3>}
    </div>
  );
}

export default ImageUpload;
