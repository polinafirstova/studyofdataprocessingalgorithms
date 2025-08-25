import { useEffect, useState } from 'react';
import useFocus from '../../../hooks/useFocus';
import Button from '../../buttons/Button';
import TextField from '../../forms/fields/TextField';
import Modal from '../Modal';

export default function ManualArrayModal({
    active,
    setActive,
    onSave,
    manualArrayValues,
    setManualArrayValues
}) {
    const [manualArrayValuesMessage, setManualArrayValuesMessage] = useState('')
    const [inputRef, setFocus] = useFocus()

    useEffect(() => {
        if (active) {
            setTimeout(() => {
                setFocus();
            }, 100);
        }
    }, [active, setFocus]);

    const validateAndConvertArray = () => {
        let flag = true
        const inputString = manualArrayValues;
        const stringValues = inputString.split(' ').map((value) => value.trim());
        const filteredStringValues = stringValues.filter(value => value !== '');

        const numberValues = filteredStringValues.map((value, index) => {
            const number = Number(value);

            if (isNaN(number)) {
                setManualArrayValuesMessage(`Некорректное значение «${value}» в позиции ${index + 1}. Введите число.`);
                flag = false
            }

            if (number <= 0) {
                setManualArrayValuesMessage(`Значение «${value}» в позиции ${index + 1} должно быть больше 0.`);
                flag = false
            }

            if (number > 100) {
                setManualArrayValuesMessage(`Значение «${value}» в позиции ${index + 1} не должно превышать 100.`);
                flag = false
            }

            return number;
        });

        if (numberValues.length < 5 || numberValues.length > 100) {
            setManualArrayValuesMessage(`Размер массива должен быть от 5 до 100 элементов. Сейчас ${numberValues.length} элемента.`);
            flag = false
        }

        if (flag) {
            onSave(numberValues)
            setActive(false)
            setManualArrayValuesMessage('')
        }
    }

    return (
        <Modal active={active} setActive={setActive} >
            <h1 className="text-xl font-semibold">Значения массива</h1>
            <span className="text-base self-start w-[40vw]">Введите значения массива через пробел. Числа должны быть больше 0 и не превышать 100. Размер массива должен быть от 5 до 100 элементов.</span>
            <TextField
                label={'Значения массива (через пробел)'}
                message={manualArrayValuesMessage}
                onChange={(e) => { setManualArrayValues(e.target.value) }}
                value={manualArrayValues}
                type={'text'}
                placeholder={'Введите значения массива'}
                onBlur={validateAndConvertArray}
                className={'w-[40vw]'}
                ref={inputRef}
            />
            <Button onClick={validateAndConvertArray}>
                Сохранить
            </Button>
        </Modal >
    )
}