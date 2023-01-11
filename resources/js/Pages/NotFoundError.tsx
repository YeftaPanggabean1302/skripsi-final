import PageErrorIcon from "@/Components/Icon/PageError";
import { Inertia } from "@inertiajs/inertia";
import { Button, Result } from "antd";
import React from "react";

type NotFoundErrorPageProps = {
    message?: string;
    model?: string;
};

const NotFoundErrorPage: React.FunctionComponent<NotFoundErrorPageProps> = (
    props,
) => {
    const getErrorMessage = () => {
        if (props.message) {
            return props.message;
        } else if (props.model) {
            return `Oops, Data with model ${props.model} can't be found!`;
        } else {
            return "Oops, The Page you are looking for can't be found!";
        }
    };
    return (
        <Result
            style={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
            }}
            icon={<PageErrorIcon />}
            title="404"
            subTitle={getErrorMessage()}
            extra={
                <Button type="primary" onClick={() => Inertia.visit("/")}>
                    Back to Homepage
                </Button>
            }
        />
    );
};

export default NotFoundErrorPage;
