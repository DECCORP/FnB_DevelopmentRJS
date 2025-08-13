import moment from "moment";
import AccessData from "../../AccessData/AccessData";
import { IoMdCheckbox, IoMdImages } from "react-icons/io";
import { evaluate } from "mathjs";
// import { useState } from "react";

const GetStyleRow = (item, ArrayStyleRow) => {
  let cssE = "";
  if (ArrayStyleRow) {
    const { Column, Logic, ValueLogic, Style } = ArrayStyleRow;
    const len = Column?.length;
    
      // console.log("Logic.length",Logic.length);
      // console.log("ValueLogic.length",ValueLogic.length);
      // console.log("Style.length",Style.length);
      // console.log("Column.length",Column.length);
    if (
      Column &&
      Logic &&
      ValueLogic &&
      Style &&
      len > 0 &&
      len === Logic.length &&
      len === ValueLogic.length &&
      len === Style.length
    ) {
      for (let i = 0; i < len; i++) {
        let css = "";
        const colName = Column[i];
        const operator = Logic[i];
        const targetValue = String(ValueLogic[i]);
        const styleClass = Style[i];
        //let ns = "";
        let cellValue;
        if (colName[0] === ">") {
          cellValue = String(colName.slice(1));
        }
        // else if(colName[0]==="&"){//Ghép chuỗi css
        //   cellValue = String(colName.slice(1));
        //   ns = "&";
        // }
        else {
          cellValue = String(item[colName]);
        }
        if (operator === ">" && cellValue > targetValue) {
          css = styleClass;
        } else if (operator === ">=" && cellValue >= targetValue) {
          css = styleClass;
        } else if (operator === "<" && cellValue < targetValue) {
          css = styleClass;
        } else if (operator === "<=" && cellValue <= targetValue) {
          css = styleClass;
        } else if (operator === "=" && cellValue === targetValue) {
          css = styleClass;
        } else if (operator === "!=" || operator === "!==" && cellValue !== targetValue) {
          css = styleClass;
        }
        if (cssE === "") {
          cssE = css;
        } else {
          cssE += " " + css;
        }
      }
    }
  }
  return cssE;
};

const ReturnColumn = (item, col, i, ArrayColumn, FixColumn, csFixColumn, list) => {
  let len = 0;
  let F = "";
  let N = 0;
  let D = "DD/MM/yyyy";
  let DT = "DD/MM/yyyy HH:mm:ss";
  let T = "HH:mm:ss";
  let isMathjs = false;
  let formula = "";
  let csc = "";
  let value = item[col];
  let csfix = "";
  if (ArrayColumn) {
    const { Column, Title, ColumnType, ColumnClass, ColumnFormat, ReturnSumColumn, ColumnLookup, ListLookup } = ArrayColumn;
    len = Column?.length;
    // console.log("Column",len);
    // console.log("ColumnType",ColumnType?.length);
    // console.log("ColumnClass",ColumnClass?.length);
    // console.log("ColumnFormat",ColumnFormat?.length);
    // console.log("ReturnSumColumn",ReturnSumColumn?.length);
    if (len === ColumnType?.length && len === ColumnClass?.length && len === ColumnFormat?.length && len === ReturnSumColumn?.length) {
      
      if (ColumnType[i] !== "") {
        if (ColumnType[i] === "D" || ColumnType[i] === "d") {
          F = "d";
        }
        else if (ColumnType[i] === "DT" || ColumnType[i] === "dt") {
          F = "dt";
        }
        else if (ColumnType[i] === "T" || ColumnType[i] === "t") {
          F = "t";
        }        
        else if (ColumnType[i] === "img") {
          if (AccessData.IsDBNULL(value, "") !== "") {
            F = "img";
          }
          else{
            F = "";
            value = "";
          }
        }
        else {
          if (ColumnType[i].indexOf("|") > 0) {
            let [a, b] = ColumnType[i].split("|");
            if (a !== "") {
              if (a === "checkbox") {
                if (value === parseInt(b)) {
                  F = "c";
                } else {
                  F = "c0";
                }
              }
              else if (a === "num" || a === "n") {
                F = "n";
                N = parseInt(b);
              }
            }
          }
        }
      } else {
        F = "s";
      }
      csc += " " + ColumnClass[i];
    } else {
      len = 0;
    }
    if (ColumnLookup?.length > 0) {
      for (let i = 0; i < ColumnLookup.length; i++) {
        if (col === ColumnLookup[i]) {
          let listlookup = ListLookup?.[i];
          value = listlookup.find(x => x.value === item[col])?.label;
          break;
        }
      }
    }
    if (i < FixColumn && list?.length > 0) {
      if (csFixColumn === "") {
        csFixColumn = "bg-white";
      }
      let ColumnClass2 = ColumnClass[i];//"left-0 sticky bg-[#edf6ff] border-[#b4c2d9] border-r z-20";
      let match = ColumnClass2.match(/left-\[.*?\]|left-[\w/.-]+/); //Lấy left-0 trong chuỗi khai báo
      csfix = match + " sticky border-[#b4c2d9] border-r z-10 " + csFixColumn;
    }
    if (col[0] === "+") {//Công thức tính toán
      formula = col.slice(1);
      isMathjs = true;
      try {
        value = evaluate(formula, item);
      } catch (err) {
        value = 0;
      }
    }

  }

  if (len > 0) {
    if (F === "d") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          {moment(value).format(D)}
        </td>
      );
    }
    else if (F === "dt") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          {moment(value).format(DT)}
        </td>
      );
    }
    else if (F === "t") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          {moment(value).format(T)}
        </td>
      );
    }
    else if (F === "img") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          <IoMdImages className="m-auto" size={16} color="#1c00d4" />
        </td>
      );
    }
    else if (F === "c") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          <IoMdCheckbox className="m-auto" size={16} color="#1c00d4" />
        </td>
      );
    }
    else if (F === "c0") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}></td>
      );
    }
    else if (F === "n") {
      return (
        <td className={`colnowrap ${csc} ${csfix} text-right`} key={i}>
          {AccessData.FormatCurrency(value, N, ",")}
        </td>
      );
    }
    else if (F === "s") {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          {value}
        </td>
      );
    }
    else {
      return (
        <td className={`colnowrap ${csc} ${csfix}`} key={i}>
          {value}
        </td>
      );
    }
  } else {
    return (
      <></>
    );
  }

}

const ReturnRowSum = (list, ReturnSumColumn, ColumnType, ColumnClass, FixColumn, ListDef) => {
  let resultRow = [];
  //let csfix = "";
  for (let j = 0; j < ReturnSumColumn.length; j++) {
    //let F="";
    let N = 0;
    if (ColumnType[j]?.indexOf("|") > 0) {
      let [a, b] = ColumnType[j].split("|");
      if (a !== "") {
        if (a === "num" || a === "n") {
          //F = "n";
          N = parseInt(b);
        }
      }
    }
    let isMathjs = false;
    let formula = "";
    const colName = ReturnSumColumn[j];
    if (colName !== "") {
      let sum = 0;
      for (let i = 0; i < list.length; i++) {
        if (colName[0] === "+") {//Công thức tính toán
          formula = colName.slice(1);
          isMathjs = true;
          try {
            sum += evaluate(formula, list[i]);
          } catch (err) {
            sum += 0;
          }
        } else {
          const val = parseFloat(list[i][colName]);
          if (!isNaN(val)) {
            sum += val;
          }
        }
      }
      resultRow[j] = AccessData.FormatCurrency(sum, N, ",");
    } else {
      resultRow[j] = "";
    }
  }
  return resultRow.map((val, i) => (
    <th className={`text-right font-bold bg2Light1 sticky ${i < FixColumn && ListDef?.length > 0 ? `${ColumnClass[i].match(/left-\[.*?\]|left-[\w/.-]+/)} border-r z-20` : ""}`} key={i}>{val}</th>
  ));
};

// ArrayColumn= {
//   Column: ["No", "Name"],
//   Title: ["Mã", "Tên"],
//   ColumnType: ["", "num|0"],
//   ColumnClass: ["Mã", "Tên"],
//   ColumnFormat: ["Status", "Tên"],//lấy theo Column
//   ReturnSumColumn: ["Mã", "Tên"],
//   ColumnLookup:[''],
//   ListLookup:[list,]
// };

//   ArrayStyleRow = {
//   Column: ["amount", "status"],
//   Logic: [">", "="],
//   ValueLogic: [100, "OK"],
//   Style: ["bg-green-200", "text-blue-500"]
// };


function TableAutomatic({
  List,
  ListFilter,
  ClickRow,
  RowSelect,
  ColumnKey,
  indexCol = false,
  ArrayColumn,
  ArrayStyleRow,
  SumColumn = false,
  FixColumn = 0,//Không tính cột index
  classTable = "",
  classThead = "sticky top-0"
}) {
  
  return (
    List && ListFilter && List !== null && ListFilter !== null ?
      (
        <table className={`table-auto w-full ${classTable}`}>
          <thead className={`${classThead} ${FixColumn > 0 && ListFilter?.length > 0 ? `top-0 sticky z-20` : ``}`}>
            <tr>
              {indexCol === true ?
                <th className={`colnowrap min-w-10 w-10 max-w-10 ${FixColumn > 0 && ListFilter?.length > 0 ? `left-0 sticky bg-[#edf6ff] border-[#b4c2d9] border-r z-20` : ``}`}></th>
                : <></>}
              {ArrayColumn && ArrayColumn.Title && ArrayColumn.Title.map((title, i) => {
                let csfix = "";
                if (i < FixColumn && ListFilter?.length > 0) {
                  let ColumnClass = ArrayColumn.ColumnClass[i];//"left-0 sticky bg-[#edf6ff] border-[#b4c2d9] border-r z-20";
                  let match = ColumnClass.match(/left-\[.*?\]|left-[\w/.-]+/); //Lấy left-0 trong chuỗi khai báo
                  csfix = match + " sticky bg-[#edf6ff] border-[#b4c2d9] border-r z-10";
                }
                return (
                  <th className={`whitespace-nowrap ${csfix}`}>{title}</th>
                );
              })}
            </tr>
            {SumColumn === true && List?.length > 0 ?
              (<tr>
                {indexCol === true ? <th className={`colnowrap min-w-10 w-10 max-w-10 ${FixColumn > 0 && ListFilter?.length > 0 ? `left-0 sticky bg-[#edf6ff] border-[#b4c2d9] border-r z-10` : ``}`}></th> : <></>}
                {ReturnRowSum(ListFilter, ArrayColumn.ReturnSumColumn, ArrayColumn.ColumnType, ArrayColumn.ColumnClass, FixColumn, List)}
              </tr>)
              : <></>}
          </thead>
          <tbody>
            {ListFilter.length > 0 && ListFilter.map((item, i) => {
              let cs = GetStyleRow(item, ArrayStyleRow);
              if (item[ColumnKey] === RowSelect?.[ColumnKey]) {
                cs = "trSelect";
              }
              return (
                <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item); }}>
                  {indexCol === true ?
                    <td className={`colnowrap min-w-10 w-10 max-w-10 ${FixColumn > 0 && ListFilter?.length > 0 ? `left-0 sticky border-[#adbad0] border-r z-10 ${cs === "" ? `bg-white` : cs}` : ``}`}>{AccessData.FormatCurrency(i + 1, 0, ",")}</td>
                    : <></>}
                  {ArrayColumn.Column.map((col, j) => {
                    return ReturnColumn(item, col, j, ArrayColumn, FixColumn, cs, List);
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      )
      : <></>
  );
}

export { TableAutomatic };
//Vendor có khai báo FixColumn
//Example
{/* <TableAutomatic
    List={listDef}
    ListFilter={listDefFilter}
    ClickRow={ClickRow}
    RowSelect={itemSelect}
    ColumnKey={"RowID"}
    SumColumn={false}
    indexCol={false}
    FixColumn={0}
    ArrayColumn={{
        Title: [],
        Column: [],
        ColumnType: [],
        ColumnClass: [],
        ColumnFormat: [],
        ReturnSumColumn: [],
        ColumnLookup: [],
        ListLookup: []
    }}
    ArrayStyleRow={{
        Column: [''],
        Logic: [''],
        ValueLogic: [0],
        Style: ['']
    }}
/>    */}
