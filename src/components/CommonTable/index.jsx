import React from "react";
import styles from "./CommonTable.module.css";

const CommonTable = ({ tableData, withBorder, striped }) => {
  return (
    <div
      className={`${styles.commonTable}  mb-4  ${
        withBorder ? "border rounded p-4" : ""
      }`}
    >
      {!!tableData?.tableName && (
        <h2 className={styles.sectionTitle}>{tableData?.tableName}</h2>
      )}
      {!!tableData?.description && (
        <div className={styles.sectionSubTitle}>{tableData?.description}</div>
      )}
      <table width="100%" className={`${striped ? styles.striped : ""}`}>
        {tableData?.columns?.length > 0 && (
          <thead>
            <tr className="text-center">
              {tableData?.columns?.map((item, index) => (
                <th>{item.name}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {tableData?.rows?.map((item, index) => (
            <tr key={`row-${index}`}>
              {Object.values(item).map((x, index) => {
                return !!x && <td key={`rows-data-${index}`}>{x}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommonTable;
