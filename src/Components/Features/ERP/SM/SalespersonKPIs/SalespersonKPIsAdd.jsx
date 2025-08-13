import { useState } from "react";
import {  Modal } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import RowInput from "../../../../Views/RowInput/RowInput";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import {strSQLReminderTermsCode} from "../../../../../SQLQueries/BHCustomerQueries";
import moment from "moment";
function SalespersonKPIsAdd({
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
        UserID:UserID,
    } = location.state.params.tb[0];
    const initSalespersonKPIs = {
        Code: '',
        SourceCode: '',
        PositionCode:'',
        Reminder:'',
    }
    const HandlerRowInputChange = async (value, type, item) =>{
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
    
    const [tbSalespersonKPIs, setTBSalespersonKPIs] = useState(initSalespersonKPIs);

    const handleClearSalespersonKPIs = () => {
        setTBSalespersonKPIs(initSalespersonKPIs);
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
                return item.Code === tbSalespersonKPIs.Code;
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
            let n = moment(new Date).format("YYYY-MM-DD HH:mm:ss");
            let code = tbSalespersonKPIs.Code.toString().toUpperCase();
            let strSql = `INSERT INTO [Salesperson_Purchaser_KPIs]([Code],[Source Code],[Position Code],[Code2],[Name],[Commission %],[E-Mail],[Phone No_]
                            ,[Job Title],[Search E-Mail],[Country Code],[Territory Code],[City],[County Code],[Account Type],[Totaling],[Status],[Reminder],[Recuring]
                            ,[Area],[Manager No_],[To date],[AllDayEvent],[Description],[EventType],[From Date],[ResourceID],[Subject],[Last Date Modified]) VALUES 
                        (N'${tbSalespersonKPIs.Code}',N'${tbSalespersonKPIs.SourceCode}',N'${tbSalespersonKPIs.PositionCode}','','',0,'','','','','','','','',0,'',0,
                        '${tbSalespersonKPIs.Reminder}','','','',GETDATE(),0,'',0,GETDATE(),N'${UserID}','',GETDATE());`;
            let str = AccessData.IsDBNULL(tbSalespersonKPIs.Reminder, "");
            if (str.toString().trim() !== "") {
                let arr = str.split("|");
                let sql1 = "";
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
                setNotic({
                    result: "success",
                    message: `Bạn đã thêm mới ${tbSalespersonKPIs.Code.toString()} thành công!!!`,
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
    //const GetListRemiderTermCode = async () => {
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
        setTBSalespersonKPIs(initSalespersonKPIs);
        let OSc = "";
        let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListSourceCode(l);
            if (l?.length === 1) {
                setTBSalespersonKPIs((pre) => ({
                    ...pre,
                    ["SourceCode"]: l[0].value,
                }));
            }
        }
        h = null;
        h=await AccessData.GetListUserSetup(idsql, pwsql, '');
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
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới nhân viên bán hàng DMS" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới nhân viên bán hàng DMS"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearSalespersonKPIs}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[600px] max-[599px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.Code} List={ListUser} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, require: '(*)', type: 3, kind: 'select', mode: '', title: 'Nhân viên', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.SourceCode} List={ListSourceCode} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, require: '(*)', type: 4, kind: 'select', mode: '', title: 'NPP Phụ trách', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.PositionCode} List={ListHRPosition} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, require: '(*)', type: 5, kind: 'select', mode: '', title: 'Vị trí', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        {/* <div className='dv0'><RowInput valueinput={tbSalespersonKPIs.Reminder} List={ListRemider} type={0} params={{ readOnly: false, allowClear: false,showSearch:true, type: 6, kind: 'select', mode: 'multiple', title: 'Tuyến bán hàng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default SalespersonKPIsAdd;
