import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import ModalPrint from "../../../../Common/ModalPrint";
import Report from "../../../../Views/Reports/Report";
import moment from "moment";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { useEffect, useState } from "react";
import Pagination from "../../../../Views/Pagination/Pagination";

function SuggestedPaymentPrint({
  itemSelect,
  listLine
}) {
  const { setLoading } = useAppContext();
  const location = useLocation();
  const { 
    id: idsql, pw: pwsql//, UserID: userID 
    ,PageRecord:PageRecord
  } = location.state.params.tb[0];  
  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const DocumentDate = moment(itemSelect.DocumentDate);
  const year = DocumentDate.year();         // Năm, ví dụ: 2025
  const month = DocumentDate.month() + 1;  // Tháng (0-11) => cần +1 để đúng (1-12)
  const day = DocumentDate.date();
  //const [sumAmount,setSumAmount] = useState(0);

  const GeneralInfo = () => {
    return (
      <>
        <div className='flex flex-row w-full h-5 justify-center mb-1'>
          <label className='font-normal'>{`Ngày ${day} tháng ${month} năm ${year}`}</label>
        </div>
        <div className='flex flex-row w-full h-5 item-center'>
          <label className='font-normal'>{`Họ và tên người đề nghị thanh toán: `}<b>{`${AccessData.IsDBNULL(itemSelect.PurchaserName, "")}`}</b></label>
        </div>
        <div className='flex flex-row w-full h-5 item-center'>
          <label className='font-normal'>{`Bộ phận: `}{`${AccessData.IsDBNULL(itemSelect.DepartmentName, "")}`}</label>
        </div>
        <div className='flex flex-row w-full h-5 item-center'>
          <label className='font-normal'>{`Nội dung thanh toán: `}{`${AccessData.IsDBNULL(itemSelect.PostingDescription, "")}`}</label>
        </div>
        <div className='flex flex-row w-full h-5 item-center'>
          <label className='font-normal'>{`Hình thức thanh toán:`}</label>
          <div className='flex flex-row h-full item-end justify-end ml-10'>
            <MdOutlineCheckBoxOutlineBlank size={18} color='#07008a' />
          </div>
          <label className='font-normal'>{` Chuyển khoản`}</label>
          <div className='flex flex-row h-full item-end justify-end ml-10'>
            <MdOutlineCheckBoxOutlineBlank size={18} color='#07008a' />
          </div>
          <label className='font-normal'>{` Tiền mặt`}</label>
        </div>
        <div className='flex flex-row w-full h-6 mt-1 justify-center'>
          <label className='font-bold'>{`Chi tiết đề nghị thanh toán`}</label>
        </div>
      </>
    );
  }

  const HeaderRow = () => {
    return (
      <tr>
        <th className='text-center min-w-10 max-w-10 w-10'>{"STT"}</th>
        <th className='text-center min-w-80 max-w-80 w-80'>{"Diễn giải"}</th>
        <th className='text-center min-w-32 max-w-32 w-32'>{"Số tiền (" + AccessData.IsDBNULL(itemSelect.CurrencyCode, "VNĐ") + ")"}</th>
        <th className='text-center min-w-20 max-w-20 w-20'>{"Chứng từ"}<br />{"kèm theo"}</th>
        <th className='text-center min-w-20 max-w-20 w-20'>{"Ghi chú"}</th>
      </tr>
    );
  }

  function GenerateRowsPrint(list) {
    return list.reduce(
      (acc, item, i) => {      
        let Amount = parseFloat(item.Amount);
        acc.sumAmount += Amount;  
        acc.rowsP.push(
          <tr key={i + 1}>
            <td className='min-w-10 max-w-10 w-10'>{i + 1}</td>
            <td className='min-w-80 max-w-80 w-80'>{AccessData.IsDBNULL(item.Description, "")}</td>
            <td className='min-w-32 max-w-32 w-32 text-right'>{AccessData.FormatCurrency(Amount, 0, ",")}</td>
            <td className='min-w-20 max-w-20 w-20'>{AccessData.IsDBNULL(item.PaytoAddress, "")}</td>
            <td className='min-w-20 max-w-20 w-20'>{AccessData.IsDBNULL(item.Description2, "")}</td>
          </tr>
        );
        return acc;
      },
      {
        rowsP: [],
        sumAmount:0
      }
    );
  }
  function GenerateRowsShow(list) {
    return list.reduce(
      (acc, item, i) => {     
        let Amount = parseFloat(item.Amount);   
        acc.rowsS.push(
          <tr key={i + 1}>
            <td className='min-w-10 max-w-10 w-10'>{i + 1}</td>
            <td className='min-w-80 max-w-80 w-80'>{AccessData.IsDBNULL(item.Description, "")}</td>
            <td className='min-w-32 max-w-32 w-32 text-right'>{AccessData.FormatCurrency(Amount, 0, ",")}</td>
            <td className='min-w-20 max-w-20 w-20'>{AccessData.IsDBNULL(item.PaytoAddress, "")}</td>
            <td className='min-w-20 max-w-20 w-20'>{AccessData.IsDBNULL(item.Description2, "")}</td>
          </tr>
        );
        return acc;
      },
      {
        rowsS: [],
      }
    );
  }
  const { rowsP, sumAmount } = GenerateRowsPrint(listDef);
  const { rowsS } = GenerateRowsShow(listDefFilter);

  const FooterRow = () => {
    return(
      <>
        <div className='flex flex-row w-full py-[2px]'>
          <label className=''>{`Số tiền đề nghị thanh toán:`}<span className='font-bold ml-20'>{AccessData.FormatCurrency(sumAmount, 0, ",")}</span></label>
        </div>
        <div className='flex flex-row w-full py-[2px]'>
          <label className='font-bold italic'>{`Bằng chữ: `}<span className='font-bold italic'>{AccessData.ReadingCurrency(sumAmount)}</span></label>
        </div>
        <div className='flex flex-row w-full h-2'></div>
        <div className='flex flex-row w-full justify-around'>
          <div className='flex flex-row justify-center'>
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
          <div className='flex flex-row justify-center'>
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
          <div className='flex flex-row justify-center'>
            <label className='text-center'><b>{`Trưởng Bộ Phận`}</b>
              <br />
              <span className='italic'>{`(Ký, họ tên)`}</span>
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <span className='italic font-bold'>{AccessData.IsDBNULL(itemSelect.UserName1, "")}</span>
            </label>
          </div>
          <div className='flex flex-row justify-center'>
            <label className='text-center'><b>{`Người đề nghị thanh toán`}</b>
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
      </>
    );
  }

  const SummaryRow = () => {     
     return (
       <>
         <tr>
           <td className='min-w-10 max-w-10 w-10 h-7'>{" "}</td>
           <td className='min-w-80 max-w-80 w-80 h-7'>{" "}</td>
           <td className='min-w-32 max-w-32 w-32 h-7 text-right'>{" "}</td>
           <td className='min-w-20 max-w-20 w-20 h-7'>{" "}</td>
           <td className='min-w-20 max-w-20 w-20 h-7'>{" "}</td>
         </tr>
         <tr>
           <td className='min-w-10 max-w-10 w-10'>{" "}</td>
           <td className='min-w-80 max-w-80 w-80 font-bold text-center'>{"TỔNG CỘNG"}</td>
           <td className='min-w-32 max-w-32 w-32 font-bold text-right'>{AccessData.FormatCurrency(sumAmount, 0, ",")}</td>
           <td className='min-w-20 max-w-20 w-20'>{" "}</td>
           <td className='min-w-20 max-w-20 w-20'>{" "}</td>
         </tr>
         <tr>
           <td className='min-w-10 max-w-10 w-10'>{" "}</td>
           <td className='min-w-80 max-w-80 w-80 font-bold text-center'>{"TẠM ỨNG"}</td>
           <td className='min-w-32 max-w-32 w-32 font-bold text-right'>{AccessData.FormatCurrency(itemSelect.AdvanceAmount, 0, ",")}</td>
           <td className='min-w-20 max-w-20 w-20'>{" "}</td>
           <td className='min-w-20 max-w-20 w-20'>{" "}</td>
         </tr>
         <tr>
           <td className='min-w-10 max-w-10 w-10'>{" "}</td>
           <td className='min-w-80 max-w-80 w-80 font-bold text-center'>{"HOÀN ỨNG"}</td>
           <td className='min-w-32 max-w-32 w-32 font-bold text-right'>{AccessData.FormatCurrency(parseFloat(itemSelect.AdvanceAmount) - parseFloat(sumAmount), 0, ",")}</td>
           <td className='min-w-20 max-w-20 w-20'>{" "}</td>
           <td className='min-w-20 max-w-20 w-20'>{" "}</td>
         </tr>
       </>
      );
  }
  const [PageF, setPageF] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const GetListDef = async (list) =>{
    if (list) {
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

  // const LoadDataHeader =async (item) => {
  //   setLoading(true);
  //   let strSQL = `SELECT TOP 1 [Code],[Description] [Name],[Type],[Address],[Phone No_] [PhoneNo],[VAT Registration No_] [VATRegistrationNo],[Website],[E-Mail] [EMail] FROM [Source Code];`;
  //   let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
  //   if (h) {
  //     let list = h.value[0];
  //     if (list) {
  //       let item = list[0];
  //     }
  //   }
  //   setLoading(false);
  // }



  useEffect(() => {
    (async () => {
      await GetListDef(listLine);

    })();
  }, [itemSelect, listLine]);

  return (
    <ModalPrint>
      <ModalPrint.Open
        className="cursor-pointer text-blue-800 font-medium flex items-center justify-center px-2 py-1 mb-1 rounded-sm hover:bg-blue-200"
        title={"In phiếu"}
        opens="printing"
      ></ModalPrint.Open>
      <ModalPrint.Body
        name="printing"
        title="In phiếu"
      >
        <>        
          {listLine && listLine.length > 0 ? (
            <Report type={0} hideClose={1} namereport={"GIẤY ĐỀ NGHỊ THANH TOÁN"} 
              SourceType={AccessData.IsDBNULL(itemSelect.SourceType,0)}
              codereport={parseInt(AccessData.IsDBNULL(itemSelect.SourceType,0))===0?"DEC-TCKT-BM002":"AVT-TCKT-BM002"} 
              Title={"GIẤY ĐỀ NGHỊ THANH TOÁN SỐ #" + AccessData.IsDBNULL(itemSelect.No, "")} params={{}}
              ContentShow={
                <>                 
                  {GeneralInfo()}
                  <div className='flex flex-row w-full my-1 justify-center'>
                    <div className='flex ml-auto'>
                      <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                    </div>
                  </div>
                  <table className="w-full h-auto">
                    <thead>
                      {HeaderRow()}
                    </thead>
                    <tbody>
                      {rowsS}
                      {SummaryRow()}
                    </tbody>
                  </table>
                  <div className='flex flex-row w-full h-2'></div>
                  {FooterRow()}                  
                  <div className='flex flex-row w-full h-2'></div>
                </>
              }
              ContentPrint={
                <>
                  {GeneralInfo()}
                  <table className="w-full h-auto">
                    <thead>
                      {HeaderRow()}
                    </thead>
                    <tbody>                      
                      {rowsP}
                      {SummaryRow()}
                    </tbody>
                  </table>
                  <div className='flex flex-row w-full h-2'></div>
                  {FooterRow()}                  
                </>
              }
            />

          ) : (null)}
        </>
      </ModalPrint.Body>
    </ModalPrint>
  );
}
export default SuggestedPaymentPrint;
