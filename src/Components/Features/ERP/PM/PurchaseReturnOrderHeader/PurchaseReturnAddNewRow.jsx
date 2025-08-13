import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import { FaPlus } from "react-icons/fa";
import { useAppContext } from "../../../../../Context/AppProvider";
function PurchaseReturnAddNewRow({
    GetListDef,
    PageF,
    ReloadDataSelected
}) {
    const { 
        id, pw, 
        UserID: userID, 
        EmployeeNo: EmployeeNo,
        SourceCode:srcOrder,
        ResponsibilityCenter:resOrder,
    } = useLocation().state.params.tb[0];
    //const [tbItem, setTBItem] = useState(initItem);
    const { setLoading, setNotic } = useAppContext();
    // const [Page, setPage] = useState(1);
    const [listItem, setListItem] = useState([]);
    // const [frRecord, setFrRecord] = useState(0);
    // const [toRecord, setToRecord] = useState(0);
    // const [ListRecord, setListRecord] = useState(0);
    //const [isHidden, setIsHidden] = useState(false);
    // const tableRef = useRef(null);
    // const toggleHidden = () => {
    //     GetListItem(1);
    //     ResetValueColumn();
    //     setIsHidden(true);
    //     // handleChangeFilter(e);
    // }

    //const data = Object.keys(initItem);

    // const [filters, setFilters] = useState({
    //     FNo: '',
    //     FAppliestoDocNo: '',
    //     FExternalDocumentNo_: '',
    //     FBuyFromVendorNo: '',
    //     FYourReference: ''
    // });
    //const location = useLocation();
    let n = moment(new Date()).format('yyyy-MM-DD');
    const [parameter, setParameter] = useState({
        FFVendorNo: '',
        FFAppliestoDocno: '',
        FFExternalDocno: '',
        FFPostingDate: n,
        FFDocumentDate: n,
        FFDescription: "",
        FFSourceCode: "",
        FFResponsibility: "",
        FFLocation: "",
    });

    // const ClickRow = (item) => {
    //     if (itemSelect === item) {
    //         setItemSelect([]);
    //     } else {
    //         //  Khi Set Item vào ItemSelect , không thể in ra đúng giá trị của ItemSelect vì ta vừa set state cho ItemSelect. Ta chỉ cần lấy ItemSelect đó add vào table
    //         setItemSelect(item);

    //         // tbItem.No_ = item.No_;
    //         // tbItem.AppliestoDoc_No_ = item.No_;
    //         // tbItem.ExternalDocumentNo_ = item.ExternalDocumentNo_;
    //         // tbItem.BuyfromVendorNo_ = item.BuyfromVendorNo_;


    //     }
    // };
    const handleChange = async (e, type, item) => {
        if (type === 1) {
            let a = AccessData.IsDBNULL(e, "");
            setParameter((pre) => ({
                ...pre,
                ["FFVendorNo"]: a,
                ["FFPostingDate"]: n,
                ["FFDocumentDate"]: n,
                ["FFExternalDocno"]: "",
                ["FFDescription"]: "",
                ["FFAppliestoDocno"]: "",
                ["FFSourceCode"]: "",
                ["FFResponsibility"]: "",
                ["FFLocation"]: "",
            }));
            await GetListItem(a);
        } else if (type === 2) {
            if (item) {
                let t = item.item;
                let a = AccessData.IsDBNULL(e, "");
                let src = AccessData.IsDBNULL(t.SourceCode, "");
                let rp = AccessData.IsDBNULL(t.ResponsibilityCenter, "");
                let lc = AccessData.IsDBNULL(t.LocationCode, "");
                setParameter((pre) => ({
                    ...pre,
                    ["FFExternalDocno"]: AccessData.IsDBNULL(t.ExternalDocumentNo_, ""),
                    ["FFAppliestoDocno"]: a,
                    ["FFSourceCode"]: src,
                    ["FFResponsibility"]: rp,
                    ["FFLocation"]: lc,
                }));

                setLoading(true);
                let OSc = AccessData.CheckRangeLike(" AND ", "e.Code", src, 0);
                let h = await AccessData.GetListSourceCode(id, pw, OSc);
                if (h) {
                    let l = h.value[0];
                    setListSourceCode(l);
                }
                OSc = AccessData.CheckRangeLike(" AND ", "e.Code", rp, 0);
                h = null;
                h = await AccessData.GetListResponsibilityCenter(id, pw, OSc);
                if (h) {
                    let l = h.value[0];
                    setListRespon(l);
                }
                OSc = AccessData.CheckRangeLike(" AND ", "r.Code", lc, 0);
                h = null;
                h = await AccessData.GetListLocation(id, pw, OSc);
                if (h) {
                    let l = h.value[0];
                    setListLocation(l);
                }
                setLoading(false);
            }

        } else if (type === 3) {
            let a = moment(e).format("yyyy-MM-DD");
            setParameter((pre) => ({
                ...pre,
                ["FFPostingDate"]: a,
            }));
        } else if (type === 4) {
            let a = moment(e).format("yyyy-MM-DD");
            setParameter((pre) => ({
                ...pre,
                ["FFDocumentDate"]: a,
            }));
        } else if (type === 5) {
            let a = AccessData.IsDBNULL(e, "");
            setParameter((pre) => ({
                ...pre,
                ["FFDescription"]: a,
            }));
        }
    };
    // const initItem = {
    //     No_: '',
    //     AppliestoDoc_No_: '',
    //     BuyfromVendorNo_: '',
    //     PostingDescription: '',
    //     PaytoVendorNo_: '',
    //     PostingDescription: '',
    //     ExternalDocumentNo_: '',
    //     //moment thay đổi cấu trúc hiển thị của ngày tháng
    //     DocumentDate: moment(new Date()).format("YYYY-MM-DD"),
    //     PostingDate: moment(new Date()).format("YYYY-MM-DD"),
    //     PurchaserCode: '',
    //     Receive: 0,
    //     Invoice: 0,
    //     PaymentDiscount: '',
    //     LocationCode: '',
    //     SourceCode: '',
    //     ResponsibilityCenter: '',
    //     Status: '',
    //     CurrencyCode: '',
    //     CurrencyFactor: '',
    //     ShipmentMethodCode: '',
    //     PaymentTermsCode: '',
    //     PaymentMethodCode: '',
    //     InvoiceDisc_Code: '',
    //     VATBus_PostingGroup: '',
    //     PaytoName: '',
    //     VATRegistrationNo_: '',
    //     LoginID: '',
    //     RowID: 0
    // }


    // const handleChangeFilter = (e) => {
    //     const { name, value } = e.target; //html gồm thuộc tính name và value
    //     //...pre === {...pre, begin: x} ghi đè giá trị thay đổi vào filters
    //     setFilters(pre => ({
    //         ...pre,
    //         [name]: value,
    //     }))
    //     // toggleHidden();
    // }
    const GetListItem = async (VendorNo) => {
        setLoading(true);
        let strSQL = `SELECT c.[RowID], c.[No_], c.[Applies-to Doc_ No_][AppliestoDoc_No_],c.[External Document No_][ExternalDocumentNo_], c.[Buy-from Vendor No_][BuyfromVendorNo_],c.[Pay-to Vendor No_] [PaytoVendorNo], c.[Your Reference][YourReference], c.[Location Code][LocationCode], c.[Purchaser Code][PurchaserCode], c.[Invoice], c.[Receive], c.[Payment Discount %][PaymentDiscount],c.[Login ID][LoginID], c.[Source Code][SourceCode],c.[Responsibility Center] [ResponsibilityCenter]
            FROM [Purchase Invoice Header] c 
            WHERE c.[Pay-to Vendor No_] = N'${VendorNo}' 
            ${AccessData.CheckRangeLike(" AND ", "c.[Source Code]",srcOrder, 0)}
            ${AccessData.CheckRangeLike(" AND ", "c.[Responsibility Center]",resOrder, 0)}            
            ORDER BY c.[No_] DESC; `;
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (h) {
            let list = h.value[0];
            const ListData = list.map((item) => ({
                label: item.No_ + " " + item.ExternalDocumentNo_,
                value: item.No_,
                item: item
            }));
            setListItem(ListData);
        }
        setLoading(false);
    };


    const handleClearItem = () => {
        setParameter((pre) => ({
            ...pre,
            ["FFVendorNo"]: "",
            ["FFPostingDate"]: n,
            ["FFDocumentDate"]: n,
            ["FFExternalDocno"]: "",
            ["FFDescription"]: "",
            ["FFAppliestoDocno"]: "",
            ["FFSourceCode"]: "",
            ["FFResponsibility"]: "",
            ["FFLocation"]: "",
        }));
    };


    const handleSubmit = async () => {
        setLoading(true);
        let code = '';
        let ms = ''
        let h = await AccessData.APIMakePurchaseReturnOrder(id, pw, parameter.FFVendorNo, parameter.FFAppliestoDocno, parameter.FFExternalDocno, parameter.FFDescription, parameter.FFPostingDate, parameter.FFDocumentDate, parameter.FFSourceCode, parameter.FFResponsibility, parameter.FFLocation, EmployeeNo, userID);
        if (h) {
            code = h.code[0];
            ms = h.message[0];
        }
        if (code === 100 || code === 200) {
            await ReloadDataSelected(ms);
            await GetListDef(PageF);
            setNotic({
                result: "success",
                message: `Bạn đã tạo đơn hàng mua trả lại NCC ${ms} thành công`,
            });
            setLoading(false);
            return { status: "success" };
        } else {
            setNotic({
                result: "error",
                message: ms,
            });
            setLoading(false);
        }

        setLoading(false);
    };

    const [listVendor, setListVendor] = useState([]);
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const LoadData = async () => {
        let h = null;
        h = await AccessData.GetListVendor(id, pw, "");
        if (h) {
            setListVendor(h.value[0]);
        }


    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] "
                    title={<FaPlus size={18} color="#fff" title="Tạo đơn hàng mua trả lại" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Tạo đơn hàng mua trả lại"
                    //closeBtn
                    titleBtn="Tạo mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearItem}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex min-h-[300px] py-1 items-center justify-start content-start w-[800px] max-[799px]:w-full flex-wrap">
                        <RowInput valueinput={parameter.FFVendorNo} List={listVendor} type={0} params={{
                            readOnly: false, allowClear: false, type: 1, kind: 'select', mode: '', showSearch: true,
                            title: 'Nhà cung cấp', require: "(*)", bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFAppliestoDocno} List={listItem} type={0} params={{
                            readOnly: false, allowClear: false, type: 2, kind: 'selectwitem', mode: '', showSearch: true,
                            title: 'Hóa đơn', require: "(*)", bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFExternalDocno} List={null} type={0} params={{
                            readOnly: true, allowClear: false, type: 2, kind: 'input', mode: '', showSearch: true,
                            title: 'Số hóa đơn(VAT)', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFPostingDate} List={null} type={0} params={{
                            readOnly: true, allowClear: false, type: 3, kind: 'date', mode: '',
                            title: 'Ngày ghi sổ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFDocumentDate} List={null} type={0} params={{
                            readOnly: false, allowClear: false, type: 4, kind: 'date', mode: '',
                            title: 'Ngày chứng từ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFDescription} List={null} type={0} params={{
                            readOnly: false, allowClear: false, type: 5, kind: 'textarea', mode: '',
                            title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFLocation} List={ListLocation} type={0} params={{
                            readOnly: true, allowClear: true, type: 6, kind: 'select', mode: '', showSearch: true,
                            title: 'Mã kho', require: "(*)", bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFResponsibility} List={ListRespon} type={0} params={{
                            readOnly: true, allowClear: true, type: 7, kind: 'select', mode: '', showSearch: true,
                            title: 'TTPP', require: "(*)", bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                        }} HandlerChange={handleChange} />
                        <RowInput valueinput={parameter.FFSourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: true, allowClear: true, type: 8, kind: 'select', mode: '', showSearch: true,
                            title: 'Chi nhánh', require: "(*)", bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                        }} HandlerChange={handleChange} />
                    </div>
                </Modal.Body>
            </Modal >
        </>
    );
}

export default PurchaseReturnAddNewRow;
