import React, { useState } from "react";//, useEffect
import { GrClose } from "react-icons/gr";

export default function FrameReport(props) {
   
    const [Type] = useState(props.type);    
    const [params] = useState(props.params);
    const [titleFrame] = useState(props.Title);

    const [src] = useState(props.src);
    const Close = () =>{
        props.Close();
    }
    // useEffect(() => {
    //     (async () => {
    //     })();
    // }, []);

    return (
        Type === 0 ? (
            <div className={`${params.div1  && params.div1  !== "" ? params.div1  : "modaldiv3"}`}>
                <div className={`${params.div2 && params.div2 !== "" ? params.div2 : "flex items-start justify-between p-1 border-b border-solid border-[#dddeeb] rounded-t"}`}>
                    <h3 className={`${params.h3 && params.h3 !== "" ? params.h3 : "text-lg max-[700px]:text-sm font-bold"}`}>{titleFrame}</h3>
                    <button className={`${params.btn && params.btn !== "" ? params.btn : "btnCloseModal"}`}
                        onClick={() => { Close() }}><GrClose size={18} color={"#787878"} />
                    </button>
                </div>
                <div className={`${params.div4 && params.div4 !== "" ? params.div4 : "relative flex h-[calc(100vh-40px)] overflow-x-auto items-center justify-start w-[calc(100vw-5px)] flex-wrap"}`}>
                    <iframe id="iFrameExample" className={`flex items-center justify-center 
                        ${params.height && params.height !== "" ? params.height : "h-full"}
                        ${params.width && params.width !== "" ? params.width : "w-full"}
                        `}
                        src={src}>
                    </iframe>
                </div>
            </div>

        ) : (<></>)
        
    );
}
