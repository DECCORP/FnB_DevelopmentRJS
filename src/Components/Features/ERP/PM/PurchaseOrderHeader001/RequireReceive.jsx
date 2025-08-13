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
function RequireReceive({ itemSelect, GetListParent, ReloadDataSelected, PageP, Type }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID, LocationCode: LocationCode, PageRecord: PageRecord } = location.state.params.tb[0];

  // const tb = "Purchase Order Header";
  // const tbLine = "Purchase Order Line";

  const n = moment(new Date()).format('YYYY-MM-DD');
  const [param, setParam] = useState({
    FLocationCode: "",
    FVendorNo: "",
    FVendorName: "",
    FDocumentNo: "",
    FCrossReferenceNo: "",
    FDescription: "",
    FPostingDate: n,

  });
  const ResetColumnValue = async () => {
    setParam((pre) => ({
      ...pre,
      FLocationCode: AccessData.IsDBNULL(itemSelect.LocationCode, ""),
      FVendorNo: AccessData.IsDBNULL(itemSelect.BuyfromVendorNo, ""),
      FVendorName: AccessData.IsDBNULL(itemSelect.FBuyfromVendorName, ""),
      FDocumentNo: AccessData.IsDBNULL(itemSelect.No, ""),
      FCrossReferenceNo: "",
      FDescription: "",
      FPostingDate: n,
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
      await GetPurchaseSetup();      
      await ResetColumnValue();
      await GetListDef(itemSelect.No);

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
          <div className="relative flex h-[calc(100vh-120px)] overflow-x-auto py-3 items-start justify-start w-[calc(100vw-10px)] flex-wrap px-1">
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full'>
              <RowInput valueinput={param.FVendorNo + " " + param.FVendorName} List={null} type={0} params={{
                readOnly: true, showSearch: true, allowClear: false, type: 1, kind: "textarea", id: "FFRowInput1", mode: "",
                title: "Nhà cung cấp", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FLocationCode} List={ListLocation} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 2, kind: "select", id: "FFRowInput2", mode: "",
                title: "Kho nhập", require: " (*)", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FPostingDate} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 3, kind: "date", id: "FFRowInput3", mode: "",
                title: "Ngày nhập kho", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FCrossReferenceNo} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 4, kind: "input", id: "FFRowInput4", mode: "",
                title: "Số y/c", require: " (*)", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FDescription} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 6, kind: "textarea", id: "FFRowInput5", mode: "",
                title: "Ghi chú", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
            </div>
            {/* <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full'>
              <div className='flex ml-auto'>
                <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
              </div>
            </div>       */}
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full h-[calc(100vh-280px)] overflow-auto'>
              <table className="w-full table-auto">
                <thead className="sticky top-0">
                  <tr>
                    <th className='colnowrap'></th>
                    <th className='colnowrap'>Mã hàng</th>
                    <th className='colnowrap'>Tên hàng hóa</th>
                    <th className='colnowrap'>Loại</th>
                    <th className='colnowrap'>ĐVT</th>
                    <th className='colnowrap'>Số lượng</th>
                    <th className='colnowrap'>Slg đã tạo</th>
                    <th className='colnowrap'>Slg còn lại</th>
                    <th className='colnowrap'>Slg yêu cầu</th>
                  </tr>
                </thead>
                <tbody>
                  {listDef &&
                    listDef.map((item, i) => {
                      let cs = '';
                      let DocType = AccessData.IsDBNULL(item.DocumentType, 0);
                      let QtytoReceive = parseFloat(item.QtytoReceive);
                      if (QtytoReceive > 0) {
                        cs = "bg-green-100 text-blue-800";
                      }
                      let DesType = "";
                      for (let i = 0; i < ListDocumentType.length; i++) {
                        if (parseInt(ListDocumentType[i].value) === parseInt(DocType)) {
                          DesType = ListDocumentType[i].label;
                          break;
                        }
                      }
                      let OrderQuantityReceived = parseFloat(item.OrderQuantityReceived);
                      let Quantity = parseFloat(item.Quantity);
                      let rq = Quantity - OrderQuantityReceived;
                      if (Quantity * (1 + (QuantityTolerantPercent / 100)) > OrderQuantityReceived) {
                        return (
                          <tr className={`${cs} `} key={i} onClick={() => { }}>
                            <td className={`w-10 min-w-10`}>{i + 1}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.No, '')}</td>
                            <td className='colnowrap'>{AccessData.IsDBNULL(item.ItemName, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(DesType, '')}</td>
                            <td className='colnowrap w-32 min-w-32'>{AccessData.IsDBNULL(item.UOMName, '')}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(item.Quantity, 2, ",")}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(item.OrderQuantityReceived, 2, ",")}</td>
                            <td className='colnowrap text-right w-32 min-w-32'>{AccessData.FormatCurrency(rq, 2, ",")}</td>
                            <td className='colnowrap text-right font-bold bg2Light2 w-32 min-w-32'>
                              <CurrencyInput readOnly={false} className={`appearance-none w-full px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent border-gray-400 border-b`}
                                value={QtytoReceive} decimalsLimit={2}
                                onValueChange={(value, name, values) => { HandlerRowInputChange(value, 5, item); }} />
                            </td>
                          </tr>
                        );
                      }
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
                Cập nhật
              </button>
              {/* ) : (null)} */}
            </div>
          </div>
        </div>
      );
    }
  }

   const HandlerRowInputChange = (value, type, item) => {
    if (type === 2) {
      setParam((pre) => ({
        ...pre,
        FLocationCode: AccessData.IsDBNULL(value, "")
      }));
    }
    else if (type === 3) {
      setParam((pre) => ({
        ...pre,
        FPostingDate: moment(value).format("yyyy-MM-DD")
      }));
    }
    else if (type === 4) {
      setParam((pre) => ({
        ...pre,
        FCrossReferenceNo: AccessData.IsDBNULL(value, "")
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
        let OrderQ = parseFloat(item.Quantity);
        let OrderQRed = parseFloat(item.OrderQuantityReceived);
        if(OrderQ * (1 + (QuantityTolerantPercent/100)) < OrderQRed + parseFloat(value)) {
          setNotic({
            result: "warning",
            message: `Bạn đã nhập vượt số lượng còn lại ${AccessData.FormatCurrency((OrderQ * (1 + (QuantityTolerantPercent/100)))-OrderQRed,2,",")}`,
          });
          setListDef(list.map((item2) =>
            item2.RowID === item.RowID ? { ...item2, QtytoReceive: 0 } : item2
          ));
        } else {
          setListDef(list.map((item2) =>
            item2.RowID === item.RowID ? { ...item2, QtytoReceive: parseFloat(value) } : item2
          ));
        }
      }
    }
  }

  const OpenForm = async () => {
    await ResetColumnValue();
    OpenModal(1, `Yêu cầu nhập kho đơn hàng #${itemSelect.No}`, "", "", null);
  }

  const handleSubmit = async () => {
    setLoading(true); 
    let code = "";
    let ms = "";
    let newdt = listDef.filter((item)=>{
      return item.QtytoReceive>0;
    });
    let jsondata = JSON.stringify(newdt);
    let h = await AccessData.APIRequireReceivePO(idsql, pwsql, itemSelect.No, Type,param.FLocationCode,param.FCrossReferenceNo,param.FDescription,param.FPostingDate,jsondata,userID);
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }

    if (code === 100 || code === 200) {
      setNotic({
        result: "success",
        message: `Bạn đã yêu cầu nhập kho ${itemSelect.No} thành công`,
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
        message: "Lỗi không thể yêu cầu nhập kho.\r\n" + ms,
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
            ,a.[Description] [Description]
            ,a.[Unit of Measure] UnitofMeasure
            ,a.[Quantity] Quantity
            ,(a.[Quantity]-ISNULL(c.[Quantity], 0)) QtytoReceive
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
            ,a.[Cross-Reference No_] CrossReferenceNo--Số lần nhập kho
            ,a.[Buy-from Vendor No_] BuyfromVendorNo
            ,a.[Location Code] LocationCode
            ,a.[Planned Receipt Date] PlannedReceiptDate --Ngày giao hàng
            ,a.[Order Date] OrderDate--Ngày chứng từ
            ,a.[Requested Receipt Date] RequestedReceiptDate--Ngày Yc nhập kho
            ,ISNULL(c.[Quantity], 0) OrderQuantityReceived
            FROM [Purchase Order Line] a
            LEFT JOIN [Item] i ON a.[No_] = i.[No_]
            LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.Code  
            LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
            LEFT JOIN (SELECT [Document No_],[Line No_],[No_],SUM([Quantity]) [Quantity] FROM [Purchase Order Line Require IV] GROUP BY [Document No_],[Line No_],[No_]) c
            ON a.[Document No_]=c.[Document No_] AND a.[Line No_]=c.[Line No_] AND a.[No_]=c.[No_]
            WHERE a.[Document No_]=N'${docno}'
            --AND a.[Quantity] > ISNULL(c.[Quantity], 0)
            ORDER BY a.[RowID]`;
    
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setListDef(list);
      setLoading(false);
    }
    setLoading(false);
  }
  const [QuantityTolerantPercent, setQuantityTolerantPercent] = useState(0);;
  const GetPurchaseSetup = async () => {
    let h = await AccessData.GetPuschaseSetup(idsql,pwsql,"");
    if(h){
      let l = h.value[0];
      if(l){
        setQuantityTolerantPercent(parseFloat(l[0].QuantityTolerantPercent));
      }
    }
  }

  
  const [ListLocation, setListLocation] = useState([]);
  useEffect(() => {
    (async () => {
      let h = null;
      let OSc = "";
      if (LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", LocationCode.toString(), 0); }
      h = await AccessData.GetListLocation(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListLocation(l);
      }
    })();
  }, []);

  return (
    <>
      <Button type={1} item={null} hide={false} title={"Y/c nhập kho"}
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
export default RequireReceive;
