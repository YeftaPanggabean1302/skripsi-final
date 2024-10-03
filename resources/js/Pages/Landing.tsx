import React, { useEffect } from "react";
import { Row, Form, Button, Col, Typography, Space, Checkbox } from "antd";
import { Head } from "@inertiajs/inertia-react";
import "../../css/landing.css";
import Indonesia from "@svg-maps/indonesia";
import { SVGMap } from "react-svg-map";
import "../../css/map.css";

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
          backgroundColor: "rgba(0,0,0,0.77)",
        }}
      >
        <Row className="container_map">
          <SVGMap map={Indonesia} />
        </Row>
        <Row className="container_title">
          <Col md = { 12} lg = { 12} sm = { 12} xs = { 12}>
            <Row className="title_text">
              Pilih tujuan halaman Anda dengan {"\n"}klik pada tombol di bawah
            </Row>
            <Row>
              <div className="tjsl_loc">
                <Button
                  className="btn_tjsl"
                  type="primary"
                  size="large"
                  style={{ width: "6em" }}
                >
                  <a href="/tjsl">TJSL</a>
                </Button>
              </div>
              <div className="pumk_loc">
                <Button
                  className="btn_tjsl"
                  type="primary"
                  size="large"
                  style={{ width: "6em" }}
                >
                  PUMK
                </Button>
              </div>
            </Row>
          </Col>
            < Col md = { 12} lg = { 12} sm = { 12} xs = { 12} >
            </Col>
        </Row>
      </Row>
    </>
  );
};

export default Landing;
