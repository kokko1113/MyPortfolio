import './about.css'

export const About = ({ }) => {
    return (
        <div className='about'>

            <div className="profile">
                <img className="prof-img" src="./images/profile.jpg" alt="" />
                <div className='prof-text'>
                    <ruby className='prof-t-name'>石川 古橙<rp>(</rp><rt>いしかわ こと</rt><rp>)</rp></ruby>
                    <div className='prof-t-text'>
                        <p>愛知総合工科高等学校８期生。瀬戸市生まれ。</p>
                        <p>学科：理工科</p>
                        <p>部活：STEM研究部（ウェブ班）</p>
                        <p>特技：ウェブ、英語</p>
                        <p>趣味：猫、絵を描くこと、ガンダム</p>
                    </div>
                </div>
            </div>

            <div className='sections'>
                <section className='s'>
                    <p className='sec-title'>理工科で学んだこと</p>
                    <div className='exp'>
                        <img className='img' src="./images/image.png" alt="" />
                        <div className='text'>
                            理工科ではエレクトロニクス・メカトロにクス・IT・ケミカルの四分野を学びます。
                            それぞれのつながりを意識しながら、プログラミングやプレゼンを通してエンジニアとして活躍するための力を身につけました。
                        </div>
                    </div>
                </section>

                <section className='stem'>
                    <p className='sec-title'>STEM研究部</p>
                    <div className='exp'>
                        <div className='text'>
                            レゴロボット・ETロボット・Unity・IT・webの分野に分かれ、一人一人がやりたいことに自由に取り組める部活です。
                            日々大会に向けて技術を磨いています。
                        </div>
                        <img className='img' src="./images/image.png" alt="" />
                    </div>
                </section>

                <section className='web'>
                    <p className='sec-title'>資格・実績</p>
                    <div className='exp'>
                        {/* <img className='img' src="./images/image.png" alt="" /> */}
                        <div className='text'>
                            <p>情報技術検定3級</p>
                            <p>リスニング英語検定1級</p>
                            <p>計算技術検定3級</p>
                            <p>第62回技能五輪全国大会敢闘賞</p>
                            <p>英検2級</p>
                            <p>ジュニアマイスターゴールド取得</p>
                        </div>
                    </div>
                </section>

                <a href="/activity" className='btn'>詳しい活動はこちら</a>
            </div>

        </div>
    )
}