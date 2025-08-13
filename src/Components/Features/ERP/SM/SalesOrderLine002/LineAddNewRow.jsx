import InputContainer from "../../../../Container/InputContainer";
import {FaPlus} from "react-icons/fa6";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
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



import Checkbox from "../../../../Common/Checkbox";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";
// import SalesOrderLine002 from "../../../../EntityDetails/ERP/SM/SalesOrderLine002/SalesOrderLine002";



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



    //4 thuoc tinh cua line, con lai la cac thuoc tinh tren giao dien
    const initSalesOrderLine002 = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        No: "", //lk

        JobNo: parentRow.JobNo,
        SelltoCustomerNo: parentRow.SelltoCustomerNo,

        ItemType: 0, //lk
        UnitofMeasure: "", //lk
        Quantity: 0,
        ItemName: "",
        QuantityBase: 0,
        UnitPrice: 0,
        AmountIncludingVAT: 0,
        LotNo: "", //lk
        ExpirationDate: moment("2013-01-01", "YYYY-MM-DD").format("YYYY-MM-DD"),
        PurchasingCode: [], //lk
        TransactionType: 0, //lk
        Amount: 0,
        VATBusPostingGroup: "", //lk 
        VATProdPostingGroup: "", //lk
        VATBaseAmount: 0,
        VATAmount: 0,
        CrossReferenceType: 0,
        Description3: "",
        QuantityShipped: 0,
        QtytoInvoice: 0,
        QuantityInvoiced: 0,
        LocationCode: "", //lk 
        Status: 0 //lk
    }

    const [SalesOrderLine002, setSalesOrderLine002] = useState(initSalesOrderLine002);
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

        setSalesOrderLine002((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    const handleSelect = async (name, value) => {
        // const check=await this.trigger(name, value)

        // setSalesOrderLine002((pre) => ({
        //     ...pre,

        //     [name]: value,

        // }));

        if (name === "No") {

            setSalesOrderLine002((prev) => ({
                ...prev,
                [name]: value,
                ["ItemName"]: value,

            }));
        } else {
            setSalesOrderLine002((prev) => ({
                ...prev,
                [name]: value,
            }));
        }

    };
    const handleCheckbox = (name) => {
        setSalesOrderLine002((pre) => ({
            ...pre,
            [name]: pre[name] === 1 ? 0 : 1,
        }));
    };

    const handleClear = () => {
        setSalesOrderLine002(initSalesOrderLine002);
    };

    // const getCurrentDateTime = () => {
    //     const today = new Date();
    //     const year = today.getFullYear();
    //     const month = String(today.getMonth() + 1).padStart(2, '0'); // Thêm '0' nếu cần
    //     const day = String(today.getDate()).padStart(2, '0');
    //     return `${year}-${month}-${day}`; // Định dạng chính xác cho input type="date"
    // };




    const handleSubmit = async () => {
        //setSalesOrderLine002(initSalesOrderLine002);

        setLoading(true);


        //console.group("Sales Order Line 002 Details");
        Object.entries(SalesOrderLine002).forEach(([key, value]) => {
            //console.log(`${key}: ${value}`);
        });
        //console.groupEnd();

        // let CheckResult = listDef.find((item) => {
        //     return item.No === SalesOrderLine002.No;
        // });

        // if (CheckResult) {
        //     setNotic({
        //         result: "error",
        //         message: "Số đã tồn tại!",
        //     });
        //     setLoading(false);
        //     return;
        // }
        // else if (SalesQuoteHeader.No.length < 1) {
        //     //console.log('SalesQuoteHeader.No: ' + SalesQuoteHeader.No);
        //     setNotic({
        //         result: "error",
        //         message: "Số không được bỏ trống!",
        //     });
        //     setLoading(false);
        //     return;
        // }
        // else if (SalesQuoteHeader.Name.length < 1) {
        //     setNotic({
        //         result: "error",
        //         message: "Tên không được bỏ trống!",
        //     });
        //     setLoading(false);
        //     return;
        // } 
        // else {

        //const no = ;


        if (SalesOrderLine002.No.length < 1) {
            setNotic({
                result: "error",
                message: "Mã không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesOrderLine002.UnitofMeasure.length < 1) {
            setNotic({
                result: "error",
                message: "ĐVT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }
        else if (SalesOrderLine002.VATBusPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Nhóm VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesOrderLine002.VATProdPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Loại VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }

        // else if (SalesOrderLine002.CrossReferenceType.length < 1) {
        //     setNotic({
        //         result: "error",
        //         message: "Loại Tham Chiếu không được bỏ trống!",
        //     });
        //     setLoading(false);
        //     return;
        // }


        

        else {
            let maxLine = await GetMaxLineNo({ tablename: 'Sales Order Line', docNo: parentRow.No, idsql, pwsql })

            let strcolin = "[Document No_],[Document Type],[Line No_],[No_],[Item Type],[Unit of Measure],[Quantity],[Item Name],[Quantity (Base)],[Unit Price],[Amount Including VAT],[Lot No_],[Expiration Date],[Purchasing Code],[Transaction Type],[Amount],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Base Amount],[VAT Amount],[Cross-Reference Type],[Document Type],[Description 3],[Quantity Shipped],[Qty_ to Invoice],[Quantity Invoiced],[Status],[Location Code]";

            let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                idsql,
                pwsql,
                ["Sales Order Line"],
                [strcolin],
                [SalesOrderLine002],
                [
                    [
                        "[Line No_]", "[Location Code]"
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


            strSQL = strSQL.replaceAll(
                "0_0[Location Code]0_",
                AccessData.IsDBNULL(
                    SalesOrderLine002.LocationCode.toString().replace(/,/g, "|"),
                    ""
                )
            )


            //console.log("sql add order line 002: ", strSQL);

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
                    title="Thêm mới dữ liệu đơn bán thầu"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại hàng hóa:" required />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={SalesOrderLine002.ItemType}
                                    name="ItemType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.ItemType}
                                    strSQL={strSQLItemType}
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
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.No}
                                    strSQL={strSQLNo(SalesOrderLine002.JobNo, SalesOrderLine002.SelltoCustomerNo)}
                                    trigger={SalesOrderLine002.JobNo}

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
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.UnitofMeasure}
                                    strSQL={strSQLUnitofMeasure(SalesOrderLine002.No)}
                                    trigger={SalesOrderLine002.No}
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
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>




                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Thông tin hàng hóa:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    defaultValue={SalesOrderLine002.ItemName}
                                    id="ItemName"
                                    name="ItemName"
                                    value={SalesOrderLine002.ItemName}
                                    onChange={handleChange}

                                />
                            </div>
                        </InputContainer> */}


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng tồn:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityBase"
                                    name="QuantityBase"
                                    value={SalesOrderLine002.QuantityBase}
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
                                    value={SalesOrderLine002.UnitPrice}
                                    onChange={handleChange}
                                    type="number"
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
                                    onChange={handleChange}
                                    type="number"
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
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.LotNo}
                                    strSQL={strSQLLotNo(SalesOrderLine002.No, resOrder)}
                                    trigger={SalesOrderLine002.No}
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
                                    value={SalesOrderLine002.ExpirationDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tên NCC" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={SalesOrderLine002.PurchasingCode}
                                    name="PurchasingCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.PurchasingCode}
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
                                    value={SalesOrderLine002.TransactionType}
                                    onChange={() => handleCheckbox("TransactionType")}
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
                                    defaultValue={SalesOrderLine002.VATBusPostingGroup}
                                    name="VATBusPostingGroup"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.VATBusPostingGroup}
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
                                    defaultValue={SalesOrderLine002.VATProdPostingGroup}
                                    name="VATProdPostingGroup"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.VATProdPostingGroup}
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
                                    value={SalesOrderLine002.VATBaseAmount}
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
                                    value={SalesOrderLine002.VATAmount}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại tham chiếu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="CrossReferenceType"
                                    name="CrossReferenceType"
                                    value={SalesOrderLine002.CrossReferenceType}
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
                                    defaultValue={SalesOrderLine002.DocumentType}
                                    name="DocumentType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.DocumentType}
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
                                    value={SalesOrderLine002.Description3}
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
                                    value={SalesOrderLine002.QuantityShipped}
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
                                    value={SalesOrderLine002.QtytoInvoice}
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
                                    value={SalesOrderLine002.QuantityInvoiced}
                                    onChange={handleChange}
                                    type="number"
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
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.LocationCode ? SalesOrderLine002.LocationCode : []}
                                    strSQL={strSQLLocationCode()}
                                    mode="multiple"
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
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderLine002.Status}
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
