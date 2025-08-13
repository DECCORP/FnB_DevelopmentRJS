import React, { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//  import { GrClose } from "react-icons/gr";
//import { IoIosTrash } from "react-icons/io";
//import { FaEye, FaDownload } from "react-icons/fa";
//import { MdOutlineFileUpload } from "react-icons/md";
//  import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//  import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
//import { CiFileOn } from "react-icons/ci";
import { debounce } from "lodash";
import { MdClose } from "react-icons/md";
import { RiEdit2Line } from "react-icons/ri";
import { IoIosTrash } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { BsArrowClockwise } from "react-icons/bs";
//import { useNavigate} from "react-router-dom";
//import FileSaver from 'file-saver';


export default function Button(props) {
    const [params, setParams] = useState(props.params);
    const [type, setType] = useState(props.type);
    const [item, setItem] = useState(props.item);
    const [hide, setHide] = useState(props.hide);
    const [title, setTitle] = useState(props.title);

    const ButtonClick = async (iitem) => {
        await props.HandleButtonClick(iitem);
    }


    useEffect(() => {
        setParams(props.params);
        setType(props.type);
        setItem(props.item);
        setHide(props.hide);
        setTitle(props.title);
        (async () => {
        })();
    }, [props.type]);

    return (
        <>
            {type === 0 && hide === false ? (
                <div className={`flex mx-1 mb-1 items-center justify-center cursor-pointer 
                        ${params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"} 
                        ${params.bgstyle1 !== "" ? params.bgstyle1 : ""} 
                        ${params.wh !== "" ? params.wh : "w-7 h-7"}`}
                    title={title} onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    {props.icon}
                </div>
            ) : (<></>)}
            {type === 1 && hide === false ? (
                <div className={`flex items-center justify-center px-2 py-1 mb-1 
                      ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"}
                      ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : ""}`}
                    onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <label title={props.showTitle && props.showTitle !== "" ? props.showTitle : ""} className={`cursor-pointer ${params.titlestyle !== "" ? params.titlestyle : "block text-blue-900 hover:text-blue-600 hover:font-semibold hover:underline hover:underline-offset-1"}`}>{title}</label>
                </div>
            ) : (<></>)}
            {type === 4 && hide === false ? (
                <div className={`flex mb-1 mx-1 items-center justify-center cursor-pointer
                    ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"} 
                    ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "bg-green-600 hover:bg-green-400"} 
                    ${params && params.wh && params.wh !== "" ? params.wh : "w-7 h-7"}`}
                    title={"Thêm mới dữ liệu"} onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <FaPlus size={18} color='#fff' />
                </div>
            ) : (<></>)}
            {type === 2 && hide === false ? (
                <div className={`flex mb-1 mx-1 items-center justify-center cursor-pointer 
                    ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"} 
                    ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "bg-orange-300 hover:bg-orange-400"} 
                    ${params && params.wh && params.wh !== "" ? params.wh : "w-7 h-7"}`}
                    title={"Chỉnh sửa dữ liệu"} onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <RiEdit2Line size={18} color='#fff' />
                </div>
            ) : (<></>)}

            {type === 3 && hide === false ? (
                <div className={`flex mb-1 mx-1 items-center justify-center cursor-pointer
                    ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"} 
                    ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "bg-red-600 hover:bg-red-700"} 
                    ${params && params.wh && params.wh !== "" ? params.wh : "w-7 h-7"}`}
                    title={"Chỉnh sửa dữ liệu"} onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <IoIosTrash size={18} color='#fff' />
                </div>
            ) : (<></>)}
            {type === 9 && hide === false ? (
                <div className={`flex mb-1 mx-1 items-center justify-center cursor-pointer
                ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"} 
                ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "bg-gray-500 hover:bg-gray-600"} 
                ${params && params.wh && params.wh !== "" ? params.wh : "w-7 h-7"}`}
                    title={"Quay lại danh sách"} onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <MdClose size={18} color='#fff' />
                </div>
            ) : (<></>)}
            {type === 5 && hide === false ? (
                <div className={`flex py-1 mb-1 mx-1 items-center justify-center cursor-pointer
                ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"} 
                ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "bg-blue-700 hover:bg-blue-600"} 
                ${params && params.wh && params.wh !== "" ? params.wh : "w-7 h-7"}`}
                    title={"Reload dữ liệu"} onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <BsArrowClockwise size={18} color='#fff' />
                </div>
            ) : (<></>)}
            {type === 6 && hide === false ? (
                <div className={`flex items-center justify-center px-2 py-1 mb-1 
                      ${params && params.rounded && params.rounded !== "" ? params.rounded : "rounded-sm"}
                      ${params && params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "bg-blue-800 hover:bg-blue-700 py-[5px] px-5"}`}
                    onClick={debounce(() => { ButtonClick(item) }, 500)}>
                    <label title={props.showTitle && props.showTitle !== "" ? props.showTitle : ""} className={`cursor-pointer ${params.titlestyle !== "" ? params.titlestyle : "text-white text-sm font-medium"}`}>{title}</label>
                </div>
            ) : (<></>)}

        </>
    );
}
