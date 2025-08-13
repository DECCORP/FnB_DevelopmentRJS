import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Report from "../../../../Views/Reports/Report";
import ModalPrint from "../../../../Common/ModalPrint";
import { useState } from "react";
import moment from "moment";
import Pagination from "../../../../Views/Pagination/Pagination";

function ExcuteFM3001({
  itemSelect,
  ResetFilter
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, PageRecord:PageRecord } = location.state.params.tb[0];
  const [GLAccountDC, setGLAccountDC] = useState(0);
  const [GLAccountName, setGLAccountName] = useState('');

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
    else if (!itemSelect.FFGLAccount||itemSelect.FFGLAccount==="") {
      code = "error";
      ms = "Lỗi chưa chọn tài khoản";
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
      setGLAccount(String(itemSelect.FFGLAccount).replace(/\|/g, ','));
      let Typereports = 0;
      let FYDate = `2000-01-01 0:0:0`;
      let AtDate = moment(itemSelect.FFFromDate).add(-1, 'days').format("YYYY-MM-DD 23:59:59:999");
      // let strSQL = `EXEC [FM3001] N'${AccessData.IsDBNULL(itemSelect.FFSourceCode,"")}', 
      //       N'${AccessData.IsDBNULL(itemSelect.FFRespon,"")}',
      //       N'${AccessData.IsDBNULL(itemSelect.FFGLAccount,"")}',
      //       '${AccessData.IsDBNULL(itemSelect.FFFromDate,"")} 0:0:0.0',
      //       '${AccessData.IsDBNULL(itemSelect.FFToDate,"")} 23:59:59.999',
      //       '${FYDate}',
      //       '${AtDate}',
      //       N'${AccessData.IsDBNULL(itemSelect.FFVendorNo,"")}',
      //       ${Typereports};`;
      // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      // if (h) {
      //   let list = h.value[0];
      //   if (list && list.length > 0) {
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
      //     setGLAccountDC(parseInt(AccessData.IsDBNULL(list[0].Debit_Credit, 0)));
      //     setGLAccountName(AccessData.IsDBNULL(list[0].AccountName, ""));
      //   }
      // }
      let strSQL = `[FM3001]`;
      let Params = ` N'${AccessData.IsDBNULL(itemSelect.FFSourceCode,"")}', 
            N'${AccessData.IsDBNULL(itemSelect.FFRespon,"")}',
            N'${AccessData.IsDBNULL(itemSelect.FFGLAccount,"")}',
            '${AccessData.IsDBNULL(itemSelect.FFFromDate,"")} 0:0:0.0',
            '${AccessData.IsDBNULL(itemSelect.FFToDate,"")} 23:59:59.999',
            '${FYDate}',
            '${AtDate}',
            N'${AccessData.IsDBNULL(itemSelect.FFVendorNo,"")}',
            ${Typereports}`;
      let h = await AccessData.APIExcuteStored(idsql, pwsql, strSQL,Params,0);
      if(h){
        let code = parseInt(h.code[0]);
        if(code===100 ||code===200){
          let list = h.data[0];
          if (list && list.length > 0) {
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
        <div className='flex flex-row flex-wrap w-full h-6 justify-center item-center'>
          <label className='font-normal'>{`Tài khoản: `}<b>{`${GLAccount + " - " + GLAccountName}`}</b></label>
        </div>
        <div className='flex flex-row w-full h-6 justify-center item-center'>
          <label className='font-normal'>{`Từ ngày: ${moment(itemSelect.FFFromDate).format("DD/MM/YYYY")} đến ngày: ${moment(itemSelect.FFToDate).format("DD/MM/YYYY")}`}</label>
        </div>
      </>
    );
  }

  const HeaderRow = () => {
    return (
        <>
          <tr>
            <th rowSpan="2" className={`text-center ${ListWColumn.col8}`}>{`Mã NCC`}</th>
            <th rowSpan="2" className={`text-center ${ListWColumn.col32}`}>{`Tên NCC`}</th>
            <th colSpan="2" className={`text-center ${ListWColumn.col20}`}>{`Đầu kỳ`}</th>
            <th colSpan="2" className={`text-center ${ListWColumn.col20}`}>{`Phát sinh`}</th>
            <th colSpan="2" className={`text-center ${ListWColumn.col20}`}>{`Cuối kỳ`}</th>
          </tr>
          <tr>
            <th className={`text-center ${ListWColumn.col10}`}>{`Nợ`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Có`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Nợ`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Có`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Nợ`}</th>
            <th className={`text-center ${ListWColumn.col10}`}>{`Có`}</th>
          </tr>
        </>
      );
  }

  const ListWColumn = AccessData.ListWColumn;

  function GenerateRowsPrint(list) {
    return list.reduce(
      (acc, item, i) => {
        let DbAmountLCY = parseFloat(AccessData.IsDBNULL(item.x6, 0));
        let CrAmountLCY = parseFloat(AccessData.IsDBNULL(item.x5, 0));
        let BeginBalLCY = parseFloat(AccessData.IsDBNULL(item.x8, 0));
        let BeginD = 0;
        let BeginC = 0;
        let EndD = 0;
        let EndC = 0;

        if (GLAccountDC !== 2) {
          if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginD = Math.abs(BeginBalLCY);
            EndD = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          } else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginC = Math.abs(BeginBalLCY);
            EndD = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
          else if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginD = Math.abs(BeginBalLCY);
            EndC = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
          else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginC = Math.abs(BeginBalLCY);
            EndC = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
        } else {
          if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginD = BeginBalLCY;
            BeginC = 0;
            EndD = (BeginBalLCY + DbAmountLCY - CrAmountLCY);
            EndC = 0;
          }
          else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginD = 0;
            BeginC = -BeginBalLCY;
            EndD = (BeginBalLCY + DbAmountLCY - CrAmountLCY);
            EndC = 0;
          }
          else if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginD = BeginBalLCY;
            BeginC = 0;
            EndD = 0;
            EndC = -(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
          else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginD = 0;
            BeginC = -BeginBalLCY;
            EndD = 0;
            EndC = -(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
        }
        acc.totalBeginD += BeginD;
        acc.totalBeginC += BeginC;
        acc.totalD += DbAmountLCY;
        acc.totalC += CrAmountLCY;
        acc.totalEndD += EndD;
        acc.totalEndC += EndC;
        acc.rowsP.push(
          <tr key={i}>
            <td className={`${ListWColumn.col8}`}>{AccessData.IsDBNULL(item.VendorNo, "")}</td>
            <td className={`${ListWColumn.col32}`}>{AccessData.IsDBNULL(item.VendorName, "")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(BeginD, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(BeginC, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(DbAmountLCY, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(CrAmountLCY, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(EndD, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(EndC, 0, ",")}</td>
          </tr>
        );

        return acc;
      },
      {
        rowsP: [],
        totalBeginD: 0,
        totalBeginC: 0,
        totalD: 0,
        totalC: 0,
        totalEndD: 0,
        totalEndC: 0,
      }
    );
  }
  function GenerateRowsShow(list) {
    return list.reduce(
      (acc, item, i) => {
        let DbAmountLCY = parseFloat(AccessData.IsDBNULL(item.x6, 0));
        let CrAmountLCY = parseFloat(AccessData.IsDBNULL(item.x5, 0));
        let BeginBalLCY = parseFloat(AccessData.IsDBNULL(item.x8, 0));
        let BeginD = 0;
        let BeginC = 0;
        let EndD = 0;
        let EndC = 0;

        if (GLAccountDC !== 2) {
          if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginD = Math.abs(BeginBalLCY);
            EndD = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          } else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginC = Math.abs(BeginBalLCY);
            EndD = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
          else if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginD = Math.abs(BeginBalLCY);
            EndC = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
          else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginC = Math.abs(BeginBalLCY);
            EndC = Math.abs(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
        } else {
          if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginD = BeginBalLCY;
            BeginC = 0;
            EndD = (BeginBalLCY + DbAmountLCY - CrAmountLCY);
            EndC = 0;
          }
          else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) >= 0) {
            BeginD = 0;
            BeginC = -BeginBalLCY;
            EndD = (BeginBalLCY + DbAmountLCY - CrAmountLCY);
            EndC = 0;
          }
          else if (BeginBalLCY >= 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginD = BeginBalLCY;
            BeginC = 0;
            EndD = 0;
            EndC = -(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
          else if (BeginBalLCY < 0 && (BeginBalLCY + DbAmountLCY - CrAmountLCY) < 0) {
            BeginD = 0;
            BeginC = -BeginBalLCY;
            EndD = 0;
            EndC = -(BeginBalLCY + DbAmountLCY - CrAmountLCY);
          }
        }
        acc.rowsS.push(
          <tr key={i}>
            <td className={`${ListWColumn.col8}`}>{AccessData.IsDBNULL(item.VendorNo, "")}</td>
            <td className={`${ListWColumn.col32}`}>{AccessData.IsDBNULL(item.VendorName, "")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(BeginD, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(BeginC, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(DbAmountLCY, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(CrAmountLCY, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(EndD, 0, ",")}</td>
            <td className={`${ListWColumn.col10} text-right`}>{AccessData.FormatCurrency(EndC, 0, ",")}</td>
          </tr>
        );

        return acc;
      },
      {
        rowsS: [],
      }
    );
  }


  const { rowsP, totalBeginD, totalBeginC,totalD, totalC, totalEndD, totalEndC } = GenerateRowsPrint(listDef);
  const { rowsS } = GenerateRowsShow(listDefFilter);
  const SummaryRow = () => {
    let stotalBeginD = 0;
    let stotalBeginC = 0;
    let stotalD = 0;
    let stotalC = 0;
    let stotalEndD = 0;
    let stotalEndC = 0;
    if (GLAccountDC !== 2) {
      if (totalBeginD < 0) {
        stotalBeginD = 0;
        stotalBeginC = Math.abs(totalBeginD);
        stotalD = totalD;
        stotalC = totalC;
        stotalEndD = 0;
        stotalEndC = Math.abs(totalBeginD + totalD - totalC);
      } else {
        stotalBeginD = Math.abs(totalBeginD);
        stotalBeginC = 0;
        stotalD = totalD;
        stotalC = totalC;
        stotalEndD = Math.abs(totalBeginD + totalD - totalC);
        stotalEndC = 0;
      }
    }
    else {
      stotalBeginD = Math.abs(totalBeginD);
      stotalBeginC = Math.abs(totalBeginC);
      stotalD = totalD;
      stotalC = totalC;
      stotalEndD = Math.abs(totalEndD);
      stotalEndC = Math.abs(totalEndC);
    }
    return (
      <tr>
        <td colSpan={2} className={`${ListWColumn.col40} text-right font-bold`}>{`Tổng cộng: `}</td>
        <td className={`${ListWColumn.col10} text-right font-bold`}>{AccessData.FormatCurrency(stotalBeginD, 0, ",")}</td>
        <td className={`${ListWColumn.col10} text-right font-bold`}>{AccessData.FormatCurrency(stotalBeginC, 0, ",")}</td>
        <td className={`${ListWColumn.col10} text-right font-bold`}>{AccessData.FormatCurrency(stotalD, 0, ",")}</td>
        <td className={`${ListWColumn.col10} text-right font-bold`}>{AccessData.FormatCurrency(stotalC, 0, ",")}</td>
        <td className={`${ListWColumn.col10} text-right font-bold`}>{AccessData.FormatCurrency(stotalEndD, 0, ",")}</td>
        <td className={`${ListWColumn.col10} text-right font-bold`}>{AccessData.FormatCurrency(stotalEndC, 0, ",")}</td>
      </tr>
    );
  }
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
  const [GLAccount, setGLAccount] = useState([]);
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
              <Report type={0} hideClose={1} namereport={"TỔNG HỢP CÔNG NỢ NHÀ CUNG CẤP"} 
                codereport={"FM3001"} 
                Title={"TỔNG HỢP CÔNG NỢ NHÀ CUNG CẤP"} params={{}}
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
                      <div className={` w-full overflow-auto my-2 flex items-start`}>
                        <table border="1" id="TableReport" cellPadding="5" className="w-full h-auto print:table table-auto border-collapse">
                          <thead>
                            {HeaderRow()}
                          </thead>
                          {listDef && listDef.length > 0 ?
                            <tbody>
                              {rowsS}
                            </tbody>
                            : <></>}
                          {listDef && listDef.length > 0 ?
                            <thead>
                              {SummaryRow()}
                            </thead>
                            : <></>}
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
                        {listDef && listDef.length > 0 ?
                          <thead>
                            {SummaryRow()}
                          </thead>
                          : <></>} 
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
export default ExcuteFM3001;
