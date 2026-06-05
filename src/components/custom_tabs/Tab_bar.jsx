import React from "react";
import Tab_disp from "./Tab_disp";

const RandomComp = () => {
  return <div>this is for random content</div>;
};

const Tab_bar = () => {
  const tabs = [
    {
      label: "Tab 1",
      content: <div>this is content for div 1</div>,
    },
    {
      label: "Tab 2",
      content: <div>this is content for div 2</div>,
    },
    {
      label: "Tab 3",
      content: <RandomComp />,
    },
  ];

  const handleChange = (index) => {
    console.log("Active Tab:", index);
  };

  return (
    <div>
      <Tab_disp tabs={tabs} onClick={handleChange} />
    </div>
  );
};

export default Tab_bar;