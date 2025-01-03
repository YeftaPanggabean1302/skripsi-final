import React, { useState } from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import Maps from "@/Components/PUMK/Components/Maps/Maps";
import SelectBox from "@/Components/PUMK/Components/Inputs/SelectBox";

const dashboardItems = [
    { value: "mayoritas_sudah_selesai", label: "Mayoritas Sudah Selesai" },
    {
        value: "mayoritas_dalam_pembangunan",
        label: "Mayoritas Dalam Pembangunan",
    },
];

const circleComplete = {
    width: "1.4em",
    height: "1.4em",
    backgroundColor: "#1EFF00",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "bold",
    marginRight: "0.5em",
};

const circleProgress = {
    width: "1.4em",
    height: "1.4em",
    backgroundColor: "#FF544D",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "bold",
    marginRight: "0.5em",
};

const Index = () => {
    const [choice, setChoice] = useState<string | number>("");

    return (
        <>
            <MainPUMK title="Dashboard" secondTitle="Main Dashboard">
                <div className="d-flex justify-content-center mb-4">
                    <img
                        src={"/images/smi-2.png"}
                        width="110px"
                        height="110px"
                    />{" "}
                </div>
                <div className="d-flex justify-content-start">
                    <div className="col-3">
                        <SelectBox
                            items={dashboardItems}
                            defaultValue={choice}
                            placeholderOptions={"Pilih"}
                            onChange={setChoice}
                            selectAll={true}
                        />
                    </div>
                    <div className="col-9 d-flex">
                        <a
                            href="#"
                            className="d-flex align-items-center mr-4"
                            style={{ pointerEvents: "none" }}
                        >
                            <i style={circleComplete} />
                            Tampilkan Mayoritas Sudah Selesai
                        </a>
                        <a
                            href="#"
                            className="d-flex align-items-center"
                            style={{ pointerEvents: "none" }}
                        >
                            <i style={circleProgress} />
                            Tampilkan Mayoritas Dalam Pembangunan
                        </a>
                    </div>
                </div>
                <Maps mode={choice} />
            </MainPUMK>
        </>
    );
};

export default Index;
