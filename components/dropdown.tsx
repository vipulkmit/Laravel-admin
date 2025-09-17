import { useState, useEffect, useRef } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { useTheme } from 'next-themes';

type Option = {
  id: string | number; 
  name: string;
};

interface MultiSelectProps {
  options: Option[];
  value?: (string | number)[]; 
  onChange: (newValue: (string | number)[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

const MultiSelect = ({ 
  options, 
  value = [], 
  onChange,
  placeholder = "Select options",
  disabled = false
}: MultiSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const {theme} = useTheme()

  const filteredOptions = options.filter(option => 
    option.name.toLowerCase().includes(searchTerm.toLowerCase()) && option.id !== '66b48662d838cc40713fd59c'
  );

  const handleSelect = (optionId: string | number) => {
    const newValue = value.includes(optionId)
      ? value.filter(id => id !== optionId)
      : [...value, optionId];
    onChange(newValue);
  };

  const removeOption = (e: React.MouseEvent, optionId: string | number) => {
    e.stopPropagation();
    const newValue = value.filter(id => id !== optionId);
    onChange(newValue);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOptions = options.filter(option => 
    value.includes(option.id) && option.id !== '66b48662d838cc40713fd59c'
  );
  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`
          min-h-10 p-2 border rounded-md flex flex-wrap items-center gap-1
          ${isOpen ? 'border-gray-400' : ''}
        `}
      >
        {selectedOptions.length > 0 ? (
          selectedOptions.map(option => (
            <span
              key={option.id}
              className={`${theme !== "dark" ? "bg-gray-50" : "bg-gray-900"} text-sm px-2 py-1 rounded-md flex items-center gap-1 drop-down-selector`}
            >
              {option.name}
              {!disabled && (
                <X
                  className="h-3 w-3 hover:text-red-500 cursor-pointer"
                  onClick={(e) => removeOption(e, option.id)}
                />
              )}
            </span>
          ))
        ) : (
          <span className="text-gray-500">{placeholder}</span>
        )}
        <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className={`absolute z-10 w-full mt-1 drop-down border rounded-md shadow-lg`}>
          <input
            type="text"
            placeholder="Search..."
            className="w-full p-2 border-b"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(option => (
                <div
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  className={`
                    p-2 cursor-pointer flex items-center gap-2 
                    hover-drop-down
                    ${theme !== "dark" ? "hover:bg-gray-50" : "hover:bg-gray-900"}
                    ${value.includes(option.id) ? `${theme !== "dark" ? "hover:bg-gray-50" : "hover:bg-gray-900"}` : ''}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={value.includes(option.id)}
                    onChange={() => {}}
                    className="h-4 w-4"
                    id='checkbox'
                  />
                  {option.name}
                </div>
              ))
            ) : (
              <div className="p-2 text-gray-500 text-center">No options found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelect;
