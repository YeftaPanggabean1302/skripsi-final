import React from "react";
import { Button, Result } from "antd";
import { Inertia } from "@inertiajs/inertia";
import PageErrorIcon from "@/Components/Icon/PageError";

const ServerErrorPage = (): JSX.Element => {
    return (
        <Result
            icon={<PageErrorIcon />}
            title="500"
            subTitle="Oops, Server Error!"
            extra={
                <Button type="primary" onClick={() => Inertia.visit("/")}>
                    Back to Homepage
                </Button>
            }
        />
    );
};

export default ServerErrorPage;
