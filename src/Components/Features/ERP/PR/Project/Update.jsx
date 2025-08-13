import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
//import { getEndOfMonth } from '../../../../Helpers/filterHelpers';
import moment from 'moment';
import { useAppContext } from '../../../../../Context/AppProvider';
import RowInput from '../../../../Views/RowInput/RowInput';
import { RiEdit2Line } from 'react-icons/ri';

function Update({
    ReloadDataSelected,
    GetListDef,
    itemSelect,
    PageF
}) {
    const { id, pw,UserID } = useLocation().state.params.tb[0];

    const now = moment(new Date()).format('yyyy-MM-DD');
    //const [item, setItem] = useState(initState);
    const { setLoading, setNotic } = useAppContext();
    // const [RowIDNoSeriesLine, setRowIDNoSeriesLine] = useState(0);
    // const [NoSeriesLine, setNoSeriesLine] = useState('');
    const [Name, setName] = useState('');
    const [AccountType, setAccountType] = useState(1);
    const [Description, setDescription] = useState('');
    const [SearchDescription, setSearchDescription] = useState('');
    const [Investor, setInvestor] = useState('');
    const [BilltoCustomerNo, setBilltoCustomerNo] = useState('');
    const [StartingDate, setStartingDate] = useState(now);
    const [EndingDate, setEndingDate] = useState(now);
    // const [SourceCode, setSourceCode] = useState('');
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    const [LoginID] = useState(UserID);
    const [BilltoName, setBilltoName] = useState('');
    const [ProjectPostingGroup, setProjectPostingGroup] = useState('');
    const [RowID, setRowID] = useState(0);
    const [No, setNo] = useState('');
    // const [Totaling, setTotaling] = useState('');
    // const [Description3, setDescription3] = useState('');
    // const [CreationDate, setCreationDate] = useState('');
    // const [CompletionDate, setCompletionDate] = useState('');
    // const [Deadline, setDeadline] = useState('');
    // const [Status, setStatus] = useState('');
    // const [Blocked, setBlocked] = useState(0);
    // const [LastDateModified, setLastDateModified] = useState('');
    // const [VendorNo, setVendorNo] = useState('');
    // const [Contact, setContact] = useState('');
    // const [VATBusPostingGroup, setVATBusPostingGroup] = useState('');
    // const [Type, setType] = useState('');
    // const [TypeName, setTypeName] = useState('');
    // const [SystemDate, setSystemDate] = useState('');
    // const [OpenDate, setOpenDate] = useState('');
    // const [ProfileAmount, setProfileAmount] = useState(0);
    // const [SumProfAmt, setSumProfAmt] = useState(0);
    // const [tabLine, setTabLine] = useState(1);
    // const [Comments, setComments] = useState('');
    // const [CurCode, setCurCode] = useState('');
    // const [CurFactor, setCurFactor] = useState('');
    // const [Duration, setDuration] = useState(0);
    // const [VATBaseAmount, setVATBaseAmount] = useState(0);
    // const [VATAmount, setVATAmount] = useState(0);


    const handleClear = () => {
       // setItem(initState);
        //setNoSeriesLine('');
        setName(AccessData.IsDBNULL(itemSelect.Name,""));
        setAccountType(AccessData.IsDBNULL(itemSelect.AccountType,0));
        setDescription(AccessData.IsDBNULL(itemSelect.Description,""));
        setSearchDescription(AccessData.IsDBNULL(itemSelect.SearchDescription,""));
        setBilltoCustomerNo(AccessData.IsDBNULL(itemSelect.BilltoCustomerNo,""));
        setStartingDate(moment(itemSelect.StartingDate).format('yyyy-MM-DD'));
        setEndingDate(moment(itemSelect.EndingDate).format('yyyy-MM-DD'));
        setInvestor(AccessData.IsDBNULL(itemSelect.Investor,""));
        // setSourceCode(AccessData.IsDBNULL(itemSelect.SourceCode,""));
        // setResponsibilityCenter(AccessData.IsDBNULL(itemSelect.ResponsibilityCenter,""));
        setProjectPostingGroup(AccessData.IsDBNULL(itemSelect.ProjectPostingGroup,""));
        setRowID(AccessData.IsDBNULL(itemSelect.RowID,0));
        setNo(AccessData.IsDBNULL(itemSelect.No,""));
        //setLoginID(userID);
        //setTotaling('');
        //setDescription3('');
        //setCreationDate(now);
        // setCompletionDate(now);
        // setDeadline('');
        // setStatus(0);
        // setBlocked(0);
        // setLastDateModified(now);
        // setVendorNo('');
        //setContact('');
        // setType(0);
        // setDuration(0);
        // setVATBaseAmount(0);
        // setVATAmount(0);
        // setNoSeriesLine('');
        // setVATBusPostingGroup('');
        // setCurCode('');
        // setCurFactor(0);
    };

    const HandlerRowInputChange = (value, type, item) => {
        // if (type === 1) {
        //     if(item){
        //         let t=item.item;
        //         setRowIDNoSeriesLine(AccessData.IsDBNULL(t.RowID,0));
        //         setNoSeriesLine(AccessData.IsDBNULL(value, ""));
        //         setSourceCode(AccessData.IsDBNULL(t.SourceCode, ""));
        //         setResponsibilityCenter(AccessData.IsDBNULL(t.ResponsibilityCenter, ""));
        //     }
        // }
        // else 
        if (type === 2) {
            setAccountType(AccessData.IsDBNULL(value, 0));
        }
        else if (type === 3) {
            setName(AccessData.IsDBNULL(value,""))
        }
        else if (type === 4) {
            if(item){
                let t = item.item;
                setInvestor(value);
                setBilltoCustomerNo(value);
                setBilltoName(AccessData.IsDBNULL(t.Name,''));
            }
        }
        else if (type === 5) {
            setSearchDescription(AccessData.IsDBNULL(value, ""));
        }
        else if (type === 6) {
            setDescription(AccessData.IsDBNULL(value,""))
        }
        else if (type === 7) {
            setStartingDate(moment(value).format('yyyy-MM-DD'));
        }
        else if (type === 8) {
            setEndingDate(moment(value).format('yyyy-MM-DD'));
        }
    }

    const handleSubmit = async () => {
        setLoading(true);
        //validate               
        let check = 0;
        let error = ''; 
        if (RowID < 1 || No.toString().length < 1 || No.toString() === "") {
            check = 1;
            error += 'Bạn chưa chọn dự án để cập nhật!!!\r\n';
        } else if (itemSelect.Status > 1) {
            check = 1;
            error += 'Trạng thái dự án không thể cập nhật!!!\r\n';
        } 
        else if(Name.toString().length < 1 || Name.toString()===""){
            check = 1;
            error += 'Bạn chưa nhập tên!!!\r\n';
        }  
        else if(Name.toString().length > 100){
            check = 1;
            error += 'Bạn chưa nhập tên vượt quá 100 ký tự cho phép!!!\r\n';
        }  
        else if(Investor.toString().length < 1 || Investor.toString()===""){
            check = 1;
            error += 'Bạn chưa chọn nhà đầu tư!!!\r\n';
        }
        else if(SearchDescription.toString().length > 50) {
            check = 1;
            error += 'Bạn đã nhập tìm kiếm vượt quá 50 ký tự cho phép!!!\r\n';
        } 
        else if(Description.toString().length > 250) {
            check = 1;
            error += 'Bạn đã nhập ghi chú vượt quá 250 ký tự cho phép!!!\r\n';
        } 

        if (check >0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            let strSQL = `UPDATE [Project] SET [Project Posting Group] = N'${ProjectPostingGroup}', 
                    [Name] = N'${Name}',
                    [Account Type]=${AccountType},
                    [Description] = N'${Description}',
                    [Search Description] = N'${SearchDescription}',
                    [Bill-to Customer No_] = N'${BilltoCustomerNo}',
                    [Starting Date]= CONVERT(DATETIME,'${StartingDate}'),
                    [Ending Date]= CONVERT(DATETIME,'${EndingDate}'),
                    [Last Date Modified] = '${now}',
                    [Investor] = N'${Investor}',
                    [Login ID] = N'${LoginID}',
                    [Bill-to Name] = N'${BilltoName}'
                    WHERE [No_] = N'${No}' AND [RowID]=${RowID};`;
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF);
                setNotic({
                    result: 'success',
                    message: `Bạn đã cập nhật ${No} thành công!!!`,
                });
                await ReloadDataSelected(No);
                handleClear();
                setLoading(false);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    // const [listNoSeriesLine, setListNoSeriesLine] = useState([]);
    // const GetListNoSeriesLine = async () => {
    //     setLoading(true);
    //     let strSQL = " SELECT l.[RowID],l.[Code],l.[Starting No_] StartingNo,l.[Description],l.[Source Code] SourceCode,l.[Responsibility Center] ResponsibilityCenter FROM [No_ Series Line] l JOIN [Number Sequence] s ON l.[Series Code]=s.[Project] ";
    //     let h = await AccessData.GetDataTable(id, pw, strSQL);
    //     if (h) {
    //         let list = h.value[0];
    //         if (list.length > 0) {
    //             const ListData = list.map((item) => ({
    //                 item: item,
    //                 label: item.StartingNo + " " + item.Description + " " + item.Code,
    //                 value: item.Code
    //             }));
    //             setListNoSeriesLine(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    const [listDataType, setListDataType] = useState([]);
    const GetListDataInt = async () => {
        setLoading(true);
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
            FROM [DataIntLookup] d 
            WHERE d.[YourReference] = N'PRJ'
            ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (h) {
            let list = h.value[0];
            let newdt = list.filter((item) => {
                return parseInt(item.Type) === 1;
            }).map((item) => ({
                label: item.Description,
                value: parseInt(item.Code)
            }));
            setListDataType(newdt);
        }
        setLoading(false);
    }
    const [listInvestor, setListInvestor] = useState([]);
    const GetListInvestor = async () => {
        setLoading(true);
        let strSQL = `SELECT r.[RowID],r.[No_] [Code],r.[Name],r.[Address] [Address],r.[Phone No_] [PhoneNo],r.[Search Name] [SearchName],r.[Base On] [BaseOn],r.[Caution],
            r.[Reminder Terms Code] [ReminderTermsCode],r.[Customer Price Group] [CustomerPriceGroup],r.[Location Code] [LocationCode],r.[VAT Bus_ Posting Group] [VATBusPostingGroup],r.[Budgeted Amount] [BudgetedAmount],
            r.[Currency Code] [CurrencyCode], r.[Customer Template Code] [CustomerTemplateCode],r.[Customer Posting Group] [CustomerPostingGroup],r.[Payment Terms Code] [PaymentTermsCode],r.[Payment Method Code] [PaymentMethodCode] 
            FROM [Customer] r 
            WHERE r.[Blocked] = 0;`;
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (h) {
            let list = h.value[0];
            if (list.length > 0) {
                const ListData = list.map((item) => ({
                    label: item.Name + " " + item.Code ,
                    value: item.Code,
                    item:item
                }));
                setListInvestor(ListData);
            }
        }
        setLoading(false);
    }
    const LoadData = async () =>{
        //await GetListNoSeriesLine();
        await GetListDataInt();
        await GetListInvestor();
        handleClear();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
                    opens="edit-shop"
                ></Modal.Open>
                <Modal.Body
                    name="edit-shop"
                    title={"Chỉnh sửa dự án #" + AccessData.IsDBNULL(itemSelect.No,"")}
                    closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
                        {/* <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={NoSeriesLine} List={listNoSeriesLine} type={0} params={{
                                readOnly: false, allowClear: false, type: 1, kind: 'selectwitem', id: 'RowI1', mode: '', showSearch: true,
                                title: 'Loại dự án', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> */}
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={AccountType} List={listDataType} type={0} params={{
                                readOnly: false, allowClear: false, type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                                title: '?Dự án:', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Name} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', showSearch: true,
                                title: 'Tên, nội dung:', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Investor} List={listInvestor} type={0} params={{
                                readOnly: false, allowClear: false, type: 4, kind: 'selectwitem', id: 'RowI4', mode: '', showSearch: true,
                                title: 'Chủ đầu tư:', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={SearchDescription} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', showSearch: true,
                                title: 'Tìm kiếm:', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 6, kind: 'textarea', id: 'RowI6', mode: '', showSearch: true,
                                title: 'Ghi chú:', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={StartingDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 7, kind: 'date', id: 'RowI7', mode: '', showSearch: true,
                                title: 'Ngày bắt đầu:', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={EndingDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 8, kind: 'date', id: 'RowI8', mode: '', showSearch: true,
                                title: 'Ngày kết thúc:', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Update;
