import { useState, useEffect } from "react";
import PrintingMonitor from "../Printing/PrintingMonitor";
import MainReport from "./HeaderReport";

export default function Report(props) {
   
    const [Type] = useState(props.type);    
    // const [namereport] = useState(props.namereport);
    // const [codereport] = useState(props.codereport);
    const [params] = useState(props.params);

    const Close = () =>{
        props.Close();
    }
    useEffect(() => {
        (async () => {
        })();
    }, [props]);

    return (
        <PrintingMonitor type={0} Close={Close} Title={props.Title} hidePrint={props.hidePrint} hideExcel={props.hideExcel} mode={props.mode} params={{}}
            ContentShow={
                props.ContentShow && Type === 0 ? (
                    <div className={`flex flex-row flex-wrap px-1 w-[1280px] items-start justify-start content-start overflow-hidden ${props.mode && props.mode!== ""?props.mode:"bg-white" }`}>
                        <div className={`flex flex-row flex-wrap w-full justify-center`}>
                            <MainReport type={0} namereport={props.namereport} codereport={props.codereport} formcodereport={props.formcodereport} SourceType={props.SourceType} params={{}} />
                        </div>
                        <div className={`flex flex-row flex-wrap w-full`}>
                            {props.ContentShow}
                        </div>
                    </div>
                ) : (<></>)
            }
            ContentPrint={
                props.ContentPrint && Type === 0 ? (
                    <div className={`flex flex-row flex-wrap px-1 w-[1040px] items-start justify-start content-start overflow-hidden ${props.mode && props.mode!== ""?props.mode:"bg-white" }`}>
                        <div className={`flex flex-row flex-wrap w-full justify-center`}>
                            <MainReport type={0} namereport={props.namereport} codereport={props.codereport} SourceType={props.SourceType} params={{}} />
                        </div>
                        <div className={`flex flex-row flex-wrap w-full`}>
                            {props.ContentPrint}
                        </div>
                        <div className={`flex flex-row flex-wrap w-full h-40`}>

                        </div>
                    </div>
                ) : (<></>)
            }
            ContentDashBoard={
                props.ContentDashBoard && Type === 0 ? (
                    <div className={`flex flex-row flex-wrap px-1 w-[1280px] items-start justify-start content-start overflow-hidden ${props.mode && props.mode!== ""?props.mode:"bg-white" }`}>
                        <div className={`flex flex-row flex-wrap w-full`}>
                            {props.ContentDashBoard}
                        </div>
                    </div>
                ) : (<></>)
            }
        />
        
    );
}
