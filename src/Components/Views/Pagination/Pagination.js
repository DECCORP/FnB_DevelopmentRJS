import { useEffect } from "react";
import AccessData from "../../../AccessData/AccessData";
import { BsFillSkipBackwardFill, BsFillSkipForwardFill } from "react-icons/bs";

export default function Pagination(props) {
    const type = parseInt(props.type);
    const params = props.params;
    const frRecord = parseInt(props.listpage.frRecord);
    const toRecord = parseInt(props.listpage.toRecord);
    const ListRecord = parseInt(props.listpage.ListRecord);
    const List = props.listpage.List;
    const Listtype = parseInt(props.listpage.Listtype);
    const Nextpage = parseInt(props.listpage.PageF)+1;
    const Previouspage = parseInt(props.listpage.PageF)-1;
    const HandlerPagination2 = (pagenumber,item,listtype) => {
        props.HandlerPagination(pagenumber,item,listtype);
    }


    useEffect(() => {
        //GetMenu();
    }, []);
    return (
        type === 0 ? (
            <div className={`${params.bgstyle1 !== "" ? params.bgstyle1 : "divPagination"}`}>   
                {ListRecord < 1 ? (
                    <>
                        <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "divbutonPag border-l border-[#3590d2]"}`}></div>
                        <p className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "pPagination"}`}>{"No record "}</p>
                        <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "divbutonPag border-r border-[#3590d2]"}`}></div>
                    </>                    
                ) : (
                    <>
                        <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "divbutonPag bg-[#3590d2] cursor-pointer"}`} title='Next' onClick={() => { HandlerPagination2(Previouspage, List, Listtype) }}>
                            <BsFillSkipBackwardFill size={14} color='#fff' />
                        </div>
                        <p className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "pPagination"}`}>{"Show record " + AccessData.FormatCurrency(frRecord, 0, ',') + "-" + AccessData.FormatCurrency(toRecord, 0, ',') + "/" + AccessData.FormatCurrency(ListRecord, 0, ',')}</p>
                        <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "divbutonPag bg-[#3590d2] cursor-pointer"}`} title='Previous' onClick={() => { HandlerPagination2(Nextpage, List, Listtype) }}>
                            <BsFillSkipForwardFill size={14} color='#fff' />
                        </div>
                    </>
                )}                
            </div>
        ) : (
            type === 1 ? (
                <div className={`${params.bgstyle1 !== "" ? params.bgstyle1 : "flex h-7 items-center border-b border-t border-gray-400 bg-slate-300"}`}>                    
                    {ListRecord < 1 ? (
                        <>
                            <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "divbutonPag border-l border-gray-400 bg-slate-300]"}`}></div>
                            <p className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "text-[10px] text-black font-medium px-1"}`}>{"No record "}</p>
                            <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "divbutonPag border-r border-gray-400 bg-slate-300"}`}></div>
                        </>
                    ) : (
                        <>
                            <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex w-7 h-7 items-center justify-center rounded-sm bg-gray-400 cursor-pointer"}`} title='Next' onClick={() => { HandlerPagination2(Previouspage, List, Listtype) }}>
                                <BsFillSkipBackwardFill size={14} color='#fff' />
                            </div>
                            <p className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "text-[10px] text-black font-medium px-1"}`}>{AccessData.FormatCurrency(frRecord, 0, ',') + "-" + AccessData.FormatCurrency(toRecord, 0, ',') + "/" + AccessData.FormatCurrency(ListRecord, 0, ',')}</p>
                            <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "flex w-7 h-7 items-center justify-center rounded-sm bg-gray-400 cursor-pointer"}`} title='Previous' onClick={() => { HandlerPagination2(Nextpage, List, Listtype) }}>
                                <BsFillSkipForwardFill size={14} color='#fff' />
                            </div>
                        </>
                    )}                    
                </div>
            ) : (<></>)
        )
    );
}
