export default function Button({ onClick, className, children }) {
    return (
        <button
            className={`bg-secondary text-primary border-2 border-primary rounded-full py-2 px-4 min-w-[150px] hover:bg-primary hover:text-secondary transition-all duration-200 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-primary-500 ${className}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
// export default function Button({ onClick, className, children }) {
//     return (
//         <button
//             className={`bg-primary text-secondary border-2 border-primary rounded-full py-2 px-4 min-w-[150px] hover:bg-secondary hover:text-primary hover:border-secondary transition-all duration-200 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary-500 ${className}`}
//             onClick={onClick}
//         >
//             {children}
//         </button>
//     )
// }