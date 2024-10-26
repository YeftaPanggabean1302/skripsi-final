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

    const target = 2580000000;

    let totalApprovedBudget = 0;

    const provinceData = dash_data.reduce(
        (acc, curr) => {
            const province = ""; //curr.province;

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
            acc[province].total_approved_budget += parseInt(
                "", // curr.approved_budget,
                10,
            );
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

    dash_data.forEach((item) => {
        totalApprovedBudget += 0; //parseInt(item.approved_budget);
    });

    // Handle region click
    const handleLocationClick = (event) => {
        const provinceName = event.target.getAttribute("name");

        if (provinceName === "Jakarta Raya") {
            const provName = "DKI Jakarta";
            if (provinceData[provName]) {
                setSelectedProvince(provinceData[provName]);
                setModalVisible(true);
            }
        }

        if (provinceName === "Yogyakarta") {
            const provName = "DI Yogyakarta";
            if (provinceData[provName]) {
                setSelectedProvince(provinceData[provName]);
                setModalVisible(true);
            }
        }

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
                <Row id="map" style={{ width: "600px", height: "400px" }}></Row>
                <Row className="container_map">
                    <SVGMap
                        map={Indonesia}
                        onLocationClick={handleLocationClick}
                    >
                        {/* {Indonesia.locations.map((location, index) => (
                        <Location key={index} {...location}>
                            <circle cx={2} cy={2} r={2} fill="red" />
                        </Location>
                        ))} */}
                    </SVGMap>
                    {modalVisible && selectedProvince && (
                        <div className="map-overlay" onClick={closeModal}>
                            <div
                                className="map-content"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <span className="close" onClick={closeModal}>
                                    &times;
                                </span>
                                <h3>Provinsi</h3>
                                <h2>{selectedProvince.province}</h2>
                                <div
                                    className="map_row"
                                    // justify="center"
                                    text-align="center"
                                >
                                    <Col
                                        lg={8}
                                        md={8}
                                        xs="hidden"
                                        sm="hidden"
                                        style={{
                                            padding: "1%",
                                            backgroundColor: "#E3E3E3",
                                        }}
                                    >
                                        <h1>{selectedProvince.city_count}</h1>
                                        <h4>Kota & Kabupaten Terbantu</h4>
                                    </Col>
                                    <Col lg={18} md={18} xs={24} sm={24}>
                                        <h3>Total Dana TJSL Tersalur</h3>
                                        <h2>
                                            {selectedProvince.total_approved_budget.toLocaleString(
                                                "id-ID",
                                                {
                                                    style: "currency",
                                                    currency: "IDR",
                                                },
                                            )}
                                        </h2>
                                        <h3>Total Dana PUMK Tersalur</h3>
                                        <h2>
                                            {selectedProvince.total_approved_budget.toLocaleString(
                                                "id-ID",
                                                {
                                                    style: "currency",
                                                    currency: "IDR",
                                                },
                                            )}
                                        </h2>
                                    </Col>
                                </div>

                                {/* <button onClick={closeModal}>Close</button> */}
                            </div>
                        </div>
                    )}
                </Row>
                <Row className="container_title">
                    <Col md={12} lg={12} sm={12} xs={12}>
                        <Row className="title_text">
                            Pilih tujuan halaman Anda dengan {"\n"}klik pada
                            tombol di bawah
                        </Row>
                        <Row style={{ marginTop: "20px" }}>
                            <div className="tjsl_loc">
                                <Button
                                    className="btn_tjsl"
                                    type="primary"
                                    size="large"
                                    style={{ width: "8em", height: "3em" }}
                                >
                                    <a href="/tjsl">TJSL</a>
                                </Button>
                            </div>
                            <div className="pumk_loc">
                                <Button
                                    className="btn_tjsl"
                                    type="primary"
                                    size="large"
                                    style={{ width: "8em", height: "3em" }}
                                >
                                    <a href="/pumk">PUMK</a>
                                </Button>
                            </div>
                        </Row>
                    </Col>
                    <Col
                        md={12}
                        lg={12}
                        sm={12}
                        xs={12}
                        style={{
                            backgroundColor: "#1D1D1D",
                            padding: "1% 2%",
                        }}
                    >
                        <Row className="text_target_capaian">
                            Progress Penyaluran Dana TJSL 2024
                        </Row>
                        <Row>
                            <Col
                                className="text_capaian"
                                md={12}
                                lg={12}
                                sm={12}
                                xs={12}
                            >
                                <h3>Capaian Terakhir </h3>
                                <h3>
                                    {totalApprovedBudget.toLocaleString(
                                        "id-ID",
                                        {
                                            style: "currency",
                                            currency: "IDR",
                                        },
                                    )}
                                </h3>
                            </Col>
                            <Col
                                className="text_target"
                                md={12}
                                lg={12}
                                sm={12}
                                xs={12}
                            >
                                <h3>Target</h3>
                                <h3>
                                    {target.toLocaleString("id-ID", {
                                        style: "currency",
                                        currency: "IDR",
                                    })}
                                </h3>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={18} xl={18}>
                                <div className="w3-light-grey w3-round-xlarge">
                                    <div
                                        className="w3-container w3-gradien w3-round-xlarge"
                                        style={{
                                            width:
                                                Math.round(
                                                    (totalApprovedBudget /
                                                        target) *
                                                        100,
                                                ) + "%",
                                        }}
                                    >
                                        {Math.round(
                                            (totalApprovedBudget / target) *
                                                100,
                                        )}{" "}
                                        %
                                    </div>
                                </div>
                            </Col>
                            <Col md={6} xl={6}></Col>
                        </Row>
                    </Col>
                </Row>
            </Row>
        </>
    );
};

export default Landing;
