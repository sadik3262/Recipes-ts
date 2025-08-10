type FilterDropdownProps = {
    label: string;
    options: string[];
    selected: string;
    onChange: (value: string) => void;
}

const FilterDropdown = ({
    label,
    options,
    selected,
    onChange
}:FilterDropdownProps) => {
  return (
    <div>
      <label className="text-sm block md-1">{label}</label>
        <select
            className="border border-gray-300 rounded-3xl p-2 "
            value={selected}
            onChange={(e) => onChange(e.target.value)} >
            <option value="" disabled>Select an option</option>
            {
                options.map(opt => (
                    <option key={opt} value={opt}>
                        {opt}
                    </option>
                ))
            }
            </select>
    </div>
  )
}

export default FilterDropdown
