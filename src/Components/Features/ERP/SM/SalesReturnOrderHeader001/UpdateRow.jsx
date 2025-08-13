import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";

//import { strTypeOrderReturn } from "../../../../../SQLQueries/ERP/SM/SalesOrderHeader001Queries";

import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import { RiEdit2Line } from "react-icons/ri";

function UpdateRow({ GetListDef, PageF, ReloadDataSelected,itemSelect }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        //EmployeeNo:EmployeeNo,
        // SourceCode:srcOrder,
        // ResponsibilityCenter:resOrder,
    } = location.state.params.tb[0];

    const [parameter, setParameter] = useState({
        FFPostingDate: moment(itemSelect.PostingDate).format("yyyy-MM-DD"),
        FFDocumentDate: moment(itemSelect.DocumentDate).format("yyyy-MM-DD"),
        FFDescription: itemSelect.PostingDescription,
        FFSourceCode: itemSelect.SourceCode,
        FFResponsibility: itemSelect.ResponsibilityCenter,
        FFLocation: itemSelect.LocationCode,
    });

    const handleChange = async (e, type, item) => {
        // if (type === 1) {
        //     let a = AccessData.IsDBNULL(e, "");
        //     setParameter((pre) => ({
        //         ...pre,
        //         ["FFCustomerNo"]: a,
        //         ["FFPostingDate"]: n,
        //         ["FFDocumentDate"]: n,
        //         ["FFExternalDocno"]: "",
        //         ["FFDescription"]: "",
        //         ["FFAppliestoDocno"]: "",
        //         ["FFSourceCode"]: "",
        //         ["FFResponsibility"]: "",
        //         ["FFLocation"]: "",
        //         ["FFTypeOrder"]: 0,
        //     }));
        //     await GetListItem(a);
        // } else if (type === 2) {
        //     if (item) {
        //         let t = item.item;
        //         let a = AccessData.IsDBNULL(e, "");
        //         let src = AccessData.IsDBNULL(t.SourceCode, "");
        //         let rp = AccessData.IsDBNULL(t.ResponsibilityCenter, "");
        //         let lc = AccessData.IsDBNULL(t.LocationCode, "");
        //         let TO = AccessData.IsDBNULL(t.TypeOder, 0);
        //         setParameter((pre) => ({
        //             ...pre,
        //             ["FFExternalDocno"]: AccessData.IsDBNULL(t.ExternalDocumentNo_, ""),
        //             ["FFAppliestoDocno"]: a,
        //             ["FFSourceCode"]: src,
        //             ["FFResponsibility"]: rp,
        //             ["FFLocation"]: lc,
        //             ["FFTypeOrder"]: TO,
        //         }));

        //         setLoading(true);
        //         let OSc = AccessData.CheckRangeLike(" AND ", "e.Code", src, 0);
        //         let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
        //         if (h) {
        //             let l = h.value[0];
        //             setListSourceCode(l);
        //         }
        //         OSc = AccessData.CheckRangeLike(" AND ", "e.Code", rp, 0);
        //         h = null;
        //         h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
        //         if (h) {
        //             let l = h.value[0];
        //             setListRespon(l);
        //         }
        //         OSc = AccessData.CheckRangeLike(" AND ", "r.Code", lc, 0);
        //         h = null;
        //         h = await AccessData.GetListLocation(idsql, pwsql, OSc);
        //         if (h) {
        //             let l = h.value[0];
        //             setListLocation(l);
        //         }
        //         setLoading(false);
        //     }

        // } else 
        
        if (type === 3) {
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


    let n = moment(new Date()).format('yyyy-MM-DD');
    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = ''
        if(parameter.FFDescription===itemSelect.PostingDescription && moment(parameter.FFPostingDate).format("yyyy-MM-DD")===moment(itemSelect.PostingDate).format("yyyy-MM-DD")
        && moment(parameter.FFDocumentDate).format("yyyy-MM-DD")===moment(itemSelect.DocumentDate).format("yyyy-MM-DD") && parameter.FFSourceCode===itemSelect.SourceCode
        && parameter.FFResponsibility===itemSelect.ResponsibilityCenter && parameter.FFLocation===itemSelect.LocationCode){            
            setLoading(false);
            return { status: "success" };
        }
        else if(parameter.FFLocation===""){
            result="error";
            message="Lỗi mã kho trống";
        }
        else if(parameter.FFSourceCode===""){
            result="error";
            message="Lỗi mã chi nhánh trống";
        }
        else if(parameter.FFResponsibility===""){
            result="error";
            message="Lỗi mã TTPP trống";
        }
        if (result) {
            setLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            let strSQL = `UPDATE [Sales Return Order Header] set [Posting Date]='${moment(parameter.FFPostingDate).format("yyyy-MM-DD")}',
            [Document Date]='${moment(parameter.FFDocumentDate).format("yyyy-MM-DD")}',[Posting Description]=N'${parameter.FFDescription}',
            [Location Code]=N'${parameter.FFLocation}',[Login ID]=N'${userID}',[System Date]='${n}'
                WHERE [No_]=N'${itemSelect.No}' AND [RowID]=${itemSelect.RowID};
            `;
            const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                setNotic({
                    result: "success",
                    message: `Cập nhật thông tin ${itemSelect.No} thành công!!!`,
                });
                await ReloadDataSelected(itemSelect.No);
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
                });
                setLoading(false);
            }
        }
    };
    
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const LoadData = async () => {
        // let h = null;
        // h = await AccessData.GetListCustomer(idsql, pwsql, "");
        // if (h) {
        //     setListCustomer(h.value[0]);
        // }
        let h = null;
        let OSc = AccessData.CheckRangeLike(" AND ", "e.Code", itemSelect.SourceCode, 0);
        h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListSourceCode(l);
        }
        OSc = AccessData.CheckRangeLike(" AND ", "e.Code", itemSelect.ResponsibilityCenter, 0);
        h = null;
        h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListRespon(l);
        }
        OSc = AccessData.CheckRangeLike(" AND ", "r.Code", itemSelect.LocationCode, 0);
        h = null;
        h = await AccessData.GetListLocation(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListLocation(l);
        }


    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật đơn hàng bán trả lại" />}
                    opens="edit-row"
                ></Modal.Open>
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật đơn hàng bán trả lại #"+ itemSelect.No}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex min-h-[300px] py-1 items-center justify-start content-start w-[800px] max-[799px]:w-full flex-wrap">                        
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
            </Modal>
        </>
    );
}

export default UpdateRow;
