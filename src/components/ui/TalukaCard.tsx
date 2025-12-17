import React from "react";

interface Taluka {
  _id: string;
  name: string;
}

interface Props {
  taluka: Taluka;
  onClick: (id: string) => void;
}

const TalukaCard: React.FC<Props> = ({ taluka, onClick }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 16,
        margin: 8,
        cursor: "pointer",
        backgroundColor: "#f9f9f9",
      }}
      onClick={() => onClick(taluka._id)}
    >
      <h3>{taluka.name}</h3>
    </div>
  );
};

export default TalukaCard;
