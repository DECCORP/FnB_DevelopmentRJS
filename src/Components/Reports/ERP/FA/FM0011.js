import moment from 'moment';
import AccessData from '../../../../AccessData/AccessData';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { useEffect, useState } from 'react';
import RowInput from '../../../Views/RowInput/RowInput';
import { useAppContext } from '../../../../Context/AppProvider';
import ExcuteFM0011 from '../../../Features/ERP/FA/FM0011/ExcuteFM0011';


export default function FM0011(props) {
    //const codemenu = props.codemenu;
    const scrname = props.scrname;    
    const { setLoading } = useAppContext();
    //const [ResOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [SrcOrder] = useState(props.data.tb[0].SourceCode);    
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [Filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate: moment(new Date()).format('YYYY-MM-DD'),
        FFSourceCode: '',
        FFGLAccount:'',
        FFBalGLAccount:'',
        FFAccountType:'',
        FFAccountNo:'',
    });
    const ResetFilter = async () => {
        setFilters((pre) => ({
            ...pre,
            FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
            FFToDate: moment(new Date()).format('YYYY-MM-DD'),
            FFSourceCode: '',
            FFGLAccount:'',
            FFBalGLAccount:'',
            FFAccountType:'',
            FFAccountNo:'',
        }));
    }
    const ListAccountType = [{ value: '', label: "" },{ value: 0, label: "Tài khoản kế toán" }, { value: 1, label: "Ngân quỹ" }, { value: 2, label: "Khách hàng" },
    { value: 3, label: "Nhà cung cấp" }, { value: 5, label: "Nhân viên" }];
    const handleChange = async (e, type, item) => {
        if (type === 1) {
            setFilters((pre) => ({
                ...pre,
                FFFromDate : moment(e).format('YYYY-MM-DD'),
            }));
        }
        else if (type === 2) {
            setFilters((pre) => ({
                ...pre,
                FFToDate : moment(e).format('YYYY-MM-DD'),
            }));
        }                
        else if (type === 3) {
            setFilters((pre) => ({
                ...pre,
                FFSourceCode: AccessData.IsDBNULL(e, ""),
            }));            
        }            
        else if (type === 4) {
            setFilters((pre) => ({
                ...pre,
                FFGLAccount :AccessData.IsDBNULL(e,""),
            }));
        }              
        else if (type === 5) {
            setFilters((pre) => ({
                ...pre,
                FFBalGLAccount :AccessData.IsDBNULL(e,""),
            }));
        }             
        else if (type === 6) {
            setFilters((pre) => ({
                ...pre,
                FFAccountType :AccessData.IsDBNULL(e,-1),
            }));
        }        
        else if (type === 7) {
            setFilters((pre) => ({
                ...pre,
                FFAccountNo :AccessData.IsDBNULL(e,""),
            }));
        }  
        
    }

    
    const [ListGLAccount, setListGLAccount] = useState([]);    
    const [ListBalGLAccount, setListBalGLAccount] = useState([]);
    const [listEmployee, setListEmployee] = useState([]);
    const [listCustomer, setListCustomer] = useState([]);
    const [listVendor, setListVendor] = useState([]);
    const [listBankAccount, setListBankAccount] = useState([]);
    const [ListSourceCode, setListSourceCode] = useState([]);
    useEffect(() => {
       (async () => {   
           setLoading(true);
           let OSc = "";
           if (SrcOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", SrcOrder.toString(), 0); }
           let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
           if (h) {
               let l = h.value[0];
               setListSourceCode(l);
           }
           OSc = "";
           h = null;
           h = await AccessData.GetListGLAccount(idsql, pwsql, OSc);
           if (h) {
               let l = h.value[0];
               setListGLAccount(l);
               setListBalGLAccount(l);
           }
           OSc = "";
            h = await AccessData.GetListEmployee(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListEmployee(l);
            }
            OSc = "";
            h = await AccessData.GetListCustomer(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListCustomer(l);
            }
            OSc = "";
            h = await AccessData.GetListVendor(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListVendor(l);
            }
            OSc = "";
            h = await AccessData.GetListBankAccount(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListBankAccount(l);
            }

           setLoading(false);
        })();
        // window.addEventListener('keydown', e => {
        // });
    }, []);

    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            <div className='flex flex-wrap min-h-[600px] w-screen overflow-x-hidden py-4 px-1'>
                <div className={`${AccessData.TableFilterReport} w-1/3 max-[899px]:w-full overflow-auto flex flex-col justify-start items-start`}>                    
                    <RowInput valueinput={Filters.FFFromDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 1, kind: 'date', mode: '',
                        title: 'Từ ngày', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFToDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 2, kind: 'date', mode: '',
                        title: 'Đến ngày', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFSourceCode} List={ListSourceCode} type={0} params={{
                        readOnly: false, allowClear: true, type: 3, kind: 'select', mode: 'multiple', showSearch: true,
                        title: 'Chi nhánh', require: "(*)", bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />    
                    <RowInput valueinput={Filters.FFGLAccount} List={ListGLAccount} type={0} params={{
                        readOnly: false, allowClear: true, type: 4, kind: 'select', mode: '', showSearch: true,
                        title: 'Tài khoản', require: "(*)", bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />     
                    <RowInput valueinput={Filters.FFBalGLAccount} List={ListBalGLAccount} type={0} params={{
                        readOnly: false, allowClear: true, type: 5, kind: 'select', mode: '', showSearch: true,
                        title: 'TK Đối ứng', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />   
                    <RowInput valueinput={Filters.FFAccountType} List={ListAccountType} type={0} params={{
                        readOnly: false, allowClear: true, type: 6, kind: 'select', mode: '', showSearch: true,
                        title: 'Loại đối tượng', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFAccountNo} List={Filters.FFAccountType === 0 ? ListGLAccount : Filters.FFAccountType === 1 ? listBankAccount : Filters.FFAccountType === 2 ? listCustomer : Filters.FFAccountType === 3 ? listVendor : Filters.FFAccountType === 5 ? listEmployee : null} type={0} params={{
                        readOnly: false, allowClear: true, type: 7, kind: 'select', mode: 'multiple', showSearch: true,
                        title: 'Đối tượng', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} /> 
                    
                </div>
                <div className={`${AccessData.TableFilterReport} w-1/3 max-[899px]:w-full max-[899px]:h-8 overflow-auto flex flex-col justify-start items-start pl-4`}>
                    <ExcuteFM0011
                        itemSelect={Filters}
                        ResetFilter={ResetFilter}
                    />
                </div>
            </div>
        </div>
    );
}

