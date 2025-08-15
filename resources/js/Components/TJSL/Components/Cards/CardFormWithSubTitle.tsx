import React from "react";

type CardForm = {
    children: React.ReactNode;
    formTitle: React.ReactNode;
    subTitle?: string;
    addClass?: string;
    style?: React.CSSProperties;
    styleBody?: React.CSSProperties;
    showBackButton?: React.ReactNode;
};

export const CardFormWithSubTitle: React.FC<CardForm> = ({
    children,
    formTitle,
    subTitle,
    addClass = "",
    style = {},
    styleBody = {},
    showBackButton,
}) => {
    const [visible, setVisible] = React.useState(true);
    const cardRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (cardRef.current) {
            cardRef.current.style.opacity = "0";
            cardRef.current.style.transform = "translateY(20px)";
            setTimeout(() => {
                cardRef.current.style.transition = "opacity 0.4s, transform 0.4s";
                cardRef.current.style.opacity = "1";
                cardRef.current.style.transform = "translateY(0)";
            }, 10);
        }
    }, [formTitle, subTitle]);

    return (
        <>
            <div ref={cardRef} className="card card-rounded" style={style}>
                <div style={{ paddingTop: "unset" }} className="card-header-tjsl d-flex align-items-center">
                    {showBackButton && (
                        <div className="me-2 d-flex align-items-center mr-3">
                            {showBackButton}
                        </div>
                    )}
                    <div className="flex-grow-1">
                        <div className="fs-7 fw-bold text-primary-tjsl">
                            {formTitle}
                        </div>
                        {subTitle && (
                            <div style={{ color: "#b1b1b1" }} className="fs-9 text-muted-tjsl mt-1">
                                {subTitle}
                            </div>
                        )}
                    </div>
                </div>
                <div
                    style={{ paddingTop: "unset", ...styleBody }}
                    className={`card-body ${addClass}`}
                >
                    {children}
                </div>
            </div>
        </>
    );
};
