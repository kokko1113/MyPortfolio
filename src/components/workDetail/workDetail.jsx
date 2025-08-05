import { useParams } from 'react-router-dom'
import './workDetail.css'

export const WorkDetail=({})=>{
    const param = useParams()
    
    return(
        <div className="">
            <p className='detail-title'>{param.name}</p>
        </div>
    )
} 