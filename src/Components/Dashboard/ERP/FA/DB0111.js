import moment from 'moment';
import AccessData from '../../../../AccessData/AccessData';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { useEffect, useState } from 'react';
import RowInput from '../../../Views/RowInput/RowInput';
import { useAppContext } from '../../../../Context/AppProvider';
import ExcuteDB0111 from '../../../Features/ERP/FA/DB0111/ExcuteDB0111';
//import ExcuteFM0900 from '../../../Features/ERP/FA/FM0900/ExcuteFM0900';



//Đề nghị thanh toán
export default function DB0111(props) {
    //const codemenu = props.codemenu;
    const scrname = props.scrname;    
    const { setLoading } = useAppContext();
    //const [ResOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [SrcOrder] = useState(props.data.tb[0].SourceCode);    
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [Filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate:moment(new Date()).format('YYYY-MM-DD'),
        FFSourceCode: '',
        FFType: 0,
    });
    const ResetFilter = async () =>{
        setFilters((pre) => ({
            ...pre,
            FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
            FFToDate: moment(new Date()).format('YYYY-MM-DD'),
            FFSourceCode: '',
            FFType: 0,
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
                FFType: parseInt(AccessData.IsDBNULL(e, 0)),
            }));            
        }              
    }
    const ListType = [{ value: 0, label: "Tháng" }, { value: 1, label: "Năm" }];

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
                    <RowInput valueinput={Filters.FFSourceCode} List={ListSourceCode} type={0} params={{
                        readOnly: false, allowClear: true, type: 3, kind: 'select', mode: '', showSearch: true,
                        title: 'Công ty', require: "(*)", bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />   
                    <RowInput valueinput={Filters.FFType} List={ListType} type={0} params={{
                        readOnly: false, allowClear: true, type: 4, kind: 'select', mode: '', showSearch: true,
                        title: 'Loại', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />  
                    <RowInput valueinput={Filters.FFFromDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 1, kind: 'date', mode: '',
                        title: 'Từ ngày', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFToDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 2, kind: 'date', mode: '',
                        title: 'Đến ngày', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />       
                </div>
                <div className={`${AccessData.TableFilterReport} w-1/3 max-[899px]:w-full max-[899px]:h-8 overflow-auto flex flex-col justify-start items-start pl-4`}>
                    <ExcuteDB0111
                        itemSelect={Filters}
                        ResetFilter={ResetFilter}
                    />
                </div>
            </div>
        </div>
    );
}

