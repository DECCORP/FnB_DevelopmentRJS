import { useEffect, useState } from "react";
import { Modal } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";
import CurrencyInput from "react-currency-input-field";
import { includes } from "lodash";
function MMLineMultiAddNew({
    listDef,
    GetListDef,
    parentRow,
    PageF,
    docNo
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
        UserID:UserID,
    } = location.state.params.tb[0];
    const n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
    const initKPIsLine = {
        DocumentNo: parentRow.No,
        Description: '',
        LineNo: 0,
        Version:0,
        SalespersonCode: '',
        SalespersonName: '',
        KPIsType: 0,
        KPIs: 0,
        Status: parentRow.Status,
        UserID: UserID,
        LastUserModified: UserID,
        LastDateModified: n,
    }

    const [tbKPIsLine, setTBKPIsLine] = useState(initKPIsLine);
    

    const handleClearKPIsLine = () => {
        //setTBKPIsLine(initKPIsLine);
        setTBKPIsLine(prev => ({
            ...initKPIsLine,
            // SalespersonCode: prev.SalespersonCode, // giữ lại giá trị này
            // SalespersonName: prev.SalespersonName,
        }));
        setListKPIsEmpl([]);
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
                setListKPIsEmpl([]);
                let t = item.item;
                let name = AccessData.IsDBNULL(t.Name,"");
                setTBKPIsLine((pre) => ({
                    ...pre,
                    ["SalespersonCode"]: AccessData.IsDBNULL(value, ''),
                    ["SalespersonName"]: name,                  
                }));
                await GetListKPIs(AccessData.IsDBNULL(value, ''));
            }
        }
        else if (parseInt(type) === 10) { 
            setTBKPIsLine((pre) => ({
                ...pre,
                ["KPIsType"]: AccessData.IsDBNULL(value, 0),
            }));
        }
        else if (parseInt(type) === 11) { 
            if(item){
                let RowID = item.RowID;
                let list = ListKPIsEmpl;
                setListKPIsEmpl(list.map((item2) =>
                    item2.RowID === RowID ? { ...item2, KPIs: value } : item2
                ));
            }
            // setTBKPIsLine((pre) => ({
            //     ...pre,
            //     ["KPIs"]: AccessData.IsDBNULL(value, 0),
            // }));
        }
    }





    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        let strSql='INSERT INTO [Mobile Master KPIs Line]([Document No_],[Version],[Line No_],[Description],[Salesperson Code],[Salesperson Name],[Salesperson Regency],[KPIs Type],[KPIs],[Actual KPIs],[Percent KPIs],[Marks KPIs],[Blocked],[Status],[UserID],[Last Date Modified],[Last User Modified]) VALUES ';
        if (tbKPIsLine.SalespersonCode.length < 1) {
            result = "Error";
            message += "Bạn chưa chọn nhân viên!!!.\r\n";
        }        
        // else if (tbKPIsLine.KPIsType < 0) {
        //     result = "Error";
        //     message += "Bạn chưa chọn KPIs cho nhân viên!!!.\r\n";
        // }
        // else if (tbKPIsLine.KPIs < 0) {
        //     result = "Error";
        //     message += "Bạn chưa nhập chỉ tiêu KPIs cho nhân viên, phải lớn hơn hoặc bằng 0 !!!.\r\n";
        // }    
        else {
            // let CheckResult = listDef.filter((item) => {
            //     return item.SalespersonCode === tbKPIsLine.SalespersonCode && item.KPIsType===tbKPIsLine.KPIsType;
            // });
            // if (CheckResult.length > 0) {
            //     result = "Error";
            //     message += "Nhân viên " + tbKPIsLine.SalespersonCode +" và KPIs " + tbKPIsLine.KPIsType + " đã tồn tại!!!.\r\n ";
            // }
            
            let maxLine = 0;
            if (listDef && listDef.Length > 0) {
                for (let i = 0; i < listDef.Length; i++) {
                    let ml = parseInt(AccessData.IsDBNULL(listDef[i].LineNo, 0));
                    if (ml > maxLine) {
                        maxLine = ml;
                        break;
                    }
                }
            }
            for(let i=0;i<ListKPIsEmpl.length;i++){
                let t = ListKPIsEmpl[i];
                if (parseInt(t.Code) < 0) {
                    result = "Error";
                    message += "Bạn chưa chọn KPIs cho nhân viên!!!.\r\n";
                }
                else if (t.KPIs < 0) {
                    result = "Error";
                    message += "Bạn chưa nhập chỉ tiêu KPIs cho nhân viên, phải lớn hơn hoặc bằng 0 !!!.\r\n";
                }else{
                    maxLine = maxLine + 1;
                    strSql += `${i>0?",":""}(N'${tbKPIsLine.DocumentNo}',${tbKPIsLine.Version},${maxLine},N'${tbKPIsLine.Description}',N'${tbKPIsLine.SalespersonCode}',N'${tbKPIsLine.SalespersonName}',N'',${t.Code},${t.KPIs},0,0,0,${parentRow.Blocked},${parentRow.Status},N'${tbKPIsLine.UserID}','${tbKPIsLine.LastDateModified}',N'${tbKPIsLine.UserID}')`
                }
            }

        }
        if (result!=="") {
            strSql="";
            setLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            strSql += ";";
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF,docNo);               
                handleClearKPIsLine();
                // setNotic({
                //     result: "success",
                //     message: `Bạn đã thêm mới thành công!!!`,
                // });
                setLoading(false);
                return ;//{ status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };

    const [tbKPIs, setTBKPIs] = useState([]);
    const [ListKPIsEmpl, setListKPIsEmpl] = useState([]);
    const GetListKPIs = async (emp) => {
        let strSQL = `SELECT a.[RowID],a.[Code],a.[Description],0 [KPIs]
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
                if (listDef && listDef.length > 0) {
                    const listf = listDef.filter((item) => {
                        return item.SalespersonCode === emp;
                    });
                    if (listf && listf.length >0) {
                        // let jus = "";
                        // for (let i = 0; i < listf.length; i++) {
                        //     jus += "[" + listf[i].KPIsType + "]";
                        // }
                        // const aaaa = list.filter((item) => {
                        //     return !jus.includes(String("[" + item.Code + "]"));
                        // });
                        const kpisTypes = listf.map(item => String(item.KPIsType));
                        const aaaa = list.filter(item => !kpisTypes.includes(String(item.Code)));
                        setListKPIsEmpl(aaaa);
                    }
                    else {
                        setListKPIsEmpl(list);
                    }
                } 
                else {
                    setListKPIsEmpl(list);
                }
            }

        }
    }

    const [tbUserSetup, setTBUserSetup] = useState([]);
    const LoadData = async () => {
        setTBKPIsLine(initKPIsLine);
        let h = await AccessData.GetListUserSetup(idsql, pwsql, '');
        if (h) {
            setTBUserSetup(h.value[0]);
        }
        setListKPIsEmpl([]);
        //await GetListKPIs();
    }

     useEffect(() => {
        (async () => {
           setListKPIsEmpl([]);
    
        })();
      }, [parentRow,docNo,listDef?.length]);


    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm KPIs nhân viên" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title={"Thêm KPIs nhân viên #" + tbKPIsLine.DocumentNo}
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearKPIsLine}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <div className='dv0'><RowInput valueinput={tbKPIsLine.SalespersonCode} List={tbUserSetup} type={0} params={{ readOnly:false, allowClear: false, type: 7,require:"(*)", kind: 'selectwitem',showSearch:true, mode: '', 
                            title: 'Nhân viên', bgstyle1: 'div2', bgstyle2: 'w-1/6 pl-1 max-[599px]:w-full', titlestyle: '', bgstyle3: 'w-5/6 px-1 max-[599px]:w-full', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        {ListKPIsEmpl && ListKPIsEmpl.length > 0 && ListKPIsEmpl.map((item, i) => {
                            return (
                                <div key={i + 1} className="flex flex-row flex-wrap w-full">
                                    <div key={i + 1} className='div111'><RowInput valueinput={parseInt(item.Code)} List={tbKPIs} type={0} params={{
                                        readOnly: false, allowClear: false, type: 'a', require: "(*)", kind: 'select', showSearch: true, mode: '',readOnly:true,
                                        title: 'KPIs', bgstyle1: 'div2', bgstyle2: 'w-1/3 pl-1 max-[599px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 px-1 max-[599px]:w-full', borderfull: '', inputstyle: ''
                                    }} HandlerChange={HandlerRowInputChange} /></div>
                                    <div key={i + 1} className='div111'>
                                        <div className='div2'>
                                            <div className="w-1/3 pl-1 max-[599px]:w-full">
                                                <div className={`flex flex-row pr-4 mb-1 md:mb-0`}>
                                                    <label className={`block text-[13px]`}>{"Chỉ tiêu KPIs"}</label>
                                                    <label className={`block text-[13px] text-red-600`}>{"(*)"}</label>
                                                </div>
                                            </div>
                                            <div className="w-2/3 pl-1 max-[599px]:w-full px-1">
                                                <CurrencyInput className={`inputnoborder border-[#d6d6d6] border rounded-md focus:border-[#8ad3fb] focus:border-[2px] text-right`} id={`inline00`}
                                                    value={parseInt(item.KPIs)} decimalsLimit={2}
                                                    onValueChange={(value, name, values) => { HandlerRowInputChange(value, 11, item); }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                        <div className='dv0'><RowInput valueinput={tbKPIsLine.Description} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 6, kind: 'textarea', mode: '', 
                            title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'w-1/6 pl-1 max-[599px]:w-full', titlestyle: '', bgstyle3: 'w-5/6 px-1 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default MMLineMultiAddNew;
