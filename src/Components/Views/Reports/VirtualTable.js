import { FixedSizeList as List } from 'react-window';

export default function VirtualTable({ data, Row, Header,SummaryRow, Footer }) {

  return (
      <div className={`flex flex-row flex-wrap w-full`}>
          {/* Header cố định */}
          {Header()}

          <List
              height={450}          // chiều cao vùng hiển thị
              itemCount={data.length}
              itemSize={32}         // chiều cao mỗi dòng
              width="100%"
              itemData={data}
          >
              {Row}
          </List>
          {SummaryRow()}
      </div>
  );
}