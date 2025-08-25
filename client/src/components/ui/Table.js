import { Link } from 'react-router-dom';

export default function Table({ headers, data }) {
    console.log(headers)
    console.log(data)
    return (
        <>
            {data?.length > 0 ?
                <table className="w-full">
                    <thead>
                        <tr className="font-semibold text-lg text-primary border-b border-secondary h-12">
                            {headers?.map((header, index) =>
                                <th key={index} className={`w-${header.width ? header.width : `1/${headers?.length}`}`}>{header.title}</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {data?.map((row, i) =>
                            <tr key={i} className='border-b border-secondary last:border-b-0 h-12 hover:bg-secondary-300 transition-all duration-200'>
                                {row.map((column, j) =>
                                    <td>
                                        <Link key={j} to={column.link} className="block w-full h-full no-underline text-center">
                                            {column.content}
                                        </Link>
                                    </td>
                                )}
                            </tr>
                        )}
                    </tbody>
                </table> :
                <div>Нет данных</div>
            }
        </>
    );
}