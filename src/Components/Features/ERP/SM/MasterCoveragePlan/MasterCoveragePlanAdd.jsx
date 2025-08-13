import { useState } from "react";
import {  Modal } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import RowInput from "../../../../Views/RowInput/RowInput";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
function MasterCoveragePlanAdd({
    ReloadDataSelected,
    listDef,
    GetListDef,
    PageF,
}) {
    //const [customer, setCustomer] = useState(initCustomer);
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];
    const initMasterCoveragePlan = {
        Code: '',
        Name: '',
        Description: '',
        LocationCode: '',
        ResponsibilityCenter: '',
        SalespersonCode: '',
        Blocked: 0,
        Distance: 0,
        CostAmount: 0,
        OrderPlanddd: '',
        ShipPlanddd: '',
        SourceCode: ''
    }
    const HandlerRowInputChange = async (value, type, item) =>{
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
    
    const [tbMasterCoveragePlan, setTBMasterCoveragePlan] = useState(initMasterCoveragePlan);

    const handleClearMasterCoveragePlan = () => {
        setTBMasterCoveragePlan(initMasterCoveragePlan);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (tbMasterCoveragePlan.Code.length < 1) {
            result = "Error";
            message += "Bạn chưa nhập mã tuyến bán hàng!!!.\r\n";
        }
        else if (!CodePattern.test(tbMasterCoveragePlan.Code)) {
            result = "Error";
            message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }
        else if (tbMasterCoveragePlan.Name.length  < 1) {
            result = "Error";
            message += "Bạn chưa nhập tên tuyến bán hàng!!!.\r\n";
        }   
        else if (tbMasterCoveragePlan.OrderPlanddd.length  < 1) {
            result = "Error";
            message += "Bạn chưa chọn thứ!!!.\r\n";
        }      
        else {
            let CheckResult = listDef.filter((item) => {
                return item.Code === tbMasterCoveragePlan.Code;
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
            let code = tbMasterCoveragePlan.Code.toString().toUpperCase();
            let strSql = `INSERT INTO [Master Coverage Plan]([Code],[Name],[Description],[Location Code],[Responsibility Center],[Salesperson Code],[Blocked],[Distance],[Cost Amount],[Order Plan ddd],[Ship Plan ddd],[Source Code]) VALUES
                (N'${tbMasterCoveragePlan.Code}',N'${tbMasterCoveragePlan.Name}',N'${tbMasterCoveragePlan.Description}',N'${tbMasterCoveragePlan.LocationCode}',N'${tbMasterCoveragePlan.ResponsibilityCenter}',N'${tbMasterCoveragePlan.SalespersonCode}',
                ${tbMasterCoveragePlan.Blocked},${tbMasterCoveragePlan.Distance},${tbMasterCoveragePlan.CostAmount},N'${tbMasterCoveragePlan.OrderPlanddd}',N'${tbMasterCoveragePlan.ShipPlanddd}',N'${tbMasterCoveragePlan.SourceCode}');`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearMasterCoveragePlan();
                setNotic({
                    result: "success",
                    message: `Bạn đã thêm mới ${tbMasterCoveragePlan.Code.toString()} thành công!!!`,
                });
                setLoading(false);
                //return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    

    
    const [ListDate, setListDate] = useState([]);
    const LoadData = async () => {
        setTBMasterCoveragePlan(initMasterCoveragePlan);
        setListDate(AccessData.ListDate);
    }
    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới tuyến bán hàng" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới tuyến bán hàng"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearMasterCoveragePlan}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.Code} List={null} type={0} params={{ readOnly: false, allowClear: false, require: '(*)', type: 1, kind: 'input', mode: '', title: 'Mã', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.Name} List={null} type={0} params={{ readOnly: false, allowClear: false, require: '(*)', type: 2, kind: 'input', mode: '', title: 'Tên', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.Description} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 3, kind: 'textarea', mode: '', title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbMasterCoveragePlan.OrderPlanddd} List={ListDate} type={0} params={{ readOnly: false, allowClear: false, showSearch: true, require: '(*)', type: 4, kind: 'select', mode: '', title: 'Thứ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MasterCoveragePlanAdd;
