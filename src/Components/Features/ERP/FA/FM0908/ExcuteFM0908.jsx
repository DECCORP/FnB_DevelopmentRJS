import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Report from "../../../../Views/Reports/Report";
import ModalPrint from "../../../../Common/ModalPrint";
import { useState } from "react";
import moment from "moment";
import Pagination from "../../../../Views/Pagination/Pagination";

function ExcuteFM0908({
  itemSelect,
  ResetFilter
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, PageRecord:PageRecord } = location.state.params.tb[0];

  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [PageF, setPageF] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if (!itemSelect) {
      code = "error";
      ms = "Lỗi chưa chọn dữ liệu";
    }
    else if (!itemSelect.FFSourceCode||itemSelect.FFSourceCode==="") {
      code = "error";
      ms = "Lỗi chưa chọn chi nhánh";
    }
    if (code !== "") {
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
      return false;
    }
    else {
      // let strSQL = `EXEC [FM0908] N'${AccessData.IsDBNULL(itemSelect.FFSourceCode, "")}',
      //   '${AccessData.IsDBNULL(itemSelect.FFFromDate, "")} 0:0:0.0',
      //   '${AccessData.IsDBNULL(itemSelect.FFToDate, "")} 23:59:59.999',
      //   '${AccessData.IsDBNULL(itemSelect.FFBefFromDate, "")} 0:0:0.0',
      //   '${AccessData.IsDBNULL(itemSelect.FFBefToDate, "")} 23:59:59.999';`;      
      // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      // if (h) {
      //   let list1 = h.value[0];
      //   if(list1 && list1.length > 0)
      //   {
      //     let codeMap = Object.fromEntries(list1.map(item => [String(item.Code), item]));
      //     const list = list1.map(item => {
      //       if (parseInt(AccessData.IsDBNULL(item.AccountType, 0)) === 2) {
      //         const computedFields = computeAllFields(String(item.Code), codeMap);
      //         return {
      //           ...item,
      //           ...computedFields // gộp tất cả Amount, Quantity, Cost vào
      //         };
      //       }
      //       else {
      //         return item;
      //       }
      //     });
      //     setListDef(list);
      //     let p = 1;
      //     let fp = 0;
      //     if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
      //     let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
      //     setListDefFilter(list2);
      //     setListRecord(list.length);
      //     setFrRecord(parseInt((fp * PageRecord) + 1));
      //     let tr = parseInt(PageRecord * p);
      //     if (tr > list.length) { tr = list.length; }
      //     setToRecord(tr);
      //   }
      // }
      let strSQL = `[FM0908]`;
      let Params = `  N'${AccessData.IsDBNULL(itemSelect.FFSourceCode, "")}',
        '${AccessData.IsDBNULL(itemSelect.FFFromDate, "")} 0:0:0.0',
        '${AccessData.IsDBNULL(itemSelect.FFToDate, "")} 23:59:59.999',
        '${AccessData.IsDBNULL(itemSelect.FFBefFromDate, "")} 0:0:0.0',
        '${AccessData.IsDBNULL(itemSelect.FFBefToDate, "")} 23:59:59.999'`;
      let h = await AccessData.APIExcuteStored(idsql, pwsql, strSQL,Params,0);
      if(h){
        let code = parseInt(h.code[0]);
        if(code===100 ||code===200){
          let list1 = h.data[0];
          if (list1 && list1.length > 0) {
            let codeMap = Object.fromEntries(list1.map(item => [String(item.Code), item]));
            const list = list1.map(item => {
              if (parseInt(AccessData.IsDBNULL(item.AccountType, 0)) === 2) {
                const computedFields = computeAllFields(String(item.Code), codeMap);
                return {
                  ...item,
                  ...computedFields // gộp tất cả Amount, Quantity, Cost vào
                };
              }
              else {
                return item;
              }
            });
            setListDef(list);
            let p = 1;
            let fp = 0;
            if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDefFilter(list2);
            setListRecord(list.length);
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if (tr > list.length) { tr = list.length; }
            setToRecord(tr);
          }
        }
      }
    }
    setLoading(false);
  };
  
  const computedCache = {}; // cache theo Code -> field -> value
  // Danh sách các cột cần tính
  const fieldsToCompute = ['BeginValue', 'EndValue'];
  function computeAllFields(code,codeMap) {
    if (computedCache[String(code)]) {
      return computedCache[String(code)]; // trả kết quả nếu đã tính
    }
    const item = codeMap[String(code)];
    if (!item) return Object.fromEntries(fieldsToCompute.map(f => [f, 0]));
    if (!item) {
      console.warn("Không tìm thấy code:", code);
      return Object.fromEntries(fieldsToCompute.map(f => [f, 0]));
    }
    // Nếu là leaf node (không có Totalling)
    const isLeaf = !item.Totaling;
    const result = {};
    for (const field of fieldsToCompute) {
      if (isLeaf) {
        result[field] = typeof item[field] === 'number' ? item[field] : 0;
      } else {
        const expr = item.Totaling.replace(/\b\d+\b/g, (childCode) => {
          const childValues = computeAllFields(childCode,codeMap);
          return childValues[field] ?? 0;
        });

        try {
          result[field] = Function(`return ${expr}`)();
        } catch (e) {
          console.error(`Lỗi khi tính ${field} cho ${String(code)}:`, e);
          result[field] = 0;
        }
      }
    }
    computedCache[code] = result;
    return result;
  }


  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listDef.length) {
      fp = Math.ceil((listDef.length / PageRecord)) - 1;
      p = listDef.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPageF(p);
    let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
    setListDefFilter(list2);
    setFrRecord(parseInt((fp * PageRecord) + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listDef.length) { tr = listDef.length; }
    setToRecord(tr);
    setLoading(false);
  }
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  }

  const GeneralInfo = () => {
    return (
      <>   
        <div className='flex flex-row w-full h-6 justify-center item-center'>
          <label className='font-bold italic'>{`(Theo phương pháp gián tiếp) (*)`}</label>
        </div>     
        <div className='flex flex-row w-full h-6 justify-center item-center'>
          <label className='font-normal'>{`Từ ngày: ${moment(itemSelect.FFFromDate).format("DD/MM/YYYY")} đến ngày: ${moment(itemSelect.FFToDate).format("DD/MM/YYYY")}`}</label>
        </div>        
        <div className='flex flex-row w-full h-6 justify-end item-end'>
          <label className='font-normal'>{`Đơn vị tính: VNĐ`}</label>
        </div> 
      </>
    );
  }

  const HeaderRow = () => {
    return (
        <>
          <tr>
            <th className={`text-center ${ListWColumn.col5}`}>{`Mã số`}</th>
            <th className={`text-center ${ListWColumn.col50}`}>{`Chỉ tiêu`}</th>
            <th className={`text-center ${ListWColumn.col5}`}>{`Thuyết minh`}</th>
            <th className={`text-center ${ListWColumn.col20}`}>{`Năm nay`}</th>
            <th className={`text-center ${ListWColumn.col20}`}>{`Năm trước`}</th>
          </tr>
        </>
      );
  }

  const ListWColumn = AccessData.ListWColumn;
  function GenerateRowsPrint(list) {
    return list.reduce(
      (acc, item, i) => {
        let TotalBegAmount = parseFloat(AccessData.IsDBNULL(item.BeginValue, 0));
        let TotalEndAmount = parseFloat(AccessData.IsDBNULL(item.EndValue, 0));          
        let Lecture = AccessData.IsDBNULL(item.Lecture, "");        
        let AccountType = parseInt(AccessData.IsDBNULL(item.AccountType, 0));  
        //let Print = parseInt(AccessData.IsDBNULL(item.Print, 0));  
        //let Ord = parseInt(AccessData.IsDBNULL(item.Ord, 0));  
        let cs = "";
        if(AccountType===2){
          // if(Ord===1){
          //   cs = "font-bold";
          // } else if(Ord===2){
          //   cs = "italic";
          // } else if(Ord===0){
          //   cs = "";
          // }
          cs = "font-bold";
        }
        // else
        // {          
        // }
        let Description = AccessData.IsDBNULL(item.Description, "");
        acc.GrandTotalBegAmount += TotalBegAmount;
        acc.GrandTotalEndAmount += TotalEndAmount;
        //if (Print === 1) {
          acc.rowsP.push(
            <tr key={i}>
              <td className={`${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.Name, "")}</td>
              <td className={`${ListWColumn.col50} ${cs}`}>{Description}</td>
              <td className={`${ListWColumn.col5} ${cs}`}>{Lecture}</td>
              <td className={`${ListWColumn.col20} ${cs} text-right`}>{AccessData.FormatCurrency(TotalEndAmount, 0, ",")}</td>
              <td className={`${ListWColumn.col20} ${cs} text-right`}>{AccessData.FormatCurrency(TotalBegAmount, 0, ",")}</td>
            </tr>
          );
        //}

        return acc;
      },
      {
        rowsP: [],        
        GrandTotalBegAmount:0,
        GrandTotalEndAmount:0
      }
    );
  }
  function GenerateRowsShow(list) {
    return list.reduce(
      (acc, item, i) => {
        let TotalBegAmount = parseFloat(AccessData.IsDBNULL(item.BeginValue, 0));
        let TotalEndAmount = parseFloat(AccessData.IsDBNULL(item.EndValue, 0));          
        let Lecture = AccessData.IsDBNULL(item.Lecture, "");
        let AccountType = parseInt(AccessData.IsDBNULL(item.AccountType, 0));  
        //let Print = parseInt(AccessData.IsDBNULL(item.Print, 0));  
        //let Ord = parseInt(AccessData.IsDBNULL(item.Ord, 0));  
        let cs = "";
        if(AccountType===2){
          // if(Ord===1){
          //   cs = "font-bold";
          // } else if(Ord===2){
          //   cs = "italic";
          // } else if(Ord===0){
          //   cs = "";
          // }
          cs = "font-bold";
        }
        // else
        // {          
        // }
        let Description = AccessData.IsDBNULL(item.Description, "");
        // let FirstDescription = "";
        // if(Description !== ""){
        //   let Desc = Description.Split("||");
        //   if(Desc.length===3){
        //     FirstDescription = AccessData.IsDBNULL(Desc[0], "");
        //     Description = AccessData.IsDBNULL(Desc[2], "");
        //   }
        // }
        acc.GrandTotalBegAmount += TotalBegAmount;
        acc.GrandTotalEndAmount += TotalEndAmount;
        //if (Print === 1) {
          acc.rowsS.push(
            <tr key={i}>
              <td className={`${ListWColumn.col5} ${cs}`}>{AccessData.IsDBNULL(item.Name, "")}</td>
              <td className={`${ListWColumn.col50} ${cs}`}>{Description}</td>
              <td className={`${ListWColumn.col5} ${cs}`}>{Lecture}</td>
              <td className={`${ListWColumn.col20} ${cs} text-right`}>{AccessData.FormatCurrency(TotalEndAmount, 0, ",")}</td>
              <td className={`${ListWColumn.col20} ${cs} text-right`}>{AccessData.FormatCurrency(TotalBegAmount, 0, ",")}</td>
            </tr>
          );
        //}

        return acc;
      },
      {
        rowsS: [],
      }
    );
  }


  const { rowsP, GrandTotalEndAmount, GrandTotalBegAmount } = GenerateRowsPrint(listDef);
  const { rowsS } = GenerateRowsShow(listDefFilter);
  // const SummaryRow = () => {
  //   let stotalBegin = 0;
  //   let stotalEnd = 0;
  //   stotalBegin = Math.abs(GrandTotalBegAmount);
  //   stotalEnd = Math.abs(GrandTotalEndAmount);
  //   return (
  //     <tr>
  //       <td colSpan={3} className={`${ListWColumn.col60} font-bold`}>{`Cuối kỳ: `}</td>
  //       <td className={`${ListWColumn.col20} text-right font-bold`}>{AccessData.FormatCurrency(stotalEnd, 0, ",")}</td>
  //       <td className={`${ListWColumn.col20} text-right font-bold`}>{AccessData.FormatCurrency(stotalBegin, 0, ",")}</td>
  //     </tr>
  //   );
  // }
  const FooterRow = () => {
    return (
        <div className='flex flex-row w-full justify-around'>
          <div className='flex flex-row flex-wrap justify-center'>
            <label className='text-center w-full'>{` `}</label>
            <label className='text-center'><b>{`Giám Đốc`}</b>
              <br />
              <span className='italic'>{`(Phê duyệt)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.UserName3, "")}</span>
            </label>
          </div>
          <div className='flex flex-row flex-wrap justify-center'>
            <label className='text-center w-full'>{` `}</label>
            <label className='text-center'><b>{`P.KT-TC`}</b>
              <br />
              <span className='italic'>{`(Ký, họ tên)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.UserName2, "")}</span>
            </label>
          </div>
          <div className='flex flex-row flex-wrap justify-center'>
            <label className='text-center w-full italic'>{`Ngày ${moment(new Date()).date()} tháng ${moment(new Date()).month()} năm ${moment(new Date()).year()}`}</label>
            <label className='text-center'><b>{`Người lập`}</b>
              <br />
              <span className='italic'>{`(Ký, họ tên)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.PurchaserName, "")}</span>
            </label>
          </div>
        </div>
      );
  }
  const LoadData = async () => {
    setListDef([]);
    setListDefFilter([]);
    if(await handleSubmit()===false){
      return false;
    }
  }

  return (
    <>
      <ModalPrint>
        <ModalPrint.Open
          className="cursor-pointer bg-blue-800 hover:bg-blue-700 py-[5px] px-5 text-white text-sm font-medium rounded-md"
          title={"Thực hiện"}
          opens="printing"
        ></ModalPrint.Open> 
          <ModalPrint.Body
            name="printing"
            title="In phiếu"
            handleLoad={LoadData}
            loadData={true}
          >
            <>
              <Report type={0} hideClose={1} namereport={"BÁO CÁO LƯU CHUYỂN TIỀN TỆ"} Title={"BÁO CÁO LƯU CHUYỂN TIỀN TỆ"} params={{}} codereport={null}
                formcodereport={
                  <>
                    <div className='flex flex-row w-[200px] h-full items-end'>
                      <p className='w-full text-xs text-center leading-snug mb-3 whitespace-pre-line'>{
                                `Mẫu B 03 - DN 
                          (Bh theo TT số 200/2014/TT-BTC
                        Ngày 22/12/2014 của Bộ trưởng BTC)`}
                      </p>
                    </div>
                  </>
                }
                ContentShow={
                  <>
                    {GeneralInfo()}
                    <div className='flex flex-row w-full h-2 justify-center item-center'></div>
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:hidden'>
                      <div className='flex flex-row w-full'>
                        <div className='flex ml-auto'>
                          <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                      </div>
                      <div className={` w-full overflow-auto my-2 py-2 flex items-start`}>
                        <table border="1" id="TableReport" cellPadding="5" className="w-full h-auto print:table table-auto border-collapse">
                          <thead>
                            {HeaderRow()}
                          </thead>
                          {listDef && listDef.length > 0 ?
                            <tbody>
                              {rowsS}
                            </tbody>
                            : <></>}
                          {/* {listDef && listDef.length > 0 ?
                            <thead>
                              {SummaryRow()}
                            </thead>
                            : <></>} */}
                        </table>
                      </div> 
                      <div className='flex flex-row w-full h-4'></div>
                      {FooterRow()}
                    </div>                    
                  </>
                }
                ContentPrint={
                  <>                    
                    {GeneralInfo()}
                    <div className='flex flex-row w-full h-2 justify-center item-center'></div>
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:block'>
                      <table border="1" id="TableReport" cellPadding="5" className="w-full h-auto print:table table-auto border-collapse">
                        <thead>
                          {HeaderRow()}
                        </thead>
                        {listDef && listDef.length > 0 ?
                            <tbody>
                              {rowsP}
                            </tbody>
                          : <></>}
                        {/* {listDef && listDef.length > 0 ?
                          <thead>
                            {SummaryRow()}
                          </thead>
                          : <></>}    */}
                      </table>
                      <div className='flex flex-row w-full h-4'></div>
                      {FooterRow()}
                    </div>                    
                  </>
                }
              />
            </>
          </ModalPrint.Body>
      </ModalPrint>
    </>
  );
}
export default ExcuteFM0908;
