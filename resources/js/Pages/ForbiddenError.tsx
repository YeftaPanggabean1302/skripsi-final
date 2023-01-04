import PageErrorIcon from "@/Components/Icon/PageError";
import { Inertia } from "@inertiajs/inertia";
import { Button, Result } from "antd";
import React from "react";

const ForbiddenErrorPage = (): JSX.Element => {
    return (
        <Result
            style={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
            }}
            icon={<PageErrorIcon />}
            title="403"
            subTitle="Oops Forbidden Access, The Page you are looking for can't be open!"
            extra={
                <Button type="primary" onClick={() => Inertia.visit("/")}>
                    Back to Homepage
                </Button>
            }
        />
    );
};

export default ForbiddenErrorPage;
