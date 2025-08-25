import Select from 'react-select';

export default function SelectItem({ options, value, onChange, height }) {
    const customStyles = {
        control: (baseStyles, state) => ({
            ...baseStyles,
            backgroundColor: 'white',
            borderColor: '#003366',
            boxShadow: state.isFocused ? '0 0 0 2px rgba(0, 51, 102, 0.5)' : 'none',
            borderRadius: '24px',
            height: height,
            ':hover': {
                borderColor: '#003366',
            },
        }),
        menu: (baseStyles) => ({
            ...baseStyles,
            backgroundColor: 'white',
            borderRadius: '24px',
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
        }),
        option: (baseStyles, { isSelected }) => ({
            ...baseStyles,
            backgroundColor: isSelected ? '#ffcc99' : 'white',
            color: isSelected ? '#003366' : 'black',
            cursor: 'pointer',
            borderRadius: '9999rem',
            ':hover': {
                backgroundColor: isSelected ? '#ffcc99' : 'rgba(255, 204, 153, 0.5)',
            },
        }),
    };

    return (
        <Select
            options={options}
            value={value}
            onChange={onChange}
            styles={customStyles}
            className="w-full"
        />
    );
};
