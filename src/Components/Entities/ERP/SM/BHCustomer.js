import { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import SelectList from '../../../Common/SelectList';
import Loading from '../../../Common/Loading';
import Filter from '../../../Container/Filter';
import { strSQLFFMasterCoverage, strSQLFFSalesPriceGroup, strSQLFilter } from '../../../../SQLQueries/BHCustomerQueries';
import AddBhCustomer from '../../../Features/BhCustomer/AddBhCustomer';
import UpdateBhCustomer from '../../../Features/BhCustomer/UpdateBhCustomer';
import Notic from '../../../Common/Notic';
import DeleteBhCustomer from '../../../Features/BhCustomer/DeleteBhCustomer';
//import ReadBhCustomer from '../Features/BhCustomer/ReadBhCustomer';
// import { Body, Cell, CellCheckBox, CellHighLight, Header, HeaderCell, HeaderRow, Row, Table } from '../../../Common/Table';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import { IoMdImages } from 'react-icons/io';

const columnNames = ['Tuyến bán hàng', 'Mã', 'Tên khách kàng', 'Tên đơn vị', 'Phân loại KH', 'Nhóm giá bán', 'Mã số thuế', 'Có hóa đơn VAT', 'Địa chỉ', 'Tỉnh thành', 'SDT', 'E-Mail', 'Sinh nhật', 'PT thanh toán', 'Nhóm định khoản KH', 'Nhóm thuế', 'Kỳ hạn thanh toán', 'Cộng giá bán(%)', 'Mã kho', 'Nhân viên', 'Tên tìm kiếm', 'Mã Barcode', 'Số Tài Khoản', 'Hạn mức nợ', 'Tính hậu mãi', 'Tính KM', 'Phân loại', 'KH mặc định', 'Khách vãng lai', 'Kinh độ', 'Vĩ độ', 'Hình ảnh', 'Khóa', 'Người tạo', 'Ngày tạo', 'Người sửa', 'Ngày chỉnh sửa', 'Trạng thái']

export default function BHCustomer(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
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
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview] = useState('g');
    const [notic, setNotic] = useState(false);
    const [FTTKH, setFTTKH] = useState('0');
    // const [FFName, setFFName] = useState('%');
    // const [FFPhoneNo, setFFPhoneNo] = useState('%');
    const [FFSalesPriceGroup, setFFSalesPriceGroup] = useState();
    const [FFMasterCoverage, setFFMasterCoverage] = useState('');
    const [isReadyGetList, setIsReadyGetList] = useState(false);

    //customer state
    const initCustomer = {
        BirthDate: moment(new Date()).format('yyyy-MM-DD'),
        Caution: 0,
        VATBusPostingGroup: 'NOIDIA',
        BudgetedAmount: 0,
        PmtDiscountAmount: 0,
        AllowLineDisc: 1,
        LoginID: userID,
        CreateDate: moment(new Date()).format('yyyy-MM-DD'),
        LastUserModified: userID,
        LastDateModified: moment(new Date()).format('yyyy-MM-DD'),
        Status: 0,
        BaseOn: 0,
        AllowCampaign: 0,
        Reserve: 0,
        Priority: 0,
    }

    //Default value for FFSalesPriceGroup
    useEffect(() => {
        AccessData.GetDataTable(idsql, pwsql, 'SELECT TOP 1 [Code] FROM [Customer Price Group] WHERE [Allow Territory Price] = 1')
            .then(response => {
                setFFSalesPriceGroup(response.value[0][0].Code);
                setIsReadyGetList(true);
            })
            .catch(err => console.log(err))
    }, []);

    // const [RowID, setRowID] = useState(0);
    //const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});

    const ResetValueColumn = () => {//
        setItemSelect({});
    }

    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.[RowID], a.[Reminder Terms Code] [ReminderTermsCode], a.[No_] [No], a.[Name], a.[Name 2] [Name2],a.[Longitude],a.[Latitude],a.[Picture], a.[Customer Template Code] [CustomerTemplateCode], a.[Customer Price Group] [CustomerPriceGroup], a.[VAT Registration No_] [VATRegistrationNo], a.[Base On] [BaseOn], a.[Address], a.[Post Code] [PostCode], b.[Search City] [bSearchCity], a.[Phone No_] [PhoneNo], a.[E-Mail] [EMail], a.[Birth Date] [BirthDate], a.[Caution], a.[No_ 5] [No5], a.[Payment Method Code] [PaymentMethodCode], a.[Customer Posting Group] [CustomerPostingGroup], a.[VAT Bus_ Posting Group] [VATBusPostingGroup], a.[Payment Terms Code] [PaymentTermsCode], a.[Budgeted Amount] [BudgetedAmount], a.[Location Code] [LocationCode], a.[Salesperson Code] [SalespersonCode], a.[Search Name] [SearchName], a.[No_ 2] [No2], a.[Our Account No_] [OurAccountNo], a.[Pmt Discount Amount] [PmtDiscountAmount], a.[Allow Campaign] [AllowCampaign], a.[Allow Line Disc_] [AllowLineDisc], a.[Rebate Code] [RebateCode], a.[Reserve], a.[Priority], a.[Blocked], a.[Login ID] [LoginID], a.[Create Date] [CreateDate], a.[Last User Modified] [LastUserModified], a.[Last Date Modified] [LastDateModified], a.[Status], c.[Description] [cStatus]
                    FROM [Customer] a
                    LEFT JOIN [Post Code] b on a.[Post Code]= b.[City]
                    LEFT JOIN [DataIntLookup] c ON a.[Status] = c.[Code] and c.[Type] =0 AND c.[YourReference] = 'master'
                    where a.[Blocked]=${AccessData.IsDBNULL(FTTKH, 0)}
                    ${AccessData.IsDBNULL(FFSalesPriceGroup, "") !== ""?`AND a.[Customer Price Group] LIKE N'${FFSalesPriceGroup}'`:``}
                    ${AccessData.IsDBNULL(FFMasterCoverage, "") !== ""?`AND a.[Reminder Terms Code] LIKE N'${AccessData.IsDBNULL(FFMasterCoverage, "")}'`:``}
                    ORDER BY a.[RowID];
                    `;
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
    // const searchListDef2 = (text) => {
    //     setTextSearch(text);
    //     let fp = PageF - 1;
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%', '.*').toLowerCase();
    //             let regex = new RegExp(textData);
    //             return regex.test(te) === true;
    //         });
    //         setListDefFilter(newData);
    //         setListRecord(newData.length);
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if (tr > newData.length) { tr = newData.length; }
    //         setToRecord(tr);
    //     } else {
    //         setListDefFilter(listDef);
    //         setListRecord(listDef.length);
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if (tr > listDef.length) { tr = listDef.length; }
    //         setToRecord(tr);
    //     }
    // }

    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect({});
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

    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }
    const OpenImage = (name) => {
        let ss1 = "CustomerInfo&" + name;
        window.open("/Frames/ImageDisplay/" + ss1 + "/0/0/0", "_blank");
    }

    useEffect(() => {
        if (!isReadyGetList) return;
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, [isReadyGetList]);

    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddBhCustomer
                                idsql={idsql}
                                pwsql={pwsql}
                                initCustomer={initCustomer}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <UpdateBhCustomer
                                idsql={idsql}
                                pwsql={pwsql}
                                initCustomer={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                userID={userID}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteBhCustomer
                                itemSelect={itemSelect}
                                idsql={idsql}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) : (null)}

                        {itemSelect && parseInt(itemSelect.RowID) > 0 && AccessData.IsDBNULL(itemSelect.Picture, "") !== "" ? (
                            <div className='divbutonH bg-[#0F3ED5]' title="Click để mở hình" onClick={debounce(() => { OpenImage(itemSelect.Picture); }, 500)}>
                                <IoMdImages size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter handleFilter={async () => {
                                try {
                                    await GetListDef(1);
                                    ResetValueColumn();
                                    return { status: 'success' }
                                } catch (err) { console.log(err) }
                            }}>
                                <div className="md:flex md:items-center mb-4 w-80">
                                    <div className="md:w-1/3">
                                        <label className="block mb-1 md:mb-0 px-1 text-[13px]">
                                            Khóa:
                                        </label>
                                    </div>
                                    <div className="md:w-2/3">
                                        <div className="relative mt-auto">
                                            <SelectList defaultValue={FTTKH} onChange={setFTTKH} loading={setLoading} idsql={idsql} pwsql={pwsql} strSQL={strSQLFilter}></SelectList>
                                        </div>
                                    </div>
                                </div>
                                {/* <div className="md:flex md:items-center mb-4 w-80">
                                    <div className="md:w-1/3">
                                        <label className="block mb-1 md:mb-0 px-1 text-[13px]">
                                            Tên khách hàng:
                                        </label>
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <input
                                            className="input1 focus:border-[#8ad3fb] focus:border-[2px]"
                                            id="name"
                                            type="text"
                                            value={FFName}
                                            onChange={(e) => setFFName(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="md:flex md:items-center mb-4 w-80">
                                    <div className="md:w-1/3">
                                        <label className="block mb-1 md:mb-0 px-1 text-[13px]">
                                            SĐT:
                                        </label>
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <input
                                            className="input1 focus:border-[#8ad3fb] focus:border-[2px]"
                                            id="phone-no"
                                            type="text"
                                            value={FFPhoneNo}
                                            onChange={(e) => setFFPhoneNo(e.target.value)}
                                        />
                                    </div>
                                </div> */}
                                <div className="md:flex md:items-center mb-4 w-80">
                                    <div className="md:w-1/3">
                                        <label className="block mb-1 md:mb-0 px-1 text-[13px]">
                                            Nhóm giá bán:
                                        </label>
                                    </div>
                                    <div className="md:w-2/3">
                                        <div className="relative mt-auto">
                                            <SelectList defaultValue={FFSalesPriceGroup} onChange={setFFSalesPriceGroup} loading={setLoading} idsql={idsql} pwsql={pwsql} strSQL={strSQLFFSalesPriceGroup}></SelectList>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:flex md:items-center mb-4 w-80">
                                    <div className="md:w-1/3">
                                        <label className="block mb-1 md:mb-0 px-1 text-[13px]">
                                            Tuyến hàng bán:
                                        </label>
                                    </div>
                                    <div className="md:w-2/3">
                                        <div className="relative mt-auto">
                                            <SelectList defaultValue={FFMasterCoverage} onChange={setFFMasterCoverage} loading={setLoading} idsql={idsql} pwsql={pwsql} strSQL={strSQLFFMasterCoverage}></SelectList>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:flex md:items-center mb-4 w-80"></div>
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
                            SumColumn={false}
                            indexCol={true}
                            FixColumn={3}
                            ArrayColumn={{
                                Title: columnNames,
                                Column: ['ReminderTermsCode', 'No', 'Name', 'Name2', 'CustomerTemplateCode', 'CustomerPriceGroup', 'VATRegistrationNo', 'BaseOn', 'Address', 'bSearchCity', 'PhoneNo', 'EMail', 'BirthDate', 'PaymentMethodCode', 'CustomerPostingGroup', 'VATBusPostingGroup', 'PaymentTermsCode', 'BudgetedAmount', 'LocationCode', 'SalespersonCode', 'SearchName', 'No2', 'OurAccountNo', 'PmtDiscountAmount', 'AllowCampaign', 'AllowLineDisc', 'RebateCode', 'Reserve', 'Priority', 'Longitude', 'Latitude', 'Picture', 'Blocked', 'LoginID', 'CreateDate', 'LastUserModified', 'LastDateModified', 'cStatus'],
                                ColumnType: ['', '', '', '', '', '', '', 'checkbox|1', '', '', '', '', 'd', '', '', '', '', 'n|2', '', '', '', '', '', 'n|2', 'checkbox|1', 'checkbox|1', '', 'checkbox|1', 'checkbox|1', '', '', 'img', 'checkbox|1', '', 'd', '', 'd', ''],
                                ColumnClass: ['left-10 min-w-28 max-w-28', 'left-[152px] min-w-24 max-w-24', 'left-[248px]', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Blocked'],
                                Logic: ['=', '=', '=', '=', '=', '=', '=', '='],
                                ValueLogic: [1, 2, 3, 4, 5, 6, 7, 1],
                                Style: ['trSt2', 'trSt3', 'trSt3', 'trSt3', 'trSt3', 'trSt3', 'trSt3', 'trDeleted']
                            }}
                        />

                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
            ) : (null)
            }
            {
                loading === true ? (
                    <Loading />
                ) : (null)
            }
            {
                notic?.result ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                <Notic
                                    type={0}
                                    title={notic.result === "success" ? "Thành công" : "Lỗi"}
                                    content={notic.message}
                                    typeW={notic.result === "success" ? "s" : "e"}
                                    clear={() => setNotic(null)}
                                />
                            </div>
                        </div>
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : null
            }
        </div >
    );
}
