import React, { useContext, useEffect, useRef, useState } from 'react';
import { Button, Form, Input, Table } from 'antd';
import { IoMdAdd, IoMdTrash } from 'react-icons/io';

const EditableContext = React.createContext(null);

const EditableRow = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};

const EditableCell = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const inputRef = useRef(null);
  const form = useContext(EditableContext);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const save = async () => {
    try {
      const values = await form.validateFields();
      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = (
      <Form.Item style={{ margin: 0 }} name={dataIndex}>
        <Input ref={inputRef} onPressEnter={save} onBlur={save} />
      </Form.Item>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

const MissionRequirementLineTable = () => {
  const [dataSource, setDataSource] = useState([]);

  const [count, setCount] = useState(0);

  const handleDelete = (key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
  };

  const defaultColumns = [
    {
      title: '#',
      dataIndex: 'key',
    },
    {
      title: 'Mục',
      dataIndex: 'Item',
      editable: true,
    },
    {
      title: 'Loại',
      dataIndex: 'ItemType',
      editable: true,
    },
    {
      title: 'Định mức',
      dataIndex: 'Limitation',
      editable: true,
    },
    { title: 'Đơn vị', dataIndex: 'Unit', editable: true },
    {
      title: 'Số lượng',
      dataIndex: 'Quantity',
      editable: true,
    },
    {
      title: 'Đơn giá',
      dataIndex: 'UnitPrice',
      editable: true,
    },
    {
      title: 'Nội dung',
      dataIndex: 'Content',
      editable: true,
    },
    {
      title: 'Loại tiền',
      dataIndex: 'Currence',
      editable: true,
    },
    {
      title: '',
      dataIndex: '',
      render: (_, record) =>
        dataSource.length >= 1 ? (
          <span onClick={() => handleDelete(record.key)}>
            <IoMdTrash size={16} color="red" />
          </span>
        ) : null,
    },
  ];

  const handleAdd = () => {
    const newData = {
      key: count,
      Item: ' ',
      ItemType: ' ',
      Limitation: ' ',
      Unit: '',
      Quantity: ' ',
      UnitPrice: ' ',
      Content: ' ',
      Currence: ' ',
    };
    setDataSource([...dataSource, newData]);
    setCount(count + 1);
  };

  const handleSave = (row) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columns = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  return (
    <div>
      <Table
        components={components}
        rowClassName={() => 'editable-row'}
        bordered
        dataSource={dataSource}
        columns={columns}
        pagination={false}
      />
      <Button
        onClick={handleAdd}
        type="dashed"
        className="w-full mt-4"
        icon={<IoMdAdd />}
      >
        Thêm mới
      </Button>
    </div>
  );
};

export default MissionRequirementLineTable;
