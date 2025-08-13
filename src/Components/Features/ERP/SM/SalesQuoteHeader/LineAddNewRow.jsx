import InputContainer from "../../../../Container/InputContainer";
import * as IconsFa from "react-icons/fa6";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import {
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

} from "../../../../../SQLQueries/ERP/SM/SalesQuoteLineQueries";



import Checkbox from "../../../../Common/Checkbox";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";



//thay doi getlistdef, thanh getlistitem
// function LineAddNewRow({ ResetValueColumn, GetListDef, PageF, listDef, parentRow,}) {
function LineAddNewRow({ ResetValueColumn, GetListItem, Page, listDef, parentRow, }) {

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



    //4 thuoc tinh cua line, con lai la cac thuoc tinh tren giao dien
    const initSalesQuoteLine = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        No: "",

        UnitofMeasure: "",
        Quantity: "",
        AmountIncludingVAT: "0", //gia tri nay duoc tinh trong trigger
        ItemName: "", //gia tri nay duoc tinh trong trigger
        QuantityBase: "0", //gia tri nay duoc tinh trong trigger
        // Fmanufacturer: "",
        UnitPrice: "",
        ServiceOrderNo: "",
        Description2: "", //gia tri nay duoc tinh trong trigger
        PurchasingCode: "",
        TransactionType: "",
        Amount: "0", //gia tri nay duoc tinh trong trigger
        LineDiscount: "0", //gia tri nay duoc tinh trong trigger
        LineDiscountAmount: "0",  //gia tri nay duoc tinh trong trigger
        VATBusPostingGroup: "",
        VATProdPostingGroup: "",
        VATBaseAmount: "0", //gia tri nay nay duoc tinh trong trigger
        VATAmount: "0", //gia tri nay nay duoc tinh trong trigger
        Description3: "",
        QuantityShipped: "0", //gia tri nay nay duoc tinh trong trigger
        QtytoInvoice: "0", //gia tri nay nay duoc tinh trong trigger
        QuantityInvoiced: "0", //gia tri nay nay duoc tinh trong trigger
        ShipmentDate: moment(new Date()).format("yyyy-MM-DD"),
        LocationCode: "",
        Status: "",
    }

    const [SalesQuoteLine, setSalesQuoteLine] = useState(initSalesQuoteLine);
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

        setSalesQuoteLine((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    const handleSelect = async (name, value) => {
        // const check=await this.trigger(name, value)

        // setSalesQuoteLine((pre) => ({
        //     ...pre,
            
        //     [name]: value,
           
        // }));

        if (name === "No") {
        
            setSalesQuoteLine((prev) => ({
              ...prev,
              [name]: value,
              ["ItemName"]: value,

            }));
          } else {
            setSalesQuoteLine((prev) => ({
              ...prev,
              [name]: value,
            }));
          }

    };
    const handleCheckbox = (name) => {
        setSalesQuoteLine((pre) => ({
            ...pre,
            [name]: pre[name] === 1 ? 0 : 1,
        }));
    };

    const handleClear = () => {
        setSalesQuoteLine(initSalesQuoteLine);
    };

    const getCurrentDateTime = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Thêm '0' nếu cần
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`; // Định dạng chính xác cho input type="date"
    };




    const handleSubmit = async () => {
        //setSalesQuoteLine(initSalesQuoteLine);

        setLoading(true);


        

        // let CheckResult = listDef.find((item) => {
        //     return item.No === SalesQuoteLine.No;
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
        //     console.log('SalesQuoteHeader.No: ' + SalesQuoteHeader.No);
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

        let maxLine = await GetMaxLineNo({ tablename: 'Sales Quote Line', docNo: parentRow.No, idsql, pwsql })

        let strcolin = "[Document No_],[Document Type],[Line No_],[No_],[Unit of Measure],[Quantity],[Amount Including VAT],[Item Name],[Quantity (Base)],[Unit Price],[Document Type],[Service Order No_],[Description 2],[Purchasing Code],[Transaction Type],[Amount],[Line Discount %],[Line Discount Amount],[VAT Bus_ Posting Amount],[VAT Prod_ Posting Group],[VAT Base Amount],[VAT Amount],[Description 3],[Quantity Shipped],[Qty_ to Invoice],[Quantity Invoiced],[Shipment Date],[Location Code],[Status]";

        let strSQL = await AccessData.GetListColumnTableMultiDatabase(
            idsql,
            pwsql,
            ["Sales Quote Line"],
            [strcolin],
            [SalesQuoteLine],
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
        )


        strSQL = strSQL.replaceAll(
            "0_0[Location Code]0_",
            AccessData.IsDBNULL(
                SalesQuoteLine.LocationCode.toString().replace(/,/g, "|"),
                ""
            )
        )


        // ----------- phan kiem tra----------------
        // const no=await AccessData.GenerateOrderNo(
        //     idsql,
        //     pwsql,
        //     "SalesQuote",
        //     `AND [Starting No_]='${SalesQuoteHeader.No}'`)
        // console.log('MA',no)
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
                    title="Thêm mới dữ liệu"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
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
                                <Label name="Mã:" required/>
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
                                <Label name="ĐVT:" required/>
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
                                <Label name="Số lượng:"  />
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
                                <Label name="Tổng thanh toán:"  />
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
                                    //strSQL={strSQLItemName(SalesQuoteLine.No)}
                                    //trigger={SalesQuoteLine.No}
                                    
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
                                <Label name="Ngày xuất:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ShipmentDate"
                                    type="date"
                                    name="ShipmentDate"
                                    value={SalesQuoteLine.ShipmentDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã Kho" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <SelectList
                                    //defaultValue={SalesQuoteLine.LocationCode ? SalesQuoteLine.LocationCode: []}
                                    name="LocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesQuoteLine.LocationCode ? SalesQuoteLine.LocationCode: []}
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
        </>
    );
}

export default LineAddNewRow;
