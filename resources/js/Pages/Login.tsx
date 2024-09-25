import React, { useEffect } from "react";
import { Row, Button, Col, Typography, Space, Grid } from "antd";
import { Head } from "@inertiajs/inertia-react";

import "../../css/login.css";

import { useLoading } from "@/Modules/Common";

const Login = (): JSX.Element => {
  const { isLoading, setIsLoading } = useLoading();
  return (
    <>
      <Head title="Login" />
      <Row
        style={{
          width: "100vw",
          minHeight: "100vh",
          backgroundImage: "url('/images/Background.png')",
        }}
      >
        <div className="auth-inner">
          <Row>
            <Col sm={18} xs={24} lg={18}>
              <Row
                justify="center"
                align="middle"
                style={{ height: "100%", flexDirection: "column" }}
              >
                <Row justify="center" style={{ marginTop: "1rem" }}>
                  <img src="/images/logo_smi.png" alt="" />
                </Row>
                <Row justify="center">
                  <Typography.Title
                    level={2}
                    style={{
                      fontWeight: "bold",
                      fontSize: "48",
                      marginTop: "0.25rem",
                    }}
                  >
                    Selamat Datang
                  </Typography.Title>
                  <Typography.Paragraph
                    style={{
                      fontSize: "24",
                    }}
                  >
                    di Sistem Manajemen Tanggung Jawab Sosial dan Lingkungan
                  </Typography.Paragraph>
                </Row>
                <Row justify="center" style={{ width: "100%" }}>
                  <Col lg={10} xs={20} sm={15}>
                    <Button
                      size="large"
                      type="primary"
                      htmlType="submit"
                      style={{
                        width: "100%",
                        color: "",
                      }}
                    >
                      <a href="/saml2/46bdf8e4-e492-42cd-80ab-bce5cb954ec0 /login">
                        Login
                      </a>
                    </Button>
                  </Col>
                </Row>
              </Row>
            </Col>
            <Col sm={6} xs={0} lg={6}>
              <Row justify="center" style={{ marginTop: "5rem" }}>
                <img src="/images/logo_app.png" alt="" />
              </Row>
            </Col>
          </Row>
        </div>
      </Row>
    </>
  );
};

export default Login;
