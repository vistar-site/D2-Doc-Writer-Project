// notice this will no be used, it is just an alternative text editor components by vistar

import React, { useState, useRef, useEffect } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

function Document() {
  const [content, setContent] = useState("");
  const editorRef = useRef(null); // Ref for the main editor content area
  const quillInstance = useRef({}); // Use a ref to store the Quill instance
  //set to null so that the quill instance is no created during the first render.

  window.addEventListener("beforeunload", () => {
    localStorage.setItem("quillContent", content);
    alert("Your work is Saved!");
  });

  useEffect(() => {
    // Initialize Quill only once
    if (editorRef.current && !quillInstance.current) {
      // Define the toolbar options
      const toolbarOptions = [
        [{ header: [1, 2, false] }],
        ["bold", "italic", "underline"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["undo", "redo"],
      ];

      quillInstance.current = new Quill(editorRef.current, {
        theme: "snow", // Use the snow theme for styling
        modules: {
          // Correctly pass the toolbarOptions array to the toolbar module
          toolbar: toolbarOptions,
          history: {
            // The history module is responsible for undo/redo
            delay: 2000, // Changes within this delay are merged into one undo step
            maxStack: 500, // Maximum number of undo/redo steps
            userOnly: true, // Only user-initiated changes are recorded
          },
        },
      });
      console.log(localStorage.getItem("quillContent"));

      quillInstance.current.root.innerHTML =
        localStorage.getItem("quillContent");

      // Update state on text changes
      quillInstance.current.on("text-change", () => {
        setContent(quillInstance.current.root.innerHTML);
      });
    }

    // Cleanup function to destroy the Quill instance when the component unmounts
    return () => {
      if (quillInstance.current) {
        quillInstance.current = null;
      }
    };
  }, []);

  // Function to show a custom preview message
  const showPreview = () => {
    console.log("Preview HTML:\n\n", content);
    alert(
      "Preview HTML opened in console. Please check your browser's developer console (F12)."
    );
  };
  //function to save the content into the LocalStorage
  const saveContent = () => {
    localStorage.setItem("quillContent", content);
    console.log(localStorage.getItem("quillContent"));
  };

  return (
    <div className="bg-gray-200 max-w-full md:max-w-4xl lg:max-w-5xl xl:max-w-6xl p-5 rounded-lg shadow-lg m-5">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Add Text</h2>

      {/* Quill editor container. The toolbar will be rendered by Quill inside this div based on theme: "snow" and toolbarOptions. */}
      <div
        ref={editorRef}
        className="bg-white h-[300px] rounded-md border border-gray-300 overflow-hidden"
      />

      <div className="mt-4 flex flex-col sm:flex-row justify-center sm:justify-start space-y-2 sm:space-y-0 sm:space-x-4">
        <button
          onClick={saveContent}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-103"
        >
          Save Draft
        </button>
        <button
          onClick={showPreview}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-103"
        >
          Preview HTML
        </button>
      </div>
    </div>
  );
}

export default Document;
