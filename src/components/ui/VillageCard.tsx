import React from "react";

interface Village {
  _id: string;
  name: string;
}

interface Props {
  village: Village;
  onClick: (id: string) => void;
}

const VillageCard: React.FC<Props> = ({ village, onClick }) => {
  return (
    <div
      style={{
        border: "1px solid #aaa",
        borderRadius: 6,
        padding: 12,
        margin: 6,
        cursor: "pointer",
        backgroundColor: "#eef",
      }}
      onClick={() => onClick(village._id)}
    >
      <h4>{village.name}</h4>
    </div>
  );
};

export default VillageCard;
