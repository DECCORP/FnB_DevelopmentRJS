import { useEffect, useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import { debounce } from 'lodash';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import DeterminingthebusresultsLineReset from '../../../Features/ERP/FA/DeterminingthebusresultsLine/DeterminingthebusresultsLineReset';
import DeterminingthebusresultsLineCalculate from '../../../Features/ERP/FA/DeterminingthebusresultsLine/DeterminingthebusresultsLineCalculate';
import moment from 'moment';
import { useAppContext } from '../../../../Context/AppProvider';
import { Input, Label } from '../../../Common';
import { Filter, InputContainer } from '../../../Container';
import DeterminingthebusresultsLinePost from '../../../Features/ERP/FA/DeterminingthebusresultsLine/DeterminingthebusresultsLinePost';

export default function DeterminingthebusresultsLine(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
    const {setLoading,setNotic} = useAppContext();

    //const [UserRoles] = useState(props.data.UserRoles);
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    //const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview] = useState('g');

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]);
    // const ResetValueColumn = () => {

    //     //setTBSetting(initSetting)
    //     setItemSelect([]);
    // }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.[RowID] RowID
                    ,a.[Description] Description
                    ,a.[G_L Account No_] GLAccountNo
                    ,a.[Bal_ Account No_] BalAccountNo
                    ,a.[Amount] Amount
                    ,a.[Status] Status
                    ,a.[Document No_] DocumentNo
                    ,a.[Posting Date] PostingDate
                    ,a.[GL Entry No_] GLEntryNo
                    ,a.[Line No_] [LineNo]
                    ,a.[Source Code] SourceCode
                    ,a.[Responsibility Center] ResponsibilityCenter
                    ,a.[Open] [Open]
                    FROM [Determining the bus_ results Line] a
                    WHERE a.[Posting Date] BETWEEN '${Filters.FFFromDate} 0:0:0' AND '${Filters.FFToDate} 23:59:59'
                    ORDER by a.[RowID];`;

        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            let fp = 0;
            if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDef(list);
            setListDefFilter(list2);
            setListRecord(list.length);
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if (tr > list.length) { tr = list.length; }
            setToRecord(tr);
        }
        setLoading(false);
    }
    const NextPreviousList = (p) => {
        setLoading(true);
        let fp = p - 1;
        if (PageRecord * p > listDef.length) {
            fp = Math.ceil((listDef.length / PageRecord)) - 1;
            p = listDef.length / PageRecord;
        }
        if (fp < 0) {
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListDefFilter(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listDef.length) { tr = listDef.length; }
        setToRecord(tr);
        setLoading(false);
    }
    const initFilters = {
        FFFromDate: moment(new Date()).format("YYYY-MM-01"),
        FFToDate: moment(new Date()).endOf('month').format("YYYY-MM-DD"),
        FFDate: moment(new Date()).endOf('month').format("YYYY-MM-DD"),
    }
    const [Filters, setFilters] = useState(initFilters);
    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }
    const handleFilter = async () => {
        try {
            if ((Filters.FFToDate < Filters.FFFromDate) || !moment(Filters.FFToDate).isValid() || !moment(Filters.FFFromDate).isValid()) {
                setNotic({
                    result: "Error",
                    message: "Ngày tìm kiếm không đúng!!!",
                });
                return;
            }
            await GetListDef(1);
            return { status: 'success' }
        } catch (err) { console.log(err) }
    }

    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
        // else if(Tabview==="d"){
        //     if(itemSelectSG===item){
        //         setItemSelectSG([]);
        //     }else{
        //         setItemSelectSG(item);
        //     }
        // }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    useEffect(() => {

        GetListDef(1);
        let t = AccessData.CheckRolesUser(UserRoles, codemenu);
        setMenuRoles(t[0]);
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);

    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler} />
            </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>
                        <DeterminingthebusresultsLineReset
                            GetListDef={GetListDef}
                            PageF={PageF}
                            Filters={Filters}
                        />
                        <DeterminingthebusresultsLineCalculate
                            GetListDef={GetListDef}
                            PageF={PageF}
                            Filters={Filters}
                        />                        
                        <DeterminingthebusresultsLinePost
                            GetListDef={GetListDef}
                            PageF={PageF}
                            Filters={Filters}
                        />
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="detail3">
                                    <div className="w-1/3">
                                        <Label name='Từ ngày:' required/>
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={Filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="detail3">
                                    <div className="w-1/3">
                                        <Label name='Đến ngày:' required/>
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={Filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>                               
                                <InputContainer type="detail3">
                                    <div className="w-1/3">
                                        <Label name='Ngày thực hiện:' required/>
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFDate' name='FFDate' type="date" value={Filters.FFDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>     
                            </Filter>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={true}
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số chứng từ','Ngày ghi sổ','Chi nhánh','TTPP','Ghi chú','TK Nợ','TK Có','Số tiền','Đã ghi sổ'],
                                Column: ['DocumentNo','PostingDate','SourceCode','ResponsibilityCenter','Description','GLAccountNo','BalAccountNo','Amount','Status'],
                                ColumnType: ['','d','','','','','','n|2','checkbox|1'],
                                ColumnClass: ['','','','','','','','bg2Light2 font-bold',''],
                                ColumnFormat: ['','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','Amount',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status'],
                                Logic: ['='],
                                ValueLogic: [1],
                                Style: ['trSt4']
                            }}
                        /> 
                        
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
            ) : (null)}    
        </div>
        
    );
}

