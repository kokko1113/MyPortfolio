import { Link } from 'react-router-dom'
import './works.css'

export const Works = ({ }) => {
    return (
        <>
            <div className="">
                <p className='works-title'>制作物</p>
            </div>

            <div className="works">
                <Link to={"/works/mankara"} className="work">
                    <p className="work-title">マンカラ</p>
                    <div className="work-content">
                        <div className="work-img"><img src="/images/image.png" alt="" /></div>
                        <p className="work-text">aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
                    </div>
                </Link>
                <Link className="work">
                    <p className="work-title">マンカラ</p>
                    <div className="work-content">
                        <div className="work-img"><img src="/images/image.png" alt="" /></div>
                        <p className="work-text">aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
                    </div>
                </Link>
                <Link className="work">
                    <p className="work-title">マンカラ</p>
                    <div className="work-content">
                        <div className="work-img"><img src="/images/image.png" alt="" /></div>
                        <p className="work-text">aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
                    </div>
                </Link>
                <Link className="work">
                    <p className="work-title">マンカラ</p>
                    <div className="work-content">
                        <div className="work-img"><img src="/images/image.png" alt="" /></div>
                        <p className="work-text">aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
                    </div>
                </Link>
            </div>
        </>
    )
}