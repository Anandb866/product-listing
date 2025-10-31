import {
  action,
  computed,
  makeObservable,
  observable,
  runInAction,
} from "mobx";
import { ColumnType } from "../components/tables/ListTable.tsx";
import { debounce } from "../utils/utils.ts";

class ListTableStore<T extends { id: number }> {
  data: T[] = [];
  selectedRows = new Set<number>();
  url = "";
  searchURL = "";
  searchTerm = "";
  debouncedFetcher: (page: number) => void;
  key = "";
  currentPage = 1;
  selectAll: boolean = false;
  itemsPerPage = 5;
  isLoading: boolean = false;
  error: Error | null = null;
  columns: ColumnType[];
  totalItems = 0;

  constructor(
    url: string,
    columns: ColumnType[],
    searchURL: string,
    key: string,
  ) {
    makeObservable(this, {
      data: observable,
      url: observable,
      searchURL: observable,
      searchTerm: observable,
      currentPage: observable,
      isLoading: observable,
      error: observable,
      columns: observable,
      totalItems: observable,
      selectedRows: observable,
      selectAll: observable,
      fetcher: action,
      setCurrentPage: action,
      toggleSelectedRow: action,
      toggleAllSelected: action,
      rowSelectionStatus: action,
      setSearchTerm: action,
      pageSelectionStatus: computed,
    });
    this.key = key;
    this.searchURL = searchURL;
    this.url = url;
    this.columns = columns;
    this.debouncedFetcher = debounce(this.fetcher.bind(this));
  }

  async fetcher(page?: number) {
    this.isLoading = true;
    try {
      const url = this.searchTerm.trim()
        ? this.searchURL + this.searchTerm + "&"
        : this.url + "?";
      if (page) {
        this.setCurrentPage(page);
        return;
      }
      const skip = (this.currentPage - 1) * this.itemsPerPage;
      const response = await fetch(
        url + `limit=${this.itemsPerPage}&skip=${skip}`,
      );
      const data = await response.json();
      runInAction(() => {
        this.data = this.key ? data[this.key] : data;
        this.isLoading = false;
        this.totalItems = data.total;
      });
    } catch (err) {
      runInAction(() => {
        this.error = err as Error;
        this.isLoading = false;
      });
    }
  }

  setSearchTerm(term: string) {
    this.searchTerm = term;
    this.debouncedFetcher(1);
  }

  toggleSelectedRow(id: number, checked: boolean) {
    if (!checked) {
      this.selectedRows.delete(id);
    } else {
      this.selectedRows.add(id);
    }
  }

  toggleAllSelected(select: boolean) {
    const idsToToggle = this.data.map((item) => item.id);
    this.selectAll = select;

    if (select) {
      idsToToggle.forEach((id) => {
        if (!this.selectedRows.has(id)) {
          this.selectedRows.add(id);
        }
      });
    } else {
      idsToToggle.forEach((id) => {
        if (this.selectedRows.has(id)) {
          this.selectedRows.delete(id);
        }
      });
    }
  }

  setCurrentPage(page: number) {
    this.currentPage = page;
    this.fetcher().then();
  }

  rowSelectionStatus(id: number) {
    return this.selectedRows.has(id);
  }

  get pageSelectionStatus() {
    const dataIds = this.data.map((item) => item.id);
    let selected = true;
    dataIds.forEach((id) => {
      if (!this.selectedRows.has(id)) {
        selected = false;
      }
    });
    return selected;
  }
}

export default ListTableStore;
