import moment from 'moment';
import AccessData from '../../../../AccessData/AccessData';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { useEffect, useState } from 'react';
import RowInput from '../../../Views/RowInput/RowInput';
import { useAppContext } from '../../../../Context/AppProvider';
import ExcuteFM0908 from '../../../Features/ERP/FA/FM0908/ExcuteFM0908';


export default function FM0908(props) {
    //const codemenu = props.codemenu;
    const scrname = props.scrname;    
    const { setLoading } = useAppContext();
    //const [ResOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [SrcOrder] = useState(props.data.tb[0].SourceCode);    
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [Filters, setFilters] = useState({
        FFBefFromDate: moment(new Date()).subtract(1, 'years').format('YYYY-01-01'),
        FFBefToDate: moment(new Date()).subtract(1, 'years').format('YYYY-12-31'),
        FFFromDate: moment(new Date()).format('YYYY-01-01'),
        FFToDate: moment(new Date()).format('YYYY-12-31'),
        FFSourceCode: '',
    });
    const ResetFilter = async () => {
        setFilters((pre) => ({
            ...pre,
            FFBefFromDate: moment(new Date()).subtract(1, 'years').format('YYYY-01-01'),
            FFBefToDate: moment(new Date()).subtract(1, 'years').format('YYYY-12-31'),
            FFFromDate: moment(new Date()).format('YYYY-01-01'),
            FFToDate: moment(new Date()).format('YYYY-12-31'),
            FFSourceCode: '',
        }));
    }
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
                FFBefFromDate : moment(e).format('YYYY-MM-DD'),
            }));
        }                
        else if (type === 5) {
            setFilters((pre) => ({
                ...pre,
                FFBefToDate : moment(e).format('YYYY-MM-DD'),
            }));            
        }      
        
    }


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
                    <RowInput valueinput={Filters.FFBefFromDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 4, kind: 'date', mode: '',
                        title: 'Từ ngày (kỳ trước)', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFBefToDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 5, kind: 'date', mode: '',
                        title: 'Đến ngày (kỳ trước)', bgstyle1: 'div21', bgstyle2: 'divtitle1', titlestyle: '', bgstyle3: 'divinputstyle1', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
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
                    
                </div>
                <div className={`${AccessData.TableFilterReport} w-1/3 max-[899px]:w-full max-[899px]:h-8 overflow-auto flex flex-col justify-start items-start pl-4`}>
                    <ExcuteFM0908
                        itemSelect={Filters}
                        ResetFilter={ResetFilter}
                    />
                </div>
            </div>
        </div>
    );
}

