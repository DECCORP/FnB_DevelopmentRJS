// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";
import { GrClose } from "react-icons/gr";
import { useEffect, useState } from 'react';
import { debounce } from "lodash";
import moment from "moment";
import RowInput from "../../../../Views/RowInput/RowInput";
import { strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";
import CurrencyInput from "react-currency-input-field";
// import InputSearchList from "../../../../Views/RowInput/InputSearchList";
function MakePurchaseInvoice({ itemSelect, GetListParent, ReloadDataSelected, PageP, Type }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID, LocationCode: LocationCode, PageRecord: PageRecord } = location.state.params.tb[0];

  // const tb = "Purchase Order Header";
  // const tbLine = "Purchase Order Line";

  const n = moment(new Date()).format('YYYY-MM-DD');
  const [param, setParam] = useState({
    FVendorNo: "",
    FVendorName: "",
    FDocumentNo: "",
    FDescription: "",
    FPostingDate: n,
    FDocumentDate: n,
    FFExternalDocumentNo:"",
  });
  const ResetColumnValue = async () => {
    setParam((pre) => ({
      ...pre,
      FVendorNo: AccessData.IsDBNULL(itemSelect.PaytoVendorNo, ""),
      FVendorName: AccessData.IsDBNULL(itemSelect.FPaytoVendorName, ""),
      FDocumentNo: AccessData.IsDBNULL(itemSelect.No, ""),
      FDescription: "",
      FPostingDate: n,
      FDocumentDate: n,
      FFExternalDocumentNo:"",
    }));
  }

  const [showModal, setShowModal] = useState(false);
  const [typeModal, setTypeModal] = useState('');
  const [typeWModal, setTypeWModal] = useState('');
  const [titleModal, setTitleModal] = useState('');
  
  const OpenModal = async (type, title, content, typeW, item) => {
    if (type !== "d") {
      setShowModal(true);
      setTypeModal(type);
      setTitleModal(title);
      setTypeWModal(typeW.toLowerCase());
    }
    if(type===1){           
      await ResetColumnValue();
      await GetListDef(itemSelect.No);
      let h = await AccessData.GetListVendor(idsql, pwsql, "");
      if (h) {
        setListVendor(h.value[0]);
      }
    }
  }
  const CloseModal = () => {
    setShowModal(false);
    setTypeModal('');
    setTitleModal('');
    setTypeWModal('');
  }
  const ReturnModal = () => {
    if (typeModal === 1) {
      return (
        <div className="modaldiv3">
          <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
            <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
            <button className="btnCloseModal"
              onClick={() => { CloseModal(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
            </button>
          </div>
          <div className="relative flex h-[calc(100vh-120px)] overflow-x-auto py-3 items-start justify-start w-[calc(100vw-20px)] flex-wrap px-1">
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full'>
              <RowInput valueinput={param.FVendorNo} List={listVendor} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 1, kind: "selectwitem", id: "FFRowInput1", mode: "",
                title: "Công nợ NCC",require:" (*)", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />  
              <RowInput valueinput={param.FFExternalDocumentNo} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 2, kind: "input", id: "FFRowInput2", mode: "",
                title: "Hóa đơn VAT",require:" (*)", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FDocumentDate} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 3, kind: "date", id: "FFRowInput3", mode: "",
                title: "Ngày hóa đơn", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />              
              <RowInput valueinput={param.FPostingDate} List={null} type={0} params={{
                readOnly: true, showSearch: true, allowClear: false, type: 4, kind: "date", id: "FFRowInput4", mode: "",
                title: "Ngày ghi sổ", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />              
              <RowInput valueinput={param.FDescription} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 6, kind: "textarea", id: "FFRowInput5", mode: "",
                title: "Ghi chú", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
            </div>
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full h-[calc(100vh-280px)] overflow-auto'>
              <table className="w-full table-auto">
                <thead className="sticky top-0">
                  <tr>
                    <th className='colnowrap'></th>
                    <th className='colnowrap'>Mã hàng</th>
                    <th className='colnowrap'>Tên hàng hóa</th>
                    <th className='colnowrap'>Loại</th>
                    <th className='colnowrap'>ĐVT</th>
                    <th className='colnowrap'>Số lô</th>
                    <th className='colnowrap'>Hạn dùng</th>
                    <th className='colnowrap'>Số lượng</th>
                    <th className='colnowrap'>Slg đã tạo</th>
                    <th className='colnowrap'>Slg đã nhập kho</th>
                    <th className='colnowrap'>Slg tạo hóa đơn</th>
                  </tr>
                </thead>
                <tbody>
                  {listDef &&
                    listDef.map((item, i) => {
                      let cs = '';
                      let DocType = AccessData.IsDBNULL(item.DocumentType, 0);
                      let QtytoInvoice = parseFloat(item.QtytoInvoice);
                      if (QtytoInvoice > 0) {
                        cs = "bg-green-100 text-blue-800";
                      }
                      let DesType = "";
                      for (let i = 0; i < ListDocumentType.length; i++) {
                        if (parseInt(ListDocumentType[i].value) === parseInt(DocType)) {
                          DesType = ListDocumentType[i].label;
                          break;
                        }
                      }
                      let QuantityInvoiced = parseFloat(item.QuantityInvoiced);
                      let rq = parseFloat(item.LotQuantity);
                        return (
                          <tr className={`${cs} `} key={i} onClick={() => { }}>
                            <td className={`w-10 min-w-10`}>{i + 1}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.No, '')}</td>
                            <td className='colnowrap'>{AccessData.IsDBNULL(item.ItemName, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(DesType, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.UOMName, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.LotNo, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{moment(item.ExpirationDate).format("DD/MM/yyyy")}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(rq, 2, ",")}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(QuantityInvoiced, 2, ",")}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(rq, 2, ",")}</td>
                            <td className='colnowrap text-right font-bold bg2Light2 w-32 min-w-32'>
                              <CurrencyInput readOnly={false} className={`appearance-none w-full px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent border-gray-400 border-b`}
                                value={QtytoInvoice} decimalsLimit={2}
                                onValueChange={(value, name, values) => { HandlerRowInputChange(value, 5, item); }} />
                            </td>
                          </tr>
                        );
                    })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="footerModal">
            <div className="flex flex-row items-center justify-center w-full">
              {/* {parseInt(RowID) > 0 &&  typeModal === 2 ? ( */}
              <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-5 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button" onClick={debounce(() => { handleSubmit(); }, 500)}>
                Chuyển hóa đơn
              </button>
              {/* ) : (null)} */}
            </div>
          </div>
        </div>
      );
    }
  }

  const HandlerRowInputChange = (value, type, item) => {    
    if (type === 1) {
      if(item){
        setParam((pre) => ({
          ...pre,
          FVendorNo: AccessData.IsDBNULL(value, ""),
          FVendorName: AccessData.IsDBNULL(item.item.Name, ""),
        }));
      }      
    }else if (type === 2) {
      setParam((pre) => ({
        ...pre,
        FFExternalDocumentNo: AccessData.IsDBNULL(value, "")
      }));
    }else if (type === 3) {
      setParam((pre) => ({
        ...pre,
        FDocumentDate: moment(value).format("yyyy-MM-DD")
      }));
    }
    else if (type === 6) {
      setParam((pre) => ({
        ...pre,
        FDescription: AccessData.IsDBNULL(value, "")
      }));
    }
    else if (type === 5) {
      if (listDef) {
        let list = listDef;
        let OrderQ = parseFloat(item.LotQuantity);
        let OrderQRed = parseFloat(item.QuantityInvoiced);
        if(OrderQ < OrderQRed + parseFloat(value)) {
          setNotic({
            result: "warning",
            message: `Bạn đã nhập vượt số lượng còn lại ${AccessData.FormatCurrency(parseFloat(OrderQ-OrderQRed),2,",")}`,
          });
          setListDef(list.map((item2) =>
            item2 === item ? { ...item2, QtytoInvoice: 0 } : item2
          ));
        } else {
          setListDef(list.map((item2) =>
            item2 === item ? { ...item2, QtytoInvoice: parseFloat(value) } : item2
          ));
        }
      }
    }
  }

  const OpenForm = async () => {
    await ResetColumnValue();
    OpenModal(1, `Chuyển hóa đơn mua hàng #${itemSelect.No}`, "", "", null);
  }

  const handleSubmit = async () => {
    setLoading(true); 
    let code = "";
    let ms = "";
    let newdt = listDef.filter((item)=>{
      return item.QtytoInvoice>0;
    });
    if(newdt?.length < 1){
      setNotic({
        result: "success",
        message: `Bạn chưa khai báo số lượng chi tiết để chuyển hóa đơn`,
      });
    }

    let jsondata = JSON.stringify(newdt);
    let h = await AccessData.APICopyPurchaseOrder2PurchaseInvoice(idsql, pwsql, itemSelect.No,param.FVendorNo,param.FFExternalDocumentNo,param.FDescription,param.FPostingDate,param.FDocumentDate,jsondata,userID);
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }

    if (code === 100 || code === 200) {
      setNotic({
        result: "success",
        message: `Bạn đã chuyển hóa đơn của đơn hàng ${itemSelect.No} thành công`,
      });
      await ReloadDataSelected(itemSelect.No);
      await GetListParent(PageP);
      await ResetColumnValue();
      CloseModal();
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: "Lỗi không thể chuyển hóa đơn.\r\n" + ms,
      });
      setLoading(false);
    }
    setLoading(false); 
  };

  const [listDef, setListDef] = useState([]);
  //const [textSearch, setTextSearch] = useState('');
  const ListDocumentType = strTypePOI;
  const GetListDef = async (docno) => {
    setLoading(true);
    //setTextSearch('');
    let strSQL = `
            SELECT a.[Document Type] [DocumentType]
            ,a.[Document No_] DocumentNo
            ,a.[Line No_] [LineNo]
            ,a.[No_] [No]
            ,p.[Lot No_] [LotNo],p.[Expiration Date] [ExpirationDate],p.[Quantity] [LotQuantity],p.[Source No_] [VariantCode]
            ,a.[Description] [Description]
            ,a.[Unit of Measure] UnitofMeasure
            ,a.[Quantity] Quantity
            ,a.[VAT %] VATPer
            ,a.[Amount] Amount
            ,a.[Amount Including VAT] AmountIncludingVAT
            ,a.[Quantity Received] QuantityReceived
            ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
            ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
            ,a.[VAT Amount] VATAmount
            ,a.[Unit Cost] UnitCost
            ,a.[Status] [Status]
            ,a.[VAT Base Amount] VATBaseAmount
            ,a.[Use Duplication List] UseDuplicationList
            ,a.[Purchasing Code] PurchasingCode
            ,i.[Name] ItemName
            ,a.[RowID] RowID
            ,a.[Unit Average] UnitAverage
            ,u.[Description] [UOMName]
            ,a.[Amt_ Rcd_ Not Invoiced (LCY)] AmtRcdNotInvoicedLCY
            ,a.[Amt_ Rcd_ Not Invoiced] AmtRcdNotInvoiced
            ,a.[Indirect Cost %] IndirectCostPer
            ,a.[Qty_ per Unit of Measure] [QtyperUnitofMeasure]
            ,a.[Line Amount] LineAmount
            ,a.[Line Discount Amount] [LineDiscountAmount]
            ,a.[Unit Cost (LCY)] UnitCostLCY
            ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY  
            ,a.[Outstanding Amount] OutstandingAmount                  
            ,a.[Buy-from Vendor No_] BuyfromVendorNo
            ,a.[Location Code] LocationCode
            ,isnull(r.[Quantity],0) [QuantityInvoiced]
            ,(p.[Quantity] - isnull(r.[Quantity],0)) [QtytoInvoice]
            FROM [Purchase Order Line] a
            LEFT JOIN [Item] i ON a.[No_] = i.[No_]
            LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.Code  
            LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
            JOIN [Item Journal Line Lot No_ Posted] p ON a.[Document No_]=p.[Applies-to Doc_ No_] AND a.[No_]=p.[Item No_] AND a.[Line No_]=p.[Line No_]
            LEFT JOIN (
                SELECT [Your Reference],SUM([Quantity]) [Quantity],[No_],[Order Line No_],[Lot No_],[Expiration Date],[Variant Code] FROM (
                    SELECT h.[Your Reference],l.[Quantity],l.[No_],l.[Order Line No_],l.[Lot No_],l.[Expiration Date],l.[Variant Code] FROM [Purchase Line] l JOIN [Purchase Header] h ON l.[Document No_]=h.[No_]
                    UNION ALL
                    SELECT h.[Your Reference],l.[Quantity],l.[No_],l.[Order Line No_],l.[Lot No_],l.[Expiration Date],l.[Variant Code] FROM [Purchase Invoice Line] l JOIN [Purchase Invoice Header] h ON l.[Document No_]=h.[No_]
                ) A GROUP BY [Your Reference],[No_],[Order Line No_],[Lot No_],[Expiration Date],[Variant Code] 
            ) r ON a.[Document No_]=r.[Your Reference] AND a.[No_] = r.[No_] AND a.[Line No_]=r.[Order Line No_] AND p.[Item No_] = r.[No_] AND p.[Lot No_]=r.[Lot No_] AND p.[Source No_]=r.[Variant Code] AND p.[Expiration Date]=r.[Expiration Date]
            WHERE a.[Document No_]=N'${docno}'
            ORDER BY a.[RowID]`;  
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setListDef(list);
      setLoading(false);
    }
    setLoading(false);
  }

  const [listVendor, setListVendor] = useState([]);

  useEffect(() => {
    (async () => {
      

    })();
  }, []);

  return (
    <>
      <Button type={1} item={null} hide={false} title={"Chuyển hóa đơn"}
        HandleButtonClick={OpenForm}
        params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />

      {showModal === true ? (
        <>
          <div className="modal py-2" id="md1">
            <div className="modaldiv2">
              {ReturnModal()}
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : (null)}
    </>
  );
}
export default MakePurchaseInvoice;
