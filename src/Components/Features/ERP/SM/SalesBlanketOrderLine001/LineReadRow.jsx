import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
import * as Icons from "react-icons/bs";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import Checkbox from "../../../../Common/Checkbox";

import {
    strSQLNo,
    strSQLPurchasingCode,
    strSQLUnitofMeasure,
    strSQLDocumentType,
    strSQLVATBusPostingGroup,
    strSQLVATProdPostingGroup,
    strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesBlanketOrderLine001Queries";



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

    const [SalesBlanketOrderLine001, setSalesBlanketOrderLine001] = useState(itemSelect);

    useEffect(() => {
        setSalesBlanketOrderLine001({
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
        <h1>SalesBlanketOrderLine001</h1>
        <pre>{JSON.stringify(SalesBlanketOrderLine001, null, 2)}</pre>
      </div> */}


                <Modal.Open
                    className="divbutonH bg-[#0F3ED5]"
                    title={<Icons.BsInfo size={20} color="#fff" />}
                    opens="read-row"
                ></Modal.Open>
                <Modal.Body
                    name="read-row"
                    title="Xem chi tiết dữ liệu đơn hàng bán buôn (HO)"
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
                                <Label name="Mã:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.No}
                                    name="No"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.No}
                                    strSQL={strSQLNo}
                                    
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
                                    value={SalesBlanketOrderLine001.Quantity}
                                    disabled
                                    type="number"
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
                                    value={SalesBlanketOrderLine001.UnitPrice}
                                    disabled
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="ĐVT:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.UnitofMeasure}
                                    name="UnitofMeasure"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.UnitofMeasure}
                                    strSQL={strSQLUnitofMeasure(SalesBlanketOrderLine001.No)}
                                    trigger={SalesBlanketOrderLine001.No}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tên NCC:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.PurchasingCode}
                                    name="PurchasingCode"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.PurchasingCode}
                                    strSQL={strSQLPurchasingCode}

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
                                    value={SalesBlanketOrderLine001.Amount}
                                    type="number"
                                    disabled
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="% Chiết khấu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LineDiscountPer"
                                    name="LineDiscountPer"
                                    value={SalesBlanketOrderLine001.LineDiscountPer}
                                    type="number"
                                    disabled
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền chiết khấu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LineDiscountAmount"
                                    name="LineDiscountAmount"
                                    value={SalesBlanketOrderLine001.LineDiscountAmount}
                                    type="number"
                                    disabled
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhóm VAT:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.VATBusPostingGroup}
                                    name="VATBusPostingGroup"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.VATBusPostingGroup}
                                    strSQL={strSQLVATBusPostingGroup}
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại VAT:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.VATProdPostingGroup}
                                    name="VATProdPostingGroup"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.VATProdPostingGroup}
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
                                    value={SalesBlanketOrderLine001.VATBaseAmount}
                                    disabled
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
                                    value={SalesBlanketOrderLine001.VATAmount}
                                    disabled
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại bán:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.DocumentType}
                                    name="DocumentType"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.DocumentType}
                                    strSQL={strSQLDocumentType}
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
                                    value={SalesBlanketOrderLine001.Description3}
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
                                    value={SalesBlanketOrderLine001.AmountIncludingVAT}
                                    disabled
                                    type="number"
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="SLG dự chuyển:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtytoInvoice"
                                    name="QtytoInvoice"
                                    value={SalesBlanketOrderLine001.QtytoInvoice}
                                    disabled
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="SLG đã chuyển:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityInvoiced"
                                    name="QuantityInvoiced"
                                    value={SalesBlanketOrderLine001.QuantityInvoiced}
                                    disabled
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.Status}
                                    name="Status"
                                    disabled
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesBlanketOrderLine001.Status}
                                    strSQL={strSQLStatus}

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
