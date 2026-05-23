import { useRef, useState } from "react";
import axios from "axios";

function UploadSection({
  setData,
  setInsights,
  setLoading,
}) {

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const fileInputRef = useRef(null);

  const handleFile = async (file) => {

    if (!file) return;

    try {

      setLoading(true);
      setSelectedFile(file);

      const formData = new FormData();
      formData.append("file", file);

      // =========================
      // UPLOAD DATASET
      // =========================
      const uploadResponse = await axios.post(
        "https://ai-data-analyst-h6d2.onrender.com/upload/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("UPLOAD RESPONSE:");
      console.log(uploadResponse.data);

      if (uploadResponse.data.success) {
        setData(uploadResponse.data);
      } else {
        alert("Dataset upload failed");
        return;
      }

      // =========================
      // GENERATE AI SUMMARY
      // =========================
      const aiResponse = await axios.get(
        "https://ai-data-analyst-h6d2.onrender.com/ai/summary"
      );

      console.log("AI SUMMARY:");
      console.log(aiResponse.data);

      if (aiResponse.data.success) {
        setInsights(aiResponse.data.summary);
      } else {
        setInsights("AI Summary generation failed");
      }

    } catch (error) {

      console.log(error);

      if (error.response) {
        console.log(error.response.data);
      }

      alert("Upload failed");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="mb-10">

      <div
        className={`
          border-2
          border-dashed
          rounded-3xl
          p-16
          text-center
          transition-all
          duration-300
          cursor-pointer
          bg-[#111827]
          backdrop-blur-lg

          ${
            dragActive
              ? "border-cyan-400 bg-cyan-500/10"
              : "border-white/10"
          }
        `}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragActive(false);
        }}
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDrop={(e) => {
          e.preventDefault();

          setDragActive(false);

          const droppedFile = e.dataTransfer.files[0];

          handleFile(droppedFile);
        }}
        onClick={() => fileInputRef.current.click()}
      >

        <input
          hidden
          type="file"
          ref={fileInputRef}
          accept=".csv,.xlsx,.xls"
          onChange={(e) => {
            const uploadedFile = e.target.files[0];
            handleFile(uploadedFile);
          }}
        />

        {/* ICON */}
        <div className="text-6xl mb-6">
          📊
        </div>

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-4 text-white">
          Upload Dataset
        </h2>

        {/* SUBTITLE */}
        <p className="text-gray-400 text-lg mb-6">
          Drag and drop CSV or Excel files
        </p>

        {/* FILE NAME */}
        {selectedFile && (
          <div className="mt-6 inline-block bg-cyan-500/20 rounded-xl px-6 py-4 border border-cyan-500/20">
            <p className="text-cyan-300 font-semibold">
              {selectedFile.name}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default UploadSection;