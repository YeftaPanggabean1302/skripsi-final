import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";x

interface InfoBoxProps {
  icon: string; // Icon class (FontAwesome or similar)
  title: string; // Title text
  value: string; // Value text
}

const InfoBox: React.FC<InfoBoxProps> = ({ icon, title, value }) => {
  return (
    <div className="col-md-3 mb-3">
      <div className="card border-light shadow-sm text-center p-3">
        <div className="card-body">
          <div className="mb-2">
            <i className={icon} style={{ fontSize: "20px", color: "#6c757d" }}></i>
          </div>
          <h6 className="font-weight-normal text-dark">{title}</h6>
          <p className="font-weight-bold mb-0 text-dark">{value}</p>
        </div>
      </div>
    </div>
  );
};

const InfoBoxes: React.FC = () => {
  const boxes = [
    {
      icon: "bi bi-arrow-repeat", // Bootstrap Icons
      title: "Update Terakhir",
      value: "30 November 2024",
    },
    {
      icon: "bi bi-calendar-event",
      title: "Tanggal Mulai",
      value: "27 September 2024",
    },
    {
      icon: "bi bi-list-check",
      title: "Tahapan Terkini",
      value: "PKS",
    },
    {
      icon: "bi bi-pencil-square",
      title: "Status Terkini",
      value: "Draft PKS",
    },
  ];

  return (
    <div className="container my-4">
      <div className="row">
        {boxes.map((box, index) => (
          <InfoBox key={index} icon={box.icon} title={box.title} value={box.value} />
        ))}
      </div>
    </div>
  );
};

export default InfoBoxes;
