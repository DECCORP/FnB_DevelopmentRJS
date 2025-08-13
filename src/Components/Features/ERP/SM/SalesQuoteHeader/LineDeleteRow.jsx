// import Label from "../../../../Common/Label";
// //import AccessData from '../../AccessData/AccessData';
// import { useState, useEffect } from "react";
// import Loading from "../../../../Common/Loading";
// import Modal from "../../../../Common/Modal";
// import AccessData from "../../../../../AccessData/AccessData";
// import { IoIosTrash } from "react-icons/io";
// import isValueExistsInTables from "../../../../../SQLQueries/ERP/Common/isValueExistsInTables";
// import { GiConsoleController } from "react-icons/gi";
// import { useAppContext } from "../../../../../Context/AppProvider";
// import { useLocation } from "react-router-dom";

// function LineDeleteRow({ itemSelect, GetListItem, ResetValueColumn, PageF }) {


//   const { setLoading, setNotic } = useAppContext();
//   const location = useLocation();

//   const {
//     id: idsql,
//     pw: pwsql,
//     UserID: userID,
//     ResponsibilityCenter: resOrder,
//     SourceCode: srcOrder,
//   } = location.state.params.tb[0];

//   const [isLoading, setIsLoading] = useState(false);
//   const handleSubmit = async () => {
//     setIsLoading(true);
//     let strSql = "";
//     strSql = "DELETE FROM [Sales Quote Line] ";
//     strSql +=
//       " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";

//     console.log("str sql delete: " + strSql);

//     let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
//     if (pC.value[0].toString() === "success") {
//       ResetValueColumn();
//       await GetListItem(PageF, itemSelect.DocumentNo);
//       setNotic({
//         result: "success",
//         message: `Bạn đã xóa dữ liệu thành công!!!`,
//       });
//       setIsLoading(false);
//       return { status: "success" };
//     } else {
//       setNotic({
//         result: "error",
//         message: `Lỗi không thể xóa ${pC.value[0]}`,
//       });
//     }
//   };
//   return (
//     <>
//       <Modal>





//         <Modal.Open
//           className="divbutonH bg-red-600 hover:bg-red-700" 
//          title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
//           opens="delete-row"
//         />
//         <Modal.Body
//           name="delete-row"
//           title="Xóa dữ liệu"
//           typeWModal="w"
//           closeBtn="d"
//           titleBtn="Yes"
//           typeBtn="warning"
//           handleSubmit={handleSubmit}
//         //   handleClear={handleClearCustomer}
//         >
//           <p className="leading-relaxed text-wrap">
//             Bạn chắc chắn muốn xóa dữ liệu đang chọn không???
//           </p>
//         </Modal.Body>
//       </Modal>
//       {isLoading && <Loading />}
//       { }
//     </>
//   );
// }

// export default LineDeleteRow;



import { IoIosTrash } from "react-icons/io";
import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function LineDeleteRow({ itemSelect, GetListItem, ResetValueColumn, PageF,docNo }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let tb = `[Sales Quote Line]`;
    let strSql = `DELETE FROM [${tb}] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;

    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListItem(PageF, docNo);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thông tin  ${itemSelect.No} thành công`,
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
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-report"
        />
        <Modal.Body
          name="delete-report"
          title="Xóa thông tin đơn báo giá"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default LineDeleteRow;
