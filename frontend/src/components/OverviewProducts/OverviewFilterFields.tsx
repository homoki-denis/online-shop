import { filterFields } from "@/constants/filteredFilds";
import Input from "../UI/Input";

type OverviewFilterFieldsProps = {
  filters: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  onApply: () => void;
};

export default function OverviewFilterFields({
  filters,
  onFilterChange,
}: OverviewFilterFieldsProps) {
  return (
    <section className="bg-white shadow-sm border border-gray-200 rounded-xl p-4 flex flex-wrap gap-3 w-full">
      {filterFields.map((field) => (
        <Input
          key={field.name}
          name={field.name}
          type={field.type}
          placeholder={field.placeholder}
          value={filters[field.name] || ""}
          onChange={(e) => onFilterChange(field.name, e.target.value)}
        />
      ))}
    </section>
  );
}
