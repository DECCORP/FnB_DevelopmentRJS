import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Report from "../../../../Views/Reports/Report";
import ModalPrint from "../../../../Common/ModalPrint";
import React, { useState } from "react";
import moment from "moment";
import VirtualTable from "../../../../Views/Reports/VirtualTable";

function ExcuteIV1113({
  itemSelect,
  ResetFilter
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
  const ListWColumnS = {
    colTongCong: 'w-[486px]',
    col1: 'w-[80px]',
    col2: 'w-[180px]',
    col3: 'w-[60px]',
    col4: 'w-[80px]',
    col5: 'w-[80px]',
    col6: 'w-[80px]',
    col7: 'w-[100px]',
    col8: 'w-[80px]',
    col9: 'w-[100px]',
    col10: 'w-[80px]',
    col11: 'w-[100px]',
    col12: 'w-[80px]',
    col13: 'w-[100px]',
    col14: 'w-[px]',
    col15: 'w-[px]',
    col16: 'w-[px]',
    col17: 'w-[px]',
    col18: 'w-[px]',
    col19: 'w-[px]',
    col20: 'w-[px]',
  };


  const [Location, setLocation] = useState('');
  const [listItem, setListItem] = useState([]);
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
            '${AccessData.IsDBNULL(itemSelect.FFFromDate,"")} 0:0:0:0',
            '${AccessData.IsDBNULL(itemSelect.FFToDate,"")} 23:59:59:999',
            '${FYDate}',
            '${AtDate}';`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h) {
        let list = h.value[0];
        setListItem(list);
      }
    }
    setLoading(false);
  };

  const HeaderRowPrint = () => {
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
  const HeaderRowShow = () => {
    return (
      <div className={`divclassTR ${AccessData.SCROLLBAR_WIDTH}`}>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col1}`}>{`Mã`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col2}`}>{`Tên`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col3}`}>{`ĐVT`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col4}`}>{`Số lô`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col5}`}>{`HSD`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col6}`}>{`Slg Đầu kỳ`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col7}`}>{`TT Đầu kỳ`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col8}`}>{`Slg Nhập`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col9}`}>{`TT Nhập`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col10}`}>{`Slg Xuất`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col11}`}>{`TT Xuất`}</div>
        <div className={`divclassTH border border-r-0 ${ListWColumnS.col12}`}>{`Slg Tồn`}</div>
        <div className={`divclassTH border ${ListWColumnS.col13}`}>{`TT Tồn`}</div>
      </div>
    );
  }

  const ListWColumn = AccessData.ListWColumn;

  
  function GenerateRows(listItem) {
    return listItem.reduce(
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
  const RowShow = React.memo(({ index, style, data }) => {
    const item = data[index];
    let SalesQtyper = parseFloat(AccessData.IsDBNULL(item.SalesQtyper, 0));
    if(!SalesQtyper || SalesQtyper===0){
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
    return (
      <div className='divclassTR' key={index} style={style}>
        <div className={`divclassTD border border-r-0 ${ListWColumnS.col1}`}>{AccessData.IsDBNULL(item.ItemNo, "")}</div>
        <div className={`divclassTD border border-r-0 ${ListWColumnS.col2}`}>{AccessData.IsDBNULL(item.ItemName, "")}</div>
        <div className={`divclassTD border border-r-0 ${ListWColumnS.col3}`}>{AccessData.IsDBNULL(item.SalesUnitName, "")}</div>
        <div className={`divclassTD border border-r-0 ${ListWColumnS.col4}`}>{AccessData.IsDBNULL(item.LotNo, "")}</div>
        <div className={`divclassTD border border-r-0 text-center ${ListWColumnS.col5}`}>{moment(item.ExpirationDate).format("DD/MM/YYYY")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col6}`}>{AccessData.FormatCurrency(item.BeginQuantity, 2, ",")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col7}`}>{AccessData.FormatCurrency(BeginAmountLCY, 0, ",")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col8}`}>{AccessData.FormatCurrency(item.InQuantity, 2, ",")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col9}`}>{AccessData.FormatCurrency(InAmountLCY, 0, ",")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col10}`}>{AccessData.FormatCurrency(item.OutQuantity, 2, ",")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col11}`}>{AccessData.FormatCurrency(OutAmountLCY, 0, ",")}</div>
        <div className={`divclassTD border border-r-0 justify-end ${ListWColumnS.col12}`}>{AccessData.FormatCurrency(EndQuantity, 2, ",")}</div>
        <div className={`divclassTD border justify-end ${ListWColumnS.col13}`}>{AccessData.FormatCurrency(EndAmountLCY, 0, ",")}</div>
      </div>
    );
  });

  const { rowsP, totalBeginQ, totalBeginA,totalInQ, totalInA, totalOutQ, totalOutA,totalEndQ, totalEndA } = GenerateRows(listItem);

  const SummaryRowShow = () => {     
     return (
       <div className={`divclassTR ${AccessData.SCROLLBAR_WIDTH}`}>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 ${ListWColumnS.colTongCong}`}>{``}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col6}`}>{AccessData.FormatCurrency(totalBeginQ, 2, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col7}`}>{AccessData.FormatCurrency(totalBeginA, 0, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col8}`}>{AccessData.FormatCurrency(totalInQ, 2, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col9}`}>{AccessData.FormatCurrency(totalInQ, 2, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col10}`}>{AccessData.FormatCurrency(totalOutQ, 2, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col11}`}>{AccessData.FormatCurrency(totalOutA, 0, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border border-r-0 justify-end font-bold ${ListWColumnS.col12}`}>{AccessData.FormatCurrency(totalEndQ, 2, ",")}</div>
         <div className={`divclassTD bg-[#edf6ff] border justify-end font-bold ${ListWColumnS.col13}`}>{AccessData.FormatCurrency(totalEndA, 0, ",")}</div>
       </div>
      );
  }
  const SummaryRowPrint = () => {     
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
    setListItem([]);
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
                    <div className='flex flex-row flex-wrap w-full h-6 justify-center item-center'>
                      <label className='font-normal'>{`Kho: `}<b>{`${Location}`}</b></label>
                    </div>
                    <div className='flex flex-row w-full h-6 justify-center item-center'>
                      <label className='font-normal'>{`Từ ngày: ${moment(itemSelect.FFFromDate).format("DD/MM/YYYY")} đến ngày: ${moment(itemSelect.FFToDate).format("DD/MM/YYYY")}`}</label>
                    </div>
                    <div className='flex flex-row w-full h-2 justify-center item-center'></div>
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:block'>
                      <VirtualTable data={listItem} itemSelect={itemSelect} Row={RowShow} SummaryRow={SummaryRowShow} Header={HeaderRowShow} />
                      <div className='flex flex-row w-full h-4'></div>
                      {FooterRow()}
                    </div>
                  </>
                    // <>{rowsS}</>
                }
                ContentPrint={
                  <>
                    <div className='flex flex-row flex-wrap w-full h-6 justify-center item-center'>
                      <label className='font-normal'>{`Kho: `}<b>{`${Location}`}</b></label>
                    </div>
                    <div className='flex flex-row w-full h-6 justify-center item-center'>
                      <label className='font-normal'>{`Từ ngày: ${moment(itemSelect.FFFromDate).format("DD/MM/YYYY")} đến ngày: ${moment(itemSelect.FFToDate).format("DD/MM/YYYY")}`}</label>
                    </div>
                    <div className='flex flex-row w-full h-2 justify-center item-center'></div>
                    <div className='flex flex-row flex-wrap w-full h-auto justify-center item-center print:block'>
                      <table border="1" id="TableReport" cellPadding="5" className="w-full h-auto print:table table-auto border-collapse">
                        <thead>
                          {HeaderRowPrint()}                          
                        </thead>
                        <tbody>
                          {rowsP}
                        </tbody>
                        {listItem && listItem.length > 0 ?
                          <thead>
                            {SummaryRowPrint()}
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
