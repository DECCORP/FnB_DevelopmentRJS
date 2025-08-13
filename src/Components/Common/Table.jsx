//import * as IconsMd from "react-icons/md";
import moment from "moment";
import AccessData from "../../AccessData/AccessData";
import { IoMdCheckbox  } from "react-icons/io";

function Table({ children, className }) {
  return (
    <table className={`table-auto w-full ${className || ""}`}>{children}</table>
  );
}

function Header({ children, className }) {
  return (
    <thead className={`sticky top-0 ${className || ""}`}>{children}</thead>
  );
}

function HeaderRow({ children }) {
  return <tr>{children}</tr>;
}

function HeaderCell({ children, colSpan=0, className }) {
  return <th className={`colnowrap px-2 ${className}`} colSpan={colSpan}>{children}</th>;
}

function Body({ children }) {
  return <tbody>{children}</tbody>;
}

function Row({ children, className, onClick }) {
  return (
    <tr className={className || ""} onClick={onClick}>
      {children}
    </tr>
  );
}

function Cell({ children, right=false, nowrap = true, className, onClick = null }) {
  return (
    <td
      className={`${nowrap ? "colnowrap" : ""} ${className || ""} ${right?"text-right":""}`}
      onClick={onClick}
    >
      {children}
    </td>
  );
}
function CellText({ children, nowrap = true, className, defaultValue = "" }) {
  return (
    <td className={`${nowrap ? "colnowrap" : ""} ${className || ""}`}>
      {AccessData.IsDBNULL(children, defaultValue)}
    </td>
  );
}
function CellDate({ children,nowrap = true, className, fullDate = false }) {
  return (
    <td className={`${nowrap ? "colnowrap" : ""} ${className || ""}`}>
      {AccessData.IsDBNULL(
        children
          ? moment(children).format(`DD/MM/yyyy${fullDate ? " HH:mm:ss" : ""}`)
          : "",
        ""
      )}
    </td>
  );
}
function CellNumber({ children, nowrap = true, className }) {
  return (
    <td
      className={`text-right ${nowrap ? "colnowrap" : ""} ${
        className || ""
      }`}
    >
      {AccessData.FormatCurrency(children, 2, ",")}
    </td>
  );
}

function CellCheckBox({ value, onClick = () => {} }) {
  return (
    <td className="w-16 max-w-16" onClick={onClick}>
      {parseInt(value) === 1 ? (
        <IoMdCheckbox
          className="m-auto"
          size={16}
          color="#1c00d4"
        />
      ) : (
        // <IoMdCheckbox
        //   className="m-auto"
        //   size={16}
        //   color="#1c00d4"
        // />
        <></>
      )}
    </td>
  );
}
function CellHighLight({ children, nowrap = true, className }) {
  return (
    <td className={`text-red-600 bg-yellow-400 text-right font-bold ${nowrap ? "colnowrap" : ""} ${className || ""}`}>
      {children}
    </td>);
}

export {
  Table,
  Header,
  HeaderRow,
  HeaderCell,
  Body,
  Row,
  Cell,
  CellCheckBox,
  CellHighLight,
  CellDate,
  CellNumber,
  CellText,
};
