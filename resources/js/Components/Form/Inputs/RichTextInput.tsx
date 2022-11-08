import React, { forwardRef } from "react";
import ReactQuill, { ReactQuillProps } from "react-quill";
import "react-quill/dist/quill.snow.css";

const RichTextInput = forwardRef<ReactQuill, ReactQuillProps>((props, ref) => {
    return (
        <ReactQuill ref={ref} className="react-quill" theme="snow" {...props} />
    );
});

export default RichTextInput;
