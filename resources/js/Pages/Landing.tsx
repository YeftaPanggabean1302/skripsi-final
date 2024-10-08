import React, { useEffect, useState } from "react";
import { Row, Form, Button, Col, Typography, Space, Checkbox } from "antd";
import { Head } from "@inertiajs/inertia-react";
import "../../css/landing.css";
import Indonesia from "@svg-maps/indonesia";
import { SVGMap } from "react-svg-map";
import "../../css/map.css";

import { useLoading } from "@/Modules/Common";

type TLandingProps = {
  permissions: string[];
};

const Landing = (props: TLandingProps): JSX.Element => {
  const { permissions } = props;
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle region click
  const handleRegionClick = (event) => {
    const regionName = event.target.getAttribute("name");
    setSelectedRegion(regionName);
    setIsModalOpen(true);
    // console.log(regionName);
  };

  // Close the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRegion(null);
  };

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
          <SVGMap map={Indonesia} onLocationClick={handleRegionClick} />
          {isModalOpen && (
            <div className="map-overlay" onClick={closeModal}>
              <div className="map-content" onClick={(e) => e.stopPropagation()}>
                <h4>Provinsi</h4>
                <h2>{selectedRegion}</h2>
                {/* <p>Details about {selectedRegion}</p> */}
                <button onClick={closeModal}>Close</button>
              </div>
            </div>
          )}
        </Row>
        <Row className="container_title">
          <Col md={12} lg={12} sm={12} xs={12}>
            <Row className="title_text">
              Pilih tujuan halaman Anda dengan {"\n"}klik pada tombol di bawah
            </Row>
            <Row style={{ marginTop: "20px" }}>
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
          <Col md={12} lg={12} sm={12} xs={12}></Col>
        </Row>
      </Row>
    </>
  );
};

export default Landing;
