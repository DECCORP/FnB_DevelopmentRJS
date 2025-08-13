import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";

function MMLineUpdate({
    itemSelect,
    docNo,
    listDef,
    GetListDef,
    setItemSelect,
    PageF,
}) {
    const location = useLocation();
    const {
        id: idsql,
        pw: pwsql,
        UserID:UserID,
    } = location.state.params.tb[0];
    const { setLoading, setNotic } = useAppContext();
    const n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');

    const [tbKPIsLine, setTBKPIsLine] = useState(itemSelect);
    

    const handleClearKPIsLine = () => {
        setTBKPIsLine(itemSelect);
    };
    
    const HandlerRowInputChange = async (value,type,item) => {     
        if (parseInt(type) === 6) { 
            setTBKPIsLine((pre) => ({
                ...pre,
                ["Description"]: AccessData.IsDBNULL(value, ''),
            }));
        }
        else if (parseInt(type) === 7) { 
            if(item){
                let t = item.item;
                let name = AccessData.IsDBNULL(t.Name,"");
                setTBKPIsLine((pre) => ({
                    ...pre,
                    ["SalespersonCode"]: AccessData.IsDBNULL(value, ''),
                    ["SalespersonName"]: name,
                }));
            }
        }
        else if (parseInt(type) === 10) { 
            setTBKPIsLine((pre) => ({
                ...pre,
                ["KPIsType"]: AccessData.IsDBNULL(value, 0),
            }));
        }
        else if (parseInt(type) === 11) { 
            setTBKPIsLine((pre) => ({
                ...pre,
                ["KPIs"]: AccessData.IsDBNULL(value, 0),
            }));
        }
    }





    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if(!itemSelect || itemSelect.RowID < 1){
            result = "Error";
            message += "Bạn chưa chọn dữ liệu để điều chỉnh!!!.\r\n";
        }
        else if (tbKPIsLine.SalespersonCode.length < 1) {
            result = "Error";
            message += "Bạn chưa chọn nhân viên!!!.\r\n";
        }        
        else if (tbKPIsLine.KPIsType < 0) {
            result = "Error";
            message += "Bạn chưa chọn KPIs cho nhân viên!!!.\r\n";
        }
        else if (tbKPIsLine.KPIs < 0) {
            result = "Error";
            message += "Bạn chưa nhập chỉ tiêu KPIs cho nhân viên, phải lớn hơn hoặc bằng 0!!!.\r\n";
        }    
        else {
            let CheckResult = listDef.filter((item) => {
                return item.SalespersonCode === tbKPIsLine.SalespersonCode && item.KPIsType===tbKPIsLine.KPIsType && item.RowID!==tbKPIsLine.RowID;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "Nhân viên " + tbKPIsLine.SalespersonCode +" và KPIs " + tbKPIsLine.KPIsType + " đã tồn tại!!!.\r\n ";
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
            let strSql = `UPDATE [Mobile Master KPIs Line] set 
                [Description]=N'${tbKPIsLine.Description}',[KPIs]=${tbKPIsLine.KPIs},[Last Date Modified]='${n}',[Last User Modified]=N'${UserID}'
                WHERE [RowID]=${tbKPIsLine.RowID};`
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF,docNo);
                handleClearKPIsLine();
                // setNotic({
                //     result: "success",
                //     message: `Bạn đã cập nhật thành công!!!`,
                // });
                setItemSelect([]);
                setLoading(false);
                return ;//{ status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };

    const [tbKPIs, setTBKPIs] = useState([]);
    const GetListKPIs = async () => {
        let strSQL = `SELECT a.[RowID],a.[Code],a.[Description]
        FROM [DataIntLookup] a WHERE a.[type] = 1 and a.[YourReference] = 'dmskpis' AND a.[Status] NOT IN (404,104) AND a.[Blocked]=0 ORDER BY a.[RowID];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.Description + " " + item.Code,
                    value: parseInt(item.Code),
                    item: item
                }));
                setTBKPIs(ListData);
            }
        }
    }

    const [tbUserSetup, setTBUserSetup] = useState([]);

    const LoadData = async () => {
        setTBKPIsLine(itemSelect);
        let h = await AccessData.GetListUserSetup(idsql, pwsql, '');
        if (h) {
            setTBUserSetup(h.value[0]);
        }
        await GetListKPIs();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật KPIs" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật KPIs #" + tbKPIsLine.DiscItemNo}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearKPIsLine}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[500px] max-[499px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbKPIsLine.SalespersonCode} List={tbUserSetup} type={0} params={{ readOnly: true, allowClear: false, type: 7, require: "(*)", kind: 'selectwitem', showSearch: true, mode: '', title: 'Nhân viên', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsLine.KPIsType} List={tbKPIs} type={0} params={{ readOnly: true, allowClear: false, type: 10, require: "(*)", kind: 'select', showSearch: true, mode: '', title: 'KPIs', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsLine.KPIs} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 11, kind: 'decimal', require: "(*)", mode: '', title: 'Chỉ tiêu KPIs', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbKPIsLine.Description} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 6, kind: 'textarea', mode: '', title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MMLineUpdate;
