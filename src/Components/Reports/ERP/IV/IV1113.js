import moment from 'moment';
import AccessData from '../../../../AccessData/AccessData';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { useEffect, useState } from 'react';
import RowInput from '../../../Views/RowInput/RowInput';
import { useAppContext } from '../../../../Context/AppProvider';
import ExcuteIV1113 from '../../../Features/ERP/IV/IV1113/ExcuteIV1113';

export default function IV1113(props) {
    //const codemenu = props.codemenu;
    const scrname = props.scrname;
    const { setLoading } = useAppContext();
    const [ResOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [SrcOrder] = useState(props.data.tb[0].SourceCode);
    const [LocationOrder] = useState(props.data.tb[0].LocationCode);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [Filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate: moment(new Date()).format('YYYY-MM-DD'),
        FFSourceCode: '',
        FFRespon: '',
        FFLocationCode: '',
        FFCategory: '',
        FFItemNo: '',
        FFLotNo: '',
        FFVariant: ''
    });
    const ResetFilter = async () => {
        setFilters((pre) => ({
            ...pre,
            FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
            FFToDate: moment(new Date()).format('YYYY-MM-DD'),
            FFSourceCode: '',
            FFRespon: '',
            FFLocationCode: '',
            FFCategory: '',
            FFItemNo: '',
            FFLotNo: '',
            FFVariant: ''
        }));
    }
    const handleChange = async (e, type, item) => {
        if (type === 1) {
            setFilters((pre) => ({
                ...pre,
                FFFromDate: moment(e).format('YYYY-MM-DD'),
            }));
        }
        else if (type === 2) {
            setFilters((pre) => ({
                ...pre,
                FFToDate: moment(e).format('YYYY-MM-DD'),
            }));
        }
        else if (type === 3) {
            setFilters((pre) => ({
                ...pre,
                FFSourceCode: AccessData.IsDBNULL(e, ""),
                FFRespon: ""
            }));
            let OSc = "";
            if (ResOrder.toString().length > 0) { 
                OSc = AccessData.CheckRangeLike(" AND ", "e.Code", ResOrder.toString(), 0); 
                OSc += AccessData.CheckRangeLike(" AND ", "e.[Source Code]",AccessData.IsDBNULL(e, ""), 0); 
            }
            let h = null;
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            }
        }
        else if (type === 4) {
            setFilters((pre) => ({
                ...pre,
                FFRespon: AccessData.IsDBNULL(e, ""),
                FFLocationCode: ''
            }));
            let OSc = "";
            if (LocationOrder.toString().length > 0) { 
                OSc = AccessData.CheckRangeLike(" AND ", "r.Code", LocationOrder.toString(), 0); 
                OSc += AccessData.CheckRangeLike(" AND ", "r.[Source Code]",AccessData.IsDBNULL(Filters.FFSourceCode, ""), 0); 
                OSc += AccessData.CheckRangeLike(" AND ", "r.[Responsibility Center]",AccessData.IsDBNULL(e, ""), 0); 
            }
            let h = null;
            h = await AccessData.GetListLocation(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListLocation(l);
            }
        }        
        else if (type === 5) {
            setFilters((pre) => ({
                ...pre,
                FFLocationCode: AccessData.IsDBNULL(e, ""),
            }));
        }
        else if (type === 6) {
            setFilters((pre) => ({
                ...pre,
                FFCategory: AccessData.IsDBNULL(e, ""),
            }));
        }
        else if (type === 7) {
            setFilters((pre) => ({
                ...pre,
                FFItemNo: AccessData.IsDBNULL(e, ""),
            }));
        }
        else if (type === 8) {
            setFilters((pre) => ({
                ...pre,
                FFLotNo: AccessData.IsDBNULL(e, ""),
            }));
        }
    }
    const GetListItemCategory = async () => {
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Item Category] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description + " " + item.Code,
                    value: item.Code,
                    item: item
                }));
                setListCategory(ListData);
            }
        }
    }
    const GetListItem = async (optw) => {
        let strSQL = `SELECT a.[RowID],a.[No_] [No],a.[No_ 2] [No2],a.[Name],a.[Description],a.[Description 2] [Description2],a.[Account Type] [AccountType],a.[Search Name] 
                [SearchName],a.[Base Unit of Measure] [BaseUnitofMeasure],a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure, 
                a.[Inventory Posting Group] [InventoryPostingGroup],a.[Item Category Code] [ItemCategoryCode],a.[Product Group Code] [ProductGroupCode]
                FROM [Item] a
                WHERE a.[Blocked]=0 ${optw} ORDER BY a.[No_];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name + " " + item.No,
                    value: item.No,
                    item: item
                }));
                setListItem(ListData);
            }
        }
    }


    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const [ListItem, setListItem] = useState([]);
    const [ListCategory, setListCategory] = useState([]);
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

            await GetListItem("");
            await GetListItemCategory();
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
                        title: 'Từ ngày', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFToDate} List={null} type={0} params={{
                        readOnly: false, allowClear: false, type: 2, kind: 'date', mode: '',
                        title: 'Đến ngày', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFSourceCode} List={ListSourceCode} type={0} params={{
                        readOnly: false, allowClear: true, type: 3, kind: 'select', mode: '', showSearch: true,
                        title: 'Chi nhánh', require: "(*)", bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFRespon} List={ListRespon} type={0} params={{
                        readOnly: false, allowClear: true, type: 4, kind: 'select', mode: '', showSearch: true,
                        title: 'TTPP', require: "(*)", bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFLocationCode} List={ListLocation} type={0} params={{
                        readOnly: false, allowClear: true, type: 5, kind: 'select', mode: '', showSearch: true,
                        title: 'Kho', require: "(*)", bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFCategory} List={ListCategory} type={0} params={{
                        readOnly: false, allowClear: true, type: 6, kind: 'select', mode: 'multiple', showSearch: true,
                        title: 'Phân loại', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFItemNo} List={ListItem} type={0} params={{
                        readOnly: false, allowClear: true, type: 7, kind: 'select', mode: 'multiple', showSearch: true,
                        title: 'Hàng hóa', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: '', inputstyle: ''
                    }} HandlerChange={handleChange} />
                    <RowInput valueinput={Filters.FFLotNo} List={ListItem} type={0} params={{
                        readOnly: false, allowClear: false, type: 8, kind: 'input', mode: '',
                        title: 'Số lô', bgstyle1: 'div21', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2 ', borderfull: 'border rounded-md', inputstyle: ''
                    }} HandlerChange={handleChange} />

                </div>
                <div className={`${AccessData.TableFilterReport} w-1/3 max-[899px]:w-full max-[899px]:h-8 overflow-auto flex flex-col justify-start items-start pl-4`}>
                    <ExcuteIV1113
                        itemSelect={Filters}
                        ResetFilter={ResetFilter}
                    />
                </div>
            </div>
        </div>
    );
}

