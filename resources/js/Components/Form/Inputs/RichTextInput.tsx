import React, { forwardRef } from "react";
import ReactQuill, { ReactQuillProps } from "react-quill";
import "react-quill/dist/quill.snow.css";

const RichTextInput = forwardRef<ReactQuill, ReactQuillProps>((props, ref) => {
    const defaultToolbar = [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ["bold", "italic", "underline", "strike"], // toggled buttons
        ["link"],
        ["blockquote"],

        [{ color: [] }, { background: [] }], // dropdown with defaults from theme
        [{ font: [] }],
        [{ align: [] }],

        ["clean"], // remove formatting button
    ];

    return (
        <ReactQuill
            ref={ref}
            className="react-quill"
            theme="snow"
            modules={{
                toolbar: defaultToolbar,
            }}
            preserveWhitespace
            {...props}
        />
    );
});

export default RichTextInput;
