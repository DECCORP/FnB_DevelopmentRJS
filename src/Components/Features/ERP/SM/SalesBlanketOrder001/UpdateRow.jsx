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
  strNo,
  strSQLSelltoCustomerNo,
  strSQLSourceCode,
  strSQLResponsibilityCenter,
  strSQLLocationCode,
  strSQLPaymentMethodCode,
  strSQLPaymentTermsCode,
  strSQLShipmentMethodCode,
  strSQLBilltoCustomerNo,
  strSQLInvoiceCustomerCode,
  strSQLCurrencyCode,
  // strSQLInvoiceType,
  // strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesBlanketOrder001Queries";

function UpdateRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  ReloadDataSelected,
}) {
  //const [report, setReport] = useState({});
  const [SalesBlanketOrder001, setSalesBlanketOrder001] = useState(itemSelect);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSalesBlanketOrder001((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    if (name === "SelltoCustomerNo") {

      setSalesBlanketOrder001((prev) => ({
        ...prev,
        [name]: value,
        ["SelltoCustomerName"]: value,

      }));



    } else {
      setSalesBlanketOrder001((prev) => ({
        ...prev,
        [name]: value,
      }));


    }
  };
  // console.log( typeof tbCompany.CountryCode)
  const handleCheckbox = (name) => {
    setSalesBlanketOrder001((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClear = () => {
    setSalesBlanketOrder001(itemSelect);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server (if changed)
      3. Save data
    */
   
    if (SalesBlanketOrder001 !== itemSelect) {return { status: "success" };}
      setLoading(true);

      //validate


      // if (!SalesBlanketOrder001.Name?.trim()) {
      //   setNotic({
      //     result: "error",
      //     message: "Tên không được để trống",
      //   });
      //   setLoading(false);
      //   return;
      // }

      if (SalesBlanketOrder001.No ==="") {
        //console.log('SalesBlanketOrder001.No: ' + SalesBlanketOrder001.No);
        setNotic({
          result: "error",
          message: "Số không được bỏ trống!",
        });
        setLoading(false);
        return;
      } else if (!SalesBlanketOrder001.SelltoCustomerNo || !SalesBlanketOrder001.StartingDate || !SalesBlanketOrder001.EndingDate) {
        setNotic({
          result: "error",
          message: "Thông tin bắt buộc không được bỏ trống!",
        });
        setLoading(false);
        return;
      }


      else {
        let strSQL = `
      UPDATE [Sales Blanket Order Header] 
      SET 
          [Sell-to Customer No_] = N'${SalesBlanketOrder001.SelltoCustomerNo}',
          [Location Code] = N'${SalesBlanketOrder001.LocationCode}',
          [Posting Date] = N'${SalesBlanketOrder001.PostingDate}',
          [Document Date] = N'${SalesBlanketOrder001.DocumentDate}',
          [Posting Description] = N'${SalesBlanketOrder001.PostingDescription}',
          [Correction] = N'${SalesBlanketOrder001.Correction}',
          [External Document No_] = N'${SalesBlanketOrder001.ExternalDocumentNo}',
          [Your Reference] = N'${SalesBlanketOrder001.YourReference}',
          [Starting Date] = N'${SalesBlanketOrder001.StartingDate}',
          [Ending Date] = N'${SalesBlanketOrder001.EndingDate}',
          [Payment Method Code] = N'${SalesBlanketOrder001.PaymentMethodCode}',
          [Payment Terms Code] = N'${SalesBlanketOrder001.PaymentTermsCode}',
          [Due Date] = N'${SalesBlanketOrder001.DueDate}',
          [Shipment Method Code] = N'${SalesBlanketOrder001.ShipmentMethodCode}', 
          [Bill-to Customer No_] = N'${SalesBlanketOrder001.BilltoCustomerNo}',
          [Invoice Customer Code] = N'${SalesBlanketOrder001.InvoiceCustomerCode}',
          [Customer Price Group] = N'${SalesBlanketOrder001.CustomerPriceGroup}',
          [Currency Code] = N'${SalesBlanketOrder001.CurrencyCode}',
          [Currency Factor] = ${SalesBlanketOrder001.CurrencyFactor},
          [Invoice Type] = N'${SalesBlanketOrder001.InvoiceType}',
          [Source Code] = N'${SalesBlanketOrder001.SourceCode}', 
          [Responsibility Center] = N'${SalesBlanketOrder001.ResponsibilityCenter}',
          [Status] = N'${SalesBlanketOrder001.Status}',
          [Login ID] = N'${SalesBlanketOrder001.LoginID}'
      WHERE 
          [RowID] = N'${itemSelect.RowID}';
  `;


        //console.log('strSQL update row Sales Order Header 001: ', strSQL);
        const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setLoading(false);
          setNotic({
            result: "success",
            message: `Cập nhật thông tin ${SalesBlanketOrder001.No} thành công!!!`,
          });

          await ReloadDataSelected(SalesBlanketOrder001.No);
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

  useEffect(() => {
    setSalesBlanketOrder001(itemSelect);
  }, [itemSelect?.RowID]);

  return (


    <Modal>

      {/* <div>
        <h1>Sales Order Header 001</h1>
        <pre>{JSON.stringify(SalesBlanketOrder001, null, 2)}</pre>
      </div> */}


      <Modal.Open
        className="divbutonH bg-orange-300 hover:bg-orange-400"
        title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
        opens="update-report"
      ></Modal.Open>
      <Modal.Body
        name="update-report"
        title="Hợp đồng hậu mãi khách hàng"
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        {/* <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Số:" required />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //gia tri dau tien
                defaultValue={SalesBlanketOrder001.No}
                name="No"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                //khong can value
                value={SalesBlanketOrder001.No}
                strSQL={strNo}
                disabled
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã KH (mua):" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //gia tri dau tien
                //defaultValue={SalesBlanketOrder001.SelltoCustomerNo}
                name="SelltoCustomerNo"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.SelltoCustomerNo}
                strSQL={strSQLSelltoCustomerNo}
              />


            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Chi nhánh" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                defaultValue={SalesBlanketOrder001.SourceCode}
                name="SourceCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.SourceCode}
                strSQL={strSQLSourceCode(srcOrder)}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Trung tâm phân phối" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                defaultValue={SalesBlanketOrder001.ResponsibilityCenter}
                name="ResponsibilityCenter"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.ResponsibilityCenter}
                strSQL={strSQLResponsibilityCenter(resOrder, SalesBlanketOrder001.SourceCode)}
                trigger={SalesBlanketOrder001.SourceCode}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã kho:" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                defaultValue={SalesBlanketOrder001.LocationCode}
                name="LocationCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.LocationCode}
                strSQL={strSQLLocationCode(locaOrder, SalesBlanketOrder001.ResponsibilityCenter)}
                trigger={SalesBlanketOrder001.ResponsibilityCenter}
              />
            </div>
          </InputContainer>




          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ngày ghi số:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="PostingDate"
                type="date"
                name="PostingDate"
                value={formatDateToISO(SalesBlanketOrder001.PostingDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>



          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ngày chứng từ:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="DocumentDate"
                type="date"
                name="DocumentDate"
                value={formatDateToISO(SalesBlanketOrder001.DocumentDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ghi chú:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="PostingDescription"
                name="PostingDescription"
                value={SalesBlanketOrder001.PostingDescription}
                onChange={handleChange}
              />
            </div>
          </InputContainer>



          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Loại trừ hàng hóa:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Checkbox
                value={SalesBlanketOrder001.Correction}
                onChange={() => handleCheckbox("Correction")}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Chứng từ ngoại:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ExternalDocumentNo"
                name="ExternalDocumentNo"
                value={SalesBlanketOrder001.ExternalDocumentNo}
                onChange={handleChange}
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Số tham chiếu:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="YourReference"
                name="YourReference"
                value={SalesBlanketOrder001.YourReference}
                onChange={handleChange}
                disabled
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ngày bắt đầu:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="StartingDate"
                type="date"
                name="StartingDate"
                value={formatDateToISO(SalesBlanketOrder001.StartingDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ngày kết thúc:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="EndingDate"
                type="date"
                name="EndingDate"
                value={formatDateToISO(SalesBlanketOrder001.EndingDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Phương thức thanh toán:" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="PaymentMethodCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.PaymentMethodCode}
                strSQL={strSQLPaymentMethodCode}

              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã kỳ hạn thanh toán:" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="PaymentTermsCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.PaymentTermsCode}
                strSQL={strSQLPaymentTermsCode}
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ngày thanh toán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="DueDate"
                type="date"
                name="DueDate"
                value={formatDateToISO(SalesBlanketOrder001.DueDate)}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Phương thức giao hàng:" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="ShipmentMethodCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.ShipmentMethodCode}
                strSQL={strSQLShipmentMethodCode}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã KH (trả tiền):" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="BilltoCustomerNo"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.BilltoCustomerNo}
                strSQL={strSQLBilltoCustomerNo}

              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã KH nhận hóa đơn" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="InvoiceCustomerCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.InvoiceCustomerCode}
                strSQL={strSQLInvoiceCustomerCode}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Nhóm giá bán:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="CustomerPriceGroup"
                name="CustomerPriceGroup"
                value={SalesBlanketOrder001.CustomerPriceGroup}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã tiền tệ" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                defaultValue={SalesBlanketOrder001.CurrencyCode}
                name="CurrencyCode"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.CurrencyCode}
                strSQL={strSQLCurrencyCode}
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tỷ giá:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="CurrencyFactor"
                name="CurrencyFactor"
                value={SalesBlanketOrder001.CurrencyFactor}
                onChange={handleChange}
                type="number"
              />
            </div>
          </InputContainer>



          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Loại hóa đơn" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="InvoiceType"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.InvoiceType}
                strSQL={strSQLInvoiceType}
              />
            </div>
          </InputContainer>


          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Trạng thái" />
            </div>
            <div className="w-3/4 ">
              <SelectList
                //defaultValue={SalesBlanketOrder001.AccountType}
                name="Status"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                value={SalesBlanketOrder001.Status}
                strSQL={strSQLStatus}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Login ID:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="LoginID"
                name="LoginID"
                value={SalesBlanketOrder001.LoginID = userID}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
        </div> */}
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //gia tri dau tien
                                    defaultValue={SalesBlanketOrder001.No}
                                    name="No"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    //khong can value
                                    value={SalesBlanketOrder001.No}
                                    strSQL={strNo}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã KH (mua):" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //gia tri dau tien
                                    //defaultValue={SalesBlanketOrder001.SelltoCustomerNo}
                                    name="SelltoCustomerNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.SelltoCustomerNo}
                                    strSQL={strSQLSelltoCustomerNo}
                                />


                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày bắt đầu:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="StartingDate"
                                    type="date"
                                    name="StartingDate"
                                    value={formatDateToISO(SalesBlanketOrder001.StartingDate)}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày kết thúc:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="EndingDate"
                                    type="date"
                                    name="EndingDate"
                                    value={formatDateToISO(SalesBlanketOrder001.EndingDate)}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày ghi số:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="PostingDate"
                                    type="date"
                                    name="PostingDate"
                                    value={formatDateToISO(SalesBlanketOrder001.PostingDate)}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày chứng từ:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="DocumentDate"
                                    type="date"
                                    name="DocumentDate"
                                    value={formatDateToISO(SalesBlanketOrder001.DocumentDate)}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ghi chú:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="PostingDescription"
                                    name="PostingDescription"
                                    value={SalesBlanketOrder001.PostingDescription}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kho:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrder001.LocationCode}
                                    name="LocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.LocationCode}
                                    strSQL={strSQLLocationCode(locaOrder, SalesBlanketOrder001.ResponsibilityCenter)}
                                    trigger={SalesBlanketOrder001.ResponsibilityCenter}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Chi nhánh" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrder001.SourceCode}
                                    name="SourceCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.SourceCode}
                                    strSQL={strSQLSourceCode(srcOrder)}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="TTPP" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrder001.ResponsibilityCenter}
                                    name="ResponsibilityCenter"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.ResponsibilityCenter}
                                    strSQL={strSQLResponsibilityCenter(resOrder, SalesBlanketOrder001.SourceCode)}
                                    trigger={SalesBlanketOrder001.SourceCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ký gửi" />
                            </div>
                            <div className="w-3/4 py-1">
                                <Checkbox
                                    value={SalesBlanketOrder001.Correction}
                                    onChange={() => handleCheckbox("Correction")}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Chứng từ ngoại:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExternalDocumentNo"
                                    name="ExternalDocumentNo"
                                    value={SalesBlanketOrder001.ExternalDocumentNo}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        

                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tham chiếu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="YourReference"
                                    name="YourReference"
                                    value={SalesBlanketOrder001.YourReference}
                                    onChange={handleChange}
                                    disabled
                                />
                            </div>
                        </InputContainer>                       */}

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT thanh toán:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="PaymentMethodCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.PaymentMethodCode}
                                    strSQL={strSQLPaymentMethodCode}

                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kỳ hạn TT:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="PaymentTermsCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.PaymentTermsCode}
                                    strSQL={strSQLPaymentTermsCode}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày thanh toán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="DueDate"
                                    type="date"
                                    name="DueDate"
                                    value={SalesBlanketOrder001.DueDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT giao hàng:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="ShipmentMethodCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.ShipmentMethodCode}
                                    strSQL={strSQLShipmentMethodCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã KH (trả tiền):" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="BilltoCustomerNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.BilltoCustomerNo}
                                    strSQL={strSQLBilltoCustomerNo}
                                
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã KH nhận hóa đơn" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="InvoiceCustomerCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.InvoiceCustomerCode}
                                    strSQL={strSQLInvoiceCustomerCode}
                                />
                            </div>
                        </InputContainer>

                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhóm giá bán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="CustomerPriceGroup"
                                    name="CustomerPriceGroup"
                                    value={SalesBlanketOrder001.CustomerPriceGroup}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer> */}

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã tiền tệ" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrder001.CurrencyCode}
                                    name="CurrencyCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.CurrencyCode}
                                    strSQL={strSQLCurrencyCode}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tỷ giá:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="CurrencyFactor"
                                    name="CurrencyFactor"
                                    value={SalesBlanketOrder001.CurrencyFactor}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>



                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại hóa đơn" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="InvoiceType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.InvoiceType}
                                    strSQL={strSQLInvoiceType}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesBlanketOrder001.AccountType}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrder001.Status}
                                    strSQL={strSQLStatus}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Login ID:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LoginID"
                                    name="LoginID"
                                    value={SalesBlanketOrder001.LoginID = userID}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer> */}

                    </div>
      </Modal.Body>
    </Modal>
  );
}

export default UpdateRow;