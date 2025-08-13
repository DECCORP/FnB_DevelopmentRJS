import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Report from "../../../../Views/Reports/Report";
import ModalPrint from "../../../../Common/ModalPrint";
import { useState } from "react";
import moment from "moment";
import Pagination from "../../../../Views/Pagination/Pagination";

function ExcuteIV1113({
  itemSelect,
  ResetFilter
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, PageRecord:PageRecord } = location.state.params.tb[0];

  const [Location, setLocation] = useState('');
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
    else if (!itemSelect.FFRespon||itemSelect.FFRespon==="") {
      code = "error";
      ms = "Lỗi chưa chọn trung tâm phân phối";
    }
    else if (!itemSelect.FFLocationCode||itemSelect.FFLocationCode==="") {
      code = "error";
      ms = "Lỗi chưa chọn kho";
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
      setLocation(String(itemSelect.FFLocationCode).replace(/\|/g, ','));
      let FYDate = `2000-01-01 0:0:0`;
      let AtDate = moment(itemSelect.FFFromDate).add(-1, 'days').format("YYYY-MM-DD 23:59:59:999");
      let strSQL = `EXEC [IV1113] N'${AccessData.IsDBNULL(itemSelect.FFSourceCode,"")}', 
            N'${AccessData.IsDBNULL(itemSelect.FFRespon,"")}',
            N'${AccessData.IsDBNULL(itemSelect.FFLocationCode,"")}',
            N'${AccessData.IsDBNULL(itemSelect.FFCategory,"")}',
            N'${AccessData.IsDBNULL(itemSelect.FFItemNo,"")}',
            N'${AccessData.IsDBNULL(itemSelect.FFLotNo,"")}',
            N'${AccessData.IsDBNULL(itemSelect.FFVariant,"")}',
            '${AccessData.IsDBNULL(itemSelect.FFFromDate,"")} 0:0:0.0',
            '${AccessData.IsDBNULL(itemSelect.FFToDate,"")} 23:59:59.999',
            '${FYDate}',
            '${AtDate}';`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h) {
        let list = h.value[0];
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
    return(
      <>
        <div className='flex flex-row flex-wrap w-full h-6 justify-center item-center'>
          <label className='font-normal'>{`Kho: `}<b>{`${Location}`}</b></label>
        </div>
        <div className='flex flex-row w-full h-6 justify-center item-center'>
          <label className='font-normal'>{`Từ ngày: ${moment(itemSelect.FFFromDate).format("DD/MM/YYYY")} đến ngày: ${moment(itemSelect.FFToDate).format("DD/MM/YYYY")}`}</label>
        </div>
        <div className='flex flex-row w-full h-2 justify-center item-center'></div>
      </>
    );
  }

  const HeaderRow = () => {
    return (
      <tr>
        <th className={`text-center ${ListWColumn.col5}`}>{`Mã`}</th>
        <th className={`text-center ${ListWColumn.col20}`}>{`Tên`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`ĐVT`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`Số lô`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`HSD`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`Slg Đầu kỳ`}</th>
        <th className={`text-center ${ListWColumn.col10}`}>{`TT Đầu kỳ`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`Slg Nhập`}</th>
        <th className={`text-center ${ListWColumn.col10}`}>{`TT Nhập`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`Slg Xuất`}</th>
        <th className={`text-center ${ListWColumn.col10}`}>{`TT Xuất`}</th>
        <th className={`text-center ${ListWColumn.col5}`}>{`Slg Tồn`}</th>
        <th className={`text-center ${ListWColumn.col10}`}>{`TT Tồn`}</th>
      </tr>
    );
  }

  const ListWColumn = AccessData.ListWColumn;
  
  function GenerateRowsPrint(list) {
    return list.reduce(
      (acc, item, i) => {
        let SalesQtyper = parseFloat(AccessData.IsDBNULL(item.SalesQtyper, 0));
        if (!SalesQtyper || SalesQtyper === 0) {
          SalesQtyper = 1;
        }
        let InQuantity = parseFloat(AccessData.IsDBNULL(item.InQuantity, 0)) / SalesQtyper;
        let InCostActualLCY = parseFloat(AccessData.IsDBNULL(item.InCostActualLCY, 0));
        let OutQuantity = parseFloat(AccessData.IsDBNULL(item.OutQuantity, 0)) / SalesQtyper;
        let OutCostActualLCY = parseFloat(AccessData.IsDBNULL(item.OutCostActualLCY, 0));
        let BeginQuantity = parseFloat(AccessData.IsDBNULL(item.BeginQuantity, 0)) / SalesQtyper;
        let BeginAmountLCY = parseFloat(AccessData.IsDBNULL(item.BeginAmountLCY, 0)) / SalesQtyper;
        let InAmountLCY = InQuantity * InCostActualLCY;
        let OutAmountLCY = OutQuantity * OutCostActualLCY;
        let EndQuantity = BeginQuantity + InQuantity - OutQuantity;
        let EndAmountLCY = BeginAmountLCY + InAmountLCY - OutAmountLCY;
        acc.totalBeginQ += BeginQuantity;
        acc.totalBeginA += BeginAmountLCY;
        acc.totalInQ += InQuantity;
        acc.totalInA += InAmountLCY;
        acc.totalOutQ += OutQuantity;
        acc.totalOutA += OutAmountLCY;
        acc.totalEndQ += EndQuantity;
        acc.totalEndA += EndAmountLCY;
        acc.rowsP.push(
          <tr key={i}>
            <td className={`${ListWColumn.col5}`}>{AccessData.IsDBNULL(item.ItemNo, "")}</td>
            <td className={`${ListWColumn.col20}`}>{AccessData.IsDBNULL(item.ItemName, "")}</td>
            <td className={`${ListWColumn.col5}`}>{AccessData.IsDBNULL(item.SalesUnitName, "")}</td>
            <td className={`${ListWColumn.col5}`}>{AccessData.IsDBNULL(item.LotNo, "")}</td>
            <td className={`text-center ${ListWColumn.col5}`}>{moment(item.ExpirationDate).format("DD/MM/YYYY")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(BeginQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(BeginAmountLCY, 0, ",")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(InQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(InAmountLCY, 0, ",")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(OutQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(OutAmountLCY, 0, ",")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(EndQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(EndAmountLCY, 0, ",")}</td>
          </tr>
        );
        return acc;
      },
      {
        rowsP: [],
        totalBeginQ: 0,
        totalBeginA: 0,
        totalInQ: 0,
        totalInA: 0,
        totalOutQ: 0,
        totalOutA: 0,
        totalEndQ: 0,
        totalEndA: 0
      }
    );
  }
  function GenerateRowsShow(list) {
    return list.reduce(
      (acc, item, i) => {
        let SalesQtyper = parseFloat(AccessData.IsDBNULL(item.SalesQtyper, 0));
        if (!SalesQtyper || SalesQtyper === 0) {
          SalesQtyper = 1;
        }
        let InQuantity = parseFloat(AccessData.IsDBNULL(item.InQuantity, 0)) / SalesQtyper;
        let InCostActualLCY = parseFloat(AccessData.IsDBNULL(item.InCostActualLCY, 0));
        let OutQuantity = parseFloat(AccessData.IsDBNULL(item.OutQuantity, 0)) / SalesQtyper;
        let OutCostActualLCY = parseFloat(AccessData.IsDBNULL(item.OutCostActualLCY, 0));
        let BeginQuantity = parseFloat(AccessData.IsDBNULL(item.BeginQuantity, 0)) / SalesQtyper;
        let BeginAmountLCY = parseFloat(AccessData.IsDBNULL(item.BeginAmountLCY, 0)) / SalesQtyper;
        let InAmountLCY = InQuantity * InCostActualLCY;
        let OutAmountLCY = OutQuantity * OutCostActualLCY;
        let EndQuantity = BeginQuantity + InQuantity - OutQuantity;
        let EndAmountLCY = BeginAmountLCY + InAmountLCY - OutAmountLCY;
        acc.rowsS.push(
          <tr key={i}>
            <td className={`${ListWColumn.col5}`}>{AccessData.IsDBNULL(item.ItemNo, "")}</td>
            <td className={`${ListWColumn.col20}`}>{AccessData.IsDBNULL(item.ItemName, "")}</td>
            <td className={`${ListWColumn.col5}`}>{AccessData.IsDBNULL(item.SalesUnitName, "")}</td>
            <td className={`${ListWColumn.col5}`}>{AccessData.IsDBNULL(item.LotNo, "")}</td>
            <td className={`text-center ${ListWColumn.col5}`}>{moment(item.ExpirationDate).format("DD/MM/YYYY")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(BeginQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(BeginAmountLCY, 0, ",")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(InQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(InAmountLCY, 0, ",")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(OutQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(OutAmountLCY, 0, ",")}</td>
            <td className={`text-right ${ListWColumn.col5}`}>{AccessData.FormatCurrency(EndQuantity, 2, ",")}</td>
            <td className={`text-right ${ListWColumn.col10}`}>{AccessData.FormatCurrency(EndAmountLCY, 0, ",")}</td>
          </tr>
        );
        return acc;
      },
      {
        rowsS: [],
      }
    );
  }

  const { rowsP, totalBeginQ, totalBeginA,totalInQ, totalInA, totalOutQ, totalOutA,totalEndQ, totalEndA } = GenerateRowsPrint(listDef);
  const { rowsS } = GenerateRowsShow(listDefFilter);

  const SummaryRow = () => {     
     return (
        <tr>
          <td colSpan={5} className={`${ListWColumn.col40} text-right font-bold`}>{`Tổng cộng: `}</td>
          <td className={`text-right font-bold ${ListWColumn.col5}`}>{AccessData.FormatCurrency(totalBeginQ, 2, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col10}`}>{AccessData.FormatCurrency(totalBeginA, 0, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col5}`}>{AccessData.FormatCurrency(totalInQ, 2, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col10}`}>{AccessData.FormatCurrency(totalInA, 0, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col5}`}>{AccessData.FormatCurrency(totalOutQ, 2, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col10}`}>{AccessData.FormatCurrency(totalOutA, 0, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col5}`}>{AccessData.FormatCurrency(totalEndQ, 2, ",")}</td>
          <td className={`text-right font-bold ${ListWColumn.col10}`}>{AccessData.FormatCurrency(totalEndA, 0, ",")}</td>
        </tr>
      );
  }
  const FooterRow = () => {
    return (
      <div className='flex flex-row w-full justify-around'>
        <div className='flex flex-row flex-wrap justify-center'>
          <label className='text-center w-full'>{` `}</label>
          <label className='text-center'><b>{`Thủ kho`}</b>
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
              <Report type={0} hideClose={1} namereport={"TỔNG HỢP NHẬP XUẤT TỒN KHO LÔ, HẠN DÙNG"} codereport={"IV1113"} Title={"TỔNG HỢP NHẬP XUẤT TỒN KHO LÔ, HẠN DÙNG"} params={{}}
                ContentShow={
                  <>
                    {GeneralInfo()}
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:hidden'>                      
                      <div className='flex flex-row w-full'>
                        <div className='flex ml-auto'>
                          <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                      </div>
                      <div className={` w-full overflow-auto my-2 flex items-start`}>
                        <table border="1" id="TableShow" cellPadding="5" className="table-auto w-full print:table border-collapse">
                          <thead className="sticky top-0 border-[#acacac] border-y">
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
export default ExcuteIV1113;
