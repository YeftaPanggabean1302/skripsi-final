import React from "react";
import "quill-mention";
import "quill-mention/dist/quill.mention.css";
import ReactQuill, { ReactQuillProps } from "react-quill";
import "react-quill/dist/quill.snow.css";

const MentionRichTextInput = (props: ReactQuillProps) => {
    return (
        <ReactQuill
            className="react-quill"
            theme="snow"
            {...props}
            modules={{
                toolbar: [
                    [{ header: [1, 2, false] }],
                    ["bold", "italic", "underline", "strike", "blockquote"],
                    [{ list: "ordered" }, { list: "bullet" }],
                    ["link", "image"],
                ],
                mention: {
                    allowedChars: /^[A-Za-z\sÅÄÖåäö]*$/,
                    mentionDenotationChars: ["@", "#"],
                    renderItem: (test) => console.log(test),
                },
            }}
        />
    );
};

export default MentionRichTextInput;
