import React, { useState } from "react";
// import { debounce } from "lodash";
// import { GrClose } from "react-icons/gr";
import AccessData from "../../../AccessData/AccessData";
import { debounce } from "lodash";
import { IoIosSearch } from "react-icons/io";

export default function InputSearchList({type,listDef,setListDefFilter,PageF,setListRecord,setFrRecord,PageRecord,setToRecord,setLoading}) {         
    const [textSearch, setTextSearch] = useState('');
    const applyPagination = (data, page = PageF) => {
        const startIdx = (page - 1) * PageRecord;
        const endIdx = startIdx + PageRecord;
        return {
          paged: data.slice(startIdx, endIdx),
          from: startIdx + 1,
          to: Math.min(endIdx, data.length)
        };
      };
    
    const searchListDef = (text) => {
        setLoading(true);        
        const search = text.trim();
        if (!search || search.length < 2) {
            const { paged, from, to } = applyPagination(listDef);
            setListDefFilter(paged);
            setListRecord(listDef.length);
            setFrRecord(from);
            setToRecord(to);
            setLoading(false);
            return;
        }
        const st = search.replaceAll("%", ".*").toLowerCase();
        const regex = new RegExp(st);
        const filtered = listDef.filter((item) =>
                regex.test(Object.values(item).join(";").toLowerCase())
            );
            const { paged, from, to } = applyPagination(filtered);
            setListDefFilter(paged);
            setListRecord(filtered.length);
            setFrRecord(from);
            setToRecord(to);

        setLoading(false);
    };

    return (
        type === 0 ? (
            <>
                <div className="flex mx-2 w-72 h-7 items-center rounded-md border border-[#BABABA] bg-white">
                    <div className="flex flex-row flex-nowrap w-64 h-full rounded-md">
                        <input type="text" id="txtsearch" value={textSearch}
                            className="px-1 h-full text-[#000] block flex-1 w-full outline-0 text-[12px] rounded-md"
                            placeholder="Nhập ký tự và nhấn tìm kiếm" onChange={(e) => { setTextSearch(e.target.value); }}
                        />
                    </div>
                    <div className="flex flex-row flex-nowrap w-8 h-full justify-center items-center rounded-e-md rounded-md">
                        <button className="bg-gray-300 text-white w-full h-full background-transparent font-bold text-[12px] px-1 outline-none focus:outline-none ease-linear transition-all duration-150  rounded-r-md"
                            type="button" title="Nhấn để bắt đầu tìm" onClick={debounce(() => { searchListDef(AccessData.IsDBNULL(textSearch, ""));},500)}>
                            <IoIosSearch size={22} color='#000' />
                        </button>
                    </div>
                </div>
                
            </>
        ) : (<></>)
    );
}
