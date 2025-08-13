import { useEffect, useState } from "react";
import * as IconsRi from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import SelectList from "../../../../Common/SelectList";
import Checkbox from "../../../../Common/Checkbox";

import {
    strSQLLocationCode,
    strSQLNo,
    strSQLUnitofMeasure,
    strSQLItemName,
    strSQLDocumentType,
    strSQLServiceOrderNo,
    strSQLPurchasingCode,
    strSQLVATBusPostingGroup,
    strSQLVATProdPostingGroup,
    strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesQuoteLineQueries";

function LineUpdateRow({ ResetValueColumn, GetListItem, PageF, parentRow, itemSelect }) {


  
  //const [report, setReport] = useState({});
  const [SalesQuoteLine, setSalesQuoteLine] = useState(itemSelect);
  // console.log("ItemSelect Data:", itemSelect);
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
    setSalesQuoteLine((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    if (name === "Totaling") {
      // setSalesQuoteLine((pre) => ({
      //   ...pre,
      //   [name]: value.toString().replace(/,/g, "|"),
      // }));
    } else {
      setSalesQuoteLine((pre) => ({
        ...pre,
        [name]: value,
      }));
    }
  };
  // console.log( typeof tbCompany.CountryCode)
  const handleCheckbox = (name) => {
    setSalesQuoteLine((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClear = () => {
    setSalesQuoteLine(itemSelect);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server (if changed)
      3. Save data
    */
    setLoading(true);

    //validate


    // if (!SalesQuoteLine.Name?.trim()) {
    //   setNotic({
    //     result: "error",
    //     message: "Tên không được để trống",
    //   });
    //   setLoading(false);
    //   return;
    // }

    let strSQL = `
    UPDATE [Sales Quote Line] 
    SET 
        [Unit of Measure] = N'${SalesQuoteLine.UnitofMeasure}',
        [Quantity] = N'${SalesQuoteLine.Quantity}',
        [Amount Including VAT] = N'${SalesQuoteLine.AmountIncludingVAT}',
        [Item Name] = N'${SalesQuoteLine.ItemName}',
        [Quantity (Base)] = N'${SalesQuoteLine.QuantityBase}', -- Giá trị số, không cần N'
        [Unit Price] = N'${SalesQuoteLine.UnitPrice}',
        [Document Type] = N'${SalesQuoteLine.DocumentType}',
        [Service Order No_] = N'${SalesQuoteLine.ServiceOrderNo}', -- Giá trị số, không cần N'
        [Description 2] = N'${SalesQuoteLine.Description2}',
        [Purchasing Code] = N'${SalesQuoteLine.PurchasingCode}', 
        [Transaction Type] = N'${SalesQuoteLine.TransactionType}',
        [Amount] = N'${SalesQuoteLine.Amount}',
        [Line Discount %] = N'${SalesQuoteLine.LineDiscount}', 
        [Line Discount Amount] = N'${SalesQuoteLine.LineDiscountAmount}',
        [VAT Bus_ Posting Group] = N'${SalesQuoteLine.VATBusPostingGroup}',
        [VAT Prod_ Posting Group] = N'${SalesQuoteLine.VATProdPostingGroup}', 
        [VAT Base Amount] = N'${SalesQuoteLine.VATBaseAmount}',
        [VAT Amount] = N'${SalesQuoteLine.VATAmount}',
        [Description 3] = N'${SalesQuoteLine.Description3}', 
        [Quantity Shipped] = N'${SalesQuoteLine.QuantityShipped}',
        [Qty_ to Invoice] = N'${SalesQuoteLine.QtytoInvoice}',
        [Quantity Invoiced] = N'${SalesQuoteLine.QuantityInvoiced}', 
        [Shipment Date] = N'${SalesQuoteLine.ShipmentDate}',
        [Location Code] = N'${SalesQuoteLine.LocationCode}', -- Giá trị số, không cần N'
        [Status] = ${SalesQuoteLine.Status} -- Giá trị số, không cần N'
        
    WHERE 
        [RowID] = N'${itemSelect.RowID}';
`;


    const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListItem(PageF, parentRow.No);
      
      setLoading(false);
      setNotic({
        result: "success",
        message: `Cập nhật thông tin ${SalesQuoteLine.No} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setLoading(false);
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
    setSalesQuoteLine(itemSelect);
  }, [itemSelect?.RowID]);

  return (


    <Modal>

      {/* <div>
        <h1>Sales Quote Header</h1>
        <pre>{JSON.stringify(SalesQuoteLine, null, 2)}</pre>
      </div> */}


      <Modal.Open
        className="divbutonH bg-orange-300 hover:bg-orange-400"
        title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
        opens="update-report"
      ></Modal.Open>
      <Modal.Body
        name="update-report"
        title="Đơn báo giá"
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          
          {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    //gia tri dau tien
                                    defaultValue={SalesQuoteLine.No}
                                    name="No"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    //khong can value
                                    value={SalesQuoteLine.No}
                                //strSQL={strNo(resOrder)}
                                />
                            </div>
                        </InputContainer> */}

<InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.No}
                                    name="No"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.No}

                                    strSQL={strSQLNo}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="ĐVT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.UnitofMeasure}
                                    name="UnitofMeasure"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.UnitofMeasure}
                                    strSQL={strSQLUnitofMeasure(SalesQuoteLine.No)}
                                    trigger={SalesQuoteLine.No}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Quantity"
                                    name="Quantity"
                                    value={SalesQuoteLine.Quantity}
                                    onChange={handleChange}
                                    type="number"

                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tổng thanh toán:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="AmountIncludingVAT"
                                    name="AmountIncludingVAT"
                                    value={SalesQuoteLine.AmountIncludingVAT}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tổng thanh toán" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    // defaultValue={tbDimension.DimensionCode?tbDimension.Totaling:[]}
                                    //value={SalesQuoteHeader.Totaling ? SalesQuoteHeader.Totaling : []}
                                    value={1000000}
                                    name="AmountTE"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    //trigger={SalesQuoteHeader.DimensionCode}
                                    //strSQL={strSQLTotalling}
                                    mode="multiple"
                                />
                            </div>
                        </InputContainer> */}


                        {/* chua load ra ten duoc */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Thông tin hàng hóa:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    defaultValue={SalesQuoteLine.ItemName}
                                    id="ItemName"
                                    name="ItemName"
                                    value={SalesQuoteLine.ItemName}
                                    onChange={handleChange}
                                    strSQL={strSQLItemName(SalesQuoteLine.No)}
                                    trigger={SalesQuoteLine.No}
                                />
                            </div>
                        </InputContainer>


                        {/* chua biet du lieu duoc lay tu bang nao, cung khong duoc nhap */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng khả dụng tại thời điểm" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.QuantityBase}
                                    name="QuantityBase"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.QuantityBase}
                                    //strSQL={strSQLResponsibilityCenter(resOrder, SalesQuoteLine.SourceCode)}
                                    //trigger={SalesQuoteLine.SourceCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Giá bán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="UnitPrice"
                                    name="UnitPrice"
                                    value={SalesQuoteLine.UnitPrice}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại bán" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.DocumentType}
                                    name="DocumentType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.DocumentType}
                                    strSQL={strSQLDocumentType}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Chương trình khuyến mãi" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.ServiceOrderNo}
                                    name="ServiceOrderNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.ServiceOrderNo}
                                    strSQL={strSQLServiceOrderNo(SalesQuoteLine.No)}
                                    trigger={SalesQuoteLine.No}
                                />
                            </div>
                        </InputContainer>


                        {/* Load lại dữ liệu tên của chương trình khuyến mãi */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tên chương trình khuyến mãi:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Description2"
                                    name="Description2"
                                    value={SalesQuoteLine.Description2}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tên nhà cung cấp:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.PurchasingCode}
                                    name="PurchasingCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.PurchasingCode}
                                    strSQL={strSQLPurchasingCode}
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hóa đơn VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Checkbox
                                    value={SalesQuoteLine.TransactionType}
                                    onChange={() => handleCheckbox("TransactionType")}
                                />
                            </div>
                        </InputContainer>


                        {/* mot so truong tinh tien, co le duoc tinh duoi trigger */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Amount"
                                    name="Amount"
                                    value={SalesQuoteLine.Amount}
                                type="number"
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="% Chiết khấu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LineDiscount"
                                    type="number"

                                    name="LineDiscount"
                                    value={SalesQuoteLine.LineDiscount}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền chiết khấu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    //defaultValue={SalesQuoteHeader.AccountType}
                                    name="LineDiscountAmount"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.LineDiscountAmount}
                                    //strSQL={strSQLPaymentMethodCode}
                                />
                            </div>
                        </InputContainer>


                        {/*  */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhóm VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.VATBusPostingGroup}
                                    name="VATBusPostingGroup"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.VATBusPostingGroup}
                                    strSQL={strSQLVATBusPostingGroup}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.VATProdPostingGroup}
                                    name="VATProdPostingGroup"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.VATProdPostingGroup}
                                    strSQL={strSQLVATProdPostingGroup}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền tính VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATBaseAmount"
                                    name="VATBaseAmount"
                                    value={SalesQuoteLine.VATBaseAmount}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATAmount"
                                    name="VATAmount"
                                    value={SalesQuoteLine.VATAmount}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ghi chú:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Description3"
                                    name="Description3"
                                    value={SalesQuoteLine.Description3}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng đã xuất:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityShipped"
                                    name="QuantityShipped"
                                    value={SalesQuoteLine.QuantityShipped}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng dự chuyển:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtytoInvoice"
                                    name="QtytoInvoice"
                                    value={SalesQuoteLine.QtytoInvoice}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng đã chuyển:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityInvoiced"
                                    name="QuantityInvoiced"
                                    value={SalesQuoteLine.QuantityInvoiced}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày xuất" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.CurrencyCode}
                                    name="ShipmentDate"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.ShipmentDate}
                                />
                            </div>
                        </InputContainer>



                        {/* check lai cho nay */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kho:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    // defaultValue={tbDimension.DimensionCode?tbDimension.Totaling:[]}

                                    //co phai location luon mac dinh tu dau??, --> tach ra thanh nhieu mang la duoc
                                    value={SalesQuoteLine.LocationCode ? SalesQuoteLine.LocationCode: []}
                                    name="LocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    //trigger={glAccount.DimensionCode}
                                    strSQL={strSQLLocationCode()}
                                    mode="multiple"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.Status}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.Status}
                                    strSQL={strSQLStatus}
                                />
                            </div>
                        </InputContainer>

        </div>



      </Modal.Body>
    </Modal>
  );
}

export default LineUpdateRow;