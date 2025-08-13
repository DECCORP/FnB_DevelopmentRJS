import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
import * as Icons from "react-icons/bs";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import {
  strDocumentType,
  strType,
  strNo,
  strGlAccountNo,
} from "../../../../../SQLQueries/ERP/FA/SalesReceiptLineQueries";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function LineReadRow({
  itemSelect,
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
    Location: locaOrder,

} = location.state.params.tb[0];


  const [SalesQuoteLine, setSalesQuoteLine] = useState(itemSelect);

  useEffect(() => {
    setSalesQuoteLine(itemSelect);
  }, [itemSelect?.RowID]);
 
  
  return (
    <>
      <Modal>

              {/* <div>
        <h1>Sales Quote Header</h1>
        <pre>{JSON.stringify(SalesQuoteLine, null, 2)}</pre>
      </div> */}


        <Modal.Open
            className="divbutonH bg-[#0F3ED5]"
            title={<Icons.BsInfo size={20} color="#fff" />}
            opens="read-row"
        ></Modal.Open>
        <Modal.Body
          name="read-row"
          title="Xem chi tiết dữ liệu"
          closeBtn
          // titleBtn="Cập nhật"
          // typeBtn="update"
          // handleSubmit={handleSubmit}
          // handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesReceiptHeader.No}  /></div></InputContainer> */}
            <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    defaultValue={SalesQuoteLine.No}
                                    name="No"
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.No}
                                    disabled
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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.UnitofMeasure}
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
                                    
                                    type="number"
                                    readOnly={true}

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
                                    readOnly={true}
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
                                    readOnly={true}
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
                                    
                                    type="number"
                                    readOnly={true}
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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.DocumentType}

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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.ServiceOrderNo}
                                    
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
                                    readOnly={true}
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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.PurchasingCode}
                                    
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hóa đơn VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                {/* <Checkbox
                                    value={SalesQuoteLine.TransactionType}
                                    onChange={() => handleCheckbox("TransactionType")}
                                /> */}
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
                                readOnly={true}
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
                                    readOnly={true}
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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.LineDiscountAmount}
                                    //strSQL={strSQLPaymentMethodCode}
                                    readOnly={true}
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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.VATBusPostingGroup}
                                    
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
                                    
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.VATProdPostingGroup}
                                    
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
                                    
                                    type="number"
                                    readOnly={true}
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
                                    
                                    type="number"
                                    readOnly={true}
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
                                    readOnly={true}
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
                                    type="number"
                                    readOnly={true}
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

                                    type="number"
                                    readOnly={true}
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
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.ShipmentDate}
                                    readOnly={true}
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
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    //trigger={glAccount.DimensionCode}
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
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.Status}
                                />
                            </div>
                        </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default LineReadRow;
