import React, { useState, useRef, useEffect } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

// This is the correct way to handle Quill in a React component
function Document() {
  const [content, setContent] = useState("");
  const editorRef = useRef(null);
  const quillInstance = useRef(null); // Use a ref to store the Quill instance

  useEffect(() => {
    // Initialize Quill only once
    if (editorRef.current && !quillInstance.current) {
      const toolbarOptions = [
        [{ header: [1, 2, false] }],
        ["bold", "italic", "underline"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["image", "table"],
      ];

      quillInstance.current = new Quill(editorRef.current, {
        theme: "snow",
        modules: {
          toolbar: toolbarOptions, // Pass the array of options directly
        },
      });

      // Update state on text changes
      quillInstance.current.on("text-change", () => {
        setContent(quillInstance.current.root.innerHTML);
      });
    }

    // Cleanup function to destroy the Quill instance
    return () => {
      if (quillInstance.current) {
        quillInstance.current = null;
      }
    };
  }, []);

  return (
    <div
      className="bg-cyan-200 max-w-800 m-auto p-5"
    >
      <h2>Add Text</h2>

      <div ref={editorRef} class="bg-white h-[300px]" />

      <div style={{ marginTop: 16 }}>
        <button onClick={() => console.log("Draft HTML:", content)} class="bg-green-400 rounded-lg p-2 m-2">
          Save Draft
        </button>
        <button onClick={() => alert("Preview:\n\n" + content)} class="bg-orange-400 rounded-lg p-2 m-2">
          Preview HTML
        </button>
      </div>
    </div>
  );
}

export default Document;
