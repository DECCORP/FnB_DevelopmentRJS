import React, { useEffect } from "react";
import { debounce } from "lodash";
import { CiLight,CiDark } from "react-icons/ci";
import { LiaToggleOffSolid,LiaToggleOnSolid } from "react-icons/lia";


export default function ToggleMode(props) {

    useEffect(() => {
        (async () => {
        })();
    }, [props]);

    return (
        <>
            {props.type === 0 ? (
                <div className='flex flex-row w-full justify-end item-center'>
                    <div className='flex flex-row pt-[2px] cursor-pointer' title="Light" onClick={debounce(() => { props.handleClick(0); }, 300)}>
                        <CiLight size={20} className={`${props.mode === 0 ? `text-black` : `text-gray-500`}`} />
                    </div>
                    <div className='flex flex-row px-2'>
                        {props.mode === 1 ?
                            <LiaToggleOnSolid size={26} className={`text-gray-200`} />
                            :
                            <LiaToggleOffSolid size={26} className={`text-black`} />
                        }
                    </div>
                    <div className='flex flex-row pt-[2px] cursor-pointer' title="Dark" onClick={debounce(() => { props.handleClick(1); }, 300)}>
                        <CiDark size={20} className={`${props.mode === 1 ? `text-gray-100` : `text-gray-300`}`} />
                    </div>
                </div>
            ) : (<></>)}
        </>
    );
}
