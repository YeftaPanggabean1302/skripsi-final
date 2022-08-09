import React from "react";
import { Blank } from "../Layouts/Blank";
import "../../css/error.css";

const ServerErrorPage = (): JSX.Element => {
    return (
        <Blank title="Error">
            <div id="server-error">
                <div className="server-error">
                    <div className="server-error-500">
                        <h1>500</h1>
                    </div>
                    <h2>Oops, Server Error!</h2>
                    <br />
                    <a href="/">Return To Homepage</a>
                </div>
            </div>
        </Blank>
    );
};

export default ServerErrorPage;
