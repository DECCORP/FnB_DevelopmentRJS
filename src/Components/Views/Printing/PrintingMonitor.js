import { useState, useEffect,useRef } from "react";
import Button from "../Button/Button";
import {MdArrowUpward, MdClose} from "react-icons/md";
import {BsPrinterFill } from "react-icons/bs";
import {useReactToPrint} from 'react-to-print';
import { RiFileExcel2Fill } from "react-icons/ri";

export default function PrintingMonitor(props) {    
    const [type] = useState(props.type);
    //const [params] = useState(props.params);
    const Close = () => {
        props.Close();
    }
    const comprefPrint = useRef();
    const handlePrintReceiptDoc = useReactToPrint({
        content: () => comprefPrint.current,
        documentTitle: props.Title,
        //pageStyle: "thead{ break-after: always; }",
        //onAfterPrint: () =>
        pageStyle: `
        @media print {
            html, body {
                height: auto !important;
                overflow: visible !important;
            }
            body {
                font-family: "Times New Roman", serif;
            }

            .#print-section {
                font-family: "Courier New", monospace;
                font-size: 14pt;
            }

            #your-print-container-id {
                max-height: none !important;
                overflow: visible !important;
            }

            table {
                page-break-inside: auto;
                border-collapse: collapse;
                width: 100%;
            }

            thead {
                display: table-header-group;
            }

            tfoot {
                display: table-footer-group;
            }

            tr {
                page-break-inside: avoid;
                break-inside: avoid;
            }
            th {
                border-left: 1px solid #acacac;
                border-top: 1px solid #acacac;
                border-bottom: 1px solid #acacac;
            }
            td {
                border-left: 1px solid #acacac;
                border-top: 1px solid #acacac;
                border-bottom: 1px solid #acacac;
            }
            th:last-child{
                border-right: 1px solid #acacac;
            }
            td:last-child{
                border-right: 1px solid #acacac;    
            }

            body {
                margin: 0;
                -webkit-print-color-adjust: exact;
            }
        }
        ` // chỉ hiểu đối với table
    });
    
    
    const exportTableToExcel = () => {
        // const table = comprefPrint.current?.querySelector("#TableReport");
        // if (!table) {
        //     alert("Không tìm thấy bảng để export.");
        //     return;
        // }

        // const html = table.outerHTML;
        // const blob = new Blob(
        //     [
        //         '\ufeff',
        //         `<html><head><meta charset="UTF-8"></head><body>${html}</body></html>`
        //     ],
        //     { type: "application/vnd.ms-excel" }
        // );
        const contentDiv = comprefPrint.current;
        if (!contentDiv) {
            alert("Không tìm thấy nội dung để export.");
            return;
        }

        const html = contentDiv.outerHTML;
        const blob = new Blob(
            [
                '\ufeff',
                `<html><head><meta charset="UTF-8"></head><body>${html}</body></html>`
            ],
            { type: "application/vnd.ms-excel" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Excel.xls";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    const scrollRef = useRef();

    const scrollToTop = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    useEffect(() => {
        (async () => {
        })();
    }, [props]);

    return (
        type === 0 ? (
            <>
                <div className={`flex flex-row w-screen h-screen ${props.mode ? props.mode:"bg-white"}  ${!props.mode ? "bg-black max-[1149px]:bg-white" : ""}  relative overflow-hidden`}>
                    <div className={`flex flex-col w-16 h-full absolute z-40 left-0 top-0 max-[1149px]:flex-row max-[1149px]:justify-center max-[1149px]:items-center max-[1149px]:left-20 max-[1149px]:h-10 max-[1149px]:w-36`}>
                        {props.hideClose === 0 ?
                            <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center`}>
                                <Button type={0} {...props} item={null} hide={false} title={"Đóng"} HandleButtonClick={Close} params={{ bgstyle1: "hover:bg-gray-300", wh: "p-2" }}
                                    icon={<MdClose size={28} color='#636363' />} />
                            </div>
                            :  <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center`}></div>}
                        {!props.hidePrint || props.hidePrint === 0 ?
                            <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center`}>
                                <Button type={0} {...props} item={null} hide={false} title={"Print"} HandleButtonClick={handlePrintReceiptDoc} params={{ bgstyle1: "hover:bg-gray-300", wh: "p-2" }}
                                    icon={<BsPrinterFill size={24} color='#636363' />} />
                            </div>
                            : <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center`}></div>}
                        {!props.hideExcel || props.hideExcel === 0 ?
                            <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center`}>
                                <Button type={0} {...props} item={null} hide={false} title={"Excel"} HandleButtonClick={exportTableToExcel} params={{ bgstyle1: "hover:bg-gray-300", wh: "p-2" }}
                                    icon={<RiFileExcel2Fill size={24} color='#636363' />} />
                            </div>
                            : <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center`}></div>}
                        <div className={`flex flex-row w-16 max-[599px]:w-12 h-16 max-[599px]:h-12 justify-center items-center mt-auto max-[1149px]:mt-0`}>
                            <Button type={0} {...props} item={null} hide={false} title={"Về đầu trang"} HandleButtonClick={scrollToTop} params={{ bgstyle1: "hover:bg-gray-300", wh: "p-2" }}
                                icon={<MdArrowUpward size={28} color='#636363' />} />
                        </div>
                    </div>
                    <div ref={scrollRef} className={`flex flex-row flex-wrap w-screen h-screen justify-end overflow-auto z-30 max-[1149px]:mt-10 pr-5 max-[1149px]:pr-1 ${props.mode ? props.mode:"bg-white"}`}>
                        {/* Thẻ div này dùng hiển thị trên màn hình*/}
                        <div id="your-Show-container-id" className={`flex flex-row flex-wrap overflow-hidden print:overflow-visible print:hidden`}>
                            {props.ContentShow}
                        </div>
                        <div id="your-ContentDashBoard-id" className={`flex flex-row flex-wrap overflow-hidden print:overflow-visible print:hidden`}>
                            {props.ContentDashBoard}
                        </div>
                        {/* Thẻ div này dùng render khi in */}
                        <div id="your-print-container-id" ref={comprefPrint} className={`hidden flex-row flex-wrap overflow-hidden print:overflow-visible print:block`}>
                            {props.ContentPrint}
                        </div>
                    </div>
                </div>                
            </>
        ) : (<></>)
    );
}
