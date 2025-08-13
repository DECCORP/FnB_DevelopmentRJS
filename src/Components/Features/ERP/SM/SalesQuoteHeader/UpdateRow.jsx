import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import SelectList from "../../../../Common/SelectList";
import Checkbox from "../../../../Common/Checkbox";
import moment from "moment";
import RowInput from "../../../../Views/RowInput/RowInput";

import {

  //strNo,
  //strSQLSelltoCustomerNo,
  strSQLSourceCode,
  strSQLResponsibilityCenter,
  strSQLLocationCode,
  strSQLCorrection,
  strSQLShiptoPostCode,
  strSQLPaymentMethodCode,
  strSQLPaymentTermsCode,
  //strSQLShipmentMethodCode,
  strSQLSalespersonCode,
  // strSQLBilltoCustomerNo,
  // strSQLInvoiceCustomerCode,
  //strSQLCustomerPriceGroup,
  strSQLCurrencyCode,
  strSQLInvoiceType,
  //strSQLStatus,
  // strSQLAccount,
  // strSQLTotalling,
  // strSQLDebitCredit,
  // strSQLAssset,
  // strSQLProfit,
} from "../../../../../SQLQueries/ERP/SM/SalesQuoteQueries";

function UpdateRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  ReloadDataSelected,
}) {
  //const [report, setReport] = useState({});
  const [SalesQuoteHeader, setSalesQuoteHeader] = useState(itemSelect);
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
    Location: locaOrder,
  } = location.state.params.tb[0];

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setSalesQuoteHeader((pre) => ({
  //     ...pre,
  //     [name]: value,
  //   }));
  // };

  // const handleSelect = (name, value) => {
  //   if (name === "Totaling") {
  //     // setSalesQuoteHeader((pre) => ({
  //     //   ...pre,
  //     //   [name]: value.toString().replace(/,/g, "|"),
  //     // }));
  //   } else {
  //     setSalesQuoteHeader((pre) => ({
  //       ...pre,
  //       [name]: value,
  //     }));
  //   }
  // };
  // // //console.log( typeof tbCompany.CountryCode)
  // const handleCheckbox = (name) => {
  //   setSalesQuoteHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClear = () => {
    setSalesQuoteHeader(itemSelect);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server (if changed)
      3. Save data
    */
    setLoading(true);

    //validate


    // if (!SalesQuoteHeader.Name?.trim()) {
    //   setNotic({
    //     result: "error",
    //     message: "Tên không được để trống",
    //   });
    //   setLoading(false);
    //   return;
    // }

    if (SalesQuoteHeader.No.length < 1) {
      //console.log('SalesQuoteHeader.No: ' + SalesQuoteHeader.No);
      setNotic({
        result: "error",
        message: "Số không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    else if (SalesQuoteHeader.SelltoCustomerNo.length < 1) {
      setNotic({
        result: "error",
        message: "Mã Khách hàng không được bỏ trống!",
      });
      setLoading(false);
      return;
    }


    else {
      let strSQL = `
  UPDATE [Sales Quote Header] 
  SET 
      [Sell-to Customer No_] = N'${SalesQuoteHeader.SelltoCustomerNo}',
          [Sell-to Customer Name] = N'${SalesQuoteHeader.SelltoCustomerName}',
          [Ship-to Address] = N'${SalesQuoteHeader.ShiptoAddress}',
          [Sell-to Contact] = N'${SalesQuoteHeader.SelltoContact}',
          [Posting Description] = N'${SalesQuoteHeader.PostingDescription}',
          [Amount TE] = N'${SalesQuoteHeader.AmountTE}',
          [Scrap Percent] = N'${SalesQuoteHeader.ScrapPercent}',
          [Area] = N'${SalesQuoteHeader.Area}',
          [Service Mgt_ Document] = N'${SalesQuoteHeader.ServiceMgtDocument}',
          [Correction] = N'${SalesQuoteHeader.Correction}',
          [Location Code] = N'${SalesQuoteHeader.LocationCode}',
          [Posting Date] = '${SalesQuoteHeader.PostingDate}',
          [Your Reference] = N'${SalesQuoteHeader.YourReference}',
          [Ship-to Post Code] = N'${SalesQuoteHeader.ShiptoPostCode}',
          [External Document No_] = N'${SalesQuoteHeader.ExternalDocumentNo}',
          [Requested Delivery Date] = '${SalesQuoteHeader.RequestedDeliveryDate}',
          [Shipment Date] = '${SalesQuoteHeader.ShipmentDate}',
          [Payment Method Code] = N'${SalesQuoteHeader.PaymentMethodCode}',
          [Payment Terms Code] = N'${SalesQuoteHeader.PaymentTermsCode}', 
          [Due Date] = '${SalesQuoteHeader.DueDate}',
          [Document Date] = '${SalesQuoteHeader.DocumentDate}',
          [Shipping Agent Code] = N'${SalesQuoteHeader.ShippingAgentCode}',
          [Shipment Method Code] = N'${SalesQuoteHeader.ShipmentMethodCode}', 
          [Salesperson Code] = N'${SalesQuoteHeader.SalespersonCode}',
          [Bill-to Customer No_] = N'${SalesQuoteHeader.BilltoCustomerNo}',
          [Invoice Customer Code] = N'${SalesQuoteHeader.InvoiceCustomerCode}',
          [Customer Price Group] = N'${SalesQuoteHeader.CustomerPriceGroup}',
          [Currency Code] = N'${SalesQuoteHeader.CurrencyCode}',
          [Currency Factor] = ${SalesQuoteHeader.CurrencyFactor},         
          [Invoice Type] = ${SalesQuoteHeader.InvoiceType},
          [Source Code] = N'${SalesQuoteHeader.SourceCode}', 
          [Responsibility Center] = N'${SalesQuoteHeader.ResponsibilityCenter}',
          [Login ID] = N'${SalesQuoteHeader.LoginID}', 
          [Sell-to County] = N'${SalesQuoteHeader.SelltoCounty}'
  WHERE 
      [RowID] =${itemSelect.RowID};
`;


      //console.log('strSQL update row SQH: ', strSQL);
      const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        await ReloadDataSelected(SalesQuoteHeader.No);
        setLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thông tin ${SalesQuoteHeader.No} thành công!!!`,
        });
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

  const handleChange = async (e) => {
    const { name, value } = e.target;
    if (name === "PostingDate") {
      let ps = moment(value).format('yyyy-MM-DD');
      let ptc = AccessData.IsDBNULL(SalesQuoteHeader.PaymentTermsCode, "");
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

      setSalesQuoteHeader((pre) => ({
        ...pre,
        [name]: ps,
        ["DocumentDate"]: ps,
        ["DueDate"]: DueDate,
      }));
    }
    else if (name === "DocumentDate") {
      let dd = moment(value).format('yyyy-MM-DD');
      let ptc = AccessData.IsDBNULL(SalesQuoteHeader.PaymentTermsCode, "");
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
      setSalesQuoteHeader((pre) => ({
        ...pre,
        [name]: dd,
        ["DueDate"]: DueDate,
      }));
    }
    else {

      setSalesQuoteHeader((pre) => ({
        ...pre,
        [name]: value,
      }));
    }
  };
  const handleSelect = async (name, value, item) => {
    if (name === "SelltoCustomerNo") {
      let sc = 0;
      let VATBus = "";
      //let Cpg = "";
      let ad = "";
      let pn = "";
      let pmc = "";
      let ptc = "";
      let area = "";
      if (item) {
        let t = item.item;
        sc = AccessData.IsDBNULL(t.Caution, 0);
        VATBus = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
        //Cpg = AccessData.IsDBNULL(t.CustomerPriceGroup,"");
        ad = AccessData.IsDBNULL(t.Address, "");
        pn = AccessData.IsDBNULL(t.PhoneNo, "");
        pmc = AccessData.IsDBNULL(t.PaymentMethodCode, "");
        ptc = AccessData.IsDBNULL(t.PaymentTermsCode, "");
        area = AccessData.IsDBNULL(t.ReminderTermsCode, "");
      }
      setSalesQuoteHeader((prev) => ({
        ...prev,
        [name]: value,
        ["SelltoCustomerName"]: value,
        ["BilltoCustomerNo"]: value,
        ["InvoiceCustomerCode"]: value,
        ["ScrapPercent"]: sc,
        ["ShiptoAddress"]: ad,
        ["SelltoContact"]: pn,
        ["VATBusPostingGroup"]: VATBus,
        //["CustomerPriceGroup"]: Cpg,
        ["PaymentMethodCode"]: pmc,
        ["PaymentTermsCode"]: ptc,
        ["Area"]: area,

      }));
    } else if (name === "No") {
      let rp = "";
      let sc = "";
      let lc = "";
      if (item) {
        let t = item.item;
        rp = AccessData.IsDBNULL(t.ResponsibilityCenter, "");
        sc = AccessData.IsDBNULL(t.SourceCode, "");
        lc = AccessData.IsDBNULL(t.LocationCode, "");
      }
      setSalesQuoteHeader((prev) => ({
        ...prev,
        [name]: value,
        ["ResponsibilityCenter"]: rp,
        ["SourceCode"]: sc,
        ["LocationCode"]: lc,
      }));
    } else if (name === "CurrencyCode") {
      let cf = 1;
      if (item) {
        let t = item.item;
        cf = parseFloat(AccessData.IsDBNULL(t.Factor, 1));
      }
      setSalesQuoteHeader((prev) => ({
        ...prev,
        [name]: value,
        ["CurrencyFactor"]: cf,
      }));
    } else if (name === "PaymentTermsCode") {
      let v = AccessData.IsDBNULL(value, "");
      let DocumentDate = moment(SalesQuoteHeader.DocumentDate).format('yyyy-MM-DD');
      let DueDate = DocumentDate;
      if (item) {
        let t = item.item;
        let DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
        DueDate = moment(DocumentDate).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
      }
      setSalesQuoteHeader((pre) => ({
        ...pre,
        [name]: v,
        ["DueDate"]: DueDate,
      }));
    } else {
      setSalesQuoteHeader((prev) => ({
        ...prev,
        [name]: value,
      }));

    }
  };
  const handleCheckbox = (name) => {
    setSalesQuoteHeader((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  // function formatDateToISO(date) {
  //   if (!date) return '';
  //   const newDate = new Date(date);
  //   return newDate.toISOString().split('T')[0]; // Chỉ lấy phần ngày (YYYY-MM-DD)
  // }

  // function formatDateToISO(date) {
  //   if (!date) return '';
  //   return moment(date).format('YYYY-MM-DD'); // Giữ nguyên múi giờ địa phương
  // }

  // const handleUpFile = (fileObj) => {
  //   setReport((pre) => ({
  //     ...pre,
  //     MainDocument: fileObj.name,
  //   }));
  //   setFileUpload([fileObj]);
  // };
  const HandlerRowInputChange = async (value, type, item) => {
    if (type === 1) {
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
  useEffect(() => {
    setSalesQuoteHeader(itemSelect);
    (async () => {
      //await GetDefaultNo();
      let p = await AccessData.GetListCustomer(idsql, pwsql, "");
      if (p) {
        setListCustomer(p.value[0]);
      }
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
        title={"Cập nhật đơn báo giá bán #" + itemSelect.No}
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <RowInput valueinput={SalesQuoteHeader.SelltoCustomerNo} List={listCustomer} type={0} params={{
            type: 1, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
            title: 'Mã KH (mua)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
          }} HandlerChange={HandlerRowInputChange} />
          {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Mã KH (mua):" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    //gia tri dau tien
                                    //defaultValue={SalesQuoteHeader.SelltoCustomerNo}
                                    name="SelltoCustomerNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.SelltoCustomerNo}
                                    strSQL={strSQLSelltoCustomerNo}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Tên KH mua:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="SelltoCustomerName"
                                    name="SelltoCustomerName"
                                    value={SalesQuoteHeader.SelltoCustomerName}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Mã kho:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesQuoteHeader.LocationCode}
                name="LocationCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.LocationCode}
                strSQL={strSQLLocationCode(locaOrder, SalesQuoteHeader.ResponsibilityCenter)}
                trigger={SalesQuoteHeader.ResponsibilityCenter}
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
                value={SalesQuoteHeader.PostingDescription}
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
                defaultValue={SalesQuoteHeader.Correction}
                name="Correction"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.Correction}
                strSQL={strSQLCorrection}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Địa chỉ:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ShiptoAddress"
                name="ShiptoAddress"
                value={SalesQuoteHeader.ShiptoAddress}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="SĐT:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="SelltoContact"
                name="SelltoContact"
                value={SalesQuoteHeader.SelltoContact}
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
                                    value={SalesQuoteHeader.AmountTE}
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
                                    value={SalesQuoteHeader.ScrapPercent}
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
                                    value={SalesQuoteHeader.Area}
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
                value={SalesQuoteHeader.ServiceMgtDocument}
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
                value={moment(SalesQuoteHeader.PostingDate).format("yyyy-MM-DD")}
                onChange={handleChange}
                readOnly
              />
            </div>
          </InputContainer>
          {/* 
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Số tham chiếu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="YourReference"
                                    name="YourReference"
                                    value={SalesQuoteHeader.YourReference}
                                    onChange={handleChange}
                                    disabled
                                />
                            </div>
                        </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="KM trị giá bill:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                //defaultValue={SalesQuoteHeader.AccountType}
                name="ShiptoPostCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.ShiptoPostCode}
                strSQL={strSQLShiptoPostCode}
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Chứng từ ngoại:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExternalDocumentNo"
                                    name="ExternalDocumentNo"
                                    value={SalesQuoteHeader.ExternalDocumentNo}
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
                                    value={SalesQuoteHeader.RequestedDeliveryDate}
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
                                    value={SalesQuoteHeader.ShipmentDate}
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
                //defaultValue={SalesQuoteHeader.AccountType}
                name="PaymentMethodCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.PaymentMethodCode}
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
                value={moment(SalesQuoteHeader.DocumentDate).format("yyyy-MM-DD")}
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
                //defaultValue={SalesQuoteHeader.AccountType}
                name="PaymentTermsCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.PaymentTermsCode}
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
                value={moment(SalesQuoteHeader.DueDate).format("yyyy-MM-DD")}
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
                                    //defaultValue={SalesQuoteHeader.AccountType}
                                    name="ShippingAgentCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.ShippingAgentCode}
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
                                    //defaultValue={SalesQuoteHeader.AccountType}
                                    name="ShipmentMethodCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.ShipmentMethodCode}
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
                //defaultValue={SalesQuoteHeader.AccountType}
                name="SalespersonCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.SalespersonCode}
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
                                    //defaultValue={SalesQuoteHeader.AccountType}
                                    name="BilltoCustomerNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.BilltoCustomerNo}
                                    strSQL={strSQLBilltoCustomerNo}
                                // trigger={SalesQuoteHeader.JobNo}
                                />
                            </div>
                        </InputContainer> */}
          <RowInput valueinput={SalesQuoteHeader.BilltoCustomerNo} List={listCustomer} type={0} params={{
            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
            title: 'Mã KH (trả tiền)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
          }} HandlerChange={HandlerRowInputChange} />
          <RowInput valueinput={SalesQuoteHeader.InvoiceCustomerCode} List={listCustomer} type={0} params={{
            type: 3, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
            title: 'Mã KH (Hóa đơn)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
          }} HandlerChange={HandlerRowInputChange} />
          {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Mã KH nhận hóa đơn" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    //defaultValue={SalesQuoteHeader.AccountType}
                                    name="InvoiceCustomerCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.InvoiceCustomerCode}
                                    strSQL={strSQLInvoiceCustomerCode}
                                />
                            </div>
                        </InputContainer> */}
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Nhóm giá bán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="CustomerPriceGroup"
                name="CustomerPriceGroup"
                value={SalesQuoteHeader.CustomerPriceGroup}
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
                defaultValue={SalesQuoteHeader.CurrencyCode}
                name="CurrencyCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.CurrencyCode}
                strSQL={strSQLCurrencyCode}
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
                value={SalesQuoteHeader.CurrencyFactor}
                onChange={handleChange}
                type="number"
              />
            </div>
          </InputContainer>
          {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Xuất kho:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesQuoteHeader.Ship}
                                    name="Ship"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.Ship}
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
                                    value={SalesQuoteHeader.Invoice}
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
                //defaultValue={SalesQuoteHeader.AccountType}
                name="InvoiceType"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.InvoiceType}
                disabled={true}
                strSQL={strSQLInvoiceType}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Chi nhánh" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesQuoteHeader.SourceCode}
                name="SourceCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.SourceCode}
                strSQL={strSQLSourceCode(srcOrder)}
                disabled={true}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="TTPP" />
            </div>
            <div className="w-3/4 max-[599px]:w-full">
              <SelectList
                defaultValue={SalesQuoteHeader.ResponsibilityCenter}
                name="ResponsibilityCenter"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesQuoteHeader.ResponsibilityCenter}
                strSQL={strSQLResponsibilityCenter(resOrder, SalesQuoteHeader.SourceCode)}
                trigger={SalesQuoteHeader.SourceCode}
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
                                    //defaultValue={SalesQuoteHeader.AccountType}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteHeader.Status}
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
                                    value={SalesQuoteHeader.LoginID = userID}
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
                                    value={SalesQuoteHeader.SystemDate}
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
                                    value={SalesQuoteHeader.OutboundWhseHandlingTime}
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
                                    value={SalesQuoteHeader.SelltoCounty}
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