import { Select } from 'antd';
import { useEffect, useState } from 'react';
import AccessData from '../../AccessData/AccessData';
import { useAppContext } from '../../Context/AppProvider';
import { useLocation } from 'react-router-dom';

function SelectList({
  defaultValue,
  name,
  value,
  maxTagCount=1,
  onChange = () => {},
  strSQL,
  allowClear = false,
  trigger = '',
  mode,
  disabled = false,
  resetFields = {}, //object fields need to be reset when this select changes
  excludeCode = false, // true if we want to exclude Code from lables
  defaultTop1 = false,
}) {
  const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];
  const { setLoading } = useAppContext();
  const [list, setList] = useState([]);

  const getListDefault = async () => {
    setLoading(true);
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let p = h.value[0];
      if (p) {
        const ListData = p.map((item) => ({
          label: excludeCode
            ? item.Description
            :item.Description+ ' ' +item.Code,
          value: item.Code,
          item:item
        }));
        setList(ListData);

        if (defaultTop1) {
          onChange(name, ListData[0].label);
        }
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!strSQL) return;
      (async () => {
        await getListDefault();
      })();
  }, [trigger]);

  return (
    <Select
      className={`w-full flex-wrap text-[13px]`}
      // id="blocked"
      name={name}
      maxTagCount={maxTagCount?maxTagCount:''}
      allowClear={allowClear}
      defaultValue={
        Array.isArray(defaultValue) ? defaultValue : defaultValue?.toString().replace(/,/g, "|").split('|')
      }
      value={Array.isArray(value) ? value : value?.toString().replace(/,/g, "|").split('|')}
      showSearch
      optionFilterProp="children"
      onChange={
        name
          ? (value,item) => onChange(name, value,item, resetFields)
          : (value,item) => onChange(value,item)
      }
      mode={mode}
      disabled={disabled}
    >
      {list.map(({ label, value, item }) => {
        return (
          <Select.Option value={value} key={excludeCode ? value : label} item={item}>
            {label}
          </Select.Option>
        );
      })}
    </Select>
  );
}

export default SelectList;
