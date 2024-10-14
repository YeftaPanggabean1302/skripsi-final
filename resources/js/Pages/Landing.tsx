import React, { useEffect, useState } from "react";
import { Row, Form, Button, Col, Typography, Space, Checkbox } from "antd";
import { Head } from "@inertiajs/inertia-react";
import "../../css/landing.css";
import Indonesia from "@svg-maps/indonesia";
import { SVGMap, Location, Tooltip } from "react-svg-map";
import "../../css/map.css";

import { useLoading } from "@/Modules/Common";

type TLandingProps = {
  permissions: string[];
  dash_data: [];
};

const Landing = (props: TLandingProps): JSX.Element => {
  const { dash_data, permissions } = props;
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const provinceData = dash_data.reduce(
    (acc, curr) => {
      const province = curr.province;

      if (!acc[province]) {
        acc[province] = {
          province: province,
          // total_beneficiaries: 0,
          // total_proposed_budget: 0,
          total_approved_budget: 0,
          city_count: 0,
        };
      }

      // acc[province].total_beneficiaries += parseInt(curr.number_of_beneficiary,10,);
      // acc[province].total_proposed_budget += parseInt(curr.proposed_budget, 10);
      acc[province].total_approved_budget += parseInt(curr.approved_budget, 10);
      acc[province].city_count += 1;
      return acc;
    },
    {} as {
      [key: string]: {
        province: string;
        // total_beneficiaries: number;
        // total_proposed_budget: number;
        total_approved_budget: number;
        city_count: number;
      };
    },
  );

  // Handle region click
  const handleLocationClick = (event) => {
    const provinceName = event.target.getAttribute("name");
    if (provinceData[provinceName]) {
      setSelectedProvince(provinceData[provinceName]);
      setModalVisible(true);
    }
  };

  // Function to close the modal
  const closeModal = () => {
    setModalVisible(false);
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
          <SVGMap map={Indonesia} onLocationClick={handleLocationClick}>
            {Indonesia.locations.map((location, index) => (
              <Location key={index} {...location}>
                <circle cx={0} cy={0} r={2} fill="red" />
              </Location>
            ))}
          </SVGMap>
          {modalVisible && selectedProvince && (
            <div className="map-overlay" onClick={closeModal}>
              <div className="map-content" onClick={(e) => e.stopPropagation()}>
                <h3>Provinsi</h3>
                <h2>{selectedProvince.province}</h2>
                <Row justify="center" text-align="center">
                  <Col
                    lg={8}
                    md={6}
                    style={{ padding: "5%", backgroundColor: "#E3E3E3" }}
                  >
                    <h1>{selectedProvince.city_count}</h1>
                    <h4>Kota & Kabupaten Terbantu</h4>
                  </Col>
                  <Col lg={16} md={18} xs={24} sm={24}>
                    <h3>Total Dana TJSL Tersalur</h3>
                    <h2>
                      {selectedProvince.total_approved_budget.toLocaleString(
                        "id-ID",
                        { style: "currency", currency: "IDR" },
                      )}
                    </h2>
                    <h3>Total Dana PUMK Tersalur</h3>
                    <h2>
                      {selectedProvince.total_approved_budget.toLocaleString(
                        "id-ID",
                        { style: "currency", currency: "IDR" },
                      )}
                    </h2>
                  </Col>
                </Row>

                {/* <button onClick={closeModal}>Close</button> */}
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
