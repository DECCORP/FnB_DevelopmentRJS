import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
import * as Icons from "react-icons/bs";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import Checkbox from "../../../../Common/Checkbox";




import {
    strSQLItemType,
    strSQLLotNo,
    strSQLCrossReferenceType,
    strSQLNo,
    strSQLUnitofMeasure,
    strSQLItemName,
    strSQLDocumentType,
    strSQLServiceOrderNo,
    strSQLPurchasingCode,
    strSQLVATBusPostingGroup,
    strSQLVATProdPostingGroup,
    strSQLStatus,
    strSQLLocationCode,

} from "../../../../../SQLQueries/ERP/SM/SalesOrderLine002Queries";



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

    function formatDateToISO(date) {
        if (!date) return '';
        const newDate = new Date(date);
        return newDate.toISOString().split('T')[0]; // Chỉ lấy phần ngày (YYYY-MM-DD)
    }

    const [SalesOrderLine002, setSalesOrderLine002] = useState(itemSelect);

    useEffect(() => {
        setSalesOrderLine002({
            ...itemSelect,
            LocationCode: itemSelect.LocationCode
                ? itemSelect.LocationCode.split("|")
                : [],
        });

        //fetchData();
        //fetchLine();
    }, [itemSelect?.RowID]);


    return (
        <>
            <Modal>

                {/* <div>
        <h1>Sales Quote Header</h1>
        <pre>{JSON.stringify(SalesOrderLine002, null, 2)}</pre>
      </div> */}


                <Modal.Open
                    className="divbutonH bg-[#0F3ED5]"
                    title={<Icons.BsInfo size={20} color="#fff" />}
                    opens="read-row"
                ></Modal.Open>
                <Modal.Body
                    name="read-row"
                    title="Xem chi tiết dữ liệu đơn hàng bán thầu"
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
                            <Label name="Loại hàng hóa:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.ItemType}
                                name="ItemType"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.ItemType}
                                strSQL={strSQLItemType}
                                disabled
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Mã:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.No}
                                name="No"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.No}
                                strSQL={strSQLNo(SalesOrderLine002.JobNo)}
                                trigger={SalesOrderLine002.JobNo}
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="ĐVT:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.UnitofMeasure}
                                name="UnitofMeasure"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.UnitofMeasure}
                                strSQL={strSQLUnitofMeasure(SalesOrderLine002.No)}
                                trigger={SalesOrderLine002.No}
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="Quantity"
                                name="Quantity"
                                value={SalesOrderLine002.Quantity}
                                
                                type="number"
                                disabled

                            />
                        </div>
                    </InputContainer>




                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Thông tin hàng hóa:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                defaultValue={SalesOrderLine002.ItemName}
                                id="ItemName"
                                name="ItemName"
                                value={SalesOrderLine002.ItemName}
                                disabled
                                

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng tồn:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QuantityBase"
                                name="QuantityBase"
                                value={SalesOrderLine002.QuantityBase}
                                
                                type="number"
                                disabled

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
                                value={SalesOrderLine002.UnitPrice}
                                
                                type="number"
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Tổng thanh toán:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="AmountIncludingVAT"
                                name="AmountIncludingVAT"
                                value={SalesOrderLine002.AmountIncludingVAT}
                                
                                type="number"
                                disabled

                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lô:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.LotNo}
                                name="LotNo"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.LotNo}
                                strSQL={strSQLLotNo(SalesOrderLine002.No)}
                                trigger={SalesOrderLine002.No}
                                disabled

                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Hạn dùng:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="ExpirationDate"
                                type="date"
                                name="ExpirationDate"
                                value={formatDateToISO(SalesOrderLine002.ExpirationDate)}
                                disabled

                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Tên NCC:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                //defaultValue={SalesOrderLine002.PurchasingCode}
                                name="PurchasingCode"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.PurchasingCode}
                                strSQL={strSQLPurchasingCode}
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Hóa đơn VAT:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Checkbox
                                value={SalesOrderLine002.TransactionType}
                                //onChange={() => handleCheckbox("TransactionType")}
                                disabled

                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số tiền:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="Amount"
                                name="Amount"
                                value={SalesOrderLine002.Amount}
                                type="number"
                                disabled
                                
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Nhóm VAT:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.VATBusPostingGroup}
                                name="VATBusPostingGroup"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.VATBusPostingGroup}
                                strSQL={strSQLVATBusPostingGroup}
                                disabled

                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại VAT:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.VATProdPostingGroup}
                                name="VATProdPostingGroup"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.VATProdPostingGroup}
                                strSQL={strSQLVATProdPostingGroup}
                                disabled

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
                                value={SalesOrderLine002.VATBaseAmount}
                                
                                type="number"
                                disabled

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
                                value={SalesOrderLine002.VATAmount}
                                
                                type="number"
                                disabled

                            />
                        </div>
                    </InputContainer>




                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại tham chiếu:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.CrossReferenceType}
                                name="CrossReferenceType"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.CrossReferenceType}
                                strSQL={strSQLCrossReferenceType}
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại bán:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.DocumentType}
                                name="DocumentType"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.DocumentType}
                                strSQL={strSQLDocumentType}
                                disabled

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
                                value={SalesOrderLine002.Description3}
                                disabled

                                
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
                                value={SalesOrderLine002.QuantityShipped}
                                
                                type="number"
                                disabled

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
                                value={SalesOrderLine002.QtytoInvoice}
                                
                                type="number"
                                disabled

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
                                value={SalesOrderLine002.QuantityInvoiced}
                                
                                type="number"
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Mã kho:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                //defaultValue={SalesOrderLine002.LocationCode ? SalesOrderLine002.LocationCode: []}
                                name="LocationCode"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.LocationCode ? SalesOrderLine002.LocationCode : []}
                                strSQL={strSQLLocationCode()}
                                mode="multiple"
                                disabled

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Trạng thái:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.Status}
                                name="Status"
                                
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.Status}
                                strSQL={strSQLStatus}
                                disabled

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
