import moment from "moment";
import { useContext, useEffect, useState } from "react";
import AccessData from "../../AccessData/AccessData";
import { Drawer, Space } from "antd";
import InputContainer from "./InputContainer";
import { Input, Label } from "../Common";
import { SeatListContext } from "../Entities/DIOS/DepartmentStructureLine";
import { debounce } from "lodash";

function Seat({ title, isActive, index, rowID }) {
  const {
    idsql,
    pwsql,
    userID,
    departmentStructureCode,
    departmentStructureVolume,
    seatList,
    GetList,
    setLoading,
    setNotic,
  } = useContext(SeatListContext);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  const [isExisted, setIsExisted] = useState(false);

  const handleSubmit = async () => {
    //validate
    setLoading(true);
    if (!name.trim()) {
      setOpen(false);
      setNotic({
        result: "error",
        message: "Tên ghế ngồi không được để trống!!!",
      });
      setLoading(false);
      setName(title);
      return;
    }
    if (isActive) {
      //validate
      let checkExisted = false;
      for (let seat of seatList) {
        if (seat.Name === name && name !== title) {
          checkExisted = true;
          break;
        }
      }

      if (checkExisted) {
        setIsExisted(true);
        setLoading(false);
        return;
      }
      let strSql = `UPDATE [DepartmentStructureLine] set 
          [Name] = N'${name}',
          [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
          [LastUserModified] = '${userID}'
          WHERE [RowID] = ${rowID}`;

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        await GetList();
        setLoading(false);
        setOpen(false);
      } else {
        setNotic({
          result: "error",
          // message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
          message: "Đã xảy ra lỗi! Vui lòng thử lại!",
        });
        setLoading(false);
      }
    } else {
      //validate
      let checkExisted = false;
      for (let seat of seatList) {
        if (seat.Name === name) {
          checkExisted = true;
          break;
        }
      }

      if (checkExisted) {
        setIsExisted(true);
        setLoading(false);
        return;
      }

      let strcolin =
        "[DocumentNo], [Code], [Name], [Index], [LastDateModified], [LastUserModified], [LoginID]";

      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "DepartmentStructureLine",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0DocumentNo0_", departmentStructureCode);

        strSql = strSql.replaceAll(
          "_0Code0_",
          `${departmentStructureCode}/${index}`
        );
        strSql = strSql.replaceAll("_0Name0_", name);
        strSql = strSql.replaceAll("_0Index0_", index);
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          moment(new Date()).format("yyyy-MM-DD HH:mm:ss")
        );
        strSql = strSql.replaceAll("_0LastUserModified0_", "");
        strSql = strSql.replaceAll("_0LoginID0_", userID);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          await GetList();
          setOpen(false);
          setLoading(false);
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setOpen(false);
          setLoading(false);
        }
      }
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    let strSql = `DELETE FROM [DepartmentStructureLine] 
      WHERE [RowID] = ${AccessData.IsDBNULL(rowID, 0)};`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      await GetList();
      setName("");
      setLoading(false);
      setOpen(false);
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };

  const handleOnClick = () => {
    if (seatList.length >= departmentStructureVolume && !isActive) {
      setNotic({
        result: "error",
        message:
          "Số chỗ ngồi đã chọn đạt tối đa!!! Hãy thay đổi sức chứa hoặc xóa chỗ ngồi và chọn lại!!!",
      });
    } else {
      setOpen(true);
    }
  };

  useEffect(() => {
    if (isActive) {
      setName(title);
    }
  }, [title]);

  return (
    <>
      <Space>
        <div
          className={`flex items-center justify-center overflow-hidden cursor-pointer w-6 h-6 rounded-md ${
            isActive || open
              ? "bg-[#00a62a] text-[#fff] text-xs"
              : "bg-[#f7f7f7] border border-solid border-[#ededed] shadow-slate-400 hover:bg-slate-300"
          }`}
          onClick={handleOnClick}
        >
          {isActive ? title : ""}
        </div>
      </Space>
      {open ? (
        <Drawer
          title={`${isActive ? "Chỉnh sửa" : "Thêm"}`}
          placement="right"
          open={open}
          onClose={() => {
            setName(title);
            setIsExisted(false);
            setOpen(false);
          }}
          extra={
            <Space>
              {isActive && (
                <button
                  className="bg-red-500 p-2 rounded-lg text-slate-50"
                  onClick={debounce(handleDelete, 500)}
                >
                  Xóa
                </button>
              )}
              <button
                className="bg-blue-500 p-2 rounded-lg text-slate-50"
                onClick={debounce(handleSubmit, 500)}
              >
                Xác nhận
              </button>
            </Space>
          }
        >
          {isExisted && (
            <p className="text-red-500 text-center">Tên ghế đã tồn tại</p>
          )}
          <InputContainer>
            <div className="w-1/4 pl-2">
              <Label name="Tên" required />
            </div>
            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
              <Input
                id="Name"
                name="Name"
                value={name}
                onChange={(e) => {
                  setIsExisted(false);
                  setName(e.target.value);
                }}
              />
            </div>
          </InputContainer>
        </Drawer>
      ) : null}
    </>
  );
}

export default Seat;
