import ListTableStore from "../../mobx/ListTableStore.ts";
import { Table } from "reactstrap";
import React, { useEffect } from "react";
import { observer } from "mobx-react";
import Pagination from "../Pagination.tsx";
import DisplayError from "../DisplayError.tsx";
import "../../css/layout.css";
import Skeleton from "react-loading-skeleton";
import { getValue } from "../../utils/utils.ts";

interface ListTableProps<T extends { id: number }> {
  listTableStore: ListTableStore<T>;
}

export interface ColumnType {
  key: string;
  header: string;
  component?: <P extends { id: number }>(props: P) => React.JSX.Element;
}

const ListTable = observer(
  <T extends { id: number }>({ listTableStore }: ListTableProps<T>) => {
    useEffect(() => {
      (async function () {
        await listTableStore.fetcher();
      })();
    }, [listTableStore]);

    const columns = listTableStore.columns;
    const data = listTableStore.data;
    return (
      <div>
        {listTableStore.isLoading ? (
          <div className="table-page">
            <input
              id="search-input-table"
              type="text"
              value={listTableStore.searchTerm}
              onChange={(e) => {
                listTableStore.setSearchTerm(e.target.value);
              }}
              placeholder="Search..."
            />
            <Table hover striped bordered>
              <TableHeader columns={columns} store={listTableStore} />
              <tbody className="skeleton">
                {Array(listTableStore.itemsPerPage)
                  .fill(0)
                  .map((_, index) => {
                    return (
                      <tr key={index}>
                        {[...columns, { key: "", header: "" }].map((column) => {
                          return (
                            <td key={column.key}>
                              <Skeleton width={"100%"} height={"5em"} />
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
              </tbody>
            </Table>
          </div>
        ) : !listTableStore.error ? (
          <div className="table-page">
            <input
              id="search-input-table"
              type="text"
              value={listTableStore.searchTerm}
              onChange={(e) => {
                listTableStore.setSearchTerm(e.target.value);
              }}
              placeholder="Search..."
            />
            {listTableStore.data.length > 0 ? (
              <div>
                <Table hover striped bordered>
                  <TableHeader columns={columns} store={listTableStore} />
                  <TableRows
                    data={data}
                    columns={columns}
                    listTableStore={listTableStore}
                  />
                </Table>
                <Pagination
                  total={listTableStore.totalItems}
                  limit={listTableStore.itemsPerPage}
                  currentPage={listTableStore.currentPage}
                  handlePagination={(page: number) =>
                    listTableStore.setCurrentPage(page)
                  }
                />
              </div>
            ) : (
              <div className="no-result"> No Results Found</div>
            )}
          </div>
        ) : (
          <DisplayError error={listTableStore.error} />
        )}
      </div>
    );
  },
);

const TableHeader = observer(
  <T extends { id: number }>({
    columns,
    store,
  }: {
    columns: ColumnType[];
    store: ListTableStore<T>;
  }) => {
    return (
      <thead>
        <tr>
          <th>
            <input
              type="checkbox"
              onChange={(e) => store.toggleAllSelected(e.target.checked)}
              checked={store.pageSelectionStatus}
            />
          </th>
          {columns.map((column, index) => {
            return <th key={`headCell-${index}`}>{column.header}</th>;
          })}
        </tr>
      </thead>
    );
  },
);

const TableRows = observer(
  <T extends { id: number }>({
    data,
    columns,
    listTableStore,
  }: {
    data: T[];
    columns: ColumnType[];
    listTableStore: ListTableStore<T>;
  }) => {
    return (
      <tbody>
        {data.map((row, rowIndex) => {
          return (
            <tr key={`row-${rowIndex}`}>
              <td>
                <input
                  type="checkbox"
                  key={row.id}
                  checked={listTableStore.selectedRows.has(row.id)}
                  onChange={(e) =>
                    listTableStore.toggleSelectedRow(row.id, e.target.checked)
                  }
                />
              </td>
              {columns.map((column, colIndex) => {
                if (column.component) {
                  return (
                    <td key={`cell-${colIndex}`}>
                      {column.component({ id: row.id })}
                    </td>
                  );
                }
                return (
                  <td key={`cell-${colIndex}`}>
                    {getValue(column.key, row).toString()}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    );
  },
);

export default ListTable;
