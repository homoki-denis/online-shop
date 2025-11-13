export type FilterField = {
  name: keyof Filters;
  placeholder: string;
  type: string;
  className?: string;
};

export type Filters = {
  name: string;
  minPrice: string;
  maxPrice: string;
};

export const filterFields: FilterField[] = [
  {
    name: "name",
    placeholder: "Search by name...",
    type: "text",
    className: "flex-1 min-w-[180px]",
  },
  {
    name: "minPrice",
    placeholder: "Min price",
    type: "number",
    className: "w-32",
  },
  {
    name: "maxPrice",
    placeholder: "Max price",
    type: "number",
    className: "w-32",
  },
];
