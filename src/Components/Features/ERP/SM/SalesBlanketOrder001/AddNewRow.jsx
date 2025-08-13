import InputContainer from "../../../../Container/InputContainer";
import {FaPlus} from "react-icons/fa6";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";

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

import Checkbox from "../../../../Common/Checkbox";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";


function AddNewRow({ ResetValueColumn, GetListDef, PageF, listDef,ReloadDataSelected,setTabview }) {

    //console.log("Current value of listDef:", listDef);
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


    const initSalesBlanketOrder001 = {
        No: '', // NVARCHAR
        SelltoCustomerNo: '', // NVARCHAR
        LocationCode: '', // NVARCHAR
        PostingDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        DocumentDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        PostingDescription: '', // NVARCHAR
        Correction: 0, // INT (giữ nguyên)
        ExternalDocumentNo: '', // NVARCHAR
        YourReference: '', // NVARCHAR
        StartingDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        EndingDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        PaymentMethodCode: '', // NVARCHAR
        PaymentTermsCode: '', // NVARCHAR
        DueDate: moment().endOf('month').format("YYYY-MM-DD"),
        ShipmentMethodCode: '', // NVARCHAR
        BilltoCustomerNo: '', // NVARCHAR
        InvoiceCustomerCode: '', // NVARCHAR
        CustomerPriceGroup: 'HOPDONGBAN', // NVARCHAR
        CurrencyCode: '', // NVARCHAR
        CurrencyFactor: 0, // DECIMAL
        InvoiceType: 4, // INT
        SourceCode: '', // NVARCHAR
        ResponsibilityCenter: '', // NVARCHAR
        Status: 0, // INT
        LoginID: '', // NVARCHAR
    };

    const [SalesBlanketOrder001, setSalesBlanketOrder001] = useState(initSalesBlanketOrder001);
    const handleChange = (e) => {
        const { name, value } = e.target;

        setSalesBlanketOrder001((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    const handleSelect = async (name, value) => {
        // setSalesBlanketOrder001((pre) => ({
        //     ...pre,
        //     [name]: value,
        // }));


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
    const handleCheckbox = (name) => {
        setSalesBlanketOrder001((pre) => ({
            ...pre,
            [name]: pre[name] === 1 ? 0 : 1,
        }));
    };

    const handleClear = () => {
        setSalesBlanketOrder001(initSalesBlanketOrder001);
    };

    // const getCurrentDateTime = () => {
    //     const today = new Date();
    //     const year = today.getFullYear();
    //     const month = String(today.getMonth() + 1).padStart(2, '0'); // Thêm '0' nếu cần
    //     const day = String(today.getDate()).padStart(2, '0');
    //     return `${year}-${month}-${day}`;
    // };




    const handleSubmit = async () => {
        //setSalesBlanketOrder001(initSalesBlanketOrder001);

        setLoading(true);

        Object.entries(SalesBlanketOrder001).forEach(([key, value]) => {
            //console.log(`${key}: ${value}`);
        });

        // let CheckResult = listDef.find((item) => {
        //     return item.No === SalesBlanketOrder001.No;
        // });

        if (SalesBlanketOrder001.No.length < 1) {
            //console.log('SalesBlanketOrder001.No: ' + SalesBlanketOrder001.No);
            setNotic({
                result: "error",
                message: "Số không được bỏ trống!",
            });
            setLoading(false);
            return;
        }else if(!SalesBlanketOrder001.SelltoCustomerNo || !SalesBlanketOrder001.StartingDate || !SalesBlanketOrder001.EndingDate){
            setNotic({
              result: "error",
              message: "Thông tin bắt buộc không được bỏ trống!",
            });
            setLoading(false);
            return;
          }

        // sau khi them ma so va ma kh thi trigger se tu dong dien cac truong khac
        else {
            let strcolin =
                "[No_],[Sell-to Customer No_],[Location Code],[Posting Date],[Document Date],[Posting Description],[Correction],[External Document No_],[Your Reference],[Starting Date],[Ending Date],[Payment Method Code],[Payment Terms Code],[Due Date],[Shipment Method Code],[Bill-to Customer No_],[Invoice Customer Code],[Customer Price Group],[Currency Code],[Currency Factor],[Invoice Type],[Source Code],[Responsibility Center],[Status],[Login ID]";
            let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                idsql,
                pwsql,
                ["Sales Blanket Order Header"],
                [strcolin],
                [SalesBlanketOrder001],
                [
                    [
                        "[No_]"
                    ]
                ]
            );
            let no =  await AccessData.GenerateOrderNo(
                idsql,
                pwsql,
                "SalesBlkOrder",
                `AND [Starting No_]='${SalesBlanketOrder001.No}'`)
            strSQL = strSQL.replaceAll(
                "0_0[No_]0_", no
                // AccessData.IsDBNULL(
                //     SalesBlanketOrder001.Totaling.toString().replace(/,/g, "|"),
                //     ""
                // )
            );


            // const no=await AccessData.GenerateOrderNo(
            //     idsql,
            //     pwsql,
            //     "SalesQuote",
            //     `AND [Starting No_]='${SalesBlanketOrder001.No}'`)
            // console.log('MA',no)

            //console.log('SalesBlanketOrder001 add',strSQL)

            let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListDef(PageF);
                setNotic({
                    result: "success",
                    message: "Thêm mới thành công",
                });
                await ReloadDataSelected(no);
                setTabview("d");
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
        }
    };
    return (
        <>

            {/* <input type="text" value={SalesBlanketOrder001.SelltoCustomerName}/> */}


            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới dữ liệu Hợp đồng hậu mãi khách hàng"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                >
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
                                    value={SalesBlanketOrder001.StartingDate}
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
                                    value={SalesBlanketOrder001.EndingDate}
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
                                    value={SalesBlanketOrder001.PostingDate}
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
                                    value={SalesBlanketOrder001.DocumentDate}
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
        </>
    );
}

export default AddNewRow;
