import React from "react";
import { Card as CardAntd } from "antd";

const Card = ({ children, ...rest }) => <CardAntd {...rest}>{children}</CardAntd>;

export default Card;
