import { useState } from "react";
import NumberField from "../forms/fields/NumberField";
import TextField from "../forms/fields/TextField";
import ManualArrayModal from "../modals/visualizationModals/ManualArrayModal";
import ArrayTypeSelect from "../selects/ArrayTypeSelect";

export default function ArrayConfig({
    arrayType,
    setArrayType,
    arraySize,
    setArraySize,
    manualArrayValues,
    setManualArrayValues,
    onSave
}) {
    const [activeModal, setActiveModal] = useState(false)

    return (
        <div className="flex flex-row gap-4 p-4 flex-wrap items-center">
            <ArrayTypeSelect
                arrayType={arrayType}
                setArrayType={setArrayType}
            />
            {arrayType === 'generated' ?
                <NumberField
                    label={'Размер массива'}
                    value={arraySize}
                    setValue={setArraySize}
                    min={5}
                    max={100}
                    hideMessage={true}
                /> :
                <>
                    <div onClick={() => setActiveModal(true)}>
                        <TextField
                            label={'Значения массива (через пробел)'}
                            onChange={() => { }}
                            value={manualArrayValues}
                            type={'text'}
                            placeholder={'Введите значения массива'}
                            readOnly={true}
                        />
                    </div>
                    <ManualArrayModal
                        active={activeModal}
                        setActive={setActiveModal}
                        manualArrayValues={manualArrayValues}
                        setManualArrayValues={setManualArrayValues}
                        onSave={onSave}
                    />
                </>
            }
        </div>
    )
}
