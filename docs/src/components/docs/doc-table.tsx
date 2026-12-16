import type { DocTableProps } from "@/typings";

/** A quiet table on a tile: faint headings, the first column in ink. */
function DocTable({ columns, rows }: DocTableProps) {
	return (
		<div className="doc-table-wrap">
			<table className="doc-table">
				<thead>
					<tr>
						{columns.map((column) => (
							<th key={column}>{column}</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, rowIndex) => (
						<tr key={rowIndex}>
							{row.map((cell, cellIndex) => (
								<td key={cellIndex}>{cell}</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export { DocTable };
