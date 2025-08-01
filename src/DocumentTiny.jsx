import React, { useState } from "react";
import { Editor } from "@tinymce/tinymce-react";

// This is a React component using the TinyMCE editor
function Document() {
  // Initialize state with content from localStorage, or an empty string if none exists.
  const [content, setContent] = useState(() => {
    const savedContent = localStorage.getItem("tinymceContent");
    return savedContent || "";
  });
  const [isSaved, setIsSaved] = useState(false);

  // Function to handle editor content changes
  const handleEditorChange = (newValue) => {
    setContent(newValue);
    setIsSaved(false); // Reset saved status on new changes
  };

  // Function to show a custom preview message
  const showPreview = () => {
    console.log("Preview HTML:\n\n", content);
    // Using a custom message in the console instead of an alert
    console.log(
      "Preview HTML opened in console. Please check your browser's developer console (F12)."
    );
  };

  // Function to save the content into localStorage
  const saveContent = () => {
    localStorage.setItem("tinymceContent", content);
    setIsSaved(true);
  };

  return (
    <div className="bg-white w-[430px] h-sm md:min-h-[250px]  md:min-w-[768px] p-4 rounded-lg min-w-5 shadow-lg m-5">
      <h2 className="text-2xl text-center font-bold mb-4 text-gray-800">
        Add Text
      </h2>
      {}
      {isSaved && (
        <div className="text-green-800 font-medium bg-green-100 p-2 rounded-md mb-2 transition-all duration-1000">
          Your draft has been saved!
        </div>
      )}

      <Editor
        apiKey="0igheebqq6cql1te9z1iuujjfmq3p7ptdvkwu0ipr407w15l"
        init={{
          height: 300,
          menubar: false,
          plugins: [
            "advlist autolink lists link image charmap print preview anchor",
            "searchreplace visualblocks code fullscreen",
            "insertdatetime media table paste code help wordcount",
            "directionality",
          ],
          toolbar:
            "undo redo | bold italic underline | " +
            "alignleft aligncenter alignright alignjustify | " +
            "bullist numlist outdent indent | link image media | " +
            "code | ltr rtl | removeformat | help",
          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
        }}
        onEditorChange={handleEditorChange}
        value={content}
      />

      <div className="mt-4 flex flex-col items-center sm:flex-row justify-center sm:justify-start space-y-2 sm:space-y-0 sm:space-x-4">
        <button
          onClick={saveContent}
          className="bg-green-500 hover:bg-green-600 text-white 
          min-w-[150px]
          font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          Save Draft
        </button>
        <button
          onClick={showPreview}
          className="bg-orange-500 hover:bg-orange-600 text-white min-w-[150px] font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          Preview HTML
        </button>
      </div>
    </div>
  );
}

export default Document;
