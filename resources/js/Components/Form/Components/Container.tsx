import React from 'react';
import { Row, Typography, Col } from 'antd';

type Props = {
    title: string,
    children: any
}

const Container = ({ title, children }: Props) => {

    return (
        <Row className="container-form" justify="center" style={{flexDirection: 'column', marginTop: '1rem'}}>
            <Row className="container-form-title">
                <Typography.Title level={5} >
                    {title}
                </Typography.Title>
            </Row>
            <Col
                style={{
                    paddingTop: '1rem',
                    paddingBottom: '1rem',
                    paddingLeft: '1rem',
                    paddingRight: '1rem',
                }}
            >
                {children}
            </Col>
        </Row>
    )
}

export default Container;
