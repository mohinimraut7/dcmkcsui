import Card from './Card';

const Row = ({ row, columns }) => (
  <tr className="border-t border-line align-top first:border-t-0 md:hover:bg-[#fbfcfe]">
    {columns.map(({ key, label, render }) => (
      <td key={key} data-label={label} className="md:px-4 md:py-3.5"><div className="min-w-0">{render ? render(row) : row[key]}</div></td>
    ))}
  </tr>
);

export default function Table({ columns, rows }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="stack-table w-full text-left text-sm">
          <thead className="bg-[#eef3fa] text-[13px] text-navy">
            <tr>{columns.map((c) => <th key={c.key} scope="col" className="px-4 py-3 font-bold">{c.label}</th>)}</tr>
          </thead>
          <tbody>{rows.map((row) => <Row key={row._id ?? row.id ?? row.name} row={row} columns={columns} />)}</tbody>
        </table>
      </div>
    </Card>
  );
}
