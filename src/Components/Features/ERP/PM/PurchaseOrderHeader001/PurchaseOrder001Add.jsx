import { FaPlus } from "react-icons/fa6";
// import moment from "moment";
import { useState, useEffect } from "react";
import Loading from "../../../../Common/Loading";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { Label, Input } from "../../../../Common";
import Notic from "../../../../Common/Notic";
// import React from "react";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import InputContainer from "../../../../Container/InputContainer";
import SelectList from "../../../../Common/SelectList";
import { strTransMethodCode, strPayMethodCode, strPayTermCode, strPurchaserCode } from "../../../../../SQLQueries/PurchaseOrder001Queries"
import moment from "moment/moment";



function PurchaseOrder001Add({
    idsql,
    pwsql,
    //setLoading,
    listDef,
    GetListDef,
    PageF,
    nameOfTable,
    docNo,
    ReloadDataSelected
}) {
    //const parentRow = docNo;
    // const { id, pw } = useLocation().state.params.tb[0];
    const [isLoading, setIsLoading] = useState(false);
    const [notic, setNotic] = useState(null);
    //const [itemSelect, setItemSelect] = useState({});
    // const [textSearch, setTextSearch] = useState('');
    // const [listItem, setListItem] = useState([]);
    // const [listItemFilter, setListItemFilter] = useState([]);
    const location = useLocation();
    const {
        // id: idsql,
        // pw: pwsql,
        UserID: userID,
        EmployeeNo: EmployeeNo,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
        LocationCode: LocationCode,
    } = location.state.params.tb[0];

    //Khởi tạo đối tượng ban đầu
    const n = moment(new Date()).format("YYYY-MM-DD");
    const initPurChaseOrder = {
        No: '',
        BuyfromVendorNo: "",
        PostingDescription: '',
        PostingDate: n,
        TotalAmount: 0,        
        TaxLiable:0,
        DocumentDate: n,
        ExternalDocumentNo: '',
        LocationCode: "",
        JobNo: '',
        OrderDate: n,
        RequestedReceiptDate: n,
        ShipmentMethodCode: '',
        TransportMethod: '',
        PaymentMethodCode: '',
        PaymentTermsCode: '',
        DueDate: n,
        CurrencyCode: 'VND',
        CurrencyFactor: 1,
        PaytoVendorNo: "",
        Invoice: '',
        Receive: '',
        PurchaserCode: EmployeeNo,
        SourceCode: "",
        ResponsibilityCenter: "",
        ReasonCode: '',
        Status: 0,
        LoginID: userID,
        OverheadRate: 0,
        CampaignNo: '',
        YourReference: '',        
        TaxDueDate:n,
        VATBusPostingGroup: '',
        THC: 0,
        ICDirection: 0
    }

    const [tbItem, setTBItem] = useState(initPurChaseOrder);

    // const ClickRow = (item) => {
    //     if (itemSelect === item) {
    //         setItemSelect([]);
    //     } else {
    //         //  Khi Set Item vào ItemSelect , không thể in ra đúng giá trị của ItemSelect vì ta vừa set state cho ItemSelect. Ta chỉ cần lấy ItemSelect đó add vào table
    //         setItemSelect(item);
    //     }
    // };

    const handleSelect = async (name, value, item) => {
        if (name === "LocationCode") {
            let sc = "";
            let rp = "";
            if(item){
                let t = item.item;
                sc = AccessData.IsDBNULL(t.SourceCode,"");
                rp = AccessData.IsDBNULL(t.ResponsibilityCenter,"");
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
                ["SourceCode"]: sc,
                ["ResponsibilityCenter"]: rp,
            }));
        }
        else if (name === "BuyfromVendorNo") {
            let vbp = "";
            if(item){
                vbp = AccessData.IsDBNULL(item.item.VATBusPostingGroup,"");
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
                ["PaytoVendorNo"]: value,
                ["VATBusPostingGroup"]: vbp,
            }));
        }
        else if (name === "CurrencyCode") {
            let cf = 1;
            if(item){
                let t = item.item;
                cf = AccessData.IsDBNULL(t.Factor,1);
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
                ["CurrencyFactor"]: cf,
                ["OverheadRate"]: cf,
            }));
        }
        else if (name === "PaymentTermsCode") {
            let v = AccessData.IsDBNULL(value,"");
            let DocumentDate = moment(tbItem.DocumentDate).format('yyyy-MM-DD');
            let DueDate = DocumentDate;
            if(item){
                let t = item.item;
                let DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation,0));
                DueDate = moment(DocumentDate).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }            
            setTBItem((pre) => ({
                ...pre,
                [name]: v,
                ["DueDate"]: DueDate,
            }));
        }
        else {
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };    

    const HandlerRowInputChange = async (value,type,item) => {     
        if(type===1){
            await handleSelect("SourceCode",value,item);
        }
        else if(type===2){
            await handleSelect("ResponsibilityCenter",value,item);
        }
        else if(type===3){
            await handleSelect("LocationCode",value,item);
        }
        else if(type===4){
            await handleSelect("BuyfromVendorNo",value,item);
        }        
        else if(type===5){
            await handleSelect("PaytoVendorNo",value,item);
        }      
        else if(type===7){
            await handleSelect("CurrencyCode",value,item);
        }
    }

    const handleChange = async (e, type, item) => {
        if (type === 94) {
            let a = AccessData.IsDBNULL(e, "");
            setTBItem((pre) => ({
                ...pre,
                ["PostingDescription"]: a,
            }));

        }     
        else{
            const { name, value } = e.target;
            if (name === "PostingDate") {
                let ps = moment(value).format('yyyy-MM-DD');
                let ptc = AccessData.IsDBNULL(tbItem.PaymentTermsCode,"");
                let DueDate = ps;
                let DueDateCalculation = 0;
                if(ptc!==""){
                    let p = await AccessData.GetPaymentTermsSetup(idsql,pwsql,ptc);
                    if(p){
                        let t = p.value[0][0];
                        DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation,0));
                        DueDate = moment(ps).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
                    }
                }
                
                setTBItem((pre) => ({
                    ...pre,
                    [name]: ps,
                    ["DocumentDate"]: ps,                    
                    ["DueDate"]:DueDate,
                }));
            }
            else if (name === "DocumentDate") {
                let dd = moment(value).format('yyyy-MM-DD');
                let ptc = AccessData.IsDBNULL(tbItem.PaymentTermsCode,"");
                let DueDate = dd;
                let DueDateCalculation = 0;
                if(ptc!==""){
                    let p = await AccessData.GetPaymentTermsSetup(idsql,pwsql,ptc);
                    if(p){
                        let t = p.value[0][0];
                        DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation,0));
                        DueDate = moment(dd).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
                    }
                }                
                setTBItem((pre) => ({
                    ...pre,
                    [name]: dd,                   
                    ["DueDate"]:DueDate,
                }));
            }
            else if (name === "CurrencyFactor") {
                setTBItem((pre) => ({
                    ...pre,
                    [name]: value,
                    ["OverheadRate"]: value, 
                }));
            }
            else {
                setTBItem((pre) => ({
                    ...pre,
                    [name]: value,
                }));
            }
        }   
    };

    const handleClearItem = () => {
        setTBItem(initPurChaseOrder);
    };

    const ResetValueColumn = () => {
        //setItemSelect([]);
        setTBItem(initPurChaseOrder);
    }
    const handleSubmit = async () => {
        setIsLoading(true);
        if (tbItem.BuyfromVendorNo === "" || tbItem.PaytoVendorNo === "") {
            setIsLoading(false);
            setNotic({
                result: "error",
                message: "Nhà cung cấp mua và nhà cung cấp thanh toán không được trống\r\n",
            });
            return;
        }
        else if (tbItem.LocationCode === "" || tbItem.SourceCode === "" || tbItem.ResponsibilityCenter === "") {
            setIsLoading(false);
            setNotic({
                result: "error",
                message: "Mã kho hoặc chi nhánh hoặc TTPP không được trống\r\n",
            });
            return;
        }
        else if (tbItem.CurrencyFactor === "" || tbItem.CurrencyFactor <= 0) {
            setIsLoading(false);
            setNotic({
                result: "error",
                message: "Tiền tệ không được trống, hoặc tỷ giá không được nhỏ hơn bằng 0\r\n",
            });
            return;
        } else if (tbItem.CurrencyFactor > 1) {
            setIsLoading(false);
            setNotic({
                result: "error",
                message: "Đơn hàng mua nội địa không cho nhập Tỷ giá không được lớn hơn 1\r\n",
            });
            return;
        }
        else {
            const no = await AccessData.GenerateOrderNo(idsql,pwsql,"PurchaseOrder",'');
            if (no !== "") {
                let strcolin = `[No_],[Buy-from Vendor No_],[Posting Description],[Posting Date],[Document Date],[External Document No_],[Location Code],[Job No_],
                [Order Date],[Requested Receipt Date],[Shipment Method Code],[Transport Method],[Payment Method Code],[Payment Terms Code],[Due Date],[VAT Bus_ Posting Group]
                ,[Currency Code],[Currency Factor],[Pay-to Vendor No_],[Purchaser Code],[Source Code],[Responsibility Center],[Reason Code],[Login ID]`;

                let H = await AccessData.GetListColumnTableDatabase(
                    idsql,
                    pwsql,
                    nameOfTable,
                    strcolin
                );
                if (H) {
                    let strSql = H.value[0];
                    strSql = strSql.replaceAll('_0No_0_', AccessData.IsDBNULL(no, ''));
                    strSql = strSql.replaceAll('_0Buy-from Vendor No_0_', AccessData.IsDBNULL(tbItem.BuyfromVendorNo, ''));
                    strSql = strSql.replaceAll('_0Posting Description0_', AccessData.IsDBNULL(tbItem.PostingDescription, ''));
                    strSql = strSql.replaceAll('_0Posting Date0_', AccessData.IsDBNULL(tbItem.PostingDate, ''));
                    strSql = strSql.replaceAll('_0Document Date0_', AccessData.IsDBNULL(tbItem.DocumentDate, ''));
                    strSql = strSql.replaceAll('_0External Document No_0_', AccessData.IsDBNULL(tbItem.ExternalDocumentNo, ''));
                    strSql = strSql.replaceAll('_0Location Code0_', AccessData.IsDBNULL(tbItem.LocationCode, ''));
                    strSql = strSql.replaceAll('_0VAT Bus_ Posting Group0_', AccessData.IsDBNULL(tbItem.VATBusPostingGroup, ''));
                    strSql = strSql.replaceAll('_0Job No_0_', AccessData.IsDBNULL(tbItem.JobNo, ''));
                    strSql = strSql.replaceAll('_0Order Date0_', AccessData.IsDBNULL(tbItem.OrderDate, ''));
                    strSql = strSql.replaceAll('_0Requested Receipt Date0_', AccessData.IsDBNULL(tbItem.RequestedReceiptDate, ''));
                    strSql = strSql.replaceAll('_0Shipment Method Code0_', AccessData.IsDBNULL(tbItem.ShipmentMethodCode, ''));
                    strSql = strSql.replaceAll('_0Transport Method0_', AccessData.IsDBNULL(tbItem.TransportMethod, ''));
                    strSql = strSql.replaceAll('_0Payment Method Code0_', AccessData.IsDBNULL(tbItem.PaymentMethodCode, ''));
                    strSql = strSql.replaceAll('_0Payment Terms Code0_', AccessData.IsDBNULL(tbItem.PaymentTermsCode, ''));
                    strSql = strSql.replaceAll('_0Due Date0_', AccessData.IsDBNULL(tbItem.DueDate, ''));
                    strSql = strSql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(tbItem.CurrencyCode, ''));
                    strSql = strSql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(tbItem.CurrencyFactor, ''));
                    strSql = strSql.replaceAll('_0Pay-to Vendor No_0_', AccessData.IsDBNULL(tbItem.BuyfromVendorNo, ''));
                    strSql = strSql.replaceAll('_0Purchaser Code0_', AccessData.IsDBNULL(tbItem.PurchaserCode, ''));
                    strSql = strSql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(tbItem.SourceCode, ''));
                    strSql = strSql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(tbItem.ResponsibilityCenter, ''));
                    strSql = strSql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(tbItem.ReasonCode, ''));
                    strSql = strSql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(tbItem.LoginID, ''));
                    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
                    if (pC.value[0].toString() === "success") {
                        ResetValueColumn();
                        setTBItem(initPurChaseOrder)
                        await GetListDef(PageF);
                        setNotic({
                            result: "success",
                            message: `Bạn đã tạo đơn hàng mua ${no} thành công!!!`,
                        });
                        setIsLoading(false);
                        await ReloadDataSelected(no);
                        return { status: "success" };
                    } else {
                        setIsLoading(false);
                        setNotic({
                            result: "success",
                            message: `Lỗi không thể tạo đơn hàng mua??? ${pC.value[0].toString()}`,
                        });

                    }
                }
            } else {
                setIsLoading(false);
                setNotic({
                    result: "error",
                    message: "Lỗi không thể tạo được số chứng từ đơn hàng mua\r\n",
                });
                return;
            }
        }

    };
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const [listCurrency, setListCurrency] = useState([]);
    const [listVendor, setListVendor] = useState([]);
    useEffect(() => {
        (async () => {
            let OSc = "";
            if (srcOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", srcOrder.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListSourceCode(l);
                if (l && l.length === 1) {
                    Object.assign(initPurChaseOrder, { SourceCode: l[0].value });
                }
            }
            OSc = "";
            if (resOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", resOrder.toString(), 0); }
            h = null;
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
                if (l && l.length === 1) {
                    Object.assign(initPurChaseOrder, { ResponsibilityCenter: l[0].value });
                }
            }
            OSc = "";
            if (LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", LocationCode.toString(), 0); }
            if (srcOrder.toString().length > 0) { OSc += AccessData.CheckRangeLike(" AND ", "r.[Source Code]", srcOrder.toString(), 0); }
            if (resOrder.toString().length > 0) { OSc += AccessData.CheckRangeLike(" AND ", "r.[Responsibility Center]", resOrder.toString(), 0); }
            h = null;
            h = await AccessData.GetListLocation(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListLocation(l);
                if (l && l.length ===1) {
                    Object.assign(initPurChaseOrder, { LocationCode: l[0].value });
                }
            }
            h = null;
            h = await AccessData.GetListVendor(idsql, pwsql, "");
            if (h) {
                setListVendor(h.value[0]);
            }
            h = null;
            h = await AccessData.GetListCurrency(idsql, pwsql, "");
            if (h) {
                setListCurrency(h.value[0]);
            }

        })();
    }, [docNo]);

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] "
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
                    handleClear={handleClearItem}
                >
                    <div className="flex flex-row flex-wrap relative h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full items-start">
                        <RowInput valueinput={tbItem.BuyfromVendorNo} List={listVendor} type={0} params={{
                            type: 4, kind: 'selectwitem', id: 'BuyfromVendorNo', mode: '', showSearch: true,
                            title: 'Mua từ NCC:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={tbItem.LocationCode} List={ListLocation} type={0} params={{
                            type: 3, kind: 'selectwitem', id: 'LocationCode', mode: '', showSearch: true,
                            title: 'Mã Kho:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày ghi sổ: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="PostingDate"
                                    name="PostingDate"
                                    value={moment(tbItem.PostingDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày chứng từ: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="DocumentDate"
                                    name="DocumentDate"
                                    value={moment(tbItem.DocumentDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <RowInput valueinput={tbItem.PostingDescription} List={null} type={0} params={{
                                readOnly: false, allowClear: true, type: 94, kind: 'textarea', id: 'Posting Description', mode: '',
                                title: 'Ghi chú:', bgstyle1: 'flex flex-row flex-wrap w-1/4 w-full max-[500px]:mb-1', bgstyle2: 'w-1/4 max-[599px]:w-full pl-1', titlestyle: 'block text-[13px]', bgstyle3: 'w-3/4 max-[599px]:w-full ', borderfull: 'border-[#d6d6d6] border rounded-md', inputstyle: ''
                            }} HandlerChange={handleChange} />
                        </InputContainer>
                        {/* <InputContainer>
                                                <div className="w-1/4 max-[599px]:w-full">
                                                    <Label name="Mã hồ sơ thầu: " />
                                                </div>
                                                <div className="w-3/4 border-[#d6d6d6]">
                                                    <SelectList
                                                        id="JobNo"
                                                        name="JobNo"
                                                        value={tbItem.JobNo}
                                                        onChange={handleSelect}
                                                        strSQL={strJobNo}
                                                    />
                                                </div>
                                            </InputContainer> */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày hợp đồng: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="OrderDate"
                                    name="OrderDate"
                                    value={moment(tbItem.OrderDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày YC nhận hàng: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="RequestedReceiptDate"
                                    name="RequestedReceiptDate"
                                    value={moment(tbItem.RequestedReceiptDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        {/* <InputContainer>
                                                <div className="w-1/4 max-[599px]:w-full">
                                                    <Label name="PT giao hàng: " />
                                                </div>
                                                <div className="w-3/4 border-[#d6d6d6]">
                                                    <SelectList
                                                        id="ShipmentMethodCode"
                                                        name="ShipmentMethodCode"
                                                        value={tbItem.ShipmentMethodCode}
                                                        onChange={handleSelect}
                                                        strSQL={strShipCode}
                                                    />
                                                </div>
                                            </InputContainer> */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT vận chuyển: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="TransportMethod"
                                    name="TransportMethod"
                                    value={tbItem.TransportMethod}
                                    onChange={handleSelect}
                                    strSQL={strTransMethodCode}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={tbItem.PaytoVendorNo} List={listVendor} type={0} params={{
                            type: 5, kind: 'selectwitem', id: 'PaytoVendorNo', mode: '', showSearch: true,
                            title: 'NCC thanh toán:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT thanh toán: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PaymentMethodCode"
                                    name="PaymentMethodCode"
                                    value={tbItem.PaymentMethodCode}
                                    onChange={handleSelect}
                                    strSQL={strPayMethodCode}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Điều khoản TT: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PaymentTermsCode"
                                    name="PaymentTermsCode"
                                    value={tbItem.PaymentTermsCode}
                                    onChange={handleSelect}
                                    strSQL={strPayTermCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày thanh toán: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="DueDate"
                                    name="DueDate"
                                    value={moment(tbItem.DueDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số chứng từ ngoại: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExternalDocumentNo"
                                    name="ExternalDocumentNo"
                                    value={tbItem.ExternalDocumentNo}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={tbItem.CurrencyCode} List={listCurrency} type={0} params={{
                            readOnly: true, type: 7, kind: 'selectwitem', id: 'CurrencyCode', mode: '', showSearch: true,
                            title: 'Tiền tệ:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tỷ giá: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="CurrencyFactor"
                                    name="CurrencyFactor"
                                    value={tbItem.CurrencyFactor}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="NV mua hàng: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PurchaserCode"
                                    name="PurchaserCode"
                                    value={tbItem.PurchaserCode}
                                    onChange={handleSelect}
                                    strSQL={strPurchaserCode}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={tbItem.SourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: true, type: 1, kind: 'selectwitem', id: 'SourceCode', mode: '', showSearch: true,
                            title: 'Chi nhánh:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        <RowInput valueinput={tbItem.ResponsibilityCenter} List={ListRespon} type={0} params={{
                            readOnly: true, type: 2, kind: 'select', id: 'ResponsibilityCenter', mode: '', showSearch: true,
                            title: 'TTPP:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        {/* <InputContainer>
                                                <div className="w-1/4 max-[599px]:w-full">
                                                    <Label name="Mã nguyên do: " />
                                                </div>
                                                <div className="w-3/4 border-[#d6d6d6]">
                                                    <SelectList
                                                        id="ReasonCode"
                                                        name="ReasonCode"
                                                        value={tbItem.ReasonCode}
                                                        onChange={handleSelect}
                                                        strSQL={strReasonCode}
                                                    />
                                                </div>
                                            </InputContainer> */}
                    </div>
                </Modal.Body>
            </Modal >


            {isLoading && <Loading />
            }
            {
                notic?.result ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                <Notic
                                    type={0}
                                    title={notic.result === "success" ? "Thành công" : "Lỗi"}
                                    content={notic.message}
                                    typeW={notic.result === "success" ? "s" : "e"}
                                    clear={() => setNotic(null)}
                                />
                            </div>
                        </div>
                        <div className="opacity-70 fixed inset-0 z-40"></div>
                    </>
                ) : null
            }
        </>
    );
}

export default PurchaseOrder001Add;
