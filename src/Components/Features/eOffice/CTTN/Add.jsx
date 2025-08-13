import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../Context/AppProvider';
import { useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import RequirementDocumentService from '../../../../Services/RequirementDocument.service';
import { Input, Label, Modal } from '../../../Common';
import { InputContainer } from '../../../Container';
import { Flex } from 'antd';
import { FaPlus } from 'react-icons/fa';
import { getCurrentDate } from '../../../Helpers/filterHelpers';
import MissionRequirementLineTable from './MissionRequirementLineTable';

function Add({ RequirementTypeNo, GetListDef, PageF, ResetValueColumn }) {
  const { setLoading, setNotic } = useAppContext();
  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = useLocation().state.params.tb[0];

  const initRequirementDocument = {
    Title: '',
    DocumentDate: getCurrentDate(),
    Departpart: '',
    EmployeeName: '',
    EmployeeNo: '',
    Position: '',
    JobTitle: '',
    Area: '',
    Destination: '',
    FromDate: getCurrentDate(),
    ToDate: getCurrentDate(),
    WorkPurpose: '',
    LoginID: userID,
  };

  const [requirementDoc, setRequirementDoc] = useState(initRequirementDocument);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRequirementDoc((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setRequirementDoc(initRequirementDocument);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server
      3. Create CBR5 code
      4. Save data
    */
    setLoading(true);
    //validate
    if (
      !requirementDoc.Title?.trim() ||
      !requirementDoc.Destination?.trim() ||
      !requirementDoc.WorkPurpose?.trim()
    ) {
      setNotic({
        result: 'error',
        message: 'Thông tin bắt buộc không được bỏ trống',
      });
      setLoading(false);
      return;
    }
    if (
      requirementDoc.Title.length > 255 ||
      requirementDoc.Destination.length > 255 ||
      requirementDoc.WorkPurpose.length > 255
    ) {
      setNotic({
        result: 'error',
        message:
          'Thông tin bắt buộc có độ dài tối đa không được quá 255 ký tự!',
      });
      setLoading(false);
      return;
    }

    //Đánh số CBR5
    const cbr5Code = await AccessData.GenerateCBR5Code(
      idsql,
      pwsql,
      'CTTN',
      userID
    );

    if (!cbr5Code) {
      setNotic({
        result: 'error',
        message: 'Lỗi tạo mã yêu cầu!',
      });
      setLoading(false);
    }

    let strSQLRequirementDoc = '';
    [strSQLRequirementDoc] = await Promise.all([
      RequirementDocumentService.getSQLCreate({
        idsql,
        pwsql,
        objData: {
          ...requirementDoc,
          cbr5Code,
        },
        RequirementTypeNo,
      }),
    ]);

    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      `${strSQLRequirementDoc};`
    );

    if (pC.value[0].toString() === 'success') {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: 'success',
        message: 'Thêm mới thành công',
      });
      handleClear();
      setLoading(false);
      return { status: 'success' };
    } else {
      setNotic({
        result: 'error',
        message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
      });
      setLoading(false);
    }
  };

  return (
    <Modal>
      <Modal.Open
        className="divbutonH bg-[#02c41c] hover:bg-green-600"
        title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
        opens="add-CTTN"
      ></Modal.Open>
      <Modal.Body
        name="add-CTTN"
        title="Yêu cầu phê duyệt đề xuất đi công tác trong nước"
        closeBtn
        titleBtn="Tạo mới"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
        width="w-4/5"
      >
        <div className="items-center justify-center md:w-screen flex-wrap pr-2 max-[899px]:w-full">
          <h3 className="font-bold pb-1 text-base">Chi tiết Phiếu yêu cầu:</h3>
          <hr />
          <InputContainer>
            <div className="w-1/4">
              <Label name="Tiêu đề" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="Title"
                name="Title"
                value={requirementDoc.Title}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <Flex gap="large">
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Ngày:" left />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="DocumentDate"
                    name="DocumentDate"
                    type="date"
                    value={requirementDoc.DocumentDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Phòng:" />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="Departpart"
                    name="Departpart"
                    value={requirementDoc.Departpart}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </Flex>

          <Flex gap="large">
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Họ tên:" left />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="EmployeeName"
                    name="EmployeeName"
                    value={requirementDoc.EmployeeName}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Mã nhân viên:" />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="EmployeeNo"
                    name="EmployeeNo"
                    value={requirementDoc.EmployeeNo}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </Flex>

          <Flex gap="large">
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Cấp bậc:" left />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="Position"
                    name="Position"
                    value={requirementDoc.Position}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Vị trí:" />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="JobTitle"
                    name="JobTitle"
                    value={requirementDoc.JobTitle}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </Flex>

          <Flex gap="large">
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Khu vực:" left />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="Area"
                    name="Area"
                    value={requirementDoc.Area}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Nơi đến:" required />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="Destination"
                    name="Destination"
                    value={requirementDoc.Destination}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </Flex>

          <Flex gap="large">
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Từ ngày:" left required />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="FromDate"
                    name="FromDate"
                    type="date"
                    value={requirementDoc.FromDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="flex md:items-center w-1/2 mb-4">
              <div className="md:w-1/3">
                <Label name="Đến ngày:" required />
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <Input
                    id="ToDate"
                    name="ToDate"
                    type="date"
                    value={requirementDoc.ToDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </Flex>

          <InputContainer>
            <div className="w-1/4">
              <Label name="Mục đích công tác" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="WorkPurpose"
                name="WorkPurpose"
                value={requirementDoc.WorkPurpose}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          <h3 className="font-bold pb-1 text-base">Chi tiết Phiếu yêu cầu:</h3>
          <hr />

          <MissionRequirementLineTable />
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default Add;
