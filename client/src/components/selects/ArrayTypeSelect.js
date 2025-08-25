import SelectItem from './SelectItem';

export default function ArrayTypeSelect({ arrayType, setArrayType }) {

    const types = [
        { value: 'generated', label: 'Случайные числа' },
        { value: 'manual', label: 'Заполнить вручную' },
    ];

    const handleTypeChange = (selectedOption) => {
        setArrayType(selectedOption.value);
    }

    return (
        <div className="">
            <SelectItem
                options={types}
                value={types.find(type => type.value === arrayType)}
                onChange={handleTypeChange}
                height={'4.5rem'}
            />
        </div>
    );
}