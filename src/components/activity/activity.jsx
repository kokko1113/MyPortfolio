import './activity.css'

export const Activity = ({ }) => {
    return (
        <>
        <p className="title">在学中の活動</p>

        <section className="activity">
            <p className='act-title'><span className='act-date'>2024.7</span>知の探究</p>
            <div className="act-content">
                <img className="act-img" src="./images/image.png" alt="" />
                <div className="act-text">
                    知の探究プログラムに参加し、豊田工業大学へ行きました。
                    画像認識による自動運転や流体力学についての講義を受けながら学びを深めました。
                    このことがきっかけとなり、画像認識の分野に興味を持つようになりました。
                    最後の個人の研究発表では、画像認識を使ってパンの焼き加減を判別するプログラムを作りました。
                </div>
            </div>
        </section>
        <section className="activity">
            <p className='act-title'><span className='act-date'>2024.11</span>第62回技能五輪全国大会</p>
            <div className="act-content">
                <img className="act-img" src="./images/image.png" alt="" />
                <div className="act-text">
                    この大会では国内の青年技能者（23歳以下）を対象に、技能競技を通じ、技能尊重機運の醸成に資することを目的として実施する大会です。
                    私の出場したウェブデザイン職種は、ウェブアプリやウェブサイトを仕様書通りに作る実践的な競技です。
                    2年次に愛知県代表選手の一人として出場し、敢闘賞を受賞しました。
                    専門学校生や企業の人たちと競うのは大変でしたが、その分大きな達成感とやりがいを感じられました。
                </div>
            </div>
        </section>
        <section className="activity">
            <p className='act-title'><span className='act-date'>2025.4</span>課題研究</p>
            <div className="act-content">
                <img className="act-img" src="./images/image.png" alt="" />
                <div className="act-text">
                    私の所属する学科では、2年～3年生の2年間で自分で課題を見つけて解決に向けて研究を進める課題研究というカリキュラムがあります。
                    課題解決のための実験や、他学生や先生に向けての定期的な進捗発表を通して、プレゼン力や自分から調べる能力など、多くの力を身につけました。
                    私は地元の焼き物(瀬戸物)の産業と画像認識の分野に関心があったので、瀬戸物の検品についての研究を行いました。（URLつける）
                </div>
            </div>
        </section>
        <section className="activity">
            <p className='act-title'><span className='act-date'>2025.5</span>Technovation Girls</p>
            <div className="act-content">
                <img className="act-img" src="./images/image.png" alt="" />
                <div className="act-text">
                    Technovation Girlsとは社会課題を解決するアイディアをアプリにするコンテストで、
                    世界中から11000チームが参加するグローバルな大会です。
                    テクノロジーを使った社会課題解決のビジネスプランを作ります。
                    同じ部活の人たちとチームで出場し、私はプログラムのコーディングを担当しました。
                </div>
            </div>
        </section>
        </>
    )
}