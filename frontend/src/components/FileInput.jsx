import React, { useRef, useState } from "react";
import axios from "axios";

function FileInput() {
  //   File upload state
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);
  // File upload state
  const [selectedFile, setSelectedFile] = useState(null);
  // Object Detection state
  const [detect, setDetect] = useState(false);
  const [prediction, setPrediction] = useState({});
  const [loading, setLoading] = useState(false);

  //   Functions

  const handleFileUpload = (file) => {
    if (!file.type.match("image.*")) {
      alert("Please select an image file (jpg, png, gif, etc.)");
      return;
    }

    setSelectedFile(file);

    // Create preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("dragover");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("dragover");
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("dragover");
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };
  //   File post logic
  const handleUploadRequest = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("image", selectedFile);

    let response = await axios.post("/api/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    // set the state
    setPrediction(response.data); 
    setLoading(false);
  };

  return (
    <>
      <div
        className="upload-area d-flex flex-column align-items-center justify-content-center p-4 p-md-5 mb-4 rounded"
        onDragOver={(e) => {
          handleDragOver(e);
        }}
        onDragLeave={(e) => {
          handleDragLeave(e);
        }}
        onDrop={(e) => {
          onDrop(e);
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="d-none"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileUpload(e.target.files[0]);
            }
          }}
        />

        {previewUrl ? (
          <>
            <div className="position-relative">
              <img
                src={previewUrl}
                alt="Preview"
                className="img-fluid rounded mb-3"
                style={{ maxHeight: "300px" }}
              />
              <button
                className="btn btn-danger btn-sm position-absolute top-0 end-0 mt-2 me-2"
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewUrl(null);
                  setSelectedFile(null);
                  setDetect(false);
                  setPrediction({});
                }}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <p className="text-center mb-3">{selectedFile?.name}</p>
          </>
        ) : (
          <>
            <div className="text-center mb-4">
              <div className="upload-icon mb-3">
                <i className="bi bi-cloud-arrow-up fs-1"></i>
              </div>
              <p className="fw-bold mb-1">Drag and drop an image here, or</p>
              <p className="text-muted">Browse files</p>
            </div>
            <button
              className="btn btn-outline-primary"
              onClick={() => fileInputRef.current.click()}
            >
              Upload Image
            </button>
          </>
        )}
      </div>
      <div className="text-center d-flex flex-column align-items-center">
        {loading ? (
          <button className="btn btn-primary" type="button" disabled>
            <span
              className="spinner-border spinner-border-sm"
              aria-hidden="true"
            ></span>
            <span role="status" className="mx-2">
              Loading...
            </span>
          </button>
        ) : (
          <button
            className="btn btn-primary px-5"
            disabled={!selectedFile}
            onClick={() => {
              if (selectedFile) {
                setDetect(true);
                handleUploadRequest();
              }
            }}
          >
            Detect Objects
          </button>
        )}

        {detect && (
          <span className="my-3 p-3">
            <h1>{prediction.label}</h1>
          </span>
        )}
      </div>
    </>
  );
}

export default FileInput;
