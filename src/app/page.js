"use client";
import { useState, useRef } from "react";
export default function Home() {
  const [text, setText] = useState("");
  const audioRef = useRef(null);
  const otherOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  };
  const handleSubmit = async () => {
    try {
      const response = await fetch("/api/get-audio", otherOptions);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <div>
        <input
          placeholder="text"
          onChange={(e) => {
            setText(e.target.value);
          }}
        />
      </div>
      <button onClick={handleSubmit}>Submit</button>
      <audio
        ref={audioRef}
        controls
        style={{ marginTop: "20px", width: "100%" }}
      />
    </>
  );
}
