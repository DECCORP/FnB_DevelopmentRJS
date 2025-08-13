import { Modal } from '../../Common';
import { IoMdAdd } from 'react-icons/io';
import { Input as InputAntd, Button, Space, Table as TableAntd } from 'antd';
import { useEffect, useRef, useState } from 'react';
import RequirementDocumentService from '../../../Services/RequirementDocument.service';
import { useLocation } from 'react-router-dom';
import { SearchOutlined } from '@ant-design/icons';
import { useAppContext } from '../../../Context/AppProvider';
import AccessData from '../../../AccessData/AccessData';

function AddRequirementDocumentRelated({ report, relatedList, onAddRelated }) {
  const { setLoading, setNotic } = useAppContext();
  const { id, pw, UserID } = useLocation().state.params.tb[0];
  const [rowContent, setRowContent] = useState([]);
  const [selectedList, setSelectedList] = useState([]);
  const [rowKeys, setRowKeys] = useState([]);

  const [, setSearchText] = useState('');
  const [, setSearchedColumn] = useState('');
  const searchInput = useRef(null);

  const handleSort = (selectedRows) => {
    const selectedKeys = selectedRows.map((row) => row.key);
    const sortedData = [...rowContent].sort((a, b) => {
      const aSelected = selectedKeys.includes(a.key);
      const bSelected = selectedKeys.includes(b.key);
      return bSelected - aSelected;
    });
    setRowContent(sortedData);
  };

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText('');
  };

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
    }) => (
      <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
        <InputAntd
          ref={searchInput}
          placeholder="Tìm kiếm..."
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ marginBottom: 8, display: 'block' }}
        />
        <Space>
          <Button
            type="link"
            onClick={() => {
              confirm({ closeDropdown: false });
              setSearchText(selectedKeys[0]);
              setSearchedColumn(dataIndex);
            }}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Tìm kiếm
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            Xóa
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
  });
  //end filter

  const columns = [
    {
      title: 'Số, Ký hiệu',
      dataIndex: 'No',
      key: 'No',
      ...getColumnSearchProps('No'),
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'Title',
      key: 'Title',
      ...getColumnSearchProps('Title'),
    },
    {
      title: 'Người trình',
      dataIndex: 'RequesterID',
      key: 'RequesterID',
    },
    {
      title: 'Ngày phê duyệt',
      key: 'ApprovedDate',
      dataIndex: 'ApprovedDate',
    },
  ];

  const getListRequirementDocument = async () => {
    const response = await RequirementDocumentService.getAll({
      idsql: id,
      pwsql: pw,
    });

    if (response) {
      let list = response.value[0];
      list = list.filter((item) => item.No !== report.No && item.Status === 2);

      setRowContent(
        list.map((item) => {
          return {
            ...item,
            key: item.RowID,
          };
        })
      );
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    const relatedArr = selectedList.map((item) => item.no);

    const sql = RequirementDocumentService.getSQLUpdate({
      userID: UserID,
      report: {
        ...report,
        RelatedRequirementDocuments: relatedArr.join(';'),
      },
    });

    let pC = await AccessData.SetDatabase(id, pw, sql);
    if (pC.value[0].toString() === 'success') {
      onAddRelated(
        selectedList.map((item) => ({
          ...item,
          RowID: item.key,
        }))
      );
      setLoading(false);
      setNotic({
        result: 'success',
        message: 'Thêm phiếu yêu cầu liên quan thành công!',
      });
      return { status: 'success' };
    } else {
      setNotic({
        result: 'error',
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setLoading(false);
    }
  };

  const handleClear = () => {
    setRowKeys(relatedList.map((item) => parseInt(item.RowID)));
  };

  useEffect(() => {
    getListRequirementDocument();
  }, []);

  useEffect(() => {
    setRowKeys(relatedList.map((item) => parseInt(item.RowID)));
  }, [relatedList.length]);

  return (
    <Modal>
      <Modal.Open
        className="flex justify-between items-center"
        title={
          <>
            <IoMdAdd /> Thêm
          </>
        }
        opens="add-requirement-document-related"
      ></Modal.Open>
      <Modal.Body
        name="add-requirement-document-related"
        title="Thêm phiếu yêu cầu liên quan"
        closeBtn
        titleBtn="Thêm"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <div className="p-2 text-blue-500">
            <span>Đã chọn: {selectedList.length || rowKeys.length}</span>
          </div>
          <TableAntd
            rowSelection={{
              type: 'checkbox',
              selectedRowKeys: rowKeys,
              onChange: (selectedRowKeys, selectedRows) => {
                setRowKeys(selectedRowKeys);
                setSelectedList(selectedRows);
                handleSort(selectedRows);
              },
            }}
            pagination={false}
            columns={columns}
            dataSource={rowContent}
            style={{
              margin: '8px',
              boxShadow: '1px 1px #ccc',
              maxHeight: '400px',
              width: '100%',
            }}
          />
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default AddRequirementDocumentRelated;
