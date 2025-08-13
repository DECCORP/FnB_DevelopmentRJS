import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";
//import Notic from "../../Common/Notic";

function MasterCoveragePlanUpdate({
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
    } = location.state.params.tb[0];
    const HandlerRowInputChange = async (value, type, item) => {
        let name = "";
        if (parseInt(type) === 1) {
            name = "Code";
        }
        else if (parseInt(type) === 2) {
            name = "Name";
        }
        else if (parseInt(type) === 3) {
            name = "Description";
        }
        else if (parseInt(type) === 4) {
            name = "OrderPlanddd";
        }
        setTBMasterCoveragePlan((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const [tbMasterCoveragePlan, setTBMasterCoveragePlan] = useState(itemSelect);

    const handleClearMasterCoveragePlan = () => {
        setTBMasterCoveragePlan(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (tbMasterCoveragePlan.Code.length < 1 || tbMasterCoveragePlan.RowID < 1) {
            result = "Error";
            message += "Bạn chưa chọn tuyến bán hàng!!!.\r\n";
        }else if (tbMasterCoveragePlan.Name.length  < 1) {
            result = "Error";
            message += "Bạn chưa nhập tên tuyến bán hàng!!!.\r\n";
        }   
        else if (tbMasterCoveragePlan.OrderPlanddd.length  < 1) {
            result = "Error";
            message += "Bạn chưa chọn thứ!!!.\r\n";
        }    
        else {
            let CheckResult = listDef.filter((item) => {
                return item.Code === tbMasterCoveragePlan.Code && item.RowID !== tbMasterCoveragePlan.RowID;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "Tuyến bán hàng " + tbMasterCoveragePlan.Code + " đã tồn tại!!!.\r\n ";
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
            let code = tbMasterCoveragePlan.Code;
            let strSql = `UPDATE [Master Coverage Plan] set [Name] = N'${tbMasterCoveragePlan.Name}',
            [Description] = N'${tbMasterCoveragePlan.Description}',[Order Plan ddd] = N'${tbMasterCoveragePlan.OrderPlanddd}'
            WHERE [RowID] = ${tbMasterCoveragePlan.RowID};`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearMasterCoveragePlan();
                // setNotic({
                //     result: "success",
                //     message: `Bạn đã cập nhật ${tbMasterCoveragePlan.Code.toString()} thành công!!!`,
                // });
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
    const [ListDate, setListDate] = useState([]);
    const LoadData = async () => {
        setTBMasterCoveragePlan(itemSelect);
        setListDate(AccessData.ListDate);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật tuyến bán hàng" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật tuyến bán hàng #"+tbMasterCoveragePlan.Code}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearMasterCoveragePlan}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.Code} List={null} type={0} params={{ readOnly: true, allowClear: false, require: '(*)', type: 1, kind: 'input', mode: '', title: 'Mã', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.Name} List={null} type={0} params={{ readOnly: false, allowClear: false, require: '(*)', type: 2, kind: 'input', mode: '', title: 'Tên', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.Description} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 3, kind: 'textarea', mode: '', title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.OrderPlanddd} List={ListDate} type={0} params={{ readOnly: false, allowClear: false, showSearch: true, require: '(*)', type: 4, kind: 'select', mode: '', title: 'Thứ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MasterCoveragePlanUpdate;
