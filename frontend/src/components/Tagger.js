import React, { useState } from "react";
import axios from "axios";
import config from "../config";

export default function Tagger() {
  const [file, setFile] = useState(null);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const upload = async () => {
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    try {
      const res = await axios.post(`${config.API_BASE}/tag/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setTags(res.data.tags || []);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={upload} className="bg-green-600 text-white px-3 py-1.5 rounded ml-2">
        {loading ? "Uploading..." : "Upload"}
      </button>
      <ul className="mt-3 list-disc list-inside text-sm">
        {tags.map((t, idx) => (
          <li key={idx}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
