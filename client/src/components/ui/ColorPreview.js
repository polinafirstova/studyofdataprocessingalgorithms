
export default function ColorPreview({ color, onClick }) {
    return (
        <div
            className={`w-7 h-7 rounded-full cursor-pointer`}
            style={{ backgroundColor: color }}
            onClick={onClick}>
        </div>
    )
}
