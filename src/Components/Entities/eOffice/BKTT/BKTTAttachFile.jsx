import { useEffect, useState } from "react";
import AccessData from "../../../../AccessData/AccessData";
import { Label, Modal, Input, InputFile } from "../../../Common";
import { useLocation } from "react-router-dom";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";

import { useAppContext } from "../../../../Context/AppProvider";
import { IoIosTrash } from "react-icons/io";
import { getSqlDeleteDE } from "../../../../Services/DocumentEntry.service";


export function DeleteBKTTAttachFile({ GetListDef, ResetValueColumn, selectedRows }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const { id: idsql, pw: pwsql } = location.state.params.tb[0];

    const handleSubmit = async () => {
      setLoading(true);
      let fileNames ="";
      for(let i =0;i<selectedRows.length;i++) {
        if(i === selectedRows.length-1)
        fileNames += `N'${selectedRows[i].name}'`;
        else fileNames += `N'${selectedRows[i].name}',`;
      }
      const [sqlEOfficeDocumentEntry, sqlDocumentEntry] = await Promise.all([
        EOfficeDocumentEntryServices.getSqlDelete({ fileNames }),
        getSqlDeleteDE({ fileNames })        
    ]);
      let pC = await AccessData.SetDatabase(idsql, pwsql, `${sqlEOfficeDocumentEntry};${sqlDocumentEntry}`);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef();
        setNotic({
          result: "success",
          message: `Bạn đã xóa tài liệu đính kèm thành công`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể xóa ${pC.value[0]}`,
        });
      }
      setLoading(false);
    };
    return (
      <>
        <Modal>
          <Modal.Open
            className="flex mx-1 p-1 items-center justify-center rounded-sm cursor-pointer border-2"
            title={<><IoIosTrash size={18} color="#ff0d00" /><p color="">Xóa</p></>}
            opens="delete-qdqc-file"
          />
          <Modal.Body
            name="delete-qdqc-file"
            title="Xóa tài liệu đính kèm"
            typeWModal="w"
            closeBtn="d"
            titleBtn="Yes"
            typeBtn="warning"
            handleSubmit={handleSubmit}
          >
            <span className="leading-relaxed">
              Bạn có chắc chắn muốn xóa các tài liệu đính kèm không???
            </span>
          </Modal.Body>
        </Modal>
      </>
    );
  }