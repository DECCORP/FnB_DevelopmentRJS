import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import moment from "moment";
import RowInput from "../../../../Views/RowInput/RowInput";
//import Notic from "../../Common/Notic";

function MMKPIsHeaderUpdate({
    itemSelect,
    ReloadDataSelected,
    listDef,
    GetListDef,
    PageF,
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
        UserID:UserID,
        SourceCode:SourceCode,
        ResponsibilityCenter:ResponsibilityCenter,
    } = location.state.params.tb[0];
   

    const [tbKPIsHeader, setTBKPIsHeader] = useState(itemSelect);

    const handleClearKPIsHeader = () => {
        setTBKPIsHeader(itemSelect);
    };

    const HandlerRowInputChange = async (value, type, item) => {
        if (parseInt(type) === 6) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["Description"]: AccessData.IsDBNULL(value, ''),
            }));
        }
        else if (parseInt(type) === 7) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["FromDate"]: moment(value).format('yyyy-MM-DD'),
            }));
        }
        else if (parseInt(type) === 8) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["ToDate"]: moment(value).format('yyyy-MM-DD'),
            }));
        }
        else if (parseInt(type) === 9) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["Month"]: parseInt(value),
                ["FromDate"]: moment(new Date(parseInt(tbKPIsHeader.Year)+"-"+parseInt(value)+"-01")).format('yyyy-MM-DD'),
                ["ToDate"]: moment(new Date(parseInt(tbKPIsHeader.Year)+"-"+parseInt(value)+"-01")).endOf('month').format('yyyy-MM-DD'),
            }));
        }
        else if (parseInt(type) === 10) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["Year"]:parseInt(value),
                ["FromDate"]: moment(new Date(parseInt(value)+"-"+parseInt(tbKPIsHeader.Month)+"-01")).format('yyyy-MM-DD'),
                ["ToDate"]: moment(new Date(parseInt(value)+"-"+parseInt(tbKPIsHeader.Month)+"-01")).endOf('month').format('yyyy-MM-DD'),
            }));
        }
        else if (parseInt(type) === 11) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["SourceCode"]: AccessData.IsDBNULL(value, ''),
            }));
            
            let OSc = " AND e.[Source Code] = N'"+AccessData.IsDBNULL(value, '')+"' ";
            OSc += AccessData.CheckRangeLike(" AND ", "e.Code", ResponsibilityCenter.toString(), 0);
            let h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            } 
        }
        else if (parseInt(type) === 12) {
            setTBKPIsHeader((pre) => ({
                ...pre,
                ["ResponsibilityCenter"]: AccessData.IsDBNULL(value, ''),
            }));
        }

    }

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (tbKPIsHeader.Year < 1) {
            result = "Error";
            message += "Bạn chưa chọn năm\r\n";
        }
        else if (tbKPIsHeader.Month < 1) {
            result = "Error";
            message += "Bạn chưa chọn tháng\r\n";
        }
        else if (tbKPIsHeader.SourceCode.trim().length < 1) {
            result = "Error";
            message += "Bạn đã chọn chi nhánh\r\n";
        }   
        else if (tbKPIsHeader.ResponsibilityCenter.trim().length < 1) {
            result = "Error";
            message += "Bạn đã chọn TTPP\r\n";
        }         
        else {
            let CheckResult = listDef.filter((item) => {
                return item.RowID !== tbKPIsHeader.RowID && item.Year === tbKPIsHeader.Year && item.Month === tbKPIsHeader.Month && item.Status !== 104 && item.Status !== 404 && item.Blocked === 0 
                && item.SourceCode === tbKPIsHeader.SourceCode && item.ResponsibilityCenter === tbKPIsHeader.ResponsibilityCenter;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "KPIs TTPP " + tbKPIsHeader.ResponsibilityCenter + " kỳ " + tbKPIsHeader.Month +"/"+ tbKPIsHeader.Year +" đã tồn tại #"+ CheckResult.No +" không thể tạo mới\r\n";
            }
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
            let n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
            let strSql = `UPDATE [Mobile Master KPIs Header] set [Description]=N'${tbKPIsHeader.Description}',
            [From Date]='${tbKPIsHeader.FromDate}',[To Date]='${tbKPIsHeader.ToDate}',[Month]=${tbKPIsHeader.Month},[Year]=${tbKPIsHeader.Year},[Source Code]=N'${tbKPIsHeader.SourceCode}',[Responsibility Center]=N'${tbKPIsHeader.ResponsibilityCenter}',[Last Date Modified]='${n}',[Last User Modified]='${UserID}'
            WHERE [RowID] = ${tbKPIsHeader.RowID} AND [No_] = N'${tbKPIsHeader.No}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(tbKPIsHeader.No);
                handleClearKPIsHeader();
                setNotic({
                    result: "success",
                    message: `Bạn đã cập nhật ${tbKPIsHeader.No.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const LoadData = async () => {
        setTBKPIsHeader(itemSelect);
        let OSc = "";
        if (SourceCode.toString().length > 0) {
            OSc = AccessData.CheckRangeLike(" AND ", "e.Code", SourceCode.toString(), 0);
        }
        let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListSourceCode(l);
        }
        OSc = " AND e.[Source Code] = N'"+AccessData.IsDBNULL(itemSelect.SourceCode, '')+"' ";
        if (ResponsibilityCenter.toString().length > 0) {
            OSc += AccessData.CheckRangeLike(" AND ", "e.Code", ResponsibilityCenter.toString(), 0);
        }
        h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListRespon(l);
        }   
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật chỉ tiêu KPIs" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật chỉ tiêu KPIs #" + tbKPIsHeader.No}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearKPIsHeader}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbKPIsHeader.Year} List={AccessData.ListYear} type={0} params={{ readOnly: false, allowClear: false, type: 10, kind: 'select', require: '(*)',showSearch:true, mode: '', title: 'Năm', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsHeader.Month} List={AccessData.ListMonth} type={0} params={{ readOnly: false, allowClear: false, type: 9, kind: 'select',require: '(*)',showSearch:true, mode: '', title: 'Tháng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsHeader.SourceCode} List={ListSourceCode} type={0} params={{ readOnly: false, allowClear: false, type: 11, kind: 'select', require: '(*)', mode: '',showSearch:true, title: 'Chi nhánh', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsHeader.ResponsibilityCenter} List={ListRespon} type={0} params={{ readOnly: false, allowClear: false, type: 12, kind: 'select', require: '(*)',showSearch:true, mode: '', title: 'TTPP', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsHeader.Description} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 6, kind: 'textarea', id: 'RowI6', mode: '', title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={moment(tbKPIsHeader.FromDate).format("yyyy-MM-DD")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'date', require: '(*)', mode: '', title: 'Từ ngày', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={moment(tbKPIsHeader.ToDate).format("yyyy-MM-DD")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 8, kind: 'date', require: '(*)', mode: '', title: 'Đến ngày', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MMKPIsHeaderUpdate;
