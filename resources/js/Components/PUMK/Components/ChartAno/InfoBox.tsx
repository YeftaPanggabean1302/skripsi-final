import { dateFormatMonth } from "@/Utils/utils";
import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";x

interface InfoBoxProps {
    title: string;
    value: any;
    footer?: any;
    icon?: string;
    addClassBox?: string;
    addStyleBox?: any;
    addClassTitle?: string;
    addStyleTitle?: any;
    addClassValue?: string;
    addStyleValue?: any;
    addClassIcon?: string;
    addStyleIcon?: any;
    addClassFooter?: string;
    addStyleFooter?: any;
}

const InfoBox = ({
    title,
    value,
    footer = "",
    icon = "",
    addClassBox = "",
    addStyleBox = {},
    addClassTitle = "",
    addStyleTitle = {},
    addClassValue = "",
    addStyleValue = {},
    addClassIcon = "",
    addStyleIcon = {},
    addClassFooter = "",
    addStyleFooter = {},
}: InfoBoxProps) => {
    return (
        <div
            className={`card border-light shadow-sm text-center bg-light rounded ${addClassBox}`}
            style={addStyleBox}
        >
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
                <div className="d-flex justify-content-center align-items-center">
                    <i
                        className={`${icon} ${addClassIcon}`}
                        style={addStyleIcon}
                    ></i>
                    <h6
                        className={`font-weight-normal text-dark ml-2 ${addClassTitle}`}
                        style={addStyleTitle}
                    >
                        {title}
                    </h6>
                </div>
                <p
                    className={`font-weight-bold mb-0 text-dark ${addClassValue}`}
                    style={addStyleValue}
                >
                    {value}
                </p>
                <div
                    className={`mb-0 text-dark ${addClassFooter}`}
                    style={addStyleFooter}
                >
                    {footer}
                </div>
            </div>
        </div>
    );
};

export default InfoBox;
