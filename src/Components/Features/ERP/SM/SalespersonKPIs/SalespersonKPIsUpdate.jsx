import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";
import { strSQLReminderTermsCode } from "../../../../../SQLQueries/BHCustomerQueries";
//import Notic from "../../Common/Notic";

function SalespersonKPIsUpdate({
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
    } = location.state.params.tb[0];
    const HandlerRowInputChange = async (value, type, item) => {
        let name = "";
        if (parseInt(type) === 3) {
            name = "Code";
        }
        else if (parseInt(type) === 4) {
            name = "SourceCode";
        }
        else if (parseInt(type) === 5) {
            name = "PositionCode";
        }
        else if (parseInt(type) === 6) {
            name = "Reminder";
        }
        setTBSalespersonKPIs((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const [tbSalespersonKPIs, setTBSalespersonKPIs] = useState(itemSelect);

    const handleClearSalespersonKPIs = () => {
        setTBSalespersonKPIs(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (tbSalespersonKPIs.Code.length < 1) {
            result = "Error";
            message += "Bạn chưa chọn nhân viên!!!.\r\n";
        }
        else if (tbSalespersonKPIs.SourceCode.length  < 1) {
            result = "Error";
            message += "Bạn chưa chọn NPP phụ trách!!!.\r\n";
        }   
        else if (tbSalespersonKPIs.PositionCode.length  < 1) {
            result = "Error";
            message += "Bạn chưa chọn vị trí!!!.\r\n";
        }      
        else {
            let CheckResult = listDef.filter((item) => {
                return item.Code === tbSalespersonKPIs.Code && item.RowID !== tbSalespersonKPIs.RowID;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "Nhân viên " + tbSalespersonKPIs.Code + " đã tồn tại!!!.\r\n ";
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
            let code = tbSalespersonKPIs.Code;
            let strSql = `UPDATE [Salesperson_Purchaser_KPIs] set [Code] = N'${tbSalespersonKPIs.Code}',[Last Date Modified]='${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
            [Source Code] = N'${tbSalespersonKPIs.SourceCode}',[Position Code] = N'${tbSalespersonKPIs.PositionCode}',[ResourceID]=N'${UserID}',[Reminder]=N'${tbSalespersonKPIs.Reminder}'
            WHERE [RowID] = ${tbSalespersonKPIs.RowID};`;
            let n = moment(new Date).format("YYYY-MM-DD HH:mm:ss");
            let str = AccessData.IsDBNULL(tbSalespersonKPIs.Reminder, "");
            if (str.toString().trim() !== "" && str !== AccessData.IsDBNULL(itemSelect.Reminder, "")) {
                let arr = str.split("|");
                let sql1 = "";
                strSql += `DELETE FROM [Master Coverage Plan Line] WHERE [Salesperson Code] = N'${tbSalespersonKPIs.Code}';`
                arr.forEach((value, index) => {
                    if (index === 0) {
                        strSql += `INSERT INTO [Master Coverage Plan Line]([Code],[Name],[Description],[Location Code],[Responsibility Center],[Salesperson Code],[Blocked],[Distance],[Cost Amount],[From Date],[To Date])VALUES`;
                    } else {
                        strSql += ",";
                    }
                    strSql += `(N'${value}','','','','',N'${tbSalespersonKPIs.Code}',0,0,0,'${n}','${n}')`;
                    // sql1 += `UPDATE [Master Coverage Plan] SET [Salesperson Code] = CASE WHEN [Salesperson Code] IS NULL OR LTRIM(RTRIM([Salesperson Code])) = '' THEN N'${tbSalespersonKPIs.Code}' ELSE [Salesperson Code] + N'|${tbSalespersonKPIs.Code}' END
                    //     WHERE NOT EXISTS (SELECT 1 FROM STRING_SPLIT([Salesperson Code], '|') WHERE value = N'${tbSalespersonKPIs.Code}') OR [Salesperson Code] IS NULL OR LTRIM(RTRIM([Salesperson Code])) = '';`;
                });
                strSql += ";" + sql1;
            }

            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearSalespersonKPIs();
                // setNotic({
                //     result: "success",
                //     message: `Bạn đã cập nhật ${tbSalespersonKPIs.Code.toString()} thành công!!!`,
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
    const GetListHRPosition = async () => {
        let strSQL = " ";
        strSQL += `SELECT [RowID],[Code],[Name],[Level],[Status] 
        FROM [HR Position]
        WHERE [Status] NOT IN (404,104) ORDER BY [Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                const ListData = list.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    item: item
                }));
                setListHRPosition(ListData);
            }
        }
    }
    // const GetListRemiderTermCode = async () => {
    //     let strSQL = strSQLReminderTermsCode;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let list = h.value[0];
    //         if (list) {
    //             const ListData = list.map((item) => ({
    //                 label: item.Code + " " + item.Description +" ("+item.OrderPlanddd+")",
    //                 value: item.Code,
    //                 item: item
    //             }));
    //             setListRemider(ListData);
    //         }
    //     }
    // }
    const [ListHRPosition, setListHRPosition] = useState([]);
    const [ListUser, setListUser] = useState([]);
    const [ListSourceCode, setListSourceCode] = useState([]);
    //const [ListRemider, setListRemider] = useState([]);
    const LoadData = async () => {
        setTBSalespersonKPIs(itemSelect);
        let OSc = "";
        let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListSourceCode(l);
        }
        h = null;
        h = await AccessData.GetListUserSetup(idsql, pwsql, '');
        if (h) {
            setListUser(h.value[0]);
        }
        await GetListHRPosition();
        //await GetListRemiderTermCode();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật nhân viên bán hàng DMS" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title="Cập nhật nhân viên bán hàng DMS"
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearSalespersonKPIs}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.Code} List={ListUser} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, require: '(*)', type: 3, kind: 'select', mode: '', title: 'Nhân viên', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.SourceCode} List={ListSourceCode} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, require: '(*)', type: 4, kind: 'select', mode: '', title: 'NPP Phụ trách', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.PositionCode} List={ListHRPosition} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, require: '(*)', type: 5, kind: 'select', mode: '', title: 'Vị trí', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        {/* <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.Reminder} List={ListRemider} type={0} params={{ readOnly: false, allowClear: false, showSearch: true, type: 6, kind: 'select', mode: 'multiple', title: 'Tuyến bán hàng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default SalespersonKPIsUpdate;
