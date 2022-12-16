import React from "react";

interface ContainerProps
    extends React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLDivElement>,
        HTMLDivElement
    > {
    children: React.ReactNode;
}

const Container: React.FC<ContainerProps> = ({ children, ...rest }) => {
    return (
        <div className="container" {...rest}>
            {children}
        </div>
    );
};

export default Container;
