import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { Modal } from "../../../../Common";
import { useState } from "react";
import moment from "moment";
import RowInput from "../../../../Views/RowInput/RowInput";

function EditInvoice({ itemSelect, GetListDef, ReLoadDataSelected, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  const [listItem, setListItem] = useState();
  const GetListItem = async (docNo) => {
    setLoading(true);
    let strSQL = `SELECT
        a.[No_] No,
        i.[Name] ItemName,
        a.[Amount Including VAT] AmountIncludingVAT,
        a.[Quantity] Quantity,
        u.[Description] UOMName,
        a.[Quantity (Base)] QuantityBase,
        a.[Unit Price] UnitPrice,
        a.[Document Type] DocumentType,
        a.[Amount] Amount,
        a.[Amount (LCY)] AmountLCY,
        a.[Line Amount] LineAmount,
        a.[Outstanding Amount] OutstandingAmount,
        a.[Line Discount %] LineDiscountPer,
        a.[Line Discount Amount] LineDiscountAmount,
        a.[VAT Base Amount] VATBaseAmount,
        a.[VAT %] VATPer,
        a.[VAT Amount] VATAmount,
        a.[VAT Bus_ Posting Group] VATBusPostingGroup,
        a.[VAT Prod_ Posting Group] VATProdPostingGroup,
        a.[Service Order No_] ServiceOrderNo,
        a.[Lot No_] LotNo,
        a.[Expiration Date] ExpirationDate,
        v.[Name] VendorName,
        a.[Variant Code] VariantCode,
        a.[Work Type Code] WorkTypeCode,
        a.[Description 3] Description3,
        a.[Qty_ to Ship] QtytoShip,
        a.[Quantity Shipped] QuantityShipped,
        a.[Location Code] LocationCode,
        a.[Status],
        a.[RowID] RowID,
        a.[Document No_] DocumentNo,
        a.[Line No_] [LineNo]
        ,a.[Description 2] Description2
        ,a.[Unit of Measure] UnitofMeasure
        ,a.[Unit Cost (LCY)] UnitCostLCY
        ,a.[Transaction Type] TransactionType
        ,a.[Unit Cost] UnitCost
        ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure   
        ,a.[Unit Price (LCY)] UnitPriceLCY
        ,c.[Description] AS [cDocumentType]
        ,a.[Qty_ to Invoice] QtytoInvoice   
        ,a.[Quantity Invoiced] QuantityInvoiced
        ,(a.[Quantity Shipped]-a.[Quantity Invoiced]) QtytoCreate   
        ,a.[Inv_ Discount Amount] InvDiscountAmount
        ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
        ,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
        FROM [Sales Order Line] a
        LEFT JOIN [Item] i ON a.[No_]=i.[No_]
        LEFT JOIN [Vendor] v ON a.[Purchasing Code]=v.[No_]
        LEFT JOIN [DataIntLookup] c ON a.[Document Type] = c.[Code] and c.[Type] = 80 AND c.[YourReference] = 'Sales Quote'
        LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure] = u.[Code]
        WHERE a.[Document No_] = N'${docNo}' 
        ORDER BY a.[Service Item Line No_],a.[RowID]`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setListItem(list);
    }
    setLoading(false);
  };

  const HandlerRowInputChange = async (value, type, item) => {
    if (type === 0) {
      let newdata = [...listItem];
      for (let i = 0; i < newdata.length; i++) {
        if (newdata[i].RowID === item.RowID) {
          if (value > 0) {
            let qty = parseFloat(item.QuantityShipped) - parseFloat(item.QuantityInvoiced);
            let remainqty = qty - value;
            if (remainqty < 0) {
              setNotic({
                result: 'error',
                message: "Bạn đã nhập số lượng hàng hóa " + item.No + " tạo hóa đơn vượt số lượng cho phép > " + AccessData.FormatCurrency(qty, 2, ","),
              });
              setLoading(false);
              return;
            }
            else {
              newdata[i] = {
                ...newdata[i],
                QtytoCreate: value
              };
              break;
            }
          }
        }
      }
      setListItem(newdata);
    }
    else if(type===1){
      setBilltoCustomerNo(value);
      //setInvoicetoCustomerNo(value);
    } 
    else if(type===2){
      setDocumentDate(moment(value).format('yyyy-MM-DD'));
    }
    else if(type===4){
      setExternalDocumentNo(value);
    } 
  }
  const [BilltoCustomerNo,setBilltoCustomerNo] = useState("");
  //const [InvoicetoCustomerNo,setInvoicetoCustomerNo] = useState("");
  const [DocumentDate,setDocumentDate] = useState(moment(new Date).format('yyyy-MM-DD'));
  const [PostingDate,setPostingDate] = useState(moment(new Date).format('yyyy-MM-DD'));
  const [ExternalDocumentNo,setExternalDocumentNo] = useState("");

  const handleClear = async () => {
    setBilltoCustomerNo(itemSelect.BilltoCustomerNo);
    setDocumentDate(moment(new Date).format('yyyy-MM-DD'));
    setPostingDate(moment(new Date).format('yyyy-MM-DD'));
    setExternalDocumentNo(itemSelect.ExternalDocumentNo);
  }

  const [listCustomer, setListCustomer] = useState([]);
  const GetListCustomer = async () => {
    setLoading(true);
    let strSQL = `SELECT r.[RowID],r.[No_] [Code],r.[Name],r.[Address] [Address],r.[Phone No_] [PhoneNo],r.[Search Name] [SearchName],r.[Base On] [BaseOn],r.[Caution],
      r.[Reminder Terms Code] [ReminderTermsCode],r.[Customer Price Group] [CustomerPriceGroup],r.[Location Code] [LocationCode],r.[VAT Bus_ Posting Group] [VATBusPostingGroup],r.[Budgeted Amount] [BudgetedAmount],
      r.[Currency Code] [CurrencyCode], r.[Customer Template Code] [CustomerTemplateCode],r.[Customer Posting Group] [CustomerPostingGroup],r.[Payment Terms Code] [PaymentTermsCode],r.[Payment Method Code] [PaymentMethodCode] 
      FROM [Customer] r WITH (NOLOCK) 
      WHERE 1=1 AND r.[Blocked] = 0;`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      if (list.length > 0) {
        const ListData = list.map((item) => ({
          label: item.Code + " " + item.Name + " " + item.PhoneNo,
          value: item.Code
        }));
        setListCustomer(ListData);
      }
    }
    setLoading(false);
  }
  
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    let newdt = listItem.filter((item)=>{
      return item.QtytoCreate>0;
    });
    let jsondata = JSON.stringify(newdt);
    let pC = await AccessData.APIMakeSalesInvoice(idsql, pwsql, itemSelect.No,ExternalDocumentNo,BilltoCustomerNo,moment(PostingDate).format("yyyy-MM-DD"),moment(DocumentDate).format("yyyy-MM-DD"),jsondata, userID);
    if (pC) {
      code = pC.code[0];
      ms = pC.message[0];
    }
    if (code === 100 || code === 200) {
      ReLoadDataSelected(itemSelect.No);
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã tạo hóa đơn cho đơn hàng ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
    }
    setLoading(false);
  };
  const LoadData = async () => {
    await GetListItem(itemSelect.No);
    await GetListCustomer();
    await handleClear();
  }
  return (
    <Modal>
      <Modal.Open
        className="flex items-center justify-center px-2 py-1 mb-1 font-semibold text-blue-800 hover:bg-blue-100 rounded-md"
        title={"Chuyển hóa đơn"}
        opens="edit-row"
      ></Modal.Open>
      <Modal.Body
        name="edit-row"
        title={"Điều chỉnh thông tin hóa đơn, đơn hàng #"+itemSelect.No}
        //closeBtn
        titleBtn="Cập nhật"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
        handleLoad={LoadData}
        loadData={true}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-1 w-[calc(100vw-30px)]">
          <div className="flex flex-row flex-wrap w-full mb-2">
            <RowInput valueinput={BilltoCustomerNo} List={listCustomer} type={0} params={{
              readOnly: false, allowClear: false, type: 1, kind: 'selectwitem', mode: '', showSearch: true,
              title: 'Mã KH(TT)', require: " (*)", bgstyle1: 'div4 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: 'border rounded-md', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
            <RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{
              readOnly: false, allowClear: false, type: 4, kind: 'input', mode: '', showSearch: true,
              title: 'Số HĐ VAT', require: " (*)", bgstyle1: 'div4 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: 'border rounded-md', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
            <RowInput valueinput={DocumentDate} List={null} type={0} params={{
              readOnly: false, allowClear: false, type: 2, kind: 'date', mode: '', showSearch: true,
              title: 'Ngày chứng từ', bgstyle1: 'div4 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: 'border rounded-md', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
            <RowInput valueinput={PostingDate} List={null} type={0} params={{
              readOnly: true, allowClear: false, type: 3, kind: 'date', mode: '', showSearch: true,
              title: 'Ngày ghi sổ', bgstyle1: 'div4 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: 'border rounded-md bg-gray-200', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
          </div>
          <div className="h-[500px] max-[599px]:h-[350px] w-full overflow-auto">
            <table className="table-auto w-full">
              <thead className="sticky top-0">
                <tr>
                  <th></th>
                  <th>{"Mã"}</th>
                  <th>{"Tên, quy cách"}</th>
                  <th>{"ĐVT"}</th>
                  <th>{"Loại sp"}</th>
                  <th>{"Số lô"}</th>
                  <th>{"Hạn dùng"}</th>
                  <th>{"NCC"}</th>
                  <th>{"Slg đã xuất kho"}</th>
                  <th>{"Slg đã chuyển HĐ"}</th>
                  <th>{"Slg còn lại"}</th>
                  <th>{"Slg tạo HĐ"}</th>
                </tr>
              </thead>
              <tbody>
                {listItem && listItem.map((item, i) => {
                  let cs = "";
                  let rqty = parseFloat(item.QtytoCreate);
                  if (rqty > 0) { cs = "trSt5"; }
                  return (
                    <tr className={`${cs}`} key={i}>
                      <td>{i + 1}</td>
                      <td>{AccessData.IsDBNULL(item.No, "")}</td>
                      <td>{AccessData.IsDBNULL(item.ItemName, "")}</td>
                      <td>{AccessData.IsDBNULL(item.UOMName, "")}</td>
                      <td>{AccessData.IsDBNULL(item.cDocumentType, "")}</td>
                      <td>{AccessData.IsDBNULL(item.LotNo, "")}</td>
                      <td>{moment(item.ExpirationDate).format('DD/MM/yyyy')}</td>
                      <td>{AccessData.IsDBNULL(item.VariantCode, "")}</td>
                      <td className='text-right font-bold text-xs'>{AccessData.FormatCurrency(item.QuantityShipped, 2, ',')}</td>
                      <td className='text-right font-bold text-xs'>{AccessData.FormatCurrency(item.QuantityInvoiced, 2, ',')}</td>
                      <td className='text-right font-bold text-xs'>{AccessData.FormatCurrency(item.QtytoInvoice, 2, ',')}</td>
                      <td className='w-28 max-w-28'>{
                        <input className="input4 focus:border-[#8ad3fb] focus:border-[2px] text-right bg-yellow-100 text-red-600" id={"itb" + i} type="number" value={rqty}
                          onChange={(e) => { HandlerRowInputChange(parseFloat(e.target.value), 0, item); }} />
                      }</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}
export default EditInvoice;
