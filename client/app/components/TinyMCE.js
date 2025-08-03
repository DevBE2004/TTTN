"use client";

import { Editor } from '@tinymce/tinymce-react';
import { useRef } from "react";

export default function TinyMCE({ value, onEditorChange }) {
  const editorRef = useRef(null);

  return (
    <Editor
      apiKey="r577z09z9yyo9yztb2lx3n6lej7mrs6a55k7xbinssiqhs0k"
      onInit={(evt, editor) => (editorRef.current = editor)}
      value={value}
      onEditorChange={onEditorChange}
      init={{
        height: 500,
        menubar: true,
        plugins: [
          "advlist",
          "autolink",
          "lists",
          "link",
          "image",
          "charmap",
          "preview",
          "anchor",
          "searchreplace",
          "visualblocks",
          "code",
          "fullscreen",
          "insertdatetime",
          "media",
          "table",
          "code",
          "help",
          "wordcount",
        ],
        toolbar:
          "undo redo | blocks | " +
          "bold italic forecolor | alignleft aligncenter " +
          "alignright alignjustify | bullist numlist outdent indent | " +
          "removeformat | help",
        content_style:
          "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
      }}
    />
  );
}