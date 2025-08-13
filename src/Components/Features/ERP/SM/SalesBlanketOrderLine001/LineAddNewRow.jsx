import InputContainer from "../../../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import {
    strSQLNo,
    strSQLPurchasingCode,
    strSQLUnitofMeasure,
    strSQLDocumentType,
    strSQLVATBusPostingGroup,
    strSQLVATProdPostingGroup,
    strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesBlanketOrderLine001Queries";



import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";



//thay doi getlistdef, thanh getlistitem
// function LineAddNewRow({ ResetValueColumn, GetListDef, PageF, listDef, parentRow,}) {
function LineAddNewRow({ ResetValueColumn, GetListItem, Page, listDef, parentRow, }) {

    //console.log("Current value of listDef:", listDef);
    //console.log("Current value of GetListItem:", GetListItem);
    //console.log("Current value of JobNo:", parentRow.JobNo);

    //const [customer, setCustomer] = useState(initCustomer);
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


    // In giá trị ra console
    //console.log("ID SQL:", idsql);
    //console.log("PW SQL:", pwsql);
    //console.log("UserID:", userID);
    //console.log("Location:", locaOrder);

    const initSalesBlanketOrderLine001 = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        No: '', //lk

        Quantity: 0,
        UnitPrice: 0,
        UnitofMeasure: '', //lk
        PurchasingCode: [],
        Amount: 0,
        LineDiscount: 0,
        LineDiscountAmount: 0,
        VATBusPostingGroup: '', //lk 
        VATProdPostingGroup: '', //lk
        VATBaseAmount: 0,
        VATAmount: 0,
        Description3: '',
        AmountIncludingVAT: 0,
        QtytoInvoice: 0,
        QuantityInvoiced: 0,
        Status: 0
    }

    const [SalesBlanketOrderLine001, setSalesBlanketOrderLine001] = useState(initSalesBlanketOrderLine001);
    // const trigger = async (name, value) => {
    //   let r = { ...item, [name]: value };
    //   switch (name) {
    //     case 'AccountType':
    //       r.Name = 'Hiep'
    //       break;
    //     default:
    //       throw new Error('Invalid name: ' + name)
    //   }
    // };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setSalesBlanketOrderLine001((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const handleSelect = async (name, value) => {
        // const check=await this.trigger(name, value)

        // setSalesBlanketOrderLine001((pre) => ({
        //     ...pre,
        //     [name]: value,
        // }));

        if (name === "No") {
            setSalesBlanketOrderLine001((prev) => ({
                ...prev,
                [name]: value,
                ["ItemName"]: value,
            }));
        }
        else if(name === "ServiceOrderNo"){
            setSalesBlanketOrderLine001((prev) => ({
                ...prev,
                [name]: value,
                ["Description2"]: value,
            }));
        } 
        else {
            setSalesBlanketOrderLine001((prev) => ({
                ...prev,
                [name]: value,
            }));
        }

    };
    const handleCheckbox = (name) => {
        setSalesBlanketOrderLine001((pre) => ({
            ...pre,
            [name]: pre[name] === 1 ? 0 : 1,
        }));
    };

    const handleClear = () => {
        setSalesBlanketOrderLine001(initSalesBlanketOrderLine001);
    };

    const getCurrentDateTime = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Thêm '0' nếu cần
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`; // Định dạng chính xác cho input type="date"
    };


    const handleSubmit = async () => {
        //setSalesBlanketOrderLine001(initSalesBlanketOrderLine001);
        setLoading(true);


        //console.group("SalesBlanketOrderLine001 Details");
        Object.entries(SalesBlanketOrderLine001).forEach(([key, value]) => {
            //console.log(`${key}: ${value}`);
        });

        // console.groupEnd();

        if (SalesBlanketOrderLine001.No.length < 1) {
            setNotic({
                result: "error",
                message: "Mã không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesBlanketOrderLine001.UnitofMeasure.length < 1) {
            setNotic({
                result: "error",
                message: "ĐVT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }
        else if (SalesBlanketOrderLine001.VATBusPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Nhóm VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesBlanketOrderLine001.VATProdPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Loại VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }
        else {
            let maxLine = await GetMaxLineNo({ tablename: 'Sales Blanket Order Line', docNo: parentRow.No, idsql, pwsql })

            let strcolin = "[Document No_],[Document Type],[Line No_],[No_],[Quantity],[Unit Price],[Unit of Measure],[Purchasing Code],[Amount],[Line Discount %],[Line Discount Amount],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Base Amount],[VAT Amount],[Description 3],[Amount Including VAT],[Qty_to Invoice],[Quantity Invoiced],[Status]";

            let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                idsql,
                pwsql,
                ["Sales Blanket Order Line"],
                [strcolin],
                [SalesBlanketOrderLine001],
                [
                    [
                        // "[Line No_]", "[Location Code]"
                        "[Line No_]"
                    ],
                ]
            );

            strSQL = strSQL.replaceAll(
                "0_0[Line No_]0_",
                AccessData.IsDBNULL(
                    maxLine + 1,
                    ""
                )
            );


            // strSQL = strSQL.replaceAll(
            //     "0_0[Location Code]0_",
            //     AccessData.IsDBNULL(
            //         SalesBlanketOrderLine001.LocationCode.toString().replace(/,/g, "|"),
            //         ""
            //     )
            // )


            //console.log("sql add order line 001: ", strSQL);

            // ----------- phan kiem tra----------------
            // const no=await AccessData.GenerateOrderNo(
            //     idsql,
            //     pwsql,
            //     "SalesQuote",
            //     `AND [Starting No_]='${SalesQuoteHeader.No}'`)
            // //console.log('MA',no)
            // ----------- phan kiem tra----------------

            let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListItem(Page, parentRow.No);
                setNotic({
                    result: "success",
                    message: "Thêm mới thành công",
                });
                handleClear();
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "success",
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }



        // setLoading(false);
    };
    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới dữ liệu hợp động hậu mãi khách hàng"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.No}
                                    name="No"
                                    onChange={handleSelect}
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
                                    onChange={handleChange}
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
                                    onChange={handleChange}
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
                                    onChange={handleSelect}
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
                                <Label name="Tên NCC:"/>
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.PurchasingCode}
                                    name="PurchasingCode"
                                    onChange={handleSelect}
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
                                    name="LineDiscount"
                                    value={SalesBlanketOrderLine001.LineDiscount}
                                    type="number"
                                    onChange={handleChange}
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
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhóm VAT:" required/>
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.VATBusPostingGroup}
                                    name="VATBusPostingGroup"
                                    onChange={handleSelect}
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
                                <Label name="Loại VAT:" required/>
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.VATProdPostingGroup}
                                    name="VATProdPostingGroup"
                                    onChange={handleSelect}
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
                                    value={SalesBlanketOrderLine001.VATAmount}
                                    onChange={handleChange}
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
                                    onChange={handleSelect}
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
                                    onChange={handleChange}
                                    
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
                                    onChange={handleChange}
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
                                    onChange={handleChange}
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
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái:"/>
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesBlanketOrderLine001.Status}
                                    name="Status"
                                    onChange={handleSelect}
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

export default LineAddNewRow;
