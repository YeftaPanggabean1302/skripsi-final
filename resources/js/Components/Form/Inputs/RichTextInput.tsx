import React from "react";
import ReactQuill, { ReactQuillProps } from "react-quill";
import "react-quill/dist/quill.snow.css";

const RichTextInput = (props: ReactQuillProps) => {
    return <ReactQuill className="react-quill" theme="snow" {...props} />;
};

export default RichTextInput;
