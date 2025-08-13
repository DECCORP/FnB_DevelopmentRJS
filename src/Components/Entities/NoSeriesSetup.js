import {useEffect, useState} from 'react';
import AccessData from '../../AccessData/AccessData';
import Button from '../Views/Button/Button';
import HeaderPage from '../Views/Menu/HeaderPage';
import { BsArrowClockwise } from 'react-icons/bs';
import { useAppContext } from '../../Context/AppProvider';
import RowInput from '../Views/RowInput/RowInput';
import TabContent from '../Views/TabContent/TabContent';
import { RiEdit2Line } from 'react-icons/ri';
import { debounce } from 'lodash';
import NoSeriesLine from '../EntityDetails/NoSeriesLine/NoSeriesLine';
import NoSeriesSetupUpdate from '../Features/NoSeriesSetup/NoSeriesSetupUpdate';
import NoSeriesSetupDelete from '../Features/NoSeriesSetup/NoSeriesSetupDelete';
export default function NoSeriesSetup(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;     
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [Tabview,setTabview] = useState('g');    
    const {setLoading} = useAppContext();

    const [listDef, setListDef] = useState([]);  
    const GetListDef = async () =>{
        setLoading(true);
        let strSQL = `SELECT * FROM [Number Sequence];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            setListDef(list);              
        }
        setLoading(false);        
    }

    const [SeriesSelect, setSeriesSelect]=useState({
        ColumnName:'',
        ColumnValue:'',
    });
    const RollBackMainPage = async () => {
        setTabview("g");
        setSeriesSelect((pre) => ({
            ...pre,
            ColumnName: '',
            ColumnValue: '',
        }));
    }
    const OpenDetail = async (ColumnName,ColumnValue) => {
        setSeriesSelect(null);
        setSeriesSelect((pre) => ({
            ...pre,
            ColumnName: ColumnName,
            ColumnValue: ColumnValue,
        }));
        setTabview("d");
    }
    const ReloadDataSelected = async (colName) => {
        setLoading(true);
        setSeriesSelect(null);
        setListDef(null);
        let strSQL = `SELECT * FROM [Number Sequence];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list && list.length >0) {
                let item = list[0];
                setListDef(list);
                setSeriesSelect((pre) => ({
                    ...pre,
                    ColumnName: colName,
                    ColumnValue: item[colName],
                }));
            }
        }
        setLoading(false);
    }




    useEffect(() => {   
        (async () => {
            await GetListDef();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })(); 
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#ddeeff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={GetListDef} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
                            icon={<BsArrowClockwise size={18} color='#fff' />} />
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}>
                        <div className="flex flex-row flex-wrap w-full">
                            {listDef && listDef.length > 0 ?
                                listDef.map((item, rowIndex) =>
                                    Object.entries(item).map(([key, val], colIndex) => (
                                        <div className="div4 px-1 justify-center items-center ">
                                            <RowInput
                                                valueinput={val}
                                                List={null}
                                                type={0}
                                                params={{
                                                    readOnly: true,
                                                    allowClear: false,
                                                    type: 1,
                                                    kind: 'input',
                                                    mode: '',
                                                    id: `${key}-${val}`,
                                                    title: key,
                                                    bgstyle1: 'flex flex-row flex-wrap md:items-end w-full',
                                                    bgstyle2: 'divtitle1_2',
                                                    titlestyle: 'block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-wrap font-medium',
                                                    bgstyle3: 'divinputstyle1_2',
                                                    borderfull: 'border border-r-0 rounded-md rounded-br-none rounded-tr-none',
                                                    inputstyle: ''
                                                }}
                                            />
                                            <div className="flex flex-row flex-wrap justify-center items-center w-7 h-[30px] bg-white rounded-md rounded-bl-none rounded-tl-none border-[#d6d6d6] border border-l-0 cursor-pointer" 
                                                onClick={debounce(()=>{OpenDetail(key,val);},300)}>
                                                <RiEdit2Line size={16} className="text-[#d5d5d5] hover:text-[#5f5f5f]"/>
                                            </div>
                                        </div>
                                    ))
                                )
                                : <></>
                            }
                        </div>
                    </div>
                </div>            
            ) : (null)}   
            {SeriesSelect && SeriesSelect.ColumnName!=="" && Tabview === "d" ? (
                 <>
                    <div className="flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1 content-start">
                        <div className="flex flex-wrap w-screen items-center py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/> 
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    <NoSeriesSetupUpdate
                                        ReloadDataSelected={ReloadDataSelected}
                                        listDef={listDef}
                                        GetListDef={GetListDef}
                                        ColumnName={SeriesSelect.ColumnName}
                                        ColumnValue={SeriesSelect.ColumnValue}
                                    />
                                    <NoSeriesSetupDelete
                                        RollBackMainPage={RollBackMainPage}
                                        listDef={listDef}
                                        GetListDef={GetListDef}
                                        ColumnName={SeriesSelect.ColumnName}
                                        ColumnValue={SeriesSelect.ColumnValue}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={AccessData.IsDBNULL(SeriesSelect.ColumnName, '') + ": " + AccessData.IsDBNULL(SeriesSelect.ColumnValue, '')} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                Content={<></>}
                            />
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Chi tiết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <NoSeriesLine
                                            ColumnName={SeriesSelect.ColumnName}
                                            docNo={SeriesSelect.ColumnValue}
                                        />
                                    </div>
                                } />
                        </div>
                        
                    </div>
                </>
            ) : (<></>)}

        </div>
    );
}

