import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import { BsBezier } from "react-icons/bs";
import { IoIosSearch, IoMdCheckbox } from "react-icons/io";
import { FaPlus } from "react-icons/fa";
import { debounce } from "lodash";
import moment from "moment";

function SalespersonKPIsRemider({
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


    const [listRemider, setListRemider] = useState([]);
    const [listSalePerson, setListSalePerson] = useState([]);
    const [listRemiderFilter, setListRemiderFilter] = useState([]);
    const [listSalePersonFilter, setListSalePersonFilter] = useState([]);
    const GetDataRemider = async () => {
        setLoading(true);
        let strSQL =`;WITH DataWithOrderDay AS (
            SELECT c.[Reminder Terms Code] AS ReminderTermsCode,p.[Name],p.[Order Plan ddd] AS OrderPlanddd,COUNT(c.No_) AS CountCustomer
            ,COUNT(DISTINCT l.[Salesperson Code]) AS CountSalesperson,STRING_AGG(CAST(l.[Salesperson Code] AS NVARCHAR(MAX)), '|') StrSalesperson,
                CASE p.[Order Plan ddd] WHEN 'mo' THEN 1 WHEN 'tu' THEN 2 WHEN 'we' THEN 3 WHEN 'th' THEN 4
                    WHEN 'fr' THEN 5 WHEN 'sa' THEN 6 WHEN 'su' THEN 7 ELSE 8 END AS OrderPlanNumber
            FROM [Customer] c 
            JOIN [Master Coverage Plan] p ON c.[Reminder Terms Code] = p.[Code]
            LEFT JOIN (
                SELECT DISTINCT l.[Salesperson Code],l.Code FROM [Master Coverage Plan Line] l
            ) l ON p.[Code]=l.[Code] 
            WHERE p.[Blocked] = 0
            GROUP BY c.[Reminder Terms Code], p.[Name], p.[Order Plan ddd]
        )
        SELECT *
        FROM DataWithOrderDay
        ORDER BY OrderPlanNumber, ReminderTermsCode, [Name];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list && list.length >0) {   
               setListRemider(list);
               setListRemiderFilter(list);
            }
        }
       setLoading(false);
    }
    const GetListSalePerson = async () => {
        setLoading(true);
        let strSQL = `SELECT s.[Code] [SalespersonCode],s.[Position Code] PositionCode,e.[Name],h.[Name] PositionName,COUNT(DISTINCT l.[Code]) CountRemider
                        FROM [Salesperson_Purchaser_KPIs] s LEFT JOIN [User Setup] u ON s.[Code]=u.[User ID] 
                        LEFT JOIN [Employee] e ON u.[Employee No_]=e.[No_]
                        LEFT JOIN [HR Position] h ON s.[Position Code]=h.Code
                        LEFT JOIN (
                            SELECT DISTINCT l.[Salesperson Code],l.Code FROM [Master Coverage Plan Line] l
                        ) l ON s.[Code]=l.[Salesperson Code] 
                        WHERE e.[Blocked]=0 AND s.[Status] NOT IN (104,404)
                        GROUP BY s.[Code],s.[Position Code],e.[Name],h.[Name]
                        ORDER BY s.[Position Code] DESC,s.[Code],e.[Name];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list && list.length > 0) {
                setListSalePerson(list);
                setListSalePersonFilter(list);
            }
        }
        setLoading(false);
    }
    const [textSearch, setTextSearch] = useState('');
    const searchListDef = (text) => {
        setLoading(true);        
        const search = text.trim();
        if (!search) {
            setListRemiderFilter(listRemider);
            setListSalePersonFilter(listSalePerson);
            setLoading(false);
            return;
        }
        const st = search.replaceAll("%", ".*").toLowerCase();
        const regex = new RegExp(st);
        const filtered = listRemider.filter((item) =>
            regex.test(Object.values(item).join(";").toLowerCase())
        );
        if(filtered && filtered.length > 0){
            setListRemiderFilter(filtered);
        }else{
            setListRemiderFilter(listRemider);
        }

        const st2 = search.replaceAll("%", ".*").toLowerCase();
        const regex2 = new RegExp(st2);
        const filtered2 = listSalePerson.filter((item) =>
            regex2.test(Object.values(item).join(";").toLowerCase())
        );
        if(filtered2 && filtered2.length > 0){
            setListSalePersonFilter(filtered2);
        }else{
            setListSalePersonFilter(listSalePerson);
        }
        setLoading(false);
    };

    const handleSubmit = async (type,saleperson,remidercode) => {
        setLoading(true);
        let message = '';
        let result = '';
        if (parseInt(type)!==0 && parseInt(type)!==1) {
            result = "Error";
            message += "Lỗi không xác định!!!.\r\n";
        }else if(saleperson==="" || saleperson.length < 1){
            result = "Error";
            message += "Lỗi không xác định được nhân viên!!!.\r\n";
        }else if(remidercode==="" || remidercode.length < 1){
            result = "Error";
            message += "Lỗi không xác định được tuyến bán hàng!!!.\r\n";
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
            let strSql;
            if(type===0)//remove
            {
                strSql = `DELETE FROM [Master Coverage Plan Line] WHERE [Code]=N'${remidercode}' AND [Salesperson Code]=N'${saleperson}';`;
            }
            else if(type===1)//add
            {
                let n = moment(new Date).format("YYYY-MM-DD HH:mm:ss");
                strSql=`INSERT INTO [Master Coverage Plan Line]([Code],[Name],[Description],[Location Code],[Responsibility Center],[Salesperson Code],[Blocked],[Distance],[Cost Amount],[From Date],[To Date])VALUES
                (N'${remidercode}','','','','',N'${saleperson}',0,0,0,'${n}','${n}')`;
            }
            if (strSql !== "") {
                let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
                if (pC.value[0].toString() === "success") {
                    await GetDataRemider();
                    await GetListSalePerson();
                    // setNotic({
                    //     result: "success",
                    //     message: `Bạn đã phân tuyến ${tbSalespersonKPIs.Code.toString()} thành công!!!`,
                    // });
                    setLoading(false);
                    return; //{ status: "success" };
                } else {
                    setNotic({
                        result: "Error",
                        message: `Lỗi không thể phân tuyến??? ${pC.value[0].toString()}`,
                    });
                    setLoading(false);
                }
            }
            setLoading(false);
        }
    };

    const LoadData = async () => {
       await GetDataRemider();
       await GetListSalePerson();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-blue-800 hover:bg-blue-600"
                    title={<BsBezier size={18} color="#fff" title="Phân tuyến bán hàng DMS" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title="Phân tuyến bán hàng DMS"
                    //closeBtn
                    //titleBtn="Cập nhật"
                    //typeBtn="update"
                    hideFooter={true}
                    handleSubmit={handleSubmit}
                    handleClear={LoadData}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap items-start justify-start content-start relative h-[calc(100vh-110px)] w-[calc(100vw-50px)]">
                        <div className="flex flex-row flex-wrap w-full pb-1 justify-end">
                            <div className="flex mx-2 w-72 h-7 items-center rounded-md border border-[#BABABA] bg-white">
                                <div className="flex flex-row flex-nowrap w-64 h-full rounded-md">
                                    <input type="text" id="txtsearch" value={textSearch}
                                        className="px-1 h-full text-[#000] block flex-1 w-full outline-0 text-[12px] rounded-md"
                                        placeholder="Nhập ký tự và nhấn tìm kiếm" onChange={(e) => { setTextSearch(e.target.value); }}
                                    />
                                </div>
                                <div className="flex flex-row flex-nowrap w-8 h-full justify-center items-center rounded-e-md rounded-md">
                                    <button className="bg-gray-300 text-white w-full h-full background-transparent font-bold text-[12px] px-1 outline-none focus:outline-none ease-linear transition-all duration-150  rounded-r-md"
                                        type="button" title="Nhấn để bắt đầu tìm" onClick={debounce(() => { searchListDef(AccessData.IsDBNULL(textSearch, "")); }, 500)}>
                                        <IoIosSearch size={22} color='#000' />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[calc(100vh-140px)] w-full overflow-auto border">
                            <table className="table-auto w-full">
                                <thead className="top-0 sticky z-20">
                                    <tr>
                                        <th className={`left-0 sticky bg-[#edf6ff] border-[#b4c2d9] border-r z-20 text-center text-base`}>{
                                            AccessData.FormatCurrency(listRemider.length,0,",") +"/"+AccessData.FormatCurrency(listSalePerson.length,0,",")
                                        }</th>
                                        {listSalePersonFilter.map((item, i) => {
                                            return (
                                                <th key={"h" + i + 1} className={`text-center`}>{AccessData.IsDBNULL(item.SalespersonCode, "") + " " + AccessData.IsDBNULL(item.Name, "")}
                                                <br />{AccessData.IsDBNULL(item.PositionName, "") +" ("+ AccessData.FormatCurrency(item.CountRemider,0,",") +")"}</th>
                                            );
                                        })}
                                    </tr>
                                </thead>
                                <tbody>
                                    {listRemiderFilter.map((item, j) => {
                                        let StrSalesperson = "|"+ AccessData.IsDBNULL(item.StrSalesperson,"") +"|";
                                        let RemiderCode = AccessData.IsDBNULL(item.ReminderTermsCode, "");
                                        return (
                                            <tr key={"r" + j + 1}>
                                                <td className={`left-0 sticky bg-white font-bold border-r z-10`}>
                                                    {AccessData.IsDBNULL(item.Name, "") + " ("+AccessData.FormatCurrency(item.CountCustomer,0,",")+") "
                                                        + AccessData.IsDBNULL(item.OrderPlanddd, "")
                                                    }
                                                </td>
                                                {listSalePersonFilter.map((item2, k) => {
                                                    let uid = AccessData.IsDBNULL(item2.SalespersonCode, "");
                                                    let SalespersonCode= "|"+ uid +"|";
                                                    let check = 0;
                                                    if(StrSalesperson!=="" && StrSalesperson.toString().includes(SalespersonCode)===true){
                                                        check = 1;
                                                    }
                                                    return (
                                                        <td key={"p" + k + 1} className={`${check===1?`bg-blue-100`:``}`}>
                                                            {check===1?
                                                                <div className={`flex items-center justify-center m-auto h-7 w-10 rounded-md hover:bg-blue-200`}
                                                                    onClick={debounce(async () => { await handleSubmit(0,uid,RemiderCode) },300)}>
                                                                    <IoMdCheckbox size={18} className={`text-[#07008a] cursor-pointer`}/>
                                                                </div>
                                                            :
                                                                <div className={`flex items-center justify-center m-auto h-7 w-10 rounded-md hover:bg-blue-200`}
                                                                    onClick={debounce(async () => { await handleSubmit(1,uid,RemiderCode) },300)}>
                                                                    <FaPlus size={14} className={`text-[#e7e6e6] cursor-pointer hover:text-[#ffffff]`}/>
                                                                </div>
                                                            }
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default SalespersonKPIsRemider;
