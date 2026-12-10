import React from "react";

function Card(props) {
  const { title, link = false, desc } = props;

  return (
    <>
      <div>
        <div className="flex">
          <div>{title}</div>
          {link && <div>View All</div>}
        </div>
        <div>{desc}</div>
      </div>
    </>
  );
}

export default Card;
