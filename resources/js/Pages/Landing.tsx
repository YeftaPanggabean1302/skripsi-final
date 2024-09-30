import React, { useEffect } from "react";
import { Row, Form, Button, Col, Typography, Space, Checkbox } from "antd";
import { Head } from "@inertiajs/inertia-react";

import "../../css/landing.css";

import { useLoading } from "@/Modules/Common";

const Landing = (): JSX.Element => {
  const { isLoading, setIsLoading } = useLoading();

  // Handle Server Validation Errors
  useEffect(() => {
    let timeout;
    if (process.env.MIX_SESSION_LIFETIME) {
      timeout = setTimeout(() => {
        window.location.reload();
      }, Number(process.env.MIX_SESSION_LIFETIME) * 60 * 1000);
    }

    return () => {
      clearTimeout(timeout);
    };
  }, []);
  return (
    <>
      <Head title="Landing Page" />

      <Row
        style={{
          width: "100vw",
          minHeight: "100vh",
          background: "url('/images/Background-2.png')",
          backgroundBlendMode: "multiply",
        }}
      >
        <Row>
          <Col sm={18} xs={24} lg={18}>
            <Row justify="center" align="middle" className="container_map">
              <Row justify="center" className="container_title">
                <Typography.Title
                  level={3}
                  style={{
                    fontWeight: "bold",
                    fontSize: "48",
                    marginTop: "0.25rem",
                    padding: "0.25rem",
                  }}
                >
                  Pilih tujuan halaman Anda dengan klik pada tombol di bawah
                </Typography.Title>
              </Row>
              <Row justify="center"></Row>
              <Row justify="center" style={{ width: "100%" }}>
                <Col lg={18} xs={24} sm={18}></Col>
              </Row>
            </Row>
          </Col>
        </Row>
        <Row justify="center">
          <Col></Col>
        </Row>
      </Row>
    </>
  );
};

export default Landing;
