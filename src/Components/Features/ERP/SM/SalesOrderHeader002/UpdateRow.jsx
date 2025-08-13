import { useEffect, useState } from "react";
import {RiEdit2Line} from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import SelectList from "../../../../Common/SelectList";
import Checkbox from "../../../../Common/Checkbox";

import {
  // strNo,
  // strSQLJobNo,
  // strSQLSelltoCustomerNo,
  // strSQLCampaignNo,
  // strSQLShip,
  strSQLSourceCode,
  strSQLResponsibilityCenter,
  //strSQLShiptoPostCode,
  strSQLPaymentMethodCode,
  strSQLPaymentTermsCode,
  // strSQLShipmentMethodCode,
  strSQLSalespersonCode,
  // strSQLBilltoCustomerNo,
  // strSQLInvoiceCustomerCode,
  //strSQLCustomerPriceGroup,
  strSQLCurrencyCode,
  strSQLInvoiceType,
  // strSQLLoginID,
  // strSQLTotalling,
  // strSQLDebitCredit,
  // strSQLAssset,
  // strSQLProfit,
  // strSQLShippingAgentCode,
  strSQLCorrection,
  strSQLLocationCode,
  //strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesOrderHeader001Queries";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";

function UpdateRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  LoadDataSelectedAndOpenDetail
}) {
  //const [report, setReport] = useState({});
  const [SalesOrderHeader001, setSalesOrderHeader001] = useState(itemSelect);
  //console.log("ItemSelect Data:", itemSelect);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  // const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
    Location: locaOrder
  } = location.state.params.tb[0];

  const handleChange = async (e) => {
    const { name, value } = e.target;
    if (name === "PostingDate") {
        let ps = moment(value).format('yyyy-MM-DD');
        let ptc = AccessData.IsDBNULL(SalesOrderHeader001.PaymentTermsCode, "");
        let DueDate = ps;
        let DueDateCalculation = 0;
        if (ptc !== "") {
            let p = await AccessData.GetPaymentTermsSetup(idsql, pwsql, ptc);
            if (p) {
                let t = p.value[0][0];
                DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                DueDate = moment(ps).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }
        }

        setSalesOrderHeader001((pre) => ({
            ...pre,
            [name]: ps,
            ["DocumentDate"]: ps,
            ["DueDate"]: DueDate,
        }));
    }
    else if (name === "DocumentDate") {
        let dd = moment(value).format('yyyy-MM-DD');
        let ptc = AccessData.IsDBNULL(SalesOrderHeader001.PaymentTermsCode, "");
        let DueDate = dd;
        let DueDateCalculation = 0;
        if (ptc !== "") {
            let p = await AccessData.GetPaymentTermsSetup(idsql, pwsql, ptc);
            if (p) {
                let t = p.value[0][0];
                DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                DueDate = moment(dd).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }
        }
        setSalesOrderHeader001((pre) => ({
            ...pre,
            [name]: dd,
            ["DueDate"]: DueDate,
        }));
    }
    else {

        setSalesOrderHeader001((pre) => ({
            ...pre,
            [name]: value,
        }));
    }
};

  const handleSelect = async (name, value, item) => {
    if (name === "SelltoCustomerNo") {
      let sc = 0;
      let VATBus = "";
      let Cpg = "";
      let ad = "";
      let pn = "";
      let pmc = "";
      let ptc = "";
      let area = "";
      if (item) {
        let t = item.item;
        sc = AccessData.IsDBNULL(t.Caution, 0);
        VATBus = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
        Cpg = AccessData.IsDBNULL(t.CustomerPriceGroup,"");
        ad = AccessData.IsDBNULL(t.Address, "");
        pn = AccessData.IsDBNULL(t.PhoneNo, "");
        pmc = AccessData.IsDBNULL(t.PaymentMethodCode, "");
        ptc = AccessData.IsDBNULL(t.PaymentTermsCode, "");
        area = AccessData.IsDBNULL(t.ReminderTermsCode, "");
      }
      setSalesOrderHeader001((prev) => ({
        ...prev,
        [name]: value,
        ["SelltoCustomerName"]: value,
        ["BilltoCustomerNo"]: value,
        ["InvoiceCustomerCode"]: value,
        ["ScrapPercent"]: sc,
        ["ShiptoAddress"]: ad,
        ["SelltoContact"]: pn,
        ["VATBusPostingGroup"]: VATBus,
        ["CustomerPriceGroup"]: Cpg,
        ["PaymentMethodCode"]: pmc,
        ["PaymentTermsCode"]: ptc,
        ["Area"]: area,

      }));



    } else if (name === "CurrencyCode") {
      let cf = 1;
      if (item) {
        let t = item.item;
        cf = parseFloat(AccessData.IsDBNULL(t.Factor, 1));
      }
      setSalesOrderHeader001((prev) => ({
        ...prev,
        [name]: value,
        ["CurrencyFactor"]: cf,
      }));
    } else if (name === "PaymentTermsCode") {
      let v = AccessData.IsDBNULL(value, "");
      let DocumentDate = moment(SalesOrderHeader001.DocumentDate).format('yyyy-MM-DD');
      let DueDate = DocumentDate;
      if (item) {
        let t = item.item;
        let DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
        DueDate = moment(DocumentDate).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
      }
      setSalesOrderHeader001((pre) => ({
        ...pre,
        [name]: v,
        ["DueDate"]: DueDate,
      }));
    } else if (name === "JobNo") {
      let p = await AccessData.GetListCustomer(idsql, pwsql, " AND r.[No_] IN (SELECT [Bill-to Customer No_] FROM [Customer By Project] WHERE [No_] = N'" + value + "')");
      if (p) {
        setListCustomer(null);
        setListCustomer(p.value[0]);
      }
      setSalesOrderHeader001((prev) => ({
        ...prev,
        [name]: value,
        ["SelltoCustomerNo"]: '',
        ["BilltoCustomerNo"]: '',
        ["InvoiceCustomerCode"]: '',
        ["SelltoCustomerName"]: '',
        ["ScrapPercent"]: 0,
        ["ShiptoAddress"]: '',
        ["SelltoContact"]: '',
        ["VATBusPostingGroup"]: '',
        ["CustomerPriceGroup"]: '',
        ["PaymentMethodCode"]: '',
        ["PaymentTermsCode"]: '',
        ["Area"]: '',
      }));
    }
    else {
      setSalesOrderHeader001((prev) => ({
        ...prev,
        [name]: value,
      }));


    }
  };
  const tb = "Sales Order Header";
  const handleCheckbox = (name) => {
    setSalesOrderHeader001((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClear = () => {
    setSalesOrderHeader001(itemSelect);
  };

  const handleSubmit = async () => {
    
    if(SalesOrderHeader001===itemSelect){return { status: "success" };}//Không có thay đổi
    setLoading(true);
    let result = "";
    let message = "";
    if (SalesOrderHeader001.No.length < 1) {
        result= "error";
        message= "Số không được bỏ trống!";
    }
    else if (SalesOrderHeader001.JobNo.length < 1 || SalesOrderHeader001.JobNo === "") {
        result= "error";
        message= "Mã dự án không được bỏ trống!";
    }
    else if (SalesOrderHeader001.SelltoCustomerNo.length < 1 || SalesOrderHeader001.SelltoCustomerNo === "") {
      result= "error";
      message= "Mã Khách hàng không được bỏ trống!";
    }
    else if (SalesOrderHeader001.CurrencyCode.length < 1 || SalesOrderHeader001.CurrencyCode === "" || parseFloat(SalesOrderHeader001.CurrencyFactor) < 1) {
      result= "error";
      message= "Tiền tệ không được bỏ trống hoặc tỷ giá phải > 0!";
    }
    else if(SalesOrderHeader001.JobNo !== itemSelect.JobNo){
      let strSQL = `SELECT TOP 1 a.[RowID] RowID
            FROM [Sales Order Line] a 
            WHERE a.[Document No_]=N'${itemSelect.No}'
            ORDER BY a.[RowID]`;
            
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h && h.value && h.value.length > 0) {
        let list = h.value[0];
        if (list.RowID > 0) {
            result= "error";
            message= "Đơn hàng đã khai báo hàng hóa, không thể thay đổi mã dự án.";
        }
      }
    }
    else if(SalesOrderHeader001.SelltoCustomerNo !== itemSelect.SelltoCustomerNo && SalesOrderHeader001.JobNo !== itemSelect.JobNo){
      let strSQL = `SELECT TOP 1 a.[RowID] RowID
            FROM [Sales Order Line] a 
            WHERE a.[Document No_]=N'${itemSelect.No}'
            ORDER BY a.[RowID]`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h && h.value && h.value.length > 0) {
        let list = h.value[0];
          if(list.RowID > 0){
              result= "error";
              message= "Đơn hàng đã khai báo hàng hóa, không thể thay đổi mã khách hàng của đơn hàng.";
          }
      }
    }
    else if (SalesOrderHeader001.LocationCode.length < 1 || SalesOrderHeader001.LocationCode === ""
      || SalesOrderHeader001.ResponsibilityCenter.length < 1 || SalesOrderHeader001.ResponsibilityCenter === ""
      || SalesOrderHeader001.SourceCode.length < 1 || SalesOrderHeader001.SourceCode === "") {
      result = "error";
      message = "Mã kho hoặc TTPP hoặc Chi nhánh không được bỏ trống!";
    }
    if (result !== "") {
      setNotic({
        result: result,
        message: message,
      });
    }

    else {
      let strSQL = `UPDATE [${tb}] 
        SET           
          [Job No_] = N'${SalesOrderHeader001.JobNo}',
          [Sell-to Customer No_] = N'${SalesOrderHeader001.SelltoCustomerNo}',
          [Sell-to Customer Name] = N'${SalesOrderHeader001.SelltoCustomerName}',
          [Ship-to Address] = N'${SalesOrderHeader001.ShiptoAddress}',
          [Sell-to Contact] = N'${SalesOrderHeader001.SelltoContact}',
          [Posting Description] = N'${SalesOrderHeader001.PostingDescription}',
          [Amount TE] = N'${SalesOrderHeader001.AmountTE}',
          [Scrap Percent] = N'${SalesOrderHeader001.ScrapPercent}',
          [Area] = N'${SalesOrderHeader001.Area}',
          [Service Mgt_ Document] = N'${SalesOrderHeader001.ServiceMgtDocument}',
          [Correction] = N'${SalesOrderHeader001.Correction}',
          [Location Code] = N'${SalesOrderHeader001.LocationCode}',
          [Posting Date] = '${SalesOrderHeader001.PostingDate}',
          [Your Reference] = N'${SalesOrderHeader001.YourReference}',
          [Ship-to Post Code] = N'${SalesOrderHeader001.ShiptoPostCode}',
          [External Document No_] = N'${SalesOrderHeader001.ExternalDocumentNo}',
          [Requested Delivery Date] = '${SalesOrderHeader001.RequestedDeliveryDate}',
          [Shipment Date] = '${SalesOrderHeader001.ShipmentDate}',
          [Payment Method Code] = N'${SalesOrderHeader001.PaymentMethodCode}',
          [Payment Terms Code] = N'${SalesOrderHeader001.PaymentTermsCode}', 
          [Due Date] = '${SalesOrderHeader001.DueDate}',
          [Document Date] = '${SalesOrderHeader001.DocumentDate}',
          [Shipping Agent Code] = N'${SalesOrderHeader001.ShippingAgentCode}',
          [Shipment Method Code] = N'${SalesOrderHeader001.ShipmentMethodCode}', 
          [Salesperson Code] = N'${SalesOrderHeader001.SalespersonCode}',
          [Bill-to Customer No_] = N'${SalesOrderHeader001.BilltoCustomerNo}',
          [Invoice Customer Code] = N'${SalesOrderHeader001.InvoiceCustomerCode}',
          [Customer Price Group] = N'${SalesOrderHeader001.CustomerPriceGroup}',
          [Currency Code] = N'${SalesOrderHeader001.CurrencyCode}',
          [Currency Factor] = ${SalesOrderHeader001.CurrencyFactor},
          [Invoice Type] = ${SalesOrderHeader001.InvoiceType},
          [Source Code] = N'${SalesOrderHeader001.SourceCode}', 
          [Responsibility Center] = N'${SalesOrderHeader001.ResponsibilityCenter}',
          [Status] = N'${SalesOrderHeader001.Status}',
          [Login ID] = N'${userID}', 
          [Sell-to County] = N'${SalesOrderHeader001.SelltoCounty}'
      WHERE 
          [RowID] = ${itemSelect.RowID};
  `;
      let tbl = "Sales Order Line";
      if(SalesOrderHeader001.SelltoCustomerNo !== itemSelect.SelltoCustomerNo){        
        strSQL += `UPDATE [${tbl}] set 
          [Sell-to Customer No_]=N'${SalesOrderHeader001.SelltoCustomerNo}'
          WHERE [Document No_]=N'${itemSelect.No}';
        `;
      }      
      const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

      if (pC.value[0].toString() === "success") {
        //ResetValueColumn();
        await GetListDef(PageF);
        //setLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thông tin ${SalesOrderHeader001.No} thành công!!!`,
        });        
        await LoadDataSelectedAndOpenDetail(SalesOrderHeader001.No);
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setLoading(false);
      }
    }
  };

  function formatDateToISO(date) {
    if (!date) return '';
    const newDate = new Date(date);
    return newDate.toISOString().split('T')[0]; // Chỉ lấy phần ngày (YYYY-MM-DD)
  }


  // const handleUpFile = (fileObj) => {
  //   setReport((pre) => ({
  //     ...pre,
  //     MainDocument: fileObj.name,
  //   }));
  //   setFileUpload([fileObj]);
  // };
  const HandlerRowInputChange = async (value,type,item) => {     
    if (type === 0) {
      await handleSelect("JobNo", value, item);
    }
    else if (type === 1) {
      await handleSelect("SelltoCustomerNo", value, item);
    }
    else if (type === 2) {
      await handleSelect("BilltoCustomerNo", value, item);
    }
    else if (type === 3) {
      await handleSelect("InvoiceCustomerCode", value, item);
    }
    
}
  const [listCustomer, setListCustomer] = useState([]);

  const [listProject, setListProject] = useState([]);

  const LoadData = async () => {
    let p = null;
    p = await AccessData.GetListProject(idsql, pwsql, " WHERE a.[Status]=3 AND a.[Blocked]=0");
    if (p) {
      setListProject(p.value[0]);
    }
    p = null;
    p=await AccessData.GetListCustomer(idsql, pwsql, " AND r.[No_] IN (SELECT [Bill-to Customer No_] FROM [Customer By Project] WHERE [No_] = N'" + itemSelect.JobNo + "')");
    if (p) {
      setListCustomer(null);
      setListCustomer(p.value[0]);
    }

  }

  useEffect(() => {

    (async () => {

    })();
  }, [itemSelect?.RowID]);

  return (


    <Modal>
      <Modal.Open
        className="divbutonH bg-orange-300 hover:bg-orange-400"
        title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
        //title={"Chỉnh sửa"}
        opens="update-report"
        //typeButton="orange"
      ></Modal.Open>
      <Modal.Body
        name="update-report"
        title={"Cập nhật đơn hàng bán #" + itemSelect.No}
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
        handleLoad={LoadData}
        loadData={true}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Số:" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //gia tri dau tien
                defaultValue={SalesOrderHeader001.No}
                name="No"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                //khong can value
                value={SalesOrderHeader001.No}
                strSQL={strNo(resOrder)}
              />

            </div>
          </InputContainer> */}
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Mã KH (mua):" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //gia tri dau tien
                //defaultValue={SalesOrderHeader001.SelltoCustomerNo}
                name="SelltoCustomerNo"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.SelltoCustomerNo}
                strSQL={strSQLSelltoCustomerNo}
              />
            </div>
          </InputContainer> */}
          <RowInput valueinput={SalesOrderHeader001.JobNo} List={listProject} type={0} params={{
            type: 0, kind: 'selectwitem', mode: '', showSearch: true, allowClear: true,
            title: 'Mã dự án/thầu', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
          }} HandlerChange={HandlerRowInputChange} />
          <RowInput valueinput={SalesOrderHeader001.SelltoCustomerNo} List={listCustomer} type={0} params={{
            type: 1, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
            title: 'Mã KH (mua)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Mã kho:" required/>
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesOrderHeader001.LocationCode}
                name="LocationCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.LocationCode}
                strSQL={strSQLLocationCode(locaOrder, SalesOrderHeader001.ResponsibilityCenter)}
                trigger={SalesOrderHeader001.ResponsibilityCenter}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Diễn giải:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="PostingDescription"
                name="PostingDescription"
                value={SalesOrderHeader001.PostingDescription}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Xuất ký gửi:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesOrderHeader001.Correction}
                name="Correction"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.Correction}
                strSQL={strSQLCorrection}
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Tên KH mua:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="SelltoCustomerName"
                                    name="SelltoCustomerName"
                                    value={SalesOrderHeader001.SelltoCustomerName}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer> */}

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Địa chỉ:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ShiptoAddress"
                name="ShiptoAddress"
                value={SalesOrderHeader001.ShiptoAddress}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="SĐT khách hàng:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="SelltoContact"
                name="SelltoContact"
                value={SalesOrderHeader001.SelltoContact}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Tổng thanh toán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="AmountTE"
                name="AmountTE"
                value={SalesOrderHeader001.AmountTE}
                onChange={handleChange}
                type="number"
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Tiền hàng trả lại:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ScrapPercent"
                name="ScrapPercent"
                value={SalesOrderHeader001.ScrapPercent}
                onChange={handleChange}
                readOnly
                type="number"
                highlight
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Tuyến BH:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="Area"
                name="Area"
                value={SalesOrderHeader001.Area}
                onChange={handleChange}
                disabled
              />
            </div>
          </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Có hóa đơn VAT:" />
            </div>
            <div className="w-3/4 py-[5px] pl-1 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Checkbox
                value={SalesOrderHeader001.ServiceMgtDocument}
                onChange={() => handleCheckbox("ServiceMgtDocument")}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày ghi số:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="PostingDate"
                type="date"
                name="PostingDate"
                value={moment(SalesOrderHeader001.PostingDate).format("yyyy-MM-DD")}
                onChange={handleChange}
                readOnly
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Số tham chiếu:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="YourReference"
                name="YourReference"
                value={SalesOrderHeader001.YourReference}
                onChange={handleChange}
                disabled
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="KM trị giá bill:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="ShiptoPostCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.ShiptoPostCode}
                strSQL={strSQLShiptoPostCode}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Chứng từ ngoại:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ExternalDocumentNo"
                name="ExternalDocumentNo"
                value={SalesOrderHeader001.ExternalDocumentNo}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày YC giao:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="RequestedDeliveryDate"
                type="date"
                name="RequestedDeliveryDate"
                value={formatDateToISO(SalesOrderHeader001.RequestedDeliveryDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày xuất hàng:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ShipmentDate"
                type="date"
                name="ShipmentDate"
                value={formatDateToISO(SalesOrderHeader001.ShipmentDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="PT thanh toán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="PaymentMethodCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.PaymentMethodCode}
                strSQL={strSQLPaymentMethodCode}

              />
            </div>
          </InputContainer>
          
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày chứng từ:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="DocumentDate"
                type="date"
                name="DocumentDate"
                value={moment(SalesOrderHeader001.DocumentDate).format("yyyy-MM-DD")}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Điều khoản TT:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="PaymentTermsCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.PaymentTermsCode}
                strSQL={strSQLPaymentTermsCode}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày thanh toán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="DueDate"
                type="date"
                name="DueDate"
                value={formatDateToISO(SalesOrderHeader001.DueDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="CQ giao nhận:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="ShippingAgentCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.ShippingAgentCode}
                strSQL={strSQLShippingAgentCode}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="PT giao hàng:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="ShipmentMethodCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.ShipmentMethodCode}
                strSQL={strSQLShipmentMethodCode}
              />
            </div>
          </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="NV bán hàng:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="SalespersonCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.SalespersonCode}
                strSQL={strSQLSalespersonCode}
                disabled={true}
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Mã KH (trả tiền):" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="BilltoCustomerNo"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.BilltoCustomerNo}
                strSQL={strSQLBilltoCustomerNo}
              // trigger={SalesOrderHeader001.JobNo}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Mã KH nhận hóa đơn" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="InvoiceCustomerCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.InvoiceCustomerCode}
                strSQL={strSQLInvoiceCustomerCode}
              />
            </div>
          </InputContainer> */}
          <RowInput valueinput={SalesOrderHeader001.BilltoCustomerNo} List={listCustomer} type={0} params={{ 
            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
            title: 'Mã KH (trả tiền)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
          <RowInput valueinput={SalesOrderHeader001.InvoiceCustomerCode} List={listCustomer} type={0} params={{
            type: 3, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
            title: 'Mã KH (Hóa đơn)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
            }} HandlerChange={HandlerRowInputChange} />
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Nhóm giá bán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="CustomerPriceGroup"
                name="CustomerPriceGroup"
                value={SalesOrderHeader001.CustomerPriceGroup}
                onChange={handleChange}
                readOnly
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Mã tiền tệ" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesOrderHeader001.CurrencyCode}
                name="CurrencyCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.CurrencyCode}
                strSQL={strSQLCurrencyCode("")}
                disabled={true}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Tỷ giá:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="CurrencyFactor"
                name="CurrencyFactor"
                value={SalesOrderHeader001.CurrencyFactor}
                onChange={handleChange}
                type="number"
                readOnly
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Xuất kho:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesOrderHeader001.Ship}
                name="Ship"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.Ship}
                strSQL={strSQLShip}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Hóa đơn:" />
            </div>
            <div className="w-3/4 py-[5px] pl-1 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Checkbox
                value={SalesOrderHeader001.Invoice}
                onChange={() => handleCheckbox("Invoice")}
              />
            </div>
          </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Loại hóa đơn" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="InvoiceType"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.InvoiceType}                
                disabled={true}
                strSQL={strSQLInvoiceType}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Chi nhánh" required/>
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesOrderHeader001.SourceCode}
                name="SourceCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.SourceCode}
                strSQL={strSQLSourceCode(srcOrder)}
                disabled={true}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="TTPP" required/>
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesOrderHeader001.ResponsibilityCenter}
                name="ResponsibilityCenter"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.ResponsibilityCenter}
                strSQL={strSQLResponsibilityCenter(resOrder, SalesOrderHeader001.SourceCode)}
                trigger={SalesOrderHeader001.SourceCode}
                disabled={true}
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Trạng thái" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesOrderHeader001.AccountType}
                name="Status"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesOrderHeader001.Status}
                strSQL={strSQLStatus}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Login ID:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="LoginID"
                name="LoginID"
                value={SalesOrderHeader001.LoginID = userID}
                onChange={handleChange}

              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày lập:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="SystemDate"
                type="datetime-local"
                name="SystemDate"
                value={SalesOrderHeader001.SystemDate}
                onChange={handleChange}
                disabled
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="TT trả về:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="OutboundWhseHandlingTime"
                name="OutboundWhseHandlingTime"
                value={SalesOrderHeader001.OutboundWhseHandlingTime}
                onChange={handleChange}
                disabled
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Check số lượng:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="SelltoCounty"
                name="SelltoCounty"
                value={SalesOrderHeader001.SelltoCounty}
                onChange={handleChange}
                disabled
              />
            </div>
          </InputContainer> */}
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default UpdateRow;