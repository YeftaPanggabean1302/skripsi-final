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
          backgroundImage: "url('/images/Background-2.png')",
          backgroundBlendMode: "darken",
          backgroundColor: "rgba(0,0,0,0.7)",
        }}
      >
        <Row className="container_map"></Row>
        <Row className="container_title">
          <Col md={12} lg={12}>
            <Row className="title_text">
              Pilih tujuan halaman Anda dengan {"\n"}klik pada tombol di bawah
            </Row>
            <Row>
              <Col xs={12} sm={12} md={6} lg={6} className="tjsl_loc">
                <Button size="large" type="primary" className="btn_tjsl">
                  TJSL
                </Button>
              </Col>
              <Col xs={12} sm={12} md={6} lg={6} className="pumk_loc">
                <Button size="large" type="primary" className="btn_tjsl">
                  PUMK
                </Button>
              </Col>
            </Row>
          </Col>
          <Col md={12} lg={12}></Col>
        </Row>
      </Row>
    </>
  );
};

export default Landing;
