import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";

import { strTypeOrderReturn } from "../../../../../SQLQueries/ERP/SM/SalesOrderHeader001Queries";

import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import RowInput from "../../../../Views/RowInput/RowInput";

function AddNewRow({ GetListDef, PageF, ReloadDataSelected }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        EmployeeNo:EmployeeNo,
        SourceCode:srcOrder,
        ResponsibilityCenter:resOrder,
    } = location.state.params.tb[0];

    let n = moment(new Date()).format('yyyy-MM-DD');
    const [parameter, setParameter] = useState({
        FFCustomerNo: '',
        FFAppliestoDocno: '',
        FFExternalDocno: '',
        FFPostingDate: n,
        FFDocumentDate: n,
        FFDescription: "",
        FFSourceCode: "",
        FFResponsibility: "",
        FFLocation: "",
        FFTypeOrder: 0,
    });

    const handleChange = async (e, type, item) => {
        if (type === 1) {
            let a = AccessData.IsDBNULL(e, "");
            setParameter((pre) => ({
                ...pre,
                ["FFCustomerNo"]: a,
                ["FFPostingDate"]: n,
                ["FFDocumentDate"]: n,
                ["FFExternalDocno"]: "",
                ["FFDescription"]: "",
                ["FFAppliestoDocno"]: "",
                ["FFSourceCode"]: "",
                ["FFResponsibility"]: "",
                ["FFLocation"]: "",
                ["FFTypeOrder"]: 0,
            }));
            await GetListItem(a);
        } else if (type === 2) {
            if (item) {
                let t = item.item;
                let a = AccessData.IsDBNULL(e, "");
                let src = AccessData.IsDBNULL(t.SourceCode, "");
                let rp = AccessData.IsDBNULL(t.ResponsibilityCenter, "");
                let lc = AccessData.IsDBNULL(t.LocationCode, "");
                let TO = AccessData.IsDBNULL(t.TypeOder, 0);
                setParameter((pre) => ({
                    ...pre,
                    ["FFExternalDocno"]: AccessData.IsDBNULL(t.ExternalDocumentNo_, ""),
                    ["FFAppliestoDocno"]: a,
                    ["FFSourceCode"]: src,
                    ["FFResponsibility"]: rp,
                    ["FFLocation"]: lc,
                    ["FFTypeOrder"]: TO,
                }));

                setLoading(true);
                let OSc = AccessData.CheckRangeLike(" AND ", "e.Code", src, 0);
                let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
                if (h) {
                    let l = h.value[0];
                    setListSourceCode(l);
                }
                OSc = AccessData.CheckRangeLike(" AND ", "e.Code", rp, 0);
                h = null;
                h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
                if (h) {
                    let l = h.value[0];
                    setListRespon(l);
                }
                OSc = AccessData.CheckRangeLike(" AND ", "r.Code", lc, 0);
                h = null;
                h = await AccessData.GetListLocation(idsql, pwsql, OSc);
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

    const handleClear = () => {
        setParameter((pre) => ({
            ...pre,
            ["FFCustomerNo"]: "",
            ["FFPostingDate"]: n,
            ["FFDocumentDate"]: n,
            ["FFExternalDocno"]: "",
            ["FFDescription"]: "",
            ["FFAppliestoDocno"]: "",
            ["FFSourceCode"]: "",
            ["FFResponsibility"]: "",
            ["FFLocation"]: "",
            ["FFTypeOrder"]: 0,
        }));
    };


    const handleSubmit = async () => {
        setLoading(true);
        let code = '';
        let ms = ''
        let h = await AccessData.APIMakeSalesReturnOrder(idsql, pwsql, parameter.FFCustomerNo, parameter.FFAppliestoDocno, parameter.FFExternalDocno, parameter.FFDescription, parameter.FFPostingDate, parameter.FFDocumentDate, parameter.FFSourceCode, parameter.FFResponsibility, parameter.FFLocation, EmployeeNo, userID, parameter.FFTypeOrder);
        if (h) {
            code = h.code[0];
            ms = h.message[0];
        }
        if (code === 100 || code === 200) {
            await ReloadDataSelected(ms);
            await GetListDef(PageF);
            setNotic({
                result: "success",
                message: `Bạn đã tạo đơn hàng bán trả lại ${ms} thành công`,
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

    const [listItem, setListItem] = useState([]);
    const GetListItem = async (CustomerNo) => {
        setLoading(true);
        let strSQL = `SELECT c.[RowID],c.[No_],c.[Applies-to Doc_ No_][AppliestoDoc_No_],c.[External Document No_][ExternalDocumentNo_],c.[Sell-to Customer No_],c.[Bill-to Customer No_] [BilltoCustomerNo],c.[Your Reference][YourReference],c.[Location Code][LocationCode],c.[Salesperson Code],c.[Invoice],c.[Ship],c.[Job No_] [JobNo],c.[Login ID][LoginID],c.[Source Code][SourceCode],c.[Responsibility Center] [ResponsibilityCenter],c.[TypeOder]
                    FROM (
                        SELECT c.[RowID],c.[No_],c.[Applies-to Doc_ No_],c.[External Document No_],c.[Sell-to Customer No_],c.[Bill-to Customer No_],c.[Your Reference],c.[Location Code],c.[Salesperson Code],c.[Invoice],c.[Ship],c.[Job No_],c.[Login ID],c.[Source Code],c.[Responsibility Center],0 [TypeOder]
                        FROM [Sales Invoice Header] c
                        WHERE c.[Bill-to Customer No_] = N'${CustomerNo}'                        
                        ${AccessData.CheckRangeLike(" AND ", "c.[Source Code]", srcOrder, 0)}
                        ${AccessData.CheckRangeLike(" AND ", "c.[Responsibility Center]", resOrder, 0)}    
                        UNION
                        SELECT c.[RowID],c.[No_],c.[Applies-to Doc_ No_],c.[External Document No_],c.[Sell-to Customer No_],c.[Bill-to Customer No_],c.[Your Reference],c.[Location Code],c.[Salesperson Code],c.[Invoice],c.[Ship],c.[Job No_],c.[Login ID],c.[Source Code],c.[Responsibility Center],1 [TypeOder]
                        FROM [Sales Retail Header Posted] c 
                        WHERE c.[Bill-to Customer No_] = N'${CustomerNo}'                         
                        ${AccessData.CheckRangeLike(" AND ", "c.[Source Code]", srcOrder, 0)}
                        ${AccessData.CheckRangeLike(" AND ", "c.[Responsibility Center]", resOrder, 0)}    
                    ) c
                    ORDER BY c.[Source Code],c.[Responsibility Center],c.[Bill-to Customer No_],c.[No_] DESC;`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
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
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const [ListCustomer, setListCustomer] = useState([]);
    const LoadData = async () => {
        let h = null;
        h = await AccessData.GetListCustomer(idsql, pwsql, "");
        if (h) {
            setListCustomer(h.value[0]);
        }


    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Tạo đơn hàng bán trả lại" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Tạo đơn hàng bán trả lại"
                    //closeBtn
                    titleBtn="Tạo mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex min-h-[300px] py-1 items-center justify-start content-start w-[800px] max-[799px]:w-full flex-wrap">
                        <RowInput valueinput={parameter.FFCustomerNo} List={ListCustomer} type={0} params={{
                            readOnly: false, allowClear: false, type: 1, kind: 'select', mode: '', showSearch: true,
                            title: 'Khách hàng', require: "(*)", bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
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
                        <RowInput valueinput={parameter.FFTypeOrder} List={strTypeOrderReturn} type={0} params={{
                            readOnly: true, allowClear: false, type: 9, kind: 'select', mode: '', showSearch: true,
                            title: 'Loại đơn hàng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: 'block text-[13px] text-wrap', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                        }} HandlerChange={handleChange} />
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default AddNewRow;
