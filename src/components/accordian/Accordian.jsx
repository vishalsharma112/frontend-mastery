import { useState } from "react";
import  style from'./Accordian.module.css'
import data from "./data";

function Accordian() {
  const [selectedId, setSelectedId] = useState(null);
  const [enableMulSel, setenableMulSel] = useState(false);
  const [mulSelId, setMulSelId] = useState([]);
  const mulipleUerHablder = (userid) => {
    setMulSelId((prev) => {
      if (prev.includes(userid)) {
        return prev.filter((id) => id != userid);
      }
      return [...prev, userid];
    });
  };

  const singleUserHandler = (userid) => {
    setSelectedId(userid === selectedId ? null : userid);
  };

  return (
    <>
      <div className={style.wrapper}>
        <div className={style.accordian}>
          <button
            className={style.accordian_btn}
            onClick={() => {
              setenableMulSel(!enableMulSel);
              setMulSelId([]);
              setSelectedId(null);
            }}
          >
            {enableMulSel
              ? "Disable Multiple Selection"
              : "Enable Multiple Selection"}
          </button>
          {data &&
            data.map((user) => {
              return (
                <div key={user.id} className={style.items}>
                  <div
                    className={style.titel}
                    onClick={() =>
                      enableMulSel
                        ? mulipleUerHablder(user.id)
                        : singleUserHandler(user.id)
                    }
                  >
                    <h3> {user.question}</h3> <span>+</span>
                  </div>
                  {enableMulSel ? (
                    mulSelId.includes(user.id) && <div>{user.answer}</div>
                  ) : selectedId === user.id ? (
                    <div>{user.answer}</div>
                  ) : null}
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}

export default Accordian;
