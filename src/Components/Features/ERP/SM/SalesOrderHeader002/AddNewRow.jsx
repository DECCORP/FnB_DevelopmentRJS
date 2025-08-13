import InputContainer from "../../../../Container/InputContainer";
import {FaPlus} from "react-icons/fa6";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useEffect, useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";

import {
    strNo,
    //strSQLJobNo,
    //strSQLSelltoCustomerNo,
    // strSQLCampaignNo,
    // strSQLShip,
    strSQLSourceCode,
    strSQLResponsibilityCenter,
    strSQLLocationCode,
    strSQLCorrection,
    //strSQLShiptoPostCode,
    strSQLPaymentMethodCode,
    strSQLPaymentTermsCode,
    //strSQLShipmentMethodCode,
    strSQLSalespersonCode,
    // strSQLBilltoCustomerNo,
    // strSQLInvoiceCustomerCode,
    //strSQLCustomerPriceGroup,
    strSQLCurrencyCode,
    strSQLInvoiceType,
    // strSQLLoginID,
    // strSQLTotalling,
    // strSQLDebitCredit,
    // strSQLAssset,
    // strSQLProfit,
    //strSQLShippingAgentCode,
    //strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesOrderHeader001Queries";

import Checkbox from "../../../../Common/Checkbox";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";

function AddNewRow({ ResetValueColumn, GetListDef, PageF, listDef,LoadDataSelectedAndOpenDetail }) {
    //console.log("Current value of listDef:", listDef);
    //const [customer, setCustomer] = useState(initCustomer);
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    // const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        EmployeeNo:EmployeeNo,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
        Location: locaOrder,
    } = location.state.params.tb[0];


 

    const initSalesOrderHeader001 = {
        No: '', // NVARCHAR
        JobNo:'',
        SelltoCustomerNo: '', // NVARCHAR
        SelltoCustomerName: '', // NVARCHAR
        ShiptoAddress: '', // NVARCHAR
        SelltoContact: '', // NVARCHAR
        PostingDescription: '', // NVARCHAR
        AmountTE: 0, // DECIMAL
        ScrapPercent: 0, // DECIMAL
        Area: '', // NVARCHAR
        ServiceMgtDocument: 0, // NVARCHAR
        Correction: 1, // INT (giữ nguyên)
        LocationCode: '', // NVARCHAR
        PostingDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        YourReference: '', // NVARCHAR
        ShiptoPostCode: '', // NVARCHAR
        ExternalDocumentNo: '', // NVARCHAR
        RequestedDeliveryDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        ShipmentDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        PaymentMethodCode: '', // NVARCHAR
        PaymentTermsCode: '', // NVARCHAR
        DueDate: moment().endOf('month').format("YYYY-MM-DD"),
        ShippingAgentCode: '', // NVARCHAR
        ShipmentMethodCode: '', // NVARCHAR
        SalespersonCode: EmployeeNo, // NVARCHAR
        BilltoCustomerNo: '', // NVARCHAR
        InvoiceCustomerCode: '', // NVARCHAR
        CustomerPriceGroup: '', // NVARCHAR
        CurrencyCode: 'VND', // NVARCHAR
        CurrencyFactor: 1, // DECIMAL
        VATBusPostingGroup:"",
        Ship: 0, // INT
        Invoice: 0, // INT
        InvoiceType: 2, // INT
        SourceCode: '', // NVARCHAR
        ResponsibilityCenter: '', // NVARCHAR
        Status: 0, // INT
        LoginID: userID, // NVARCHAR
        SystemDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"), //date
        OutboundWhseHandlingTime: '', // NVARCHAR
        SelltoCounty: '' // NVARCHAR
    };
    const [listDefaultNo, setListDefaultNo] = useState([]);
    const GetDefaultNo = async () =>{
        setLoading(true);
        let strSQL = `SELECT [RowID],[Code], [Description],[Responsibility Center] [ResponsibilityCenter],
            [Source Code] [SourceCode],[Location Code] [LocationCode] FROM [No_ Series Line] 
            WHERE [Series Code]=(SELECT TOP 1 SalesOrder FROM [Number Sequence]) and [Open]=0 and [Type]=1
            ${AccessData.CheckRange(" AND ", "[Responsibility Center]", resOrder, 0)}
            ${AccessData.CheckRange(" AND ", "[Source Code]", srcOrder, 0)}
        `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if(list && parseInt(list.length)===1){
                setSalesOrderHeader001((prev) => ({
                    ...prev,
                    ["ResponsibilityCenter"]: AccessData.IsDBNULL(list[0].ResponsibilityCenter,""),
                    ["SourceCode"]:  AccessData.IsDBNULL(list[0].SourceCode,""),
                    ["LocationCode"]: AccessData.IsDBNULL(list[0].LocationCode,""),
                    ["No"]: AccessData.IsDBNULL(list[0].Code,""),
                }));
                const ListData = list.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code,
                    item: item
                }));
                setListDefaultNo(ListData);
            }
        }
        setLoading(false);
    }


    const [SalesOrderHeader001, setSalesOrderHeader001] = useState(initSalesOrderHeader001);
    const handleChange = async (e) => {
        const { name, value } = e.target;
        if (name === "PostingDate") {
            let ps = moment(value).format('yyyy-MM-DD');
            let ptc = AccessData.IsDBNULL(SalesOrderHeader001.PaymentTermsCode, "");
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

            setSalesOrderHeader001((pre) => ({
                ...pre,
                [name]: ps,
                ["DocumentDate"]: ps,
                ["DueDate"]: DueDate,
            }));
        }
        else if (name === "DocumentDate") {
            let dd = moment(value).format('yyyy-MM-DD');
            let ptc = AccessData.IsDBNULL(SalesOrderHeader001.PaymentTermsCode, "");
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
            setSalesOrderHeader001((pre) => ({
                ...pre,
                [name]: dd,
                ["DueDate"]: DueDate,
            }));
        }
        else {

            setSalesOrderHeader001((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };
    const handleSelect = async (name, value,item) => {
        if (name === "SelltoCustomerNo") {
            let sc = 0;
            let VATBus = "";
            let Cpg = "";
            let ad = "";
            let pn = "";   
            let pmc = ""; 
            let ptc = ""; 
            let area = "";
            if(item){
                let t= item.item;
                sc = AccessData.IsDBNULL(t.Caution,0);
                VATBus = AccessData.IsDBNULL(t.VATBusPostingGroup,"");
                Cpg = AccessData.IsDBNULL(t.CustomerPriceGroup,"");
                ad = AccessData.IsDBNULL(t.Address,"");
                pn = AccessData.IsDBNULL(t.PhoneNo,"");
                pmc = AccessData.IsDBNULL(t.PaymentMethodCode,"");
                ptc = AccessData.IsDBNULL(t.PaymentTermsCode,"");
                area = AccessData.IsDBNULL(t.ReminderTermsCode,"");
            }
            setSalesOrderHeader001((prev) => ({
                ...prev,
                [name]: value,
                ["SelltoCustomerName"]: value,
                ["BilltoCustomerNo"]: value,
                ["InvoiceCustomerCode"]: value,
                ["ScrapPercent"]: sc,
                ["ShiptoAddress"]: ad,
                ["SelltoContact"]: pn,
                ["VATBusPostingGroup"]: VATBus,
                ["CustomerPriceGroup"]: Cpg,
                ["PaymentMethodCode"]: pmc,
                ["PaymentTermsCode"]: ptc,
                ["Area"]: area,

            }));            
        } else if (name === "No") {
            let rp = "";
                let sc = "";
                let lc = "";
            if(item){
                let t = item.item;
                rp = AccessData.IsDBNULL(t.ResponsibilityCenter,"");
                sc = AccessData.IsDBNULL(t.SourceCode,"");
                lc = AccessData.IsDBNULL(t.LocationCode,"");
            }
            setSalesOrderHeader001((prev) => ({
                ...prev,
                [name]: value,
                ["ResponsibilityCenter"]: rp,
                ["SourceCode"]: sc,
                ["LocationCode"]: lc,
            }));
        } else if (name === "CurrencyCode") {
            let cf = 1;
            if(item){
                let t = item.item;
                cf = parseFloat(AccessData.IsDBNULL(t.Factor,1));
            }
            setSalesOrderHeader001((prev) => ({
                ...prev,
                [name]: value,
                ["CurrencyFactor"]: cf,
            }));
        } else if (name === "PaymentTermsCode") {
            let v = AccessData.IsDBNULL(value,"");
            let DocumentDate = moment(SalesOrderHeader001.DocumentDate).format('yyyy-MM-DD');
            let DueDate = DocumentDate;
            if(item){
                let t = item.item;
                let DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation,0));
                DueDate = moment(DocumentDate).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }            
            setSalesOrderHeader001((pre) => ({
                ...pre,
                [name]: v,
                ["DueDate"]: DueDate,
            }));
        } else if (name === "JobNo") {
            let p = await AccessData.GetListCustomer(idsql, pwsql, " AND r.[No_] IN (SELECT [Bill-to Customer No_] FROM [Customer By Project] WHERE [No_] = N'"+value+"')");
            if (p) {                
                setListCustomer(null);
                setListCustomer(p.value[0]);
            }
            setSalesOrderHeader001((prev) => ({
                ...prev,
                [name]: value,
                ["SelltoCustomerNo"]: '',
                ["BilltoCustomerNo"]: '',
                ["InvoiceCustomerCode"]: '',
                ["SelltoCustomerName"]: '',
                ["ScrapPercent"]: 0,
                ["ShiptoAddress"]: '',
                ["SelltoContact"]: '',
                ["VATBusPostingGroup"]: '',
                ["CustomerPriceGroup"]: '',
                ["PaymentMethodCode"]: '',
                ["PaymentTermsCode"]: '',
                ["Area"]: '',
            }));
        }
        else {
            setSalesOrderHeader001((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };
    const handleCheckbox = (name) => {
        setSalesOrderHeader001((pre) => ({
            ...pre,
            [name]: pre[name] === 1 ? 0 : 1,
        }));
    };

    const handleClear = () => {
        setSalesOrderHeader001(initSalesOrderHeader001);
    };

    // const getCurrentDateTime = () => {
    //     const today = new Date();
    //     const year = today.getFullYear();
    //     const month = String(today.getMonth() + 1).padStart(2, '0'); // Thêm '0' nếu cần
    //     const day = String(today.getDate()).padStart(2, '0');
    //     return `${year}-${month}-${day}`;
    // };
    const HandlerRowInputChange = async (value,type,item) => {     
        if(type===0){
            await handleSelect("JobNo",value,item);
        }
        else if(type===1){
            await handleSelect("SelltoCustomerNo",value,item);
        }
        else if(type===2){
            await handleSelect("BilltoCustomerNo",value,item);
        }
        else if(type===3){
            await handleSelect("InvoiceCustomerCode",value,item);
        }
        else if(type===100){
            await handleSelect("No",value,item);
        }
    }


    const handleSubmit = async () => {
        //setSalesOrderHeader001(initSalesOrderHeader001);

        setLoading(true);

        let result = "";
        let message = "";
        if (SalesOrderHeader001.No.length < 1) {
            result = "error";
            message = "Số không được bỏ trống!";
        }
        else if (SalesOrderHeader001.JobNo.length < 1 || SalesOrderHeader001.JobNo === "") {
            result = "error";
            message = "Mã dự án không được bỏ trống!";
        }
        else if (SalesOrderHeader001.SelltoCustomerNo.length < 1 || SalesOrderHeader001.SelltoCustomerNo === "") {
            result = "error";
            message = "Mã Khách hàng không được bỏ trống!";
        }
        else if (SalesOrderHeader001.CurrencyCode.length < 1 || SalesOrderHeader001.CurrencyCode === "" || parseFloat(SalesOrderHeader001.CurrencyFactor) < 1) {
            result = "error";
            message = "Tiền tệ không được bỏ trống hoặc tỷ giá phải > 0!";
        }
        else if (SalesOrderHeader001.LocationCode.length < 1 || SalesOrderHeader001.LocationCode === ""
            || SalesOrderHeader001.ResponsibilityCenter.length < 1 || SalesOrderHeader001.ResponsibilityCenter === ""
            || SalesOrderHeader001.SourceCode.length < 1 || SalesOrderHeader001.SourceCode === "") {
            result = "error";
            message = "Mã kho hoặc TTPP hoặc Chi nhánh không được bỏ trống!";
        }
        if (result !== "") {
            setNotic({
                result: result,
                message: message,
            });
        }
        else {
            let dn = await AccessData.GenerateOrderNo(idsql, pwsql, "SalesOrder", `AND [Code]='${SalesOrderHeader001.No}'`);
            if (AccessData.IsDBNULL(dn, "") === "") {
                setNotic({
                    result: "success",
                    message: `Lỗi không thể tạo số chứng từ đơn hàng bán ${SalesOrderHeader001.No}`,
                });
                setLoading(false);
            } else {

                let strcolin =
                    "[No_],[Job No_],[Sell-to Customer No_],[Sell-to Customer Name],[Ship-to Address],[Sell-to Contact],[Posting Description],[Scrap Percent],[Area],[Service Mgt_ Document],[Correction],[Location Code],[Posting Date],[Your Reference],[Ship-to Post Code],[External Document No_],[Requested Delivery Date],[Shipment Date],[Payment Method Code],[Payment Terms Code],[Due Date],[Shipping Agent Code],[Shipment Method Code],[Salesperson Code],[Bill-to Customer No_],[Invoice Customer Code],[Customer Price Group],[Currency Code],[Currency Factor],[Invoice Type],[Source Code],[Responsibility Center],[Login ID],[Sell-to County]";
                let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                    idsql,
                    pwsql,
                    ["Sales Order Header"],
                    [strcolin],
                    [SalesOrderHeader001],
                    [
                        [
                            "[No_]"
                        ]
                    ]
                );
                strSQL = strSQL.replaceAll("0_0[No_]0_", dn);

                let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
                if (pC.value[0].toString() === "success") {
                    ResetValueColumn();
                    await GetListDef(PageF);
                    setNotic({
                        result: "success",
                        message: "Thêm mới thành công",
                    });
                    handleClear();
                    await LoadDataSelectedAndOpenDetail(dn);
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

        }
    };



    // function formatDateToISO(date) {
    //     if (!date) return '';
    //     const newDate = new Date(date);
    //     return newDate.toISOString().split('T')[0]; // Chỉ lấy phần ngày (YYYY-MM-DD)
    //   }

    const [listCustomer, setListCustomer] = useState([]);
    const [listProject, setListProject] = useState([]);

    const LoadData = async () => {
        await GetDefaultNo();
        let p = null;
        p = await AccessData.GetListProject(idsql, pwsql, " WHERE a.[Status]=3 AND a.[Blocked]=0");
        if (p) {
            setListProject(p.value[0]);
        }

    }


    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới đơn hàng bán dự án/thầu" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới đơn hàng bán dự án/thầu"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Số:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderHeader001.No}
                                    name="No"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    resetFields = {null}
                                    //khong can value
                                    value={SalesOrderHeader001.No}
                                    strSQL={strNo(resOrder)}
                                />
                            </div>
                        </InputContainer> */}
                        <RowInput valueinput={SalesOrderHeader001.No} List={listDefaultNo} type={0} params={{
                            type: 100, kind: 'selectwitem', mode: '', showSearch: true,allowClear:false,readOnly:true,
                            title: 'Số chứng từ', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SalesOrderHeader001.JobNo} List={listProject} type={0} params={{
                            type: 0, kind: 'selectwitem', mode: '', showSearch: true,allowClear:false,
                            title: 'Mã dự án/thầu', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SalesOrderHeader001.SelltoCustomerNo} List={listCustomer} type={0} params={{
                            type: 1, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'Mã KH (mua)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Mã KH (mua):" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    //gia tri dau tien
                                    //defaultValue={SalesOrderHeader001.SelltoCustomerNo}
                                    name="SelltoCustomerNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.SelltoCustomerNo}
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
                                    value={SalesOrderHeader001.SelltoCustomerName}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer> */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Mã kho:" required/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderHeader001.LocationCode}
                                    name="LocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.LocationCode}
                                    strSQL={strSQLLocationCode(locaOrder, SalesOrderHeader001.ResponsibilityCenter)}
                                    trigger={SalesOrderHeader001.ResponsibilityCenter}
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
                                    value={SalesOrderHeader001.PostingDescription}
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
                                    defaultValue={SalesOrderHeader001.Correction}
                                    name="Correction"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.Correction}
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
                                    value={SalesOrderHeader001.ShiptoAddress}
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
                                    value={SalesOrderHeader001.SelltoContact}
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
                                    value={SalesOrderHeader001.AmountTE}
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
                                    value={SalesOrderHeader001.ScrapPercent}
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
                                    value={SalesOrderHeader001.Area}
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
                                    value={SalesOrderHeader001.ServiceMgtDocument}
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
                                    value={moment(SalesOrderHeader001.PostingDate).format("yyyy-MM-DD")}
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
                                    value={SalesOrderHeader001.YourReference}
                                    onChange={handleChange}
                                    disabled
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="KM trị giá bill:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="ShiptoPostCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.ShiptoPostCode}
                                    strSQL={strSQLShiptoPostCode}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Chứng từ ngoại:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExternalDocumentNo"
                                    name="ExternalDocumentNo"
                                    value={SalesOrderHeader001.ExternalDocumentNo}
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
                                    value={SalesOrderHeader001.RequestedDeliveryDate}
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
                                    value={SalesOrderHeader001.ShipmentDate}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="PaymentMethodCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.PaymentMethodCode}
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
                                    value={moment(SalesOrderHeader001.DocumentDate).format("yyyy-MM-DD")}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="PaymentTermsCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.PaymentTermsCode}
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
                                    value={moment(SalesOrderHeader001.DueDate).format("yyyy-MM-DD")}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="ShippingAgentCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.ShippingAgentCode}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="ShipmentMethodCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.ShipmentMethodCode}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="SalespersonCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.SalespersonCode}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="BilltoCustomerNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.BilltoCustomerNo}
                                    strSQL={strSQLBilltoCustomerNo}
                                // trigger={SalesOrderHeader001.JobNo}
                                />
                            </div>
                        </InputContainer> */}
                        <RowInput valueinput={SalesOrderHeader001.BilltoCustomerNo} List={listCustomer} type={0} params={{ 
                            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'Mã KH (trả tiền)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SalesOrderHeader001.InvoiceCustomerCode} List={listCustomer} type={0} params={{
                            type: 3, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'Mã KH (Hóa đơn)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Mã KH nhận hóa đơn" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="InvoiceCustomerCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.InvoiceCustomerCode}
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
                                    value={SalesOrderHeader001.CustomerPriceGroup}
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
                                    defaultValue={SalesOrderHeader001.CurrencyCode}
                                    name="CurrencyCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.CurrencyCode}
                                    strSQL={strSQLCurrencyCode("")}
                                    disabled={true}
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
                                    value={SalesOrderHeader001.CurrencyFactor}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Xuất kho:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderHeader001.Ship}
                                    name="Ship"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.Ship}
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
                                    value={SalesOrderHeader001.Invoice}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="InvoiceType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.InvoiceType}
                                    disabled={true}
                                    strSQL={strSQLInvoiceType}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="Chi nhánh" required/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderHeader001.SourceCode}
                                    name="SourceCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.SourceCode}
                                    strSQL={strSQLSourceCode(srcOrder)}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full content-center">
                                <Label name="TTPP" required/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderHeader001.ResponsibilityCenter}
                                    name="ResponsibilityCenter"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.ResponsibilityCenter}
                                    strSQL={strSQLResponsibilityCenter(resOrder, SalesOrderHeader001.SourceCode)}
                                    trigger={SalesOrderHeader001.SourceCode}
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
                                    //defaultValue={SalesOrderHeader001.AccountType}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={SalesOrderHeader001.Status}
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
                                    value={SalesOrderHeader001.LoginID = userID}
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
                                    value={SalesOrderHeader001.SystemDate}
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
                                    value={SalesOrderHeader001.OutboundWhseHandlingTime}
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
                                    value={SalesOrderHeader001.SelltoCounty}
                                    onChange={handleChange}
                                    disabled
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
